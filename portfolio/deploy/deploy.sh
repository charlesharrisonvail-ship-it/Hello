#!/usr/bin/env bash
# Publishes portfolio/ to Cloudflare Workers + KV at https://charles.harrisondev.org.
# Separate from the Harrison Development site: its own Worker and KV namespace, so this
# never touches harrisondev.org itself. Run from a Claude Code cloud session (the
# Cloudflare credential is injected by the session proxy; no key is stored here).
# Usage: bash portfolio/deploy/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."
NAME=charles-portfolio
HOST=charles.harrisondev.org
API_ROOT=https://api.cloudflare.com/client/v4
ACC=$(curl -sS "$API_ROOT/accounts" | python3 -I -c "import sys,json; print(json.load(sys.stdin)['result'][0]['id'])")
API=$API_ROOT/accounts/$ACC
# 1. KV namespace (create once)
NS=$(curl -sS "$API/storage/kv/namespaces?per_page=100" | python3 -I -c "import sys,json; r=[n['id'] for n in json.load(sys.stdin)['result'] if n['title']=='$NAME-site']; print(r[0] if r else '')")
if [ -z "$NS" ]; then
  NS=$(curl -sS -X POST "$API/storage/kv/namespaces" -H 'Content-Type: application/json' --data "{\"title\":\"$NAME-site\"}" | python3 -I -c "import sys,json; print(json.load(sys.stdin)['result']['id'])")
fi
# 2. Public files only (index.html and assets/), page last so it never goes live before its media
BULK=$(mktemp -d)
python3 -I - . "$BULK" <<'PY'
import sys,os,json,base64
root,out=sys.argv[1:3]
files=[(f,f) for f in os.listdir(root) if f.endswith('.txt') and len(f)==36]+[('robots.txt','robots.txt'),('sitemap.xml','sitemap.xml'),('join/index.html','join/index.html'),('index.html','index.html')]
for d,_,fs in os.walk(os.path.join(root,'assets')):
    for f in fs:
        p=os.path.join(d,f); files.insert(0,(os.path.relpath(p,root).replace(os.sep,'/'),p))
batch=[];size=0;n=0
for k,p in files:
    v=base64.b64encode(open(p,'rb').read()).decode()
    if batch and (size+len(v)>40_000_000 or (k=='index.html' and not batch[-1]['key'].endswith(('.txt','.xml')))):
        json.dump(batch,open(f'{out}/{n:03d}.json','w')); n+=1; batch=[]; size=0
    batch.append({"key":k,"value":v,"base64":True}); size+=len(v)
json.dump(batch,open(f'{out}/{n:03d}.json','w'))
PY
for F in "$BULK"/*.json; do
  curl -sS -X PUT "$API/storage/kv/namespaces/$NS/bulk" -H 'Content-Type: application/json' --data-binary @"$F" | python3 -I -c "import sys,json; d=json.load(sys.stdin); assert d['success'], d; r=d.get('result') or {}; assert not r.get('unsuccessful_keys'), r; print('batch uploaded')"
done
rm -rf "$BULK"
# 3. Worker with the KV binding
META="{\"main_module\":\"worker.js\",\"compatibility_date\":\"2025-01-01\",\"bindings\":[{\"type\":\"kv_namespace\",\"name\":\"SITE\",\"namespace_id\":\"$NS\"}]}"
curl -sS -X PUT "$API/workers/scripts/$NAME" -F "metadata=$META;type=application/json" -F "worker.js=@deploy/worker.js;type=application/javascript+module" | python3 -I -c "import sys,json; d=json.load(sys.stdin); assert d['success'], d; print('worker deployed')"
# 4. Custom domain only; the workers.dev address stays off
curl -sS -X POST "$API/workers/scripts/$NAME/subdomain" -H 'Content-Type: application/json' --data '{"enabled":false,"previews_enabled":false}' >/dev/null
ZONE=$(curl -sS "$API_ROOT/zones?name=harrisondev.org" | python3 -I -c "import sys,json; print(json.load(sys.stdin)['result'][0]['id'])")
curl -sS -X PUT "$API/workers/domains" -H 'Content-Type: application/json' --data "{\"hostname\":\"$HOST\",\"service\":\"$NAME\",\"environment\":\"production\",\"zone_id\":\"$ZONE\"}" | python3 -I -c "import sys,json; d=json.load(sys.stdin); assert d['success'], d; print('live at https://$HOST')"
