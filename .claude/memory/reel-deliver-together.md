---
name: reel-deliver-together
description: How to hand Charles a finished reel or answer "#N social" - video, thumbnail and caption always together in one delivery
---

Charles, 2026-12-20: "#4 social please everything is supposed to be together!"

When a reel is finished, or when he asks for "#N social" / "social" for a reel, send it as one
package: the video and the Lofty thumbnail in a single SendUserFile call, with the full caption
(text, signature, hashtags) in that call's caption field, and the same caption pasted in the
reply. Never send the caption alone and point to file paths, and never send the files without
the caption.
