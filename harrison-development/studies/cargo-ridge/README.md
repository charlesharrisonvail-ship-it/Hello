# Cargo Ridge: concept study

Independent Harrison Development concept study. Charles asked for it on 2026-12-08, it was
enlarged the same day, and on 2026-12-10 it was respread and put on the site.

Cargo Ridge is a private mountain neighborhood of nine estate homes built from 40-foot
high-cube shipping containers. Each home has its own wooded homesite of about 10 acres,
and the homes stand roughly 200 m apart. One winding road and long private drives
connect them. There is no perimeter fence; only the arena and the paddock are fenced.
The whole site is about 145 acres (960 x 610 m).

There are three plans:

- Lodge Residence, about 3,900 sq ft
- Ridge Estate, about 5,100 sq ft
- Pinnacle, about 6,400 sq ft

A commons by the gate holds the stables (with an arena and paddock), a club, the Ridge
House restaurant, a sled hill and a skating pond. The study uses 136 containers in all.

Charles's rule for this study (2026-12-10): it must read as a mountain neighborhood,
not a town. Homes stay far apart in the trees, with no ring road, no street lights and
no perimeter fence.

## Files

- `index.html`: the finished single-file page. It holds the interactive three.js model,
  the brief, six concept renderings, the materials and the mountain-readiness notes.
  It is published at https://harrisondev.org/studies/cargo-ridge/ (`deploy/deploy.sh`
  copies it).
- `src/`:
  - `main.js`: the 3D scene
  - `template.html`: the page and its copy
  - `build.py`: inlines the fonts, the logo, the photos and the bundled script
  - `photos/`: the renderings at 1200 px
- The site's study card uses `assets/concepts/cargo-ridge-*-{720,1376}.webp`.

## Renderings

The renderings are AI concept art and are labeled that way everywhere. They were made
by rendering frames from the 3D model and running each one through HeyGen
`create_image` (nano-banana-2.1) with a photoreal prompt. That took six images at 2
credits each, 12 credits in all, on 2026-12-10. They carry no watermark.

## Rebuild

1. In a folder, run `npm i three@0.170.0 esbuild@0.24.0`.
2. Bundle the scene:
   `npx esbuild src/main.js --bundle --minify --format=iife --legal-comments=none --outfile=src/app.js`
3. From `src/`, run `python3 build.py ../index.html`, then delete `app.js`.

This is a concept only. It is not a design, survey, engineering, construction document
or offering, and no real parcel is shown.
