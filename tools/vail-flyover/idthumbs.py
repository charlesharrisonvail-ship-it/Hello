import json,subprocess,sys,os
S='/tmp/claude-0/s/406922691083/scratchpad'
INFO={'sv':('Sun Valley, Idaho','Idaho Top 5 · #1: Bald Mountain','▶ Lookout Express to 9,029 feet · 7.3 miles','N'),
'sw':('Schweitzer, Idaho','Idaho Top 5 · #2: front side and Outback','▶ Great Escape to 6,384 feet · 5.3 miles','E'),
'bg':('Bogus Basin, Idaho','Idaho Top 5 · #3: just above Boise','▶ Superior Express to 7,470 feet · 4.2 miles','E'),
'tm':('Tamarack, Idaho','Idaho Top 5 · #4: above Lake Cascade','▶ Summit Express to 7,641 feet · 8.1 miles','S'),
'br':('Brundage, Idaho','Idaho Top 5 · #5: above McCall','▶ Centennial to 7,516 feet · 4.0 miles','S')}
for t in sys.argv[1:]:
    T,sub,badge,side=INFO[t]; os.chdir(f'{S}/{t}')
    s=open(f'{S}/jh/mkthumb_jh.py').read().replace('ski/jh.html',f'ski/{t}.html').replace('ski/thumb_jh.html',f'ski/thumb_{t}.html')
    s=s.replace('<h1>Jackson Hole, Wyoming</h1><h2>Wyoming Top 5 · #1: the Tram and Sublette</h2>',f'<h1>{T}</h1><h2>{sub}</h2>').replace('▶ Tram to 10,399 feet · 8.6 miles',badge)
    s=s.replace('font:800 28px Inter;padding:12px 24px','font:800 23px Inter;padding:10px 20px'); open(f'mkthumb_{t}.py','w').write(s); subprocess.run(['python3',f'mkthumb_{t}.py'],check=True)
    R=json.load(open(f'ski/route_{t}.json')); P=[p for g in R for p in g['pts']]
    xs=[p[0] for p in P]; ys=[p[1] for p in P]; z=sum(p[2] for p in P)/len(P)
    cx,cy=(min(xs)+max(xs))/2,(min(ys)+max(ys))/2; span=max(max(xs)-min(xs),max(ys)-min(ys)); d=1.15*span
    h=1.25*d; cam={'S':[cx,cy-d,z+h],'E':[cx+d,cy,z+h],'N':[cx+0.35*d,cy+d,z+h]}[side]
    html=open(f'{t}.html').read(); i=html.index('const LB=['); LB=eval(html[i+9:html.index(';',i)].replace('true','True'))
    v=json.dumps([[cam,[cx,cy,z+{'sw':750,'sv':450}.get(t,250)],99999,[] if t in ('sv','br') else [l[0] for l in LB][1:2] if t in ('sw','bg') else [l[0] for l in LB][:1]]])
    subprocess.run(['node','thumbr2.js',v,'tk1'],cwd='ski',env=dict(os.environ,SCENE=f'thumb_{t}.html'),check=True,stdout=subprocess.DEVNULL)
    print(t,'ok',flush=True)
