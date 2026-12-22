"""Optional Blender 5.1 studio render. Start a fresh background process on macOS.

blender -b --factory-startup -P scripts/render-deck.py -- 1800 12
blender -b --factory-startup -P scripts/render-deck.py -- 1800 12 pressed
The final PROJECTION line reports overlay coordinates in the site's 1000 x 860 space.
"""
import bpy
import sys
import json
import os
import math
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from math import pi, cos, sin
root = os.getcwd()
args = sys.argv[sys.argv.index('--') + 1:]
res = int(args[0])
samples = int(args[1])
if not bpy.app.background:
    raise RuntimeError("Use a dedicated background Blender process")
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
S.render.engine = 'CYCLES'
S.cycles.samples = samples
S.cycles.max_bounces = 5
S.cycles.use_denoising = True
S.render.resolution_x = res
S.render.resolution_y = round(res * 0.86)
S.render.film_transparent = True
S.render.image_settings.file_format = 'PNG'
S.view_settings.view_transform = 'AgX'
S.view_settings.look = 'AgX - Medium High Contrast'
W = bpy.data.worlds.new('studio')
S.world = W
W.use_nodes = True
W.node_tree.nodes['Background'].inputs[0].default_value = (0.68, 0.73, 0.8, 1)
W.node_tree.nodes['Background'].inputs[1].default_value = 0.42

