#!/usr/bin/env bash
# Deploys harrison-development/ to Cloudflare Workers + KV, served at
# https://harrisondev.org (Charles's domain, Cloudflare, 2026-11-10). www and the misspelled
# harrisondevolpment.com (bought by mistake, paid to 2027-11) redirect to it.
# Run from the repo root in a Claude Code cloud session (the Cloudflare credential is
# injected by the session proxy; no API key is stored here). Usage: bash harrison-development/deploy/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."
NAME=harrison-development
API_ROOT=https://api.cloudflare.com/client/v4
ACC=$(curl -sS "$API_ROOT/accounts" | python3 -I -c "import sys,json; print(json.load(sys.stdin)['result'][0]['id'])")
API=$API_ROOT/accounts/$ACC
DIST=$(mktemp -d)
# 1. Public files only: never docs/, tests/, screenshots/ or deploy/
cp index.html privacy.html robots.txt sitemap.xml "$DIST"/
cp -r css js assets "$DIST"/
mkdir -p "$DIST/studies/cargo-ridge" && cp studies/cargo-ridge/index.html "$DIST/studies/cargo-ridge/"
rm -f "$DIST/assets/brand/og-source.html"
# 2. Strip internal comments from the public config
python3 -I - "$DIST/js/config.js" <<'PY'
import sys,re
p=sys.argv[1]; s=open(p).read()
s=re.sub(r'/\*.*?\*/\s*','',s,flags=re.S)
s='\n'.join(l for l in s.splitlines() if not re.match(r'\s*//',l))
open(p,'w').write(re.sub(r'\n{3,}','\n\n',s))
PY
# 3. KV namespace (create once)
NS=$(curl -sS "$API/storage/kv/namespaces?per_page=100" | python3 -I -c "import sys,json; r=[n['id'] for n in json.load(sys.stdin)['result'] if n['title']=='$NAME-site']; print(r[0] if r else '')")
if [ -z "$NS" ]; then
  NS=$(curl -sS -X POST "$API/storage/kv/namespaces" -H 'Content-Type: application/json' --data "{\"title\":\"$NAME-site\"}" | python3 -I -c "import sys,json; print(json.load(sys.stdin)['result']['id'])")
fi
# 3b. Separate KV namespace for project inquiries (a deploy never overwrites it)
INQ=$(curl -sS "$API/storage/kv/namespaces?per_page=100" | python3 -I -c "import sys,json; r=[n['id'] for n in json.load(sys.stdin)['result'] if n['title']=='$NAME-inquiries']; print(r[0] if r else '')")
if [ -z "$INQ" ]; then
  INQ=$(curl -sS -X POST "$API/storage/kv/namespaces" -H 'Content-Type: application/json' --data "{\"title\":\"$NAME-inquiries\"}" | python3 -I -c "import sys,json; print(json.load(sys.stdin)['result']['id'])")
fi
# 4. Upload in batches (base64): Cloudflare takes 100 MB per bulk request. Pages go last,
#    so a page is never live before its films, styles and scripts.
python3 -I - "$DIST" "$DIST.bulk" <<'PY'
import sys,os,json,base64
root,out=sys.argv[1:3]; files=[]
for d,_,fs in os.walk(root):
    for f in fs:
        p=os.path.join(d,f); files.append((os.path.relpath(p,root).replace(os.sep,'/'),p))
files.sort(key=lambda x:(x[0].endswith('.html'),x[0]))
batch=[]; size=0; n=0
def flush():
    global batch,size,n
    if batch: json.dump(batch,open(f'{out}.{n:03d}.json','w')); n+=1; batch=[]; size=0
for k,p in files:
    v=base64.b64encode(open(p,'rb').read()).decode()
    if size+len(v)>40_000_000 or (k.endswith('.html') and batch and not batch[-1]['key'].endswith('.html')): flush()
    batch.append({"key":k,"value":v,"base64":True}); size+=len(v)
flush()
PY
for F in "$DIST".bulk.*.json; do
  curl -sS -X PUT "$API/storage/kv/namespaces/$NS/bulk" -H 'Content-Type: application/json' --data-binary @"$F" | python3 -I -c "import sys,json; d=json.load(sys.stdin); assert d['success'], d; r=d.get('result') or {}; assert not r.get('unsuccessful_keys'), r; print('batch uploaded')"
done
# 5. Worker script with the KV binding, then the workers.dev route
META="{\"main_module\":\"worker.js\",\"compatibility_date\":\"2025-01-01\",\"bindings\":[{\"type\":\"kv_namespace\",\"name\":\"SITE\",\"namespace_id\":\"$NS\"},{\"type\":\"kv_namespace\",\"name\":\"INQ\",\"namespace_id\":\"$INQ\"}],\"keep_bindings\":[\"secret_text\"]}"
curl -sS -X PUT "$API/workers/scripts/$NAME" -F "metadata=$META;type=application/json" -F "worker.js=@deploy/worker.js;type=application/javascript+module" | python3 -I -c "import sys,json; d=json.load(sys.stdin); assert d['success'], d; print('worker deployed')"
# 6. Custom domain only; the workers.dev address stays off
curl -sS -X POST "$API/workers/scripts/$NAME/subdomain" -H 'Content-Type: application/json' --data '{"enabled":false,"previews_enabled":false}' >/dev/null
for H in harrisondev.org www.harrisondev.org harrisondevolpment.com www.harrisondevolpment.com; do
  ZONE=$(curl -sS "$API_ROOT/zones?name=${H#www.}" | python3 -I -c "import sys,json; print(json.load(sys.stdin)['result'][0]['id'])")
  curl -sS -X PUT "$API/workers/domains" -H 'Content-Type: application/json' --data "{\"hostname\":\"$H\",\"service\":\"$NAME\",\"environment\":\"production\",\"zone_id\":\"$ZONE\"}" | python3 -I -c "import sys,json; d=json.load(sys.stdin); assert d['success'], d; print('live at https://$H')"
done
rm -rf "$DIST" "$DIST".bulk.*.json
