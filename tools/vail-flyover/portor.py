"""Port the Schweitzer scene to an Oregon reel.
usage: python3 portor.py spec.json  (run in the reel's work dir; writes <tag>.html)
spec: tag, ms, pin, lb [[text,[x,y],[[f0,f1]]],...], st [[f0,f1,html],...], title, sub, rank, ctitle, csub, startname, pl, miles, dim"""
import json,sys
sp=json.load(open(sys.argv[1])); t=sp['tag']
s=open('/tmp/claude-0/s/406922691083/scratchpad/sw/sw.html').read()
def R(a,b):
    global s
    assert a in s,a[:70]; s=s.replace(a,b)
R('_sw','_'+t); R('sw_buildings',t+'_buildings')
R('<div class="mt">IDAHO</div><div class="ms">Selkirk Mountains</div>',f'<div class="mt">OREGON</div><div class="ms">{sp["ms"]}</div>')
R('📍 Sandpoint, Idaho','📍 '+sp['pin'])
i=s.index('const NM=['); j=s.index('];',i)+2
s=s[:i]+'const NM=[[-123.96,46.24],[-123.95,45.9],[-124.05,45.5],[-124.1,44.6],[-124.15,43.7],[-124.4,43.0],[-124.55,42.8],[-124.2,42.0],[-117.03,42.0],[-117.03,43.8],[-116.93,44.1],[-117.2,44.3],[-116.9,44.8],[-116.5,45.5],[-116.9,45.6],[-116.92,46.0],[-118.98,46.0],[-119.6,45.92],[-120.5,45.7],[-121.2,45.6],[-121.9,45.65],[-122.25,45.55],[-122.76,45.65],[-122.8,46.0],[-123.2,46.2],[-123.55,46.26]];'+s[j:]
i=s.index('const k=Math.cos('); j=s.index(';',s.index('mlat=',i))+1
s=s[:i]+'const k=Math.cos(44.1*Math.PI/180),s=Math.min(500/((124.56-116.46)*k),400/(46.27-41.99)),cx=290,cy=330,mlon=-120.51,mlat=44.13;'+s[j:]
i=s.index('const LB=['); j=s.index('\n',i)
s=s[:i]+'const LB='+json.dumps([[a,b,60,c,2] for a,b,c in sp['lb']],ensure_ascii=False)+';'+s[j:]
i=s.index('const ST=['); j=s.index('];',i)+2
s=s[:i]+'const ST='+json.dumps(sp['st'],ensure_ascii=False)+';'+s[j:]
i=s.index('const T=[['); j=s.index('\n',i)
s=s[:i]+'const T='+json.dumps([[14,140,sp['title'],f'Oregon Top 5 · #{sp["rank"]}'],[1950,2100,sp['ctitle'],sp['csub'],True]],ensure_ascii=False).replace('true','true')+';'+s[j:]
R("START &amp; 🏁 FINISH · Great Escape'","START &amp; 🏁 FINISH · "+sp['startname'].replace("'","&#39;")+"'")
i=s.index('const PL=['); j=s.index('];',i)+2
s=s[:i]+'const PL='+json.dumps(sp['pl'],ensure_ascii=False)+';'+s[j:]
R("' of 5.3'",f"' of {sp['miles']}'"); R('const dim=(f>1390&&f<1895)',f'const dim=(f>{sp["dim"]}&&f<1895)')
# map labels: resort name centred under its dot, labels near the east edge read leftward (2026-12-29: Spokane was clipped)
a='`<text class="mpin" data-i="${hi}" x="${hi?x+28:x+18}" y="${y+(hi?12:9)}" text-anchor="start"'
b='`<text class="mpin" data-i="${hi}" x="${hi?(sd==\'L\'?x-28:sd==\'R\'?x+28:sd==\'U\'?Math.max(x,140):x):(x>420||sd==\'L\'?x-18:x+18)}" y="${y+(hi?(sd==\'L\'||sd==\'R\'?12:sd==\'U\'?-30:52):9)}" text-anchor="${hi?(sd==\'L\'?\'end\':sd==\'R\'?\'start\':\'middle\'):(x>420||sd==\'L\'?\'end\':\'start\')}"'
assert a in s; s=s.replace(a,b)
c='for(const [n,la,lo,hi] of PL)'; assert c in s; s=s.replace(c,'for(const [n,la,lo,hi,sd] of PL)')
open(t+'.html','w').write(s)
for w in ['Schweitzer','Stella','Great Escape','Kaniksu','Sandpoint','IDAHO','_sw']:
    if w in s: print('LEFT',w)
print('ok',t)
