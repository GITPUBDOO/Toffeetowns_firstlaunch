# ============================================================
# TOFFEETOWNS · scripts/blender_caramel_cottage.py
# Modular Blender 5.3.1 Diorama Generator for "My Hometown Home"!
# Supports 3 towns × 3 tiers = 9 matching turntable WebPs:
#   blender.exe --background --python scripts/blender_caramel_cottage.py -- --town caramel-cove --tier basic
# ============================================================
import bpy
import math
import os
import sys
from mathutils import Vector

# Parse CLI args after "--"
args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
TOWN = "caramel-cove"
TIER = "basic"
for i, a in enumerate(args):
    if a == "--town" and i + 1 < len(args):
        TOWN = args[i + 1]
    if a == "--tier" and i + 1 < len(args):
        TIER = args[i + 1]

OUT_DIR = rf"c:\Yogesh Universe\Greenlight\public\images\homes\frames_{TOWN}_{TIER}"
os.makedirs(OUT_DIR, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in [i.identifier for i in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items] else 'BLENDER_EEVEE'
scene.render.resolution_x = 460
scene.render.resolution_y = 460
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.frame_start = 1
scene.frame_end = 28
scene.render.fps = 20

# Warm sunlit world (0.58 keeps crisp Pixar contrast!)
world = bpy.data.worlds.new("DioramaWorld")
scene.world = world
try:
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs[0].default_value = (1.0, 0.94, 0.84, 1.0)
        bg.inputs[1].default_value = 0.58
except Exception:
    pass

try:
    scene.view_settings.view_transform = 'AgX'
except Exception:
    pass
scene.view_settings.exposure = 0.12

def mat(name, color, rough=0.65, metallic=0.0, emission=None, emission_strength=0.0, alpha=1.0):
    m = bpy.data.materials.new(name)
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metallic
    if emission is not None:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    if alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
    return m

# Town palettes
earth_col = (0.42, 0.28, 0.17) if TOWN == "caramel-cove" else (0.64, 0.36, 0.21) if TOWN == "cocoa-canyon" else (0.36, 0.44, 0.24)
grass_col = (0.34, 0.54, 0.24) if TOWN != "cocoa-canyon" else (0.46, 0.56, 0.26)
accent_col = (0.12, 0.58, 0.62) if TOWN == "caramel-cove" else (0.82, 0.48, 0.16) if TOWN == "cocoa-canyon" else (0.20, 0.44, 0.82)

m_earth = mat("Earth", earth_col, rough=0.9)
m_stone = mat("Stone", (0.68, 0.65, 0.58), rough=0.82)
m_grass = mat("Grass", grass_col, rough=0.88)
m_water = mat("Water", (0.14, 0.64, 0.68), rough=0.08, alpha=0.72)
m_plaster = mat("Plaster", (0.94, 0.88, 0.74), rough=0.78)
m_wood = mat("Wood", (0.38, 0.24, 0.14), rough=0.72)
m_roof = mat("Roof", (0.68, 0.32, 0.18), rough=0.66)
m_brass = mat("Brass", (0.88, 0.68, 0.24), rough=0.22, metallic=0.92)
m_copper = mat("Copper", (0.18, 0.56, 0.50), rough=0.35, metallic=0.72)
m_glow = mat("WarmGlow", (1.0, 0.84, 0.42), rough=0.2, emission=(1.0, 0.78, 0.28), emission_strength=5.5)
m_accent = mat("Accent", accent_col, rough=0.55)
m_flower_r = mat("FlowerR", (0.92, 0.32, 0.36), rough=0.6)
m_flower_y = mat("FlowerY", (0.98, 0.82, 0.22), rough=0.6)

pivot = bpy.data.objects.new("DioramaPivot", None)
scene.collection.objects.link(pivot)

def add_box(name, size, loc, material, bevel=0.03, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel > 0:
        b = o.modifiers.new("Bevel", 'BEVEL')
        b.width = bevel
        b.segments = 2
    o.data.materials.append(material)
    o.parent = pivot
    return o

def add_cyl(name, rad, depth, loc, material, verts=28, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=rad, depth=depth, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    bpy.ops.object.shade_smooth()
    o.data.materials.append(material)
    o.parent = pivot
    return o

# 1. Floating Island Base (earth slab + grass cap + stone edge)
add_box("IslandEarth", (2.8, 2.35, 0.48), (0, 0, -0.34), m_earth, bevel=0.18)
add_box("IslandRock", (2.3, 1.9, 0.32), (0, 0, -0.68), m_earth, bevel=0.16)
add_box("GrassCap", (2.68, 2.24, 0.14), (0, 0.02, -0.06), m_grass, bevel=0.06)

# Caramel Cove translucent teal canal strip on the front edge
if TOWN == "caramel-cove":
    add_box("CanalWater", (2.52, 0.62, 0.16), (0, -0.82, -0.10), m_water, bevel=0.04)
    add_box("QuayEdge", (2.52, 0.22, 0.14), (0, -0.44, 0.04), m_stone, bevel=0.03)
    # Mooring timber posts
    for px in (-0.98, 0.22):
        add_cyl(f"MooringPost_{px}", 0.06, 0.46, (px, -0.96, 0.08), m_wood, verts=12)
else:
    add_box("FrontPath", (0.72, 0.90, 0.06), (0.05, -0.58, 0.02), m_stone, bevel=0.02)

# 2. Cottage Body + Stone Foundation
body_h = 0.92 if TIER == "basic" else 1.48 if TIER == "medium" else 1.62
add_box("Foundation", (1.42, 1.12, 0.16), (0.28, 0.26, 0.08), m_stone, bevel=0.03)
add_box("Walls", (1.34, 1.04, body_h), (0.28, 0.26, 0.16 + body_h / 2), m_plaster, bevel=0.04)

# Corner timber beams
for dx in (-0.67, 0.67):
    for dy in (-0.52, 0.52):
        add_box("Timber", (0.09, 0.09, body_h + 0.02), (0.28 + dx, 0.26 + dy, 0.16 + body_h / 2), m_wood, bevel=0.01)

# Pitched terracotta roof (two crisp sloped slabs)
roof_z = 0.16 + body_h + 0.34
for side in (-1, 1):
    add_box(f"Roof_{side}", (1.62, 0.88, 0.12), (0.28, 0.26 + side * 0.36, roof_z), m_roof, bevel=0.025, rot=(math.radians(-side * 38), 0, 0))
add_box("RoofRidge", (1.66, 0.14, 0.12), (0.28, 0.26, roof_z + 0.27), m_wood, bevel=0.02)

# Stone chimney
add_box("Chimney", (0.24, 0.24, 0.72), (0.74, 0.44, roof_z + 0.22), m_stone, bevel=0.025)
add_box("ChimneyCap", (0.30, 0.30, 0.08), (0.74, 0.44, roof_z + 0.60), m_stone, bevel=0.02)

# Cozy front door + glowing porch bulb + tiny wooden flower box
add_box("Door", (0.34, 0.08, 0.56), (0.12, -0.26, 0.44), m_wood, bevel=0.02)
add_box("PorchAwning", (0.58, 0.42, 0.08), (0.12, -0.44, 0.82), m_roof, bevel=0.02, rot=(math.radians(22), 0, 0))
for px in (-0.12, 0.36):
    add_cyl(f"PorchPost_{px}", 0.032, 0.64, (px, -0.58, 0.46), m_wood, verts=10)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.06, location=(0.12, -0.42, 0.72))
porch_bulb = bpy.context.active_object
porch_bulb.data.materials.append(m_glow)
porch_bulb.parent = pivot

# Glowing warm windows (front + side)
add_box("WinFront", (0.30, 0.07, 0.28), (0.64, -0.26, 0.58), m_glow, bevel=0.01)
add_box("WinFrontFrame", (0.36, 0.05, 0.34), (0.64, -0.25, 0.58), m_wood, bevel=0.01)
add_box("FlowerBox", (0.38, 0.14, 0.10), (0.64, -0.34, 0.40), m_wood, bevel=0.015)
for i, fx in enumerate((0.54, 0.64, 0.74)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.05, location=(fx, -0.36, 0.47))
    fl = bpy.context.active_object
    fl.data.materials.append(m_flower_r if i % 2 == 0 else m_flower_y)
    fl.parent = pivot

add_box("WinSide", (0.07, 0.30, 0.28), (0.96, 0.26, 0.58), m_glow, bevel=0.01)
add_box("WinSideFrame", (0.05, 0.36, 0.34), (0.95, 0.26, 0.58), m_wood, bevel=0.01)

# Tiny oak barrel by side wall
add_cyl("Barrel", 0.13, 0.26, (0.98, -0.10, 0.16), m_wood, verts=16)

# 3. Signature Town Hero Prop on Left Corner
if TOWN == "caramel-cove":
    add_cyl("LampPole", 0.032, 0.92, (-0.98, -0.36, 0.52), m_brass, verts=12)
    add_cyl("LampBase", 0.09, 0.14, (-0.98, -0.36, 0.12), m_brass, verts=14)
    add_box("LampHead", (0.17, 0.17, 0.22), (-0.98, -0.36, 1.04), m_glow, bevel=0.03)
    add_cyl("LampCap", 0.13, 0.09, (-0.98, -0.36, 1.20), m_brass, verts=8)
elif TOWN == "cocoa-canyon":
    add_cyl("PineTrunk", 0.06, 0.44, (-0.98, -0.32, 0.24), m_wood, verts=10)
    for k, (rz, rr, rh) in enumerate(((0.56, 0.34, 0.42), (0.86, 0.26, 0.36), (1.10, 0.18, 0.28))):
        bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=rr, depth=rh, location=(-0.98, -0.32, rz))
        co = bpy.context.active_object
        co.data.materials.append(m_grass)
        co.parent = pivot
else:
    add_cyl("TreeTrunk", 0.07, 0.56, (-0.98, -0.32, 0.30), m_wood, verts=10)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.34, location=(-0.98, -0.32, 0.78))
    can = bpy.context.active_object
    can.data.materials.append(m_grass)
    can.parent = pivot

