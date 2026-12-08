# Cargo Ridge: concept study

Independent Harrison Development concept study (2026-12-08, enlarged the same day at
Charles's request): a 10-acre (260 x 156 m), ranch-fenced mountain estate built from
40-foot high-cube shipping containers. Nine estate homes in three plans (Lodge
Residence ~3,900 sq ft, Ridge Estate ~5,100, Pinnacle ~6,400), plus stables with an
arena and paddock, a club (gym, indoor and outdoor pools, spa), the Ridge House
restaurant, a sled hill with warming hut, a skating pond and a gatehouse. 136
containers in all.

- `index.html`: the finished single-file page (interactive three.js model, brief,
  materials, mountain-readiness notes). Open it in any browser.
- `src/`: `main.js` (the 3D scene), `template.html` (page and copy), `build.py`
  (inlines fonts, logo and the bundled script).

Rebuild: in a folder with `npm i three@0.170.0 esbuild@0.24.0`, copy `src/*` in, run
`npx esbuild main.js --bundle --minify --format=iife --legal-comments=none --outfile=app.js`,
then `python3 build.py index.html`.

Not on harrisondev.org: this folder sits outside what `deploy/publish-to-aire.sh`
copies. Adding it to the site is Charles's call. Concept only: not a design,
survey, engineering, construction document or offering. No real parcel is shown.
