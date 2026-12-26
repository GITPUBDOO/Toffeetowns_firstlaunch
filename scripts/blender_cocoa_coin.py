# ============================================================
# TOFFEETOWNS · scripts/blender_cocoa_coin.py  (v4 — Dynamic Embossed!)
# Seamless 36-frame spinning Satin Champagne-Gold Cocoa Coin:
#   - Smooth rounded double-rim (exact Treasury card gold!)
#   - Embossed Cocoa Pod centered on BOTH faces
#   - Raised 3D arc lettering on BOTH faces (readable right-side-up!):
#       Top arc:    TOFFEETOWNS
#       Bottom arc: 1 COCOA
#   - Dynamic eased hero rotation: lingers slightly on BOTH faces so
#     the text & Cocoa Pod gleam clearly, sweeps quickly edge-on,
#     with graceful pitch/roll wobble & vertical bounce!
# ============================================================
import bpy
import math
import os
import shutil

OUT_DIR = r"c:\Yogesh Universe\Greenlight\public\images\brand\coin_frames"
if os.path.isdir(OUT_DIR):
    shutil.rmtree(OUT_DIR)
os.makedirs(OUT_DIR, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

engines = [i.identifier for i in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
scene.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in engines else 'BLENDER_EEVEE'
scene.render.resolution_x = 400
scene.render.resolution_y = 400
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.frame_start = 1
scene.frame_end = 40
scene.render.fps = 24

try:
    scene.view_settings.view_transform = 'AgX'
except Exception:
    pass
try:
    scene.view_settings.look = 'AgX - Punchy'
except Exception:
    pass
scene.view_settings.exposure = 0.08

# Warm cream studio world matching Treasury cards
world = bpy.data.worlds.new("CreamSatinStudio")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes.get("Background")
bg.inputs[0].default_value = (0.98, 0.90, 0.72, 1.0)
bg.inputs[1].default_value = 0.70

def make_satin_gold(name, rgb, rough=0.30, metallic=0.84):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*rgb, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = rough
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = 0.22
        bsdf.inputs["Coat Roughness"].default_value = 0.22
    return mat

mat_rim   = make_satin_gold("SatinRim",   (0.98, 0.81, 0.34), rough=0.25, metallic=0.85)
mat_edge  = make_satin_gold("SatinEdge",  (0.84, 0.62, 0.20), rough=0.30, metallic=0.83)
mat_field = make_satin_gold("SatinField", (0.76, 0.54, 0.16), rough=0.38, metallic=0.76)
mat_pod   = make_satin_gold("SatinPod",   (0.99, 0.84, 0.38), rough=0.23, metallic=0.86)
mat_groov = make_satin_gold("PodGroove",  (0.54, 0.32, 0.08), rough=0.40, metallic=0.74)
mat_text  = make_satin_gold("EmbossedText", (0.30, 0.14, 0.02), rough=0.24, metallic=0.86)

def smooth_obj(obj):
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.shade_smooth()
    obj.select_set(False)

def add_arc_text(text_str, radius, face_side, is_top, size, parent):
    """Place raised 3D letters cleanly along a circular arc inside the coin rim.
    face_side = -1 faces camera (-Y), face_side = +1 faces away (+Y, rotated 180° around Z
    so when the coin flips 180° it reads LEFT-TO-RIGHT right-side-up!).
    """
    n = len(text_str)
    # Angular span sized cleanly for crisp legibility
    step_deg = 13.0 if is_top else 12.4
    start_deg = -step_deg * (n - 1) / 2.0

    # Local container oriented so +Y is outward away from coin center
    face_holder = bpy.data.objects.new(f"ArcHolder_{face_side}_{is_top}", None)
    scene.collection.objects.link(face_holder)
    face_holder.parent = parent
    if face_side == 1:
        # Rotate 180° around Z so back face reads forward after flipping!
        face_holder.rotation_euler = (0, 0, math.radians(180))

    y_pos = -0.118  # Always -Y inside face_holder; flips cleanly for +Y back!

    for i, ch in enumerate(text_str):
        if ch == ' ':
            continue
        ang_deg = start_deg + i * step_deg
        ang = math.radians(ang_deg)

        if is_top:
            # Top arc: angles measured from +Z clockwise
            x = radius * math.sin(ang)
            z = radius * math.cos(ang)
            tilt = -ang  # tangent upright facing outward
        else:
            # Bottom arc: left-to-right across bottom (angles from -Z counter-clockwise)
            x = radius * math.sin(ang)
            z = -radius * math.cos(ang)
            tilt = ang   # right-side-up along bottom smile curve!

        txt_data = bpy.data.curves.new(name=f"Txt_{face_side}_{is_top}_{i}", type='FONT')
        txt_data.body = ch
        txt_data.size = size
        txt_data.extrude = 0.022
        txt_data.bevel_depth = 0.005
        txt_data.bevel_resolution = 2
        txt_data.align_x = 'CENTER'
        txt_data.align_y = 'CENTER'

        txt_obj = bpy.data.objects.new(f"Char_{face_side}_{is_top}_{i}", txt_data)
        scene.collection.objects.link(txt_obj)
        txt_obj.location = (x, y_pos, z)
        # Font lies on XY plane facing +Z -> rotate +90° around X so it faces -Y (camera!)
        txt_obj.rotation_euler = (math.radians(90), -tilt if is_top else -tilt, 0)
        txt_obj.data.materials.append(mat_text)
        txt_obj.parent = face_holder

pivot = bpy.data.objects.new("CoinPivot", None)
scene.collection.objects.link(pivot)

# 1. Thick smooth coin body
bpy.ops.mesh.primitive_cylinder_add(
    vertices=72, radius=1.0, depth=0.21,
    location=(0, 0, 0), rotation=(math.radians(90), 0, 0)
)
core = bpy.context.active_object
bev = core.modifiers.new("Bevel", 'BEVEL')
bev.width = 0.042
bev.segments = 6
smooth_obj(core)
core.data.materials.append(mat_edge)
core.parent = pivot

# 2. Both coin faces (identical embossed Cocoa Pod + TOFFEETOWNS / 1 COCOA!)
for side in (-1, 1):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=64, radius=0.84, depth=0.04,
        location=(0, side * 0.095, 0), rotation=(math.radians(90), 0, 0)
    )
    field = bpy.context.active_object
    smooth_obj(field)
    field.data.materials.append(mat_field)
    field.parent = pivot

    # Smooth thick outer rim
    bpy.ops.mesh.primitive_torus_add(
        major_segments=72, minor_segments=20,
        major_radius=0.915, minor_radius=0.072,
        location=(0, side * 0.102, 0), rotation=(math.radians(90), 0, 0)
    )
    rim = bpy.context.active_object
    smooth_obj(rim)
    rim.data.materials.append(mat_rim)
    rim.parent = pivot

    # Inner double-rim step ring (gives generous band for curved lettering!)
    bpy.ops.mesh.primitive_torus_add(
        major_segments=64, minor_segments=16,
        major_radius=0.56, minor_radius=0.022,
        location=(0, side * 0.118, 0), rotation=(math.radians(90), 0, 0)
    )
    inner_ring = bpy.context.active_object
    smooth_obj(inner_ring)
    inner_ring.data.materials.append(mat_rim)
    inner_ring.parent = pivot

    # Central diagonal Cocoa Pod (sized cleanly inside the lettering ring!)
    emblem = bpy.data.objects.new(f"CocoaEmblem_{side}", None)
    emblem.location = (0, side * 0.116, 0)
    emblem.rotation_euler = (0, math.radians(-24 * side), 0)
    scene.collection.objects.link(emblem)
    emblem.parent = pivot

    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=18, radius=0.35, location=(0, -side * 0.010, 0))
    pod_bg = bpy.context.active_object
    pod_bg.scale = (0.64, 0.14, 1.08)
    smooth_obj(pod_bg)
    pod_bg.data.materials.append(mat_groov)
    pod_bg.parent = emblem

    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=18, radius=0.32, location=(0, side * 0.004, 0))
    pod = bpy.context.active_object
    pod.scale = (0.58, 0.19, 1.02)
    smooth_obj(pod)
    pod.data.materials.append(mat_pod)
    pod.parent = emblem

    for rx, ry, sx, mat in (
        (0.0, 0.056, 0.06, mat_groov),
        (-0.11, 0.045, 0.24, mat_groov),
        (0.11, 0.045, 0.24, mat_groov),
        (0.0, 0.063, 0.16, mat_pod),
    ):
        bpy.ops.mesh.primitive_torus_add(
            major_segments=28, minor_segments=12,
            major_radius=0.275, minor_radius=0.018 if mat == mat_groov else 0.016,
            location=(rx * 0.42, side * ry, 0), rotation=(math.radians(90), 0, 0)
        )
        rib = bpy.context.active_object
        rib.scale = (sx, 1.0, 1.06)
        smooth_obj(rib)
        rib.data.materials.append(mat)
        rib.parent = emblem

    # Raised 3D lettering cleanly between outer rim (0.85) & inner ring (0.56)!
    add_arc_text("TOFFEETOWNS", 0.705, side, True,  0.162, pivot)
    add_arc_text("1 COCOA",     0.705, side, False, 0.176, pivot)

