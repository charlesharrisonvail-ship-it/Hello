"""Port the Schweitzer scene to an Arizona reel.
usage: python3 portaz.py spec.json  (run in the reel's work dir; writes <tag>.html)
spec: tag, ms, pin, lb [[text,[x,y],[[f0,f1]]],...], st [[f0,f1,html],...], title, sub, rank, ctitle, csub, startname, pl, miles, dim"""
import json,sys
sp=json.load(open(sys.argv[1])); t=sp['tag']
s=open('/tmp/claude-0/s/406922691083/scratchpad/sw/sw.html').read()
def R(a,b):
    global s
    assert a in s,a[:70]; s=s.replace(a,b)
R('_sw','_'+t); R('sw_buildings',t+'_buildings')
R('<div class="mt">IDAHO</div><div class="ms">Selkirk Mountains</div>',f'<div class="mt">ARIZONA</div><div class="ms">{sp["ms"]}</div>')
R('📍 Sandpoint, Idaho','📍 '+sp['pin'])
i=s.index('const NM=['); j=s.index('];',i)+2
s=s[:i]+'const NM=[[-114.81,32.5],[-114.72,32.72],[-114.47,32.84],[-114.5,33.03],[-114.67,33.04],[-114.7,33.41],[-114.52,33.7],[-114.5,34.0],[-114.13,34.27],[-114.44,34.7],[-114.63,34.87],[-114.57,35.18],[-114.7,35.6],[-114.66,35.87],[-114.74,36.1],[-114.4,36.15],[-114.05,36.19],[-114.05,37.0],[-109.05,37.0],[-109.05,31.33],[-111.07,31.33]];'+s[j:]
i=s.index('const k=Math.cos('); j=s.index(';',s.index('mlat=',i))+1
s=s[:i]+'const k=Math.cos(34.2*Math.PI/180),s=Math.min(500/((114.82-109.05)*k),400/(37.0-31.33)),cx=290,cy=330,mlon=-111.93,mlat=34.17;'+s[j:]
i=s.index('const LB=['); j=s.index('\n',i)
s=s[:i]+'const LB='+json.dumps([[a,b,60,c,2] for a,b,c in sp['lb']],ensure_ascii=False)+';'+s[j:]
i=s.index('const ST=['); j=s.index('];',i)+2
s=s[:i]+'const ST='+json.dumps(sp['st'],ensure_ascii=False)+';'+s[j:]
i=s.index('const T=[['); j=s.index('\n',i)
s=s[:i]+'const T='+json.dumps([[14,140,sp['title'],f'Arizona Top 3 · #{sp["rank"]}'],[1950,2100,sp['ctitle'],sp['csub'],True]],ensure_ascii=False).replace('true','true')+';'+s[j:]
R("START &amp; 🏁 FINISH · Great Escape'","START &amp; 🏁 FINISH · "+sp['startname'].replace("'","&#39;")+"'")
i=s.index('const PL=['); j=s.index('];',i)+2
s=s[:i]+'const PL='+json.dumps(sp['pl'],ensure_ascii=False)+';'+s[j:]
R("' of 5.3'",f"' of {sp['miles']}'"); R('const dim=(f>1390&&f<1895)',f'const dim=(f>{sp["dim"]}&&f<1895)')
# map labels: resort name centred under its dot, labels near the east edge read leftward (2026-12-29: Spokane was clipped)
a='`<text class="mpin" data-i="${hi}" x="${hi?x+28:x+18}" y="${y+(hi?12:9)}" text-anchor="start"'
b='`<text class="mpin" data-i="${hi}" x="${hi?(sd==\'L\'?x-28:x):(x>420||sd==\'L\'?x-18:x+18)}" y="${y+(hi?(sd==\'L\'?12:52):9)}" text-anchor="${hi?(sd==\'L\'?\'end\':\'middle\'):(x>420||sd==\'L\'?\'end\':\'start\')}"'
assert a in s; s=s.replace(a,b)
c='for(const [n,la,lo,hi] of PL)'; assert c in s; s=s.replace(c,'for(const [n,la,lo,hi,sd] of PL)')
open(t+'.html','w').write(s)
for w in ['Schweitzer','Stella','Great Escape','Kaniksu','Sandpoint','IDAHO','_sw']:
    if w in s: print('LEFT',w)
print('ok',t)
