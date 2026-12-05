# Build film prompt: the "watch it get built" method, for Harrison Development

Adapted from a renovation reel Charles saved (avi_vashishta29). That reel tears an
old house down and rebuilds it. This version builds a Colorado mountain home
from an empty staked lot, to match the HD build studio. Rules that carry over
from the site: no people, no signs, no house numbers. Label the finished film
"Conceptual rendering" in the edit.

Cost check (2026-12-05): Seedance 2.5 quotes **35 credits per 5-second take**.
Four takes come to about 140. GPT Image 2.6 stills cost about 0.75 each, so six
come to about 4.5. Total is about **145 credits**. The balance was **3.83**, so
run the free version first.

---

## 1. Free: Open Higgsfield on the laptop (Image Studio → ⚡ Local)

Make the six stills locally. Use the **same seed** for all six and keep the house
description word for word, so it stays the same house. Paste one at a time:

**A, the empty lot**
> Drone view at 45 degrees over an empty mountain lot staked with survey stakes and orange string lines, aspen and spruce trees around it, snow-capped Colorado peaks behind, late morning light, shot on a full-frame digital cinema camera, using a premium modern prime lens at 35mm (natural cinematic perspective), aperture f/8, sharp foreground to background, cinematic lighting, natural color science

**B, the foundation**
> The same drone view, the lot now dug out with a poured concrete foundation and a neat stack of lumber, yard bare dirt, same aspens, spruce and peaks, same camera wording as A

**C, the framing**
> 1.5 metres off the ground in front of the same site, a two-storey timber frame standing on the foundation, roof trusses on, raw studs, yard bare dirt, same camera wording as A

**D, the house closed in**
> The same view as C, the house finished outside: black-framed floor-to-ceiling windows, narrow charcoal vertical wood cladding, a stone chimney, a dark standing-seam metal roof, yard still bare dirt, same camera wording as A

**E, the drive and entry**
> 60 cm above a freshly laid stone-paver driveway leading to the same house, a dark garage door and a timber front door, yard still bare dirt, same camera wording as A

**F, the finished home**
> The same house at golden hour, native grasses, planted aspens, a flagstone path, warm lights on inside, alpenglow on the snow-capped peaks, same camera wording as A

The free app can't animate these on this laptop. That needs Wan2GP on an NVIDIA
or AMD graphics card. Instead, send the six stills to Claude, which can cut them
into a rolling build film for free, with slow camera moves and crossfades in the
HD look.

---

## 2. Paid: Higgsfield (about 145 credits; run only on Charles's "go")

Paste as one prompt:

> STILLS (GPT Image 2.6, high, 2K, 16:9). Make the empty lot first, then each later still with the earlier ones as image_references, so it stays the same lot, trees and peaks.
> A: a drone at 45 degrees over an empty Colorado mountain lot staked with survey stakes and orange string lines, aspens and spruce around it, snow-capped peaks behind.
> B: the same view dug out, with a poured concrete foundation and a stack of lumber.
> C: 1.5 m off the ground in front, a two-storey timber frame with raw studs and roof trusses, yard bare dirt.
> D: the same view as C, finished outside: black-framed floor-to-ceiling glass, narrow charcoal vertical wood cladding, a stone chimney, a dark standing-seam metal roof, with nothing in the air and the yard still bare dirt.
> E: 60 cm over a freshly laid stone-paver driveway to a dark garage door and a timber front door, yard still bare dirt.
> F: the finished house at golden hour, with native grasses, planted aspens, a flagstone path and warm interior lights, alpenglow on the peaks.
> Check that no reference still shows a later stage early: whatever is in a reference ends up in the film. No people, no signs, no house numbers.
>
> FILM (Seedance 2.5, 5 s each, 16:9, sound on: no music, no voices). Write every take as timed beats about a second and a half apart, and list a sound for each.
> Take 1, omni_reference, A to B: the drone pushes in, the string lines snap tight, the ground scoops out in neat layers, the foundation walls rise and set.
> Take 2, video_extension (forward) of take 1, with C as image_references: studs snap in one at a time, the floor decks slide on, the roof trusses drop in a wave ("never large panels or slabs").
> Take 3, video_extension (forward) of take 2, with D as image_references: the windows slam in, the narrow boards click on one at a time, the chimney stones stack up, the roof panels roll down in a wave.
> Take 4, omni_reference with take 3's real last frame as start_image and F as end_image, E as image_references: the drone whips down to the drive, the pavers lay strip by strip, the garage door drops, then it rounds the side as the grasses roll out, the aspens pop up and the lights click on at golden hour.
> Draft all four at 480p and check every join: compare the mean pixel difference of the last and first frames, and scan each take for hard cuts (a one-frame spike in the frame-to-frame difference). Then render each take at full resolution from its draft, the same way.

When it's done, add the "Conceptual rendering" label and the HD end card in the
edit, or send the takes to Claude to finish.

---

## 3. Free Kling: for testing prompts only, not for posting

Kling's free plan gives daily credits (about 66 a day, by third-party counts),
with a Kling watermark, at up to 720p. **Kling's own Terms of Use, section 4.6,
say "without our written permission, you may not use, reproduce, distribute,
and create derivative works of, and make modifications to, the Output for any
commercial purposes."** HD reels and ads are commercial, so use free Kling
clips to test the motion and the prompts, never in posts, ads or on the site.
(Checked https://kling.ai/docs/user-policy on 2026-12-05. Commercial rights come
with Kling's paid plans.)

How to test: in Kling's image-to-video, upload two stills from section 1 as
**start frame** and **end frame**, 5 seconds each, and paste the matching line:

1. A → B: *The drone pushes in slowly; the string lines snap tight, the ground scoops out in neat layers and the concrete foundation walls rise and set. No people, no signs.*
2. B → C: *Studs snap in one at a time, the floor decks slide on, the roof trusses drop in a wave. Never large panels or slabs.*
3. C → D: *The windows slam in, narrow charcoal boards click on one at a time, the chimney stones stack up, the metal roof panels roll down in a wave.*
4. D → F: *The camera glides down and round the side as the grasses roll out, aspens pop up and the lights click on at golden hour.*

What works here carries straight over to Higgsfield (section 2) or to Wan2GP on
the laptop (tools/open-generative-ai/WAN2GP-AMD.md). Wan's open models allow
commercial use.