# Dynamic seamless 40-frame hero rotation:
# - Non-linear eased spin: lingers slightly on BOTH front & back so
#   TOFFEETOWNS & 1 COCOA shine clearly, sweeps snappier through edge-on!
# - Multi-axis playful pitch + roll figure-8 tilt so golden glints dance!
# - Gentle floating bounce synced to loop!
N = 40
for f in range(1, N + 2):
    t = (f - 1) / float(N)
    base_ang = 2.0 * math.pi * t
    # Eased twist slows near 0 & pi (front/back) and speeds near pi/2 & 3pi/2 (edge!)
    yaw = base_ang - 0.34 * math.sin(2.0 * base_ang)
    pitch = math.radians(13.0) * math.sin(base_ang + 0.45) + math.radians(4.0)
    roll = math.radians(9.0) * math.sin(2.0 * base_ang)
    bob = 0.085 * math.sin(2.0 * base_ang)

    pivot.rotation_euler = (pitch, roll, yaw)
    pivot.location = (0, 0, bob)
    pivot.keyframe_insert(data_path="rotation_euler", frame=f)
    pivot.keyframe_insert(data_path="location", frame=f)

# Warm sunlit 3-point studio lighting
def add_area(name, loc, rot_deg, energy, color, size):
    ld = bpy.data.lights.new(name=name, type='AREA')
    ld.energy = energy
    ld.color = color
    ld.size = size
    obj = bpy.data.objects.new(name, ld)
    obj.location = loc
    obj.rotation_euler = tuple(math.radians(a) for a in rot_deg)
    scene.collection.objects.link(obj)

