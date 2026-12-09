# Free local video on Charles's laptop: Wan2GP on the AMD Radeon 860M

> **Dropped by Charles, 2026-12-06. Do not use or suggest Wan2GP.**

This is how Open Generative AI's **Video Studio → ⚡ Local** gets free video on
the laptop: an **AMD Ryzen AI 7 PRO 350** with **Radeon 860M** built-in
graphics. AMD's code for this graphics chip is **gfx1152** (RDNA 3.5).

**Honest status (2026-12-05):** Wan2GP's own AMD guide lists gfx1152 (its
example is the Ryzen AI 7 350), and AMD publishes Windows PyTorch builds for it.
No one has reported running Wan2GP on an 860M yet, and this laptop has not tried
it. Built-in graphics share the laptop's regular memory, so expect it to be
**slow**: short clips at low resolution. Step 5 tells you within a minute whether
it will work at all.

Sources: [Wan2GP AMD guide](https://github.com/deepbeepmeep/Wan2GP/blob/main/docs/AMD-INSTALLATION.md) ·
[AMD ROCm on Radeon and Ryzen](https://rocm.docs.amd.com/projects/radeon-ryzen/en/latest/index.html) ·
[AMD ROCm release notes (860M = gfx1152)](https://rocm.docs.amd.com/en/docs-10.0.0/about/release-notes.html) ·
[known issues](https://github.com/ROCm/TheRock/issues/808)

Everything here is free. Nothing is paid, and no key is needed.

---

## 1. Before you start (one time)

1. **Update the AMD graphics driver** (AMD Software: Adrenalin Edition):
   https://www.amd.com/en/support/download/drivers.html
2. **Install Python 3.12.** It must be 3.12, not 3.13 or newer:
   https://www.python.org/downloads/ (tick "Add python.exe to PATH").
3. **Install Git**: https://git-scm.com/install/windows
4. **Optional, but it helps:** give the graphics more memory. Open **AMD
   Software: Adrenalin Edition → Performance → Tuning → Variable Graphics
   Memory** and pick the largest setting your laptop allows, then restart. If
   you don't see it, skip this step.

No Visual Studio is needed.

## 2. Check the graphics chip

Open **Command Prompt** (Start, type `cmd`) and run:

```
clinfo | findstr gfx
```

It should show **gfx1152**. If it shows a different gfx code, use that code in
step 4 instead of 1152.

## 3. Download Wan2GP and make its own Python space

Run these one at a time. `C:\AI` is just a folder name; any short path works.

```
mkdir C:\AI
```

```
cd C:\AI
```

```
git clone https://github.com/deepbeepmeep/Wan2GP.git
```

```
cd Wan2GP
```

```
py -3.12 -m venv wan2gp-env
```

```
wan2gp-env\Scripts\activate
```

The line should now start with `(wan2gp-env)`.

## 4. Install the AMD graphics build of PyTorch, then Wan2GP's parts

Copy this exactly. It's one long line, and it must say `--index-url`:

```
pip install "torch[device-gfx1152]==2.13.0+rocm10.0.0" "torchvision[device-gfx1152]==0.28.0+rocm10.0.0" torchaudio==2.11.0.2+rocm10.0.0 --index-url https://stable.repo.amd.com/rocm/whl-next/
```

```
pip install -r requirements.txt
```

(The guide prints this command for gfx1201; this is the same command with your
chip's code swapped in, as the guide says to do. If pip says "Could not find a
version", check that Python is 3.12 and that you typed gfx1152.)

**Shortcut:** instead of steps 3 and 4 by hand, after `cd Wan2GP` you can run
`scripts\install.bat`. It detects the AMD chip and sets everything up itself.

## 5. The one-minute test: will it work?

```
python -c "import torch; print('PyTorch:', torch.__version__); print('GPU available:', torch.cuda.is_available()); print('Device:', torch.cuda.get_device_name(0) if torch.cuda.is_available() else 'No GPU')"
```

- **Good:** `PyTorch: 2.13.0+rocm10.0.0` and `GPU available: True`. Go on to step 6.
- **Version doesn't end in +rocm:** the wrong build went in. Repeat step 4.
- **GPU available: False:** update the AMD driver, restart, and try again. If it
  still says False, this chip isn't supported yet. Stop here, and send Claude
  the six free stills instead.

Send Claude a photo of what it printed, either way.

## 6. Start Wan2GP

```
cd C:\AI\Wan2GP
```

```
wan2gp-env\Scripts\activate
```

```
set MIOPEN_FIND_MODE=FAST
```

```
python wgp.py
```

It opens in the browser. Model files download on first use and are large.

**Settings for built-in graphics:**
- Close Chrome tabs, Discord and other heavy apps first.
- In the configuration menu, pick the **lowest-memory profile**.
- Start with the **smallest Wan text-to-video model** (the 1.3B), at **480p**
  and **a few seconds**. Once that works, try image-to-video from the free
  stills (still A as the start image, B as the end), which is heavier.

## 7. Connect it to Open Generative AI

In Open Generative AI: **Settings → Local Models → Wan2GP**, point it at
`C:\AI\Wan2GP`, click **Save**, then **Check**. Switch **Video Studio** to
**⚡ Local**. (Wan2GP's guide doesn't cover this step; it comes from Open
Generative AI's notes in this folder's README.)

Use the build-film prompts in
`harrison-development/docs/social/build-films/higgsfield-prompt.md`, one stage
at a time: short clips, each starting where the last one ended.

## 8. First real job: the Build Studio cinematic pass

The clip, the stills, the settings and the prompt are in
`harrison-development/docs/social/build-films/wan2gp-input/`. Start with its Path A.
