---
name: utah-top10-list
description: Order of the Utah top-10 ski resort reels (Charles, 2026-12-15); "next on list" in the Utah series means the next one here
---

Utah reels use the standard all-winter `ski-resort-reel` format (not the ghost look), in the order of
PeakRankings' 2026-27 Mountain Score ranking of Utah resorts (https://www.peakrankings.com/rankings, Utah rows):
1. Alta (done 2026-12-15, Collins + Sugarloaf loop in `tools/vail-flyover/alta`) 2. Snowbird (done 2026-12-16, Tram + Mineral Basin loop in `tools/vail-flyover/snowbird`) 3. Snowbasin (done 2026-12-17, Needles + Strawberry gondolas in `tools/vail-flyover/snowbasin`)
4. Deer Valley (done 2026-12-17, Silver Lake + Sterling loop in `tools/vail-flyover/deer-valley`) 5. Park City (done 2026-12-17, Town Lift + Bonanza loop in `tools/vail-flyover/park-city`) 6. Powder Mountain (done 2026-12-17, Paradise + Hidden Lake loop in `tools/vail-flyover/powder-mountain`) 7. Brighton (done 2026-12-17, Great Western + Snake Creek loop in `tools/vail-flyover/brighton`) 8. Solitude (done 2026-12-18, Eagle + Summit loop in `tools/vail-flyover/solitude`) 9. Sundance (done 2026-12-18, Outlaw + Electric Horseman loop in `tools/vail-flyover/sundance`) 10. Brian Head (done 2026-12-18, Giant Steps + Roulette loop in `tools/vail-flyover/brian-head`). Series complete.
Utah is UTM 12N: start each with `EPSG=26912 python3 newreel.py ...`, filter OpenSkiMap to the Wasatch
(`ut_lifts.geojson`/`ut_runs.geojson` in scratch `ski/`), and match run names to the resort's own `skiAreas`
(Alta, Snowbird, Brighton and Solitude share names). On-screen pill and caption signature stay as in the skill.
The Colorado ghost series (`lost-ski-areas-list`) is parked at #10 Saint Mary's Glacier.
