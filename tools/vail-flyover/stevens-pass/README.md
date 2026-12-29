# Stevens Pass, Washington Top 5 #2

70 s reel, 1080×1920. Output: `../output/stevens-pass-winter.mp4`, thumbnail `../output/stevens-pass-thumbnail.jpg`.

- Route (passes `downhill_check.py`): Kehr's Chair and Double Diamond to 5,587 ft → Southdivide, Aquarius Face, Aquarius and Lower Aquarius into Mill Valley → Jupiter Express to 5,187 ft → Skid Road and Promenade home. 3.9 mi (6.33 km).
- UTM zone 10 (EPSG 26910), origin 641152,5287543. OpenSkiMap area `Stevens Pass`, USGS 3DEP elevations.
- First built under scratch tag `sp`, which still held Sandia Peak's downloads, so it got the wrong terrain; rebuilt as `sx`. `../newreel.py` now refuses a work folder that already has downloads.
- The apostrophe in "Kehr's" broke the START pin string and hung the scene; `../portwa.py` now escapes it.
- Village skip box from `../tightbox.py`: (1214,1703,2811,2652). Village texture blended with `../fixv.py`.
- Map card: Stevens Pass, Seattle, Spokane, Yakima. Pin: Stevens Pass, Washington. Subtitle: Cascade Range.
- Thumbnail: `../wathumbs.py sx`.