add_area("KeySoft",   (2.5, -2.8, 2.6), (54, 0, 40),  215, (1.00, 0.96, 0.85), 2.5)
add_area("FillWarm",  (-2.8, -2.4, 0.6), (84, 0, -48), 105, (1.00, 0.86, 0.60), 3.2)
add_area("BackRim",   (0.0, 2.6, 2.2), (128, 0, 180), 170, (1.00, 0.97, 0.88), 2.2)

cam_data = bpy.data.cameras.new("Camera")
cam_data.lens = 58
cam = bpy.data.objects.new("Camera", cam_data)
cam.location = (0, -4.55, 0.10)
cam.rotation_euler = (math.radians(88.8), 0, 0)
scene.collection.objects.link(cam)
scene.camera = cam

if os.environ.get("TEST_COIN_FACES") == "1":
    scene.frame_set(1)
    scene.render.filepath = r"c:\Yogesh Universe\Greenlight\public\images\brand\coin_test_front.png"
    bpy.ops.render.render(write_still=True)
    scene.frame_set(21)
    scene.render.filepath = r"c:\Yogesh Universe\Greenlight\public\images\brand\coin_test_back.png"
    bpy.ops.render.render(write_still=True)
    print("DONE_TEST_FACES")
else:
    scene.render.filepath = os.path.join(OUT_DIR, "frame_")
    bpy.ops.render.render(animation=True)
    print("DONE_COCOA_COIN_V4_DYNAMIC:", OUT_DIR)
