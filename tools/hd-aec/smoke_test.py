import os, tempfile
out = os.path.join(tempfile.gettempdir(), "hd_aec_smoke.ifc")
import ifcopenshell, ifcopenshell.api as api, ifcopenshell.util.element as ue
f = ifcopenshell.file(schema="IFC4")
proj = api.run("root.create_entity", f, ifc_class="IfcProject", name="HD Test Estate")
api.run("unit.assign_unit", f)
ctx = api.run("context.add_context", f, context_type="Model")
body = api.run("context.add_context", f, context_type="Model", context_identifier="Body", target_view="MODEL_VIEW", parent=ctx)
site = api.run("root.create_entity", f, ifc_class="IfcSite", name="Homesite 1")
bldg = api.run("root.create_entity", f, ifc_class="IfcBuilding", name="Estate Home")
st = api.run("root.create_entity", f, ifc_class="IfcBuildingStorey", name="Main Level")
api.run("aggregate.assign_object", f, relating_object=proj, products=[site])
api.run("aggregate.assign_object", f, relating_object=site, products=[bldg])
api.run("aggregate.assign_object", f, relating_object=bldg, products=[st])
w = api.run("root.create_entity", f, ifc_class="IfcWall", name="Great Room Wall")
rep = api.run("geometry.add_wall_representation", f, context=body, length=12, height=6, thickness=0.3)
api.run("geometry.assign_representation", f, product=w, representation=rep)
api.run("spatial.assign_container", f, relating_structure=st, products=[w])
f.write(out)
g = ifcopenshell.open(out)
print("IFC OK:", [ (e.is_a(), e.Name) for e in g.by_type("IfcProduct")])
from ladybug.location import Location
from ladybug.sunpath import Sunpath
sp = Sunpath.from_location(Location("Vail", latitude=39.64, longitude=-106.37, time_zone=-7, elevation=2500))
for m,d in [(12,21),(6,21)]:
    s = sp.calculate_sun(m, d, 12)
    print(f"Ladybug OK: Vail noon sun {m}/{d}: altitude {s.altitude:.1f} deg, azimuth {s.azimuth:.1f}")
import osmnx, momepy
print("OSMnx", osmnx.__version__, "and momepy", momepy.__version__, "import OK")
print("HD AEC smoke test: PASS")
