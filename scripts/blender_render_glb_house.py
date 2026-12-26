# ============================================================
# TOFFEETOWNS · scripts/blender_render_glb_house.py
# Loads an existing .glb 3D house (Wooden_Towerhouse.glb) in
# Blender 5.3.1, normalizes & centers it, adds warm Pixar
# sunlight & gentle rim lighting, and renders a seamless 28-frame
# transparent 360° turntable!
# ============================================================
import bpy
import math
import os
from mathutils import Vector

GLB_PATH = r"C:\Yogesh Universe\TOFFEETOWNS_FUN\dist\Assets\Caramel Cove\Characters\Wooden_Towerhouse.glb"
OUT_DIR = r"c:\Yogesh Universe\Greenlight\public\images\hometown\house_frames"
os.makedirs(OUT_DIR, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# Fast crisp EEVEE with transparent background
scene.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in [i.identifier for i in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items] else 'BLENDER_EEVEE'
scene.render.resolution_x = 480
scene.render.resolution_y = 480
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.frame_start = 1
scene.frame_end = 28
scene.render.fps = 20

# Warm balanced world light (0.55 prevents washout!)
world = bpy.data.worlds.new("HouseSunnyWorld")
scene.world = world
try:
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs[0].default_value = (1.0, 0.94, 0.82, 1.0)
        bg.inputs[1].default_value = 0.60
except Exception:
    pass

try:
    scene.view_settings.view_transform = 'AgX'
except Exception:
    pass
scene.view_settings.exposure = 0.15

# Import the real GLB house
bpy.ops.import_scene.gltf(filepath=GLB_PATH)

meshes = [o for o in scene.objects if o.type == 'MESH']
if not meshes:
    raise RuntimeError("No mesh objects found in GLB!")

# Compute combined world bounding box
mins = Vector((1e9, 1e9, 1e9))
maxs = Vector((-1e9, -1e9, -1e9))
for obj in meshes:
    for corner in obj.bound_box:
        wc = obj.matrix_world @ Vector(corner)
        mins.x = min(mins.x, wc.x)
        mins.y = min(mins.y, wc.y)
        mins.z = min(mins.z, wc.z)
        maxs.x = max(maxs.x, wc.x)
        maxs.y = max(maxs.y, wc.y)
        maxs.z = max(maxs.z, wc.z)

center = (mins + maxs) * 0.5
size = maxs - mins
max_dim = max(size.x, size.y, size.z, 0.001)
scale_factor = 2.6 / max_dim

# Parent root objects to a centered turntable pivot
pivot = bpy.data.objects.new("HousePivot", None)
scene.collection.objects.link(pivot)

roots = [o for o in scene.objects if o.parent is None and o != pivot]
for r in roots:
    r.parent = pivot
    r.location = (r.location - center) * scale_factor
    r.scale = r.scale * scale_factor

# Seamless 360° turntable rotation
total_frames = 28
for f in range(1, total_frames + 2):
    t = (f - 1) / float(total_frames)
    pivot.rotation_euler = (0, 0, math.radians(360.0 * t))
    pivot.keyframe_insert(data_path="rotation_euler", frame=f)

# Warm sunlit 3-point lighting
def add_light(name, loc, rot_deg, energy, color, size):
    ld = bpy.data.lights.new(name=name, type='AREA')
    ld.energy = energy
    ld.color = color
    ld.size = size
    obj = bpy.data.objects.new(name, ld)
    obj.location = loc
    obj.rotation_euler = tuple(math.radians(a) for a in rot_deg)
    scene.collection.objects.link(obj)

add_light("SunKey", (4.5, -5.0, 5.2), (48, 0, 42), 420, (1.0, 0.93, 0.78), 3.6)
add_light("SkyFill", (-4.8, -3.5, 3.0), (65, 0, -52), 160, (0.78, 0.88, 1.0), 4.0)
add_light("WarmRim", (0.0, 4.8, 3.8), (122, 0, 180), 220, (1.0, 0.90, 0.68), 3.0)

# Isometric-style camera framing the whole house cleanly
cam_data = bpy.data.cameras.new("Camera")
cam_data.lens = 46
cam = bpy.data.objects.new("Camera", cam_data)
cam.location = (0, -5.8, 2.35)
cam.rotation_euler = (math.radians(68), 0, 0)
scene.collection.objects.link(cam)
scene.camera = cam

scene.render.filepath = os.path.join(OUT_DIR, "house_")
bpy.ops.render.render(animation=True)
print("DONE_HOUSE_RENDER:", OUT_DIR)

