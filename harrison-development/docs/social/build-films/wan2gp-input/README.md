# Wan2GP cinematic pass: Build Studio "Dirt to door"

> **Dropped by Charles, 2026-12-06. Do not use or suggest Wan2GP.**

Free and local on Charles's laptop. Nothing here is paid. The laptop install is
covered in `tools/open-generative-ai/WAN2GP-AMD.md`, so do steps 1 to 6 there
first. Its one-minute GPU test tells you whether the Radeon 860M will run this
at all. **Status:** untested on the 860M.

Sample home, original concept · © Harrison Development.

## The files

| File | What it is |
|---|---|
| `dirt-to-door-480p.mp4` | 5 seconds, 832×480, 16 fps: the Eagle River house goes from dirt to finished landscape. It is a clean Build Studio render with no watermark. |
| `start-still.png` | First frame: dirt, survey stakes, house framed in. |
| `end-still.png` | Last frame: finished, planted, evening light. |

832×480 at 16 fps is Wan's native 480p size, so Wan2GP needs no resizing.

## Path A (better): video to video

This keeps the house and the camera move exactly as built, and makes it look real.

1. In Wan2GP, pick the **Wan2.1 VACE 1.3B** model, the smallest one.
2. Under **Control Video**, load `dirt-to-door-480p.mp4`. For the control type,
   pick **Depth** (or **Canny**, if Depth is missing). Depth keeps the shape and
   lets the textures change.
3. Under **Reference image**, optionally load `end-still.png`.
4. Use these settings:
   - resolution 832×480
   - 81 frames
   - 20 steps
   - guidance 5
   - lowest-memory profile
5. Paste the prompt below and generate.

## Path B (lighter): image to video

Use this if Path A runs out of memory. Pick **Wan2.2 TI2V 5B** at 480p. Set
`end-still.png` as the start image and generate about 3 seconds (49 frames) with
the same prompt. It films the finished home and does not show the build.

## The prompt

> Render this scene as a cinematic film shot. A mountain modern home in a Vail
> aspen and spruce forest at golden hour. Real cedar siding, stacked stone
> chimney, black standing-seam roof, tall glass glowing warm from inside. Soft
> long shadows, a light alpine haze, aspen leaves moving gently. Slow, steady
> dolly, 35mm lens, shallow depth of field, natural colour, quiet and
> photorealistic.

**Negative prompt:** cartoon, low-poly, plastic, oversaturated, text, logo,
watermark, people, cars, warped geometry, flicker.

## After it renders

- Send Claude the MP4. Claude checks it against the original frame by frame for
  warped walls or windows, then adds the HD mark and the "Sample home · original
  concept" line before anything posts.
- **If it fails:** a crash or a `GPU available: False` means the 860M can't run
  it yet. The same files and prompt will work in Seedance whenever Higgsfield is
  topped up (Seedance 2.5 Flash 480p, 5 seconds, 10 credits). That is Charles's
  call; nothing gets spent without his say.