# 4. Tier Upgrades (Medium / Advanced)
if TIER in ("medium", "advanced"):
    add_box("AwningStripe", (1.36, 0.34, 0.08), (0.28, -0.36, 1.08), m_accent, bevel=0.02, rot=(math.radians(24), 0, 0))
    add_box("UpperWin", (0.28, 0.07, 0.28), (0.28, -0.26, 1.38), m_glow, bevel=0.01)

if TIER == "advanced":
    add_cyl("Turret", 0.34, 1.85, (-0.42, 0.44, 1.00), m_plaster, verts=20)
    bpy.ops.mesh.primitive_cone_add(vertices=20, radius1=0.44, depth=0.68, location=(-0.42, 0.44, 2.24))
    sp = bpy.context.active_object
    sp.data.materials.append(m_copper)
    sp.parent = pivot
    add_cyl("VanePole", 0.02, 0.32, (-0.42, 0.44, 2.68), m_brass, verts=8)

# Animate seamless 360° turntable
total_frames = 28
for f in range(1, total_frames + 2):
    t = (f - 1) / float(total_frames)
    pivot.rotation_euler = (0, 0, math.radians(360.0 * t))
    pivot.keyframe_insert(data_path="rotation_euler", frame=f)

# Warm 3-point Pixar lighting
def add_light(name, loc, rot_deg, energy, color, size):
    ld = bpy.data.lights.new(name=name, type='AREA')
    ld.energy = energy
    ld.color = color
    ld.size = size
    obj = bpy.data.objects.new(name, ld)
    obj.location = loc
    obj.rotation_euler = tuple(math.radians(a) for a in rot_deg)
    scene.collection.objects.link(obj)

add_light("KeySun", (4.6, -5.2, 5.4), (48, 0, 42), 460, (1.0, 0.93, 0.78), 3.6)
add_light("CoolFill", (-4.8, -3.5, 3.0), (65, 0, -52), 180, (0.80, 0.90, 1.0), 4.0)
add_light("WarmRim", (0.2, 4.8, 3.6), (122, 0, 180), 240, (1.0, 0.88, 0.64), 3.0)

cam_data = bpy.data.cameras.new("Camera")
cam_data.lens = 44
cam = bpy.data.objects.new("Camera", cam_data)
cam.location = (0, -6.2, 2.75)
cam.rotation_euler = (math.radians(66), 0, 0)
scene.collection.objects.link(cam)
scene.camera = cam

scene.render.filepath = os.path.join(OUT_DIR, "f_")
bpy.ops.render.render(animation=True)
print(f"DONE_DIORAMA: {TOWN}-{TIER} -> {OUT_DIR}")