def mat(name, c, metal=0, rough=0.4, bump=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    tree = m.node_tree
    b = tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = (*c, 1)
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rough
    if bump:
        n = tree.nodes.new('ShaderNodeTexNoise')
        n.inputs['Scale'].default_value = 720
        p = tree.nodes.new('ShaderNodeBump')
        p.inputs['Strength'].default_value = bump
        p.inputs['Distance'].default_value = 0.006
        tree.links.new(n.outputs['Fac'], p.inputs['Height'])
        tree.links.new(p.outputs['Normal'], b.inputs['Normal'])
    return m
shell = mat('ceramic', (0.655, 0.657, 0.624), 0.23, 0.36, 0.21)
edge = mat('aluminium', (0.36, 0.369, 0.376), 0.78, 0.28, 0.2)
gun = mat('graphite', (0.057, 0.063, 0.067), 0.7, 0.39, 0.11)
dark = mat('soft black', (0.016, 0.019, 0.021), 0.12, 0.39, 0.18)
black = mat('shadow', (0.003, 0.004, 0.005), 0, 0.68)
glass = mat('screen', (0.009, 0.013, 0.014), 0.38, 0.16)
ivory = mat('keycaps', (0.825, 0.814, 0.77), 0.04, 0.34, 0.31)
ash = mat('concrete', (0.342, 0.355, 0.367), 0.08, 0.36, 0.24)
orange = mat('orange', (1, 0.057, 0.0005), 0.03, 0.31, 0.18)
paper = mat('silkscreen', (0.9, 0.89, 0.84), 0, 0.5)
nickel = mat('steel', (0.55, 0.56, 0.57), 0.89, 0.26)

def finish(obj, m, b=0):
    obj.data.materials.append(m)
    if b:
        be = obj.modifiers.new('edge', 'BEVEL')
        be.width = b
        be.segments = 6
        be.harden_normals = True
        be.limit_method = 'ANGLE'
        no = obj.modifiers.new('normals', 'WEIGHTED_NORMAL')
        no.keep_sharp = True
    return obj

def box(name, x, y, z, w, h, d, r, m, b=0, scale=1):
    r = min(r, w * 0.48, h * 0.48)
    N = 10
    v = []
    F = []
    for f in [-1, 1]:
        for (i, (ux, uy)) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]):
            for j in range(N + 1):
                a = pi * (i + j / N) / 2
                v.append(((1 if f == -1 else scale) * (ux * (w * 0.5 - r) + r * cos(a)), (1 if f == -1 else scale) * (uy * (h * 0.5 - r) + r * sin(a)), d * 0.5 * f))
    n = len(v) // 2
    F = [tuple(reversed(range(n))), tuple(range(n, n * 2))] + [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(v, [], F)
    me.update()
    obj = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(obj)
    obj.location = (x, y, z)
    for p in me.polygons[2:]:
        p.use_smooth = True
    return finish(obj, m, b)

def cyl(x, y, z, r, h, m, b=0.008, n=96):
    bpy.ops.mesh.primitive_cylinder_add(vertices=n, radius=r, depth=h, location=(x, y, z))
    obj = bpy.context.object
    for p in obj.data.polygons:
        p.use_smooth = abs(p.normal.z) < 0.1
    return finish(obj, m, b)

def line(coords, w, m, loop=False):
    cu = bpy.data.curves.new('ink', 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = w
    cu.bevel_resolution = 3
    cu.use_fill_caps = True
    sp = cu.splines.new('POLY')
    sp.points.add(len(coords) - 1)
    for (a, xyz) in zip(sp.points, coords):
        a.co = (*xyz, 1)
    sp.use_cyclic_u = loop
    o = bpy.data.objects.new('ink', cu)
    bpy.context.collection.objects.link(o)
    cu.materials.append(m)
mono = bpy.data.fonts.load('/System/Library/Fonts/Supplemental/Courier New Bold.ttf')
bold = bpy.data.fonts.load('/System/Library/Fonts/Supplemental/Arial Bold.ttf')

def label(s, x, y, z, size, m=dark, font=mono, align='CENTER'):
    cu = bpy.data.curves.new(s, 'FONT')
    cu.body = s
    cu.align_x = align
    cu.align_y = 'CENTER'
    cu.font = font
    cu.size = size
    ob = bpy.data.objects.new('print', cu)
    bpy.context.collection.objects.link(ob)
    ob.location = (x, y, z)
    cu.materials.append(m)

def screw(x, y, z):
    cyl(x, y, z, 0.095, 0.012, black, 0.004)
    cyl(x, y, z + 0.01, 0.081, 0.018, nickel, 0.009)
    cyl(x, y, z + 0.02, 0.039, 0.006, dark, 0.002, 6)
box('foot', 0, 0, -0.45, 7.72, 5.69, 0.23, 0.57, dark, 0.08)
box('base', 0, 0, -0.14, 7.99, 5.98, 0.52, 0.62, gun, 0.12)
box('seam', 0, 0, 0.119, 7.97, 5.97, 0.09, 0.61, black, 0.027)
box('deck', 0, 0, 0.439, 8, 6, 0.61, 0.64, shell, 0.15)
Z = 0.745
for x in [-3.54, 3.54]:
    for y in [-2.56, 2.56]:
        screw(x, y, Z)
for i in range(18):
    box('port', -1.8 + i * 0.159, -3.002, 0.414, 0.074, 0.009, 0.196, 0.004, gun, 0.002)
box('usb', 2.41, -3.004, 0.424, 0.59, 0.015, 0.18, 0.006, dark, 0.004)
box('usb', 2.41, -3.015, 0.424, 0.41, 0.015, 0.05, 0.006, edge, 0.004)
box('glass seal', -1.04, 1.044, 0.747, 5.02, 2.54, 0.06, 0.266, black, 0.023)
box('frame', -1.04, 1.044, 0.787, 4.97, 2.49, 0.107, 0.243, gun, 0.044)
box('oled', -1.04, 1.044, 0.841, 4.865, 2.39, 0.036, 0.203, glass, 0.015)
label('CODEX    /    AGENT  KIT', -3.2, 2.597, 0.75, 0.267, dark, mono, 'LEFT')
label('MK. 01', 1.29, 2.597, 0.75, 0.233, gun, mono, 'RIGHT')
for i in range(5):
    bar = box('slash', 2.79 + i * 0.081, 2.578, 0.75, 0.043, 0.146, 0.009, 0.004, orange if i < 2 else dark)
    bar.rotation_euler.z = -0.43
(x, y) = (2.51, 1.193)
cyl(x, y, 0.752, 0.86, 0.03, edge)
cyl(x, y, 0.767, 0.837, 0.04, black)
cyl(x, y, 0.84, 0.748, 0.16, orange, 0.027)
cyl(x, y, 1.113, 0.751, 0.514, dark, 0.038)
for j in range(80):
    a = j * pi / 40
    cyl(x + 0.746 * cos(a), y + 0.746 * sin(a), 1.115, 0.023, 0.434, gun, 0.007, 8)
cyl(x, y, 1.386, 0.726, 0.065, gun, 0.024)
cyl(x, y, 1.424, 0.676, 0.023, dark, 0.01)
for j in range(32):
    a = (j / 31 * 290 - 55) * pi / 180
    mark = box('tick', x + 0.936 * cos(a), y + 0.936 * sin(a), 0.75, 0.018, 0.134 if j % 5 == 0 else 0.069, 0.009, 0.002, dark)
    mark.rotation_euler.z = a - pi / 2
mark = box('pointer', x - 0.22, y + 0.45, 1.44, 0.066, 0.254, 0.01, 0.02, orange)
mark.rotation_euler.z = 0.45
for j in range(9):
    box('vent', 1.87 + j * 0.163, -0.031, 0.75, 0.071, 0.335, 0.018, 0.034, dark, 0.008)
box('key well', 0, -1.415, 0.75, 7.14, 2.022, 0.087, 0.245, edge, 0.035)
box('key well', 0, -1.415, 0.777, 7.071, 1.95, 0.086, 0.224, black, 0.03)
coords = []
for i in range(4):
    x = -2.612 + i * 1.741
    y = -1.417
    z = 1.21 if 'pressed' in args else 1.41
    m = [ivory, ivory, ash, orange][i]
    box('key', x, y, (z + 0.84) / 2, 1.685, 1.802, z - 0.84, 0.212, m, 0.106, 0.91)

    def path(points, loop=False, stroke=0.034):
        line([(x + a, y + b + 0.103, z - 0.024) for (a, b) in points], stroke, dark, loop)
    if i == 0:
        path([(-0.37, -0.25), (0.37, -0.25), (0.37, 0.25), (-0.37, 0.25)], True)
        path([(-0.35, 0.07), (0.35, 0.07)])
        path([(-0.1, -0.24), (-0.1, 0.06)])
    if i == 1:
        for u in [-0.23, 0, 0.23]:
            path([(u - 0.145, -0.26), (u + 0.145, 0.26)], False, 0.047)
    if i == 2:
        path([(-0.28, 0.18), (-0.28, 0.3), (0.28, 0.3), (0.28, 0.18)])
        path([(0, 0.28), (0, -0.31)])
        path([(-0.16, -0.31), (0.16, -0.31)])
    if i == 3:
        path([(0.33, 0.25), (0.33, -0.069), (-0.36, -0.069)], False, 0.045)
        path([(-0.13, 0.166), (-0.36, -0.069), (-0.13, -0.302)], False, 0.045)
    label(['01   UI', '02   FX', '03   DOC', 'ENTER'][i], x, y - 0.506, z + 0.004, 0.217, dark, mono)
    coords.append([x, y, z])
label('S K I L L    R O U T E R', -2.01, -2.657, 0.75, 0.205, gun)
for i in range(38):
    box('bar', 2.019 + i * 0.028, -2.66, 0.75, 0.008 if i % 3 else 0.021, 0.14, 0.006, 0.001, dark)

def target(obj, pt):
    obj.rotation_euler = (Vector(pt) - obj.location).to_track_quat('-Z', 'Y').to_euler()

def light(x, y, z, power, w, h, col):
    bpy.ops.object.light_add(type='AREA', location=(x, y, z))
    o = bpy.context.object
    o.data.shape = 'RECTANGLE'
    o.data.size = w
    o.data.size_y = h
    o.data.energy = power
    o.data.color = col
    target(o, (0, 0, 0))
light(-5, -4, 9, 1200, 6, 6, (1, 0.965, 0.91))
light(4, 4, 6, 730, 5, 2, (0.88, 0.91, 1))
light(-5, 6, 3, 270, 4, 2, (1, 0.96, 1))
bpy.ops.object.camera_add(location=(4.7, -14, 22))
cam = S.camera = bpy.context.object
target(cam, (0, 0, 0.47))
cam.data.type = 'ORTHO'
cam.data.ortho_scale = 10.04
bpy.context.view_layer.update()

def proj(c):
    p = world_to_camera_view(S, cam, Vector(c))
    return [round(p.x * 1000, 3), round((1 - p.y) * 860, 3)]
print('PROJECTION', json.dumps(dict(keys=[proj(x) for x in coords], dial=proj((2.51, 1.193, 1.44)), screen=[proj((x, y, 0.86)) for (x, y) in [(-3.425, 2.21), (1.345, 2.21), (-3.425, -0.122)]], origin=proj((0, 0, 1.41)), down=proj((0, 0, 1.2)))), flush=True)
S.render.filepath = root + ('/pressed' if 'pressed' in args else '/deck') + str(res) + '.png'
bpy.ops.render.render(write_still=True)
