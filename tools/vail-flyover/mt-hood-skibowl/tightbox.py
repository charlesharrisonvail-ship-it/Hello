"""Corridor trees with the village skip box fitted to the base village's buildings, so forested slopes inside the
old 850..3350 box do not show a straight edge between corridor forest and sparse village trees.
usage (in a reel's work dir, after mkbld and mkvillage): python3 tightbox.py <tag> [baseE baseN]"""
import json, subprocess, sys, numpy as np
t=sys.argv[1]; bx,by=(float(sys.argv[2]),float(sys.argv[3])) if len(sys.argv)>3 else (2093,2052)
B=json.load(open(f'ski/{t}_buildings.json'))
P=np.array([np.mean(b['r'][0],axis=0) for b in B]) if B else np.zeros((0,2))
near=P[np.hypot(P[:,0]-bx,P[:,1]-by)<900] if len(P) else P
if len(near)<5: box=(bx-300,by-300,bx+300,by+300)
else: (a,b),(c,d)=near.min(0)-150,near.max(0)+150; box=(a,b,c,d)
box=tuple(round(v) for v in box); print('box',box,flush=True)
subprocess.run(['python3','mktrees.py',f'ski/route_{t}.json',f'ski/ftrees_{t}.json',','.join(map(str,box))],check=True)
V=json.load(open(f'ski/vtrees_{t}.json'))
K=[q for q in V if box[0]<q[0]<box[2] and box[1]<q[1]<box[3]]
json.dump(K,open(f'ski/vtrees_{t}.json','w')); print('vtrees',len(V),'->',len(K))
