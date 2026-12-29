"""Port the Schweitzer scene to a Washington reel.
usage: python3 portwa.py spec.json  (run in the reel's work dir; writes <tag>.html)
spec: tag, ms, pin, lb [[text,[x,y],[[f0,f1]]],...], st [[f0,f1,html],...], title, sub, rank, ctitle, csub, startname, pl, miles, dim"""
import json,sys
sp=json.load(open(sys.argv[1])); t=sp['tag']
s=open('/tmp/claude-0/s/406922691083/scratchpad/sw/sw.html').read()
def R(a,b):
    global s
    assert a in s,a[:70]; s=s.replace(a,b)
R('_sw','_'+t); R('sw_buildings',t+'_buildings')
R('<div class="mt">IDAHO</div><div class="ms">Selkirk Mountains</div>',f'<div class="mt">WASHINGTON</div><div class="ms">{sp["ms"]}</div>')
R('📍 Sandpoint, Idaho','📍 '+sp['pin'])
i=s.index('const NM=['); j=s.index('];',i)+2
s=s[:i]+'const NM=[[-124.73,48.38],[-123.95,48.17],[-123.24,48.28],[-123.25,48.7],[-123.0,48.83],[-123.32,49.0],[-117.03,49.0],[-117.04,46.43],[-116.92,46.0],[-118.98,46.0],[-119.6,45.92],[-120.5,45.7],[-121.2,45.6],[-121.9,45.65],[-122.25,45.55],[-122.76,45.65],[-122.8,46.0],[-123.2,46.2],[-123.55,46.26],[-124.05,46.27],[-124.08,46.7],[-124.1,47.3],[-124.43,47.8]];'+s[j:]
i=s.index('const k=Math.cos('); j=s.index(';',s.index('mlat=',i))+1
s=s[:i]+'const k=Math.cos(47.3*Math.PI/180),s=Math.min(500/((124.73-116.92)*k),400/(49.0-45.55)),cx=290,cy=330,mlon=-120.825,mlat=47.27;'+s[j:]
i=s.index('const LB=['); j=s.index('\n',i)
s=s[:i]+'const LB='+json.dumps([[a,b,60,c,2] for a,b,c in sp['lb']],ensure_ascii=False)+';'+s[j:]
i=s.index('const ST=['); j=s.index('];',i)+2
s=s[:i]+'const ST='+json.dumps(sp['st'],ensure_ascii=False)+';'+s[j:]
i=s.index('const T=[['); j=s.index('\n',i)
s=s[:i]+'const T='+json.dumps([[14,140,sp['title'],f'Washington Top 5 · #{sp["rank"]}'],[1950,2100,sp['ctitle'],sp['csub'],True]],ensure_ascii=False).replace('true','true')+';'+s[j:]
R("START &amp; 🏁 FINISH · Great Escape'","START &amp; 🏁 FINISH · "+sp['startname'].replace("'","&#39;")+"'")
i=s.index('const PL=['); j=s.index('];',i)+2
s=s[:i]+'const PL='+json.dumps(sp['pl'],ensure_ascii=False)+';'+s[j:]
R("' of 5.3'",f"' of {sp['miles']}'"); R('const dim=(f>1390&&f<1895)',f'const dim=(f>{sp["dim"]}&&f<1895)')
# map labels: resort name centred under its dot, labels near the east edge read leftward (2026-12-29: Spokane was clipped)
a='`<text class="mpin" data-i="${hi}" x="${hi?x+28:x+18}" y="${y+(hi?12:9)}" text-anchor="start"'
b='`<text class="mpin" data-i="${hi}" x="${hi?x:(x>420||sd==\'L\'?x-18:x+18)}" y="${y+(hi?52:9)}" text-anchor="${hi?\'middle\':(x>420||sd==\'L\'?\'end\':\'start\')}"'
assert a in s; s=s.replace(a,b)
c='for(const [n,la,lo,hi] of PL)'; assert c in s; s=s.replace(c,'for(const [n,la,lo,hi,sd] of PL)')
open(t+'.html','w').write(s)
for w in ['Schweitzer','Stella','Great Escape','Kaniksu','Sandpoint','IDAHO','_sw']:
    if w in s: print('LEFT',w)
print('ok',t)
