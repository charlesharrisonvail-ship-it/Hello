# Silver Larch 3D scenes (render-only)

Fictional HD concept: a made-up town on made-up terrain. Always shown as "Conceptual".

- `scene.js`: terrain, sky, light, roads, forest (uses the studio's photo-spruce)
- `sub.js`: "Larch Loop" subdivision, 14 homesites around a commons and skating pond
- `vil.js`: base village, resort hotel, gondola
- `t2.js` / `t5.js`: scene setups; `film.js`: renders frames; `still.js`: one test still

To render, make a patched copy of `assets/studio/studio.js` named `studio_p.js` that exposes the flora
builder: replace `ue(42);const Se=[]` with `ue(42);window.__FL={H,de,Me,Q,oe,X};const Se=[]`.
`lib2.js` serves that copy instead of the live file; set its `SL` path to this folder.
Example: `node film.js t2.js sub_keys.json 0 295 out_sub`.
