"""Read the supplied Minus rig in background Blender. No changes are saved to the .blend.

Use factory settings and disable script auto-execution when loading the source.
Modifiers are evaluated at rest, before skinning. Only material inputs actually
used by the renderer are extracted, unmodified, into the ignored work directory.
"""
import bpy
import json
import struct
import sys
from pathlib import Path

out = Path(".cache/minus")
out.mkdir(parents=True, exist_ok=True)
data = bpy.data
arm = data.objects["MinusArmature"]
arm.data.pose_position = "REST"
level = int(sys.argv[sys.argv.index("--")+1]) if "--" in sys.argv else 2

def frame(v):
    # Blender -Y forward, +Z up to game +Z forward, +Y up. Right handed.
    return (v.x, v.z, -v.y)

rig = []
bone_id = {bone.name: i for i, bone in enumerate(arm.data.bones)}
for b in arm.data.bones:
    parent = bone_id[b.parent.name] if b.parent else -1
    rig.append([b.name, parent, *frame(arm.matrix_world @ b.head_local),
                *frame(arm.matrix_world @ b.tail_local)])
(out/"bind.json").write_text(json.dumps(rig))
for dst, image in [
    ("skin","Goji_Body_Diffuse.png"),
    ("scales","bbg001_01_e_Body_Nor_V2.png"),
    ("plate","bbg001_01_e_Thorn_Col_upscayl_4x_remacri.png"),
    ("ridge","Thorn_Norm_PUB.png"),
    ("veins","bbg001_01_e_Body_Ems.png"),
]:
    raw = data.images[image].packed_file.data
    (out/(dst+".png")).write_bytes(raw)
    print(dst, raw[:10], len(raw), flush=True)

kinds = ["Body", "Dorsal_MTL", "Mouth", "Scar", "Eyes_MTL", "nail", "Teeth_MTL"]
order = ["MinusBody", "MinusSpines", "MinusMouth", "MinusTongue", "MinusNail", "MinusTeeth", "MinusEyes"]
for name in order:
    if name not in data.objects:
        continue
    obj = data.objects[name]
    for m in obj.modifiers:
        if m.type == "ARMATURE":
            m.show_viewport = False
        elif m.type == "SUBSURF":
            m.levels = level
            m.show_viewport = True
    deps = bpy.context.evaluated_depsgraph_get()
    evaluated = obj.evaluated_get(deps)
    mesh = evaluated.to_mesh(preserve_all_data_layers=True, depsgraph=deps)
    mesh.calc_loop_triangles()
    mesh.calc_tangents()
    uv = mesh.uv_layers.active.data
    groups = [bone_id.get(g.name) for g in obj.vertex_groups]
    mx = evaluated.matrix_world
    normal_mx = mx.to_3x3().inverted().transposed()
    # Fixed 64-byte corner record. Preserve UV seams, material boundaries,
    # tangent handedness and the four dominant influences per vertex.
    vertex = struct.Struct("<12f4B4B2f")
    weights = []
    for v in mesh.vertices:
        indices = sorted(((g.weight,groups[g.group]) for g in v.groups if
                          g.weight>0 and groups[g.group] is not None), reverse=True)[:4]
        if not indices:
            raise ValueError("Unweighted vertex "+str(v.index))
        indices += [(0,0)]*(4-len(indices))
        total = sum(k for k,_ in indices)
        w = [int(round(k*255/total)) for k,_ in indices]
        w[0] += 255-sum(w)
        weights.append((*frame(mx@v.co), *[j for _,j in indices], *w))
    records, indices, lookup = bytearray(), bytearray(), {}
    pack_index = struct.Struct("<I").pack
    materials = [kinds.index(m.name) for m in mesh.materials]
    for tri in mesh.loop_triangles:
        kind = materials[tri.material_index]
        for lid in tri.loops:
            l = mesh.loops[lid]
            x, y, z, *bones = weights[l.vertex_index]
            u, v = uv[lid].uv
            n = frame(normal_mx @ l.normal)
            t = frame(normal_mx @ l.tangent)
            key = (l.vertex_index, u, v, kind, l.bitangent_sign, *n)
            idx = lookup.get(key)
            if idx is None:
                idx = len(lookup)
                lookup[key] = idx
                records.extend(vertex.pack(x,y,z,*n,*t,l.bitangent_sign,u,v,*bones,kind,l.vertex_index))
            indices.extend(pack_index(idx))
    print(name, len(lookup), len(indices)//12, flush=True)
    (out/(name+".verts")).write_bytes(records)
    (out/(name+".tris")).write_bytes(indices)
    evaluated.to_mesh_clear()
