# Cargo Ridge: concept study

Independent Harrison Development concept study. Charles asked for it on 2026-12-08, it was
enlarged the same day, and on 2026-12-10 it was respread and put on the site.

Cargo Ridge is a private mountain neighborhood of nine modern estate homes built from 40-foot
high-cube shipping containers: stacked boxes, cantilevered on slim black posts, under thin
flat roofs. Each home has its own wooded homesite of about 10 acres,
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

Charles's rule (2026-12-11): MODERN container homes, like the Build Studio "Modern" house
on harrisondev.org. Flat cantilevered roofs and stacked, cantilevered boxes. Never a gable.
The page opens with video, not the low-poly model.

## Files

- `index.html`: the finished page. It opens with the 30-second film (16:9; phones get the
  9:16 reel), then the brief, six concept renderings, the interactive three.js model (it
  loads only when a visitor presses "Load the 3D model"), the materials and the
  mountain-readiness notes. The films are not inlined: they live in
  `assets/concepts/cargo-ridge-{film,reel}.{mp4,webm}` with `-poster.jpg`.
  It is published at https://harrisondev.org/studies/cargo-ridge/ (`deploy/deploy.sh`
  copies it).
- `src/`:
  - `main.js`: the 3D scene
  - `template.html`: the page and its copy
  - `build.py`: inlines the fonts, the logo, the photos and the bundled script
  - `photos/`: the renderings at 1200 px (`model-1200.webp` is the 3D model's cover)
- `reel/`: the Remotion source of the film and reel (`Reel.tsx`) and a draft post caption
- The site's study card uses `assets/concepts/cargo-ridge-*-{720,1376}.webp`.

## Film and reel

`reel/Reel.tsx` is one Remotion 4.0.250 component with two compositions, `CargoRidgeReel`
(1080x1920) and `CargoRidgeFilm` (1920x1080), 30 s at 30 fps. Six photoreal stills with
slow camera moves, masked caption reveals, a neon rule, drifting snow, a light sweep on each
cut, and an end card with the official logo. Music: "Vastness" by Andrew Ev (Mixkit Stock
Music Free License), 2:10 to 2:40, so the groove drops at 0:08; Mixkit whooshes on the cuts.
To render: put the six PNGs, the two fonts, the logo, `vastness.mp3` and the `sfx*.mp3` in
`public/`, then `npx remotion render Reel.tsx CargoRidgeFilm out.mp4` (add
`--browser-executable` if Remotion cannot fetch its own Chrome). The site copies are 1600x900
and 720x1280, H.264 CRF 24 and VP9.

## Renderings

The renderings are AI concept art and are labeled that way everywhere. They were made
by rendering frames from the 3D model and running each one through HeyGen
`create_image` (nano-banana-2.1) with a photoreal prompt. That took six images at 2
credits each, 12 credits in all, on 2026-12-10. They carry no watermark.

Those first six had gabled great rooms. On 2026-12-11 all six were remade as modern
container homes, using the Build Studio cover (`assets/studio/cover.jpg`) as the style
reference and each earlier image as the setting: another 12 credits.

## Rebuild

1. In a folder, run `npm i three@0.170.0 esbuild@0.24.0`.
2. Bundle the scene:
   `npx esbuild src/main.js --bundle --minify --format=iife --legal-comments=none --outfile=src/app.js`
3. From `src/`, run `python3 build.py ../index.html`, then delete `app.js`.

This is a concept only. It is not a design, survey, engineering, construction document
or offering, and no real parcel is shown.
