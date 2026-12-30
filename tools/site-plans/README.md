# Site plans and architecture references: setup notes

From Artciulation Studio's "8 sites" reel, sent by Charles on 2026-12-30. The
screenshot shows four of the eight. All four are websites, not programs, so there
is nothing to clone; they open in a browser. For Harrison Development concept work.

| Site | What it gives | Cost and terms |
|---|---|---|
| [cadmapper.com](https://cadmapper.com) | Any site as a layered CAD file, with building heights and topography where the data has them | Free up to 1 km² (about 247 acres) with a free sign-up. Larger areas are paid: skip |
| [divisare.com](https://divisare.com) | Curated architecture photography | Look only. The photos belong to their photographers; never put one in an HD piece. Terms not checked |
| [skalgubbar.se](https://skalgubbar.se) | Cut-out people for renderings | [Arch2O](https://arch2o.com/architecture-scale-figures) reports commercial use is allowed only for populating architecture images, not ads. Read the site's own terms first. They are real people |
| [dimensions.com](https://www.dimensions.com) | Real sizes of furniture, people and rooms | Its [terms](https://dimensions.com/legal) license drawings for **non-commercial** use and say to contact them about commercial use. Read sizes from it; don't paste its drawings into HD work. No bulk downloading |

## The free tool that can be cloned: osm-to-dxf

[April-bear/osm-to-dxf](https://github.com/April-bear/osm-to-dxf) (commit `4cd0983`,
MIT) turns OpenStreetMap data into a layered DXF: buildings, roads, water, land use.
It runs locally with no account or key. Source is not vendored.

In PowerShell, with Git and Python 3.10+:

```powershell
cd $HOME
git clone https://github.com/April-bear/osm-to-dxf
pip install requests ezdxf
```

To use it: on openstreetmap.org, zoom to the site, click **Export**, save the
`.osm` file, then:

```powershell
python osm-to-dxf\osm_to_dxf.py Downloads\map.osm --output site.dxf
```

Tested 2026-12-30 on Vail Village from a downloaded `.osm` file: 753 features,
opened with no file errors. The built-in download (a place name or coordinates
instead of a file) was not proven: the public map servers refused the cloud session.

Limits:

- **Not cropped.** Roads and town boundaries run past the chosen area. The Vail
  test drawing came out about 8 miles wide with the village about 2.5 miles off
  centre. Zoom to the buildings in CAD and trim.
- **Flat.** No building heights and no contours. For a mountain site use CADMAPPER.
- Messages and layer descriptions are in Chinese; layer names are in English.
- Units are metres.
- Credit "© OpenStreetMap contributors" on anything shown.

Neither source is a survey. Never use one for lot lines, setbacks or grading.
