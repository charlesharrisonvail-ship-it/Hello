# Breckenridge Peak 9 winter flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/breckenridge-peak9-winter.mp4`, Lofty thumbnail
`../output/breckenridge-peak9-thumbnail.jpg`, caption in `caption.md`. A separate post from the earlier
`../breckenridge/` reel (Main Street to Peak 8 on Four O'Clock, 45 s).

Route (5.5 mi, all real lifts and runs from OpenSkiMap):
1. START at the base of Peak 9: QuickSilver SuperChair
2. Ski Eldorado over to Mercury SuperChair
3. Mercury SuperChair up to 11,506 ft (USGS 3DEP at the top station; not the Peak 9 summit, so it is never called that)
4. Ski Cashier and Silverthorne home to the FINISH at the base of Peak 9

Built from the Winter Park / corrected Steamboat pipeline. Scene metres from UTM 13N (407777, 4368006), chosen so the
QuickSilver base sits at the shared scene point (2093, 2052) and the grid code carries over. Thresholds in `prep_bk.py`:
built-up below 3,050 m, treeline 3,560 m.

The route runs straight up the mountain from town, so lift and ski lines lie side by side. The opening and closing
shots look along the route from high behind town (camera 8,200 m) so the loop runs up the vertical frame and the lines
separate; the thumbnail looks from the north so it lies diagonally across the wide frame.

The NAIP image server timed out on big tiles that day; `fetch_split.py <tile names>` fetches a tile as four quarter
requests and stitches it.
