"""Photoreal Cycles render of the Residence Explorer exterior, from the exported scene.glb.
Usage: python3 render.py <scene.glb> <out.png> <width> <height> <samples> [sun_elevation_deg]"""
import sys, math, time, os
import bpy
SKY=float(os.environ.get("SKY","0.35")); EXPO=float(os.environ.get("EXPO","0.6")); SUNE=float(os.environ.get("SUNE","1.6"))

glb, out, W, H, SPP = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
SUN_EL = float(sys.argv[6]) if len(sys.argv) > 6 else 2.0

bpy.ops.wm.read_factory_settings(use_empty=True)
t0 = time.time()
bpy.ops.import_scene.gltf(filepath=glb)
print("imported in", round(time.time() - t0, 1), "s")
sc = bpy.context.scene

# camera from the export
cams = [o for o in sc.objects if o.type == "CAMERA"]
sc.camera = [c for c in cams if "Hero" in c.name][0] if cams else None
sc.camera.data.lens_unit = "FOV"

# lights: drop three.js hemisphere/directional stand-ins; keep interior point and spot lights at real-world wattage
for o in list(sc.objects):
    if o.type == "LIGHT":
        L = o.data
        if L.type == "SUN":
            bpy.data.objects.remove(o, do_unlink=True)
            continue
        if L.type == "POINT":
            L.energy = 160.0
            L.color = (1.0, 0.74, 0.48)
            L.shadow_soft_size = 0.35
        elif L.type == "SPOT":
            L.energy = 260.0
            L.color = (1.0, 0.82, 0.6)

if os.environ.get("NOLIGHTS"):
    [bpy.data.objects.remove(o, do_unlink=True) for o in list(sc.objects) if o.type=="LIGHT"]
if os.environ.get("NOEMIT"):
    for m in bpy.data.materials:
        if m.node_tree:
            for n in m.node_tree.nodes:
                if n.type=="BSDF_PRINCIPLED": n.inputs["Emission Strength"].default_value=0
# warm glow on emissive fixtures (lamp shades, soffit pucks, step lights, fire)
for m in bpy.data.materials:
    if not m.use_nodes:
        continue
    for n in m.node_tree.nodes:
        if n.type == "BSDF_PRINCIPLED":
            ec = n.inputs["Emission Color"].default_value
            if max(ec[0], ec[1], ec[2]) > 0.5 and n.inputs["Emission Strength"].default_value > 0.5:
                n.inputs["Emission Strength"].default_value = max(6.0, n.inputs["Emission Strength"].default_value * 4)
            # three's 'glass' panes come in as faint alpha; make them true glass in Cycles
            if "glass" in m.name.lower() or (n.inputs["Alpha"].default_value < 0.3 and n.inputs["Roughness"].default_value < 0.1):
                n.inputs["Alpha"].default_value = 1.0
                n.inputs["Transmission Weight"].default_value = 1.0
                n.inputs["Roughness"].default_value = 0.02
                n.inputs["IOR"].default_value = 1.45
                n.inputs["Base Color"].default_value = (0.92, 0.96, 1.0, 1)
                n.inputs["Emission Strength"].default_value = 0.0

# twilight sky (physical sky model), sun just above the ridge
w = bpy.data.worlds.new("Sky"); sc.world = w; w.use_nodes = True
nt = w.node_tree; nt.nodes.clear()
sky = nt.nodes.new("ShaderNodeTexSky")
for t in ("MULTIPLE_SCATTERING", "NISHITA", "HOSEK_WILKIE"):
    try:
        sky.sky_type = t; break
    except Exception:
        pass
try:
    sky.sun_elevation = math.radians(SUN_EL); sky.sun_rotation = math.radians(215); sky.altitude = 2400.0
except Exception:
    pass
bg = nt.nodes.new("ShaderNodeBackground"); bg.inputs["Strength"].default_value = SKY
o = nt.nodes.new("ShaderNodeOutputWorld")
nt.links.new(sky.outputs[0], bg.inputs[0]); nt.links.new(bg.outputs[0], o.inputs[0])
sun = bpy.data.objects.new("Sun", bpy.data.lights.new("Sun", "SUN")); sc.collection.objects.link(sun)
sun.data.energy = SUNE; sun.data.color = (1.0, 0.62, 0.36); sun.data.angle = math.radians(1.5)
sun.rotation_euler = (math.radians(90 - SUN_EL), 0, math.radians(215))

# Cycles, CPU, denoised
sc.render.engine = "CYCLES"
cy = sc.cycles
cy.device = "CPU"; cy.samples = SPP; cy.use_adaptive_sampling = True; cy.adaptive_threshold = 0.02
cy.use_denoising = True
try:
    cy.denoiser = "OPENIMAGEDENOISE"
except Exception:
    pass
cy.max_bounces = 6; cy.diffuse_bounces = 3; cy.glossy_bounces = 3; cy.transmission_bounces = 6; cy.transparent_max_bounces = 16
cy.caustics_reflective = False; cy.caustics_refractive = False; cy.blur_glossy = 1.0
sc.render.resolution_x = W; sc.render.resolution_y = H; sc.render.resolution_percentage = 100
sc.render.threads_mode = "AUTO"
try:
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
except Exception:
    sc.view_settings.view_transform = "Filmic"
sc.view_settings.exposure = EXPO
print("sky type", sky.sky_type)
sc.render.image_settings.file_format = "PNG"
sc.render.filepath = out
if os.environ.get("DEBUG"):
    from collections import Counter
    print("DBG lights", [(o.name,o.data.type,o.data.energy) for o in sc.objects if o.type=="LIGHT"])
    kinds=Counter()
    for m in bpy.data.materials:
        if not m.node_tree: continue
        for n in m.node_tree.nodes:
            kinds[n.type]+=1
            if n.type=="BSDF_PRINCIPLED" and (n.inputs["Emission Strength"].default_value>0 or n.inputs["Emission Strength"].is_linked):
                print("DBG emis", m.name, n.inputs["Emission Strength"].default_value, n.inputs["Emission Color"].is_linked)
    print("DBG node kinds", dict(kinds))
    print("DBG world", sc.world.name, [ (n.type, n.inputs[1].default_value if n.type=="BACKGROUND" else "") for n in sc.world.node_tree.nodes])
    print("DBG view", sc.view_settings.view_transform, sc.view_settings.look, sc.view_settings.exposure, sc.view_settings.gamma)
t1 = time.time()
bpy.ops.render.render(write_still=True)
print("rendered in", round(time.time() - t1, 1), "s ->", out)
