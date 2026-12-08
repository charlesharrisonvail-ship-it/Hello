# Cargo Ridge: concept study

Independent Harrison Development concept study (2026-12-08): a high-end mountain
neighborhood built from 40-foot high-cube shipping containers. 13 homes in three
plans (Bunk, Lookout, Summit) around a shared lodge; 54 containers in all.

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
