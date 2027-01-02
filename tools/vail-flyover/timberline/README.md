# Timberline, Oregon Top 5 #3

70 s reel, 1080×1920. Output: `../output/timberline-winter.mp4`, thumbnail `../output/timberline-thumbnail.jpg`.

- Route (passes `downhill_check.py`): Magic Mile and Palmer to 8,507 ft → Gordo's Mile, Phlox and Walt's Baby down to Jeff Flood → Jeff Flood Express to 6,030 ft → Gordo's Mile home to the Lodge. 6.5 mi (10.5 km).
- UTM zone 10 (EPSG 26910), origin 598712,5018470, base at Timberline Lodge (600805,5020522). OpenSkiMap area `Timberline Lodge Ski Area`, USGS 3DEP elevations.
- Steps are timed to the long legs: [[340,520],[540,1300],[1320,1690],[1710,1830]]. `mktrees.py` here takes `TL=1980`: no 3D trees above 1,980 m, so the Palmer lift line above treeline stays open snow.
- Village texture blended with `fixv.py`. Map card: Timberline, Portland (left label), Eugene, Pendleton. Pin: Government Camp, Oregon.
- Scene: `../portor.py spec.json`. Thumbnail: `../orthumbs.py ort (from the south, Mount Hood behind)`.
