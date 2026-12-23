# Know a JPAR Agent? (EpiVail recruitment reel)

Vertical 1080x1920, 40.5 s, 30 fps, 2026-12-22. One continuous shot: the hook is printed on a sheet
that folds into a paper plane, flies the real Vail valley at dusk through 3D gold gates
($0 join fee, $0 monthly fee, 100% commission kept), lands on a lit runway, and unfolds into the call to action.

- Offer checked 2026-12-22 against joinepique.com/jpar-relief (mcsms.io/1lPEbl redirects there): join fee
  waived, monthly fee and split waived 90 days, license sponsored 90 days. "Transaction fee applies" is from
  Charles's message. Keep the Texas/franchise disclaimer on anything cut from this. Re-check before reposting.
- "Text STOP to opt out" was left out: it belongs on text messages, not a reel.
- Terrain: AWS Terrarium elevation tiles. Runway, lodge, houses and trees are illustrative.
- Music: "The Journey", Mixkit #79 (free licence). SFX: epivail-reel-effects kit plus synthesized paper and wind.
  No paid credits used.

Rebuild (work folder with `data/` brand fonts plus Bebas.ttf, `tex/`, `audio/m79.mp3` and the kit's sfx,
`npm i three@0.170`; Python needs numpy, scipy, pillow): `dem.py` -> `bake.py` -> `node paper.js` ->
`node render.js 0 1215 1 frames` (four batches run in about 5 min) -> `snd.py` -> ffmpeg.

v2 (2026-12-23): Charles: the ending must say join Epique with ME, so nobody else gets credit for his recruits.
The close is now "Join Epique with me": his portrait, 970-904-0600, "name your sponsor: Charles Harrison" and his own
agent-attraction page. The generic joinepique.com and mcsms.io links are out of the video and caption. Epique's join
application asks who influenced the agent to join, and that sponsor can never be changed.
paper.html needs `data/me.jpg` (harrison-development/assets/brand/charles-portrait.jpg).
