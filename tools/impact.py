"""Solve the two strikes on independent Bullet worlds in background Blender.
Only numeric transforms are cached. No scene, video or image is written.
The dynamics use Y up so that no axis conversion enters the replay.
"""
import bpy
import json
import math
import array
import sys
from pathlib import Path
from mathutils import Vector

base = Path(sys.argv[sys.argv.index("--") + 1])
job = json.loads(base.with_suffix(".json").read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
fps = job['fps']
scene.render.fps = fps
scene.gravity = (0, -9.81, 0)
scene.frame_start = 1
scene.frame_end = job['frames']

def prism(name, poly, height, pos):
    mesh = bpy.data.meshes.new(name)
    n = len(poly)
    verts = [(x,y,z) for y in (-height/2, height/2) for x,z in poly]
    faces = [tuple(reversed(range(n))), tuple(range(n,2*n))]
    faces += [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    mesh.from_pydata(verts,[],faces)
    obj = bpy.data.objects.new(name,mesh)
    scene.collection.objects.link(obj)
    obj.location = pos
    return obj

def box(name, pos, size):
    x,h,z = size[0]/2,size[1],size[2]/2
    return prism(name,[(-x,z),(x,z),(x,-z),(-x,-z)],h,pos)

def make_bodies(objects,kind):
    bpy.ops.object.select_all(action='DESELECT')
    for ob in objects:
        ob.select_set(True)
    bpy.context.view_layer.objects.active=objects[0]
    bpy.ops.rigidbody.objects_add(type=kind)
    for ob in objects:
        rb=ob.rigid_body
        rb.collision_shape='BOX'
        rb.use_margin=True
        rb.collision_margin=.009
        rb.friction=.63
        rb.restitution=.047

fixed=[box('Fixed',p,s) for p,s in job['fixed']]
make_bodies(fixed,'PASSIVE')
sections=[]
for part in job['parts']:
    poly=[(x*.995,z*.995) for x,z in part['polygon']]
    sections.append(prism(part['kind'],poly,part['h']*.988,part['center']))
make_bodies(sections,'ACTIVE')
for ob,p in zip(sections,job['parts']):
    rb=ob.rigid_body
    if p['kind']=='slab':
        rb.collision_shape='CONVEX_HULL'
        rb.mesh_source='BASE'
    rb.mass=p['mass']
    rb.linear_damping={'wall':.492,'sign':.522,'plant':.301}.get(p['kind'],.158)
    rb.angular_damping=.39
    rb.use_deactivation=True
    rb.deactivate_linear_velocity=.17
    rb.deactivate_angular_velocity=.082
    # Seed only the very short release impulse. After the last key the
    # falling segment moves exclusively in response to contacts and gravity.
    k=p['phase']+1
    rb.kinematic=True
    rb.keyframe_insert('kinematic',frame=k)
    rb.kinematic=False
    rb.keyframe_insert('kinematic',frame=k+1)
    ob.keyframe_insert('location',frame=k-1)
    ob.keyframe_insert('rotation_euler',frame=k-1)
    ob.location=Vector(p['center'])+Vector(p['velocity'])/fps
    ob.rotation_euler=Vector(p['turn'])/fps
    ob.keyframe_insert('location',frame=k)
    ob.keyframe_insert('rotation_euler',frame=k)

hands=[box('Contact',p[:3],[p[3]*2]*3) for p in job['path'][0]]
make_bodies(hands,'ACTIVE')
for i,ob in enumerate(hands):
    rb=ob.rigid_body
    rb.kinematic=True
    rb.mass=2100
    rb.restitution=0
    rb.friction=.28
    rb.collision_shape='SPHERE'
    for f,positions in enumerate(job['path']):
        ob.location=positions[i][:3]
        ob.keyframe_insert('location',frame=f+1)

world=scene.rigidbody_world
world.substeps_per_frame=6
world.solver_iterations=17
world.use_split_impulse=True
world.point_cache.frame_start=1
world.point_cache.frame_end=job['frames']
print('Solving',base,len(sections),'rigid sections and',len(hands),'animated contacts',flush=True)
values=array.array('f')
graph=bpy.context.evaluated_depsgraph_get()
for i in range(job['frames']):
    scene.frame_set(i+1)
    top=-1000
    for ob in sections:
        m=ob.evaluated_get(graph).matrix_world
        center=m.translation
        q=m.to_quaternion()
        values.extend((*center,q.x,q.y,q.z,q.w))
        top=max(top,center.y)
    if i%64==0 or i==job['frames']-1:
        print('step',i,'highest centre',round(top,3),flush=True)
with base.with_suffix('.raw').open('wb') as handle:
    values.tofile(handle)
