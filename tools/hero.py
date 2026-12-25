"""Build Rowan in Blender 4.3. Facing -Y, exported facing +Z after runtime rotation."""
import bpy as b
from math import sin, cos, pi
from mathutils import Euler, Vector
import os
b.ops.wm.read_factory_settings(use_empty=True)
arm=b.data.armatures.new('Rowan')
rig=b.data.objects.new('Traveller',arm)
b.context.collection.objects.link(rig)
b.context.view_layer.objects.active=rig
b.ops.object.mode_set(mode='EDIT')
def bone(name,x,h,l,parent='body'):
    a=arm.edit_bones.new(name)
    a.head=(x,0,h)
    a.tail=(x,0,h+l)
    if parent: a.parent=arm.edit_bones[parent]
bone('body',0,.59,.56,None)
bone('head',0,1.12,.5)
for j in [-1,1]:
    bone('arm'+str(j),j*.29,1,-.45)
    bone('leg'+str(j),j*.139,.61,-.52)
b.ops.object.mode_set(mode='OBJECT')
vs=[]; fs=[]; colors=[]; groups={}
def blob(c,p,r,rot=(0,0,0),n=10):
    start=len(vs)
    matrix=Euler(rot).to_matrix()
    for k in range(7):
        t=(k/6-.5)*pi
        for j in range(n):
            a=2*pi*j/n
            q=matrix@Vector((r[0]*cos(t)*cos(a),r[1]*cos(t)*sin(a),r[2]*sin(t)))
            groups.setdefault(part,[]).append(len(vs))
            vs.append(Vector(p)+q)
            if k:
                u=start+n*(k-1)
                h=(j+1)%n
                fs.append([u+j,u+h,u+n+h,u+n+j])
                colors.append(c)
skin='ffbd85';hair='522739';dark='291e30';coat='168980';boot='753636';belt='4c2d32';sun='ffbb31'
part='body'
blob('202b47',(0,0,.59),(.262,.185,.19))
blob(coat,(0,0,.845),(.302,.22,.357))
blob(belt,(0,0,.715),(.312,.234,.083))
blob(sun,(0,-.236,.714),(.072,.02,.051))
blob('bc5832',(0,.201,.88),(.268,.152,.26))
blob(boot,(0,.271,.955),(.27,.112,.115))
blob(sun,(0,.376,.91),(.034,.021,.05))
for j in [-1,1]:
    blob(belt,(j*.174,-.154,.91),(.035,.048,.206),(0,j*.25,0))
    part='leg'+str(j);x=j*.139
    blob('26344b',(x,0,.423),(.136,.124,.229))
    blob(boot,(x,-.042,.182),(.152,.182,.183))
    blob(belt,(x,-.069,.069),(.16,.205,.068))
    blob('bc6537',(x,0,.279),(.158,.164,.071))
    part='arm'+str(j);x=j*.343
    blob(coat,(x,0,.929),(.14,.156,.178),(0,-j*.24,0))
    blob('fff1c5',(x,0,.798),(.128,.13,.091))
    blob(skin,(x,0,.694),(.093,.101,.141))
    blob(boot,(x,-.012,.593),(.111,.118,.124))
    part='body'
blob('ed5228',(0,0,1.116),(.337,.29,.126))
blob('ff7735',(.109,-.243,1.006),(.099,.05,.193),(0,-.52,0))
part='head'
blob(hair,(0,.035,1.564),(.512,.456,.485),n=16)
blob(skin,(0,-.143,1.483),(.45,.397,.407),n=16)
for j in [-1,1]:
    blob(skin,(j*.445,-.107,1.46),(.086,.084,.12))
    blob(hair,(j*.401,-.268,1.599),(.091,.12,.207),(0,.19*j,0))
    blob(dark,(j*.189,-.493,1.476),(.051,.035,.091))
    blob('ffffff',(j*.189-.009,-.524,1.511),(.016,.013,.021))
    blob('f48565',(j*.258,-.452,1.388),(.054,.02,.023))
blob(dark,(0,-.513,1.343),(.044,.015,.014))
for j in range(-2,3):
    blob(hair,(j*.149,-.413+.029*j*j,1.777+.026*j),(.122,.124,.199),(0,.54,0))
blob('135862',(0,.016,1.861),(.55,.52,.164),n=16)
blob('27a389',(-.075,.045,1.981),(.543,.495,.24),(0,.18,0),16)
blob(sun,(.383,-.37,1.945),(.093,.056,.092))
blob('ffedb5',(.466,-.28,2.098),(.071,.057,.226),(0,.45,0))
data=b.data.meshes.new('Rowan')
data.from_pydata(vs,[],fs)
hero=b.data.objects.new('Rowan',data)
b.context.collection.objects.link(hero)
m=b.data.materials.new('Palette')
m.use_nodes=True
attr=data.color_attributes.new(name='Color',type='FLOAT_COLOR',domain='CORNER')
for face,c in zip(data.polygons,colors):
    rgba=[(int(c[i:i+2],16)/255)**2.2 for i in (0,2,4)]+[1]
    for idx in face.loop_indices: attr.data[idx].color=rgba
node=m.node_tree.nodes.new('ShaderNodeVertexColor')
node.layer_name='Color'
m.node_tree.links.new(node.outputs[0],m.node_tree.nodes.get('Principled BSDF').inputs[0])
data.materials.append(m)
hero.parent=rig
for name,ids in groups.items():
    hero.vertex_groups.new(name=name).add(ids,1,'REPLACE')
hero.modifiers.new('Skeleton','ARMATURE').object=rig
rig.animation_data_create()
for label,frames,amp in [('Idle',48,.045),('Walk',24,.49),('Sprint',16,.89)]:
    action=b.data.actions.new(label)
    rig.animation_data.action=action
    for k in range(9):
        angle=pi*k/4
        for p in rig.pose.bones:
            p.rotation_mode='XYZ'
            if p.name=='body':
                p.location.y=(1-cos(angle*(1 if label=='Idle' else 2)))*(.015 if label=='Idle' else amp*.063)
                p.rotation_euler.x=.14 if label=='Sprint' else .01
            elif p.name=='head':p.rotation_euler.z=sin(angle)*.064
            else:p.rotation_euler.x=amp*sin(angle)*(-1 if '-' in p.name else 1)*(-1 if 'arm' in p.name else 1)
            for path in ['location','rotation_euler']:p.keyframe_insert(data_path=path,frame=1+frames*k//8)
    track=rig.animation_data.nla_tracks.new()
    track.name=label
    track.strips.new(label,1,action)
    rig.animation_data.action=None
b.ops.export_scene.gltf(filepath=os.path.abspath('public/assets/rowan.glb'),export_format='GLB',export_animation_mode='NLA_TRACKS',export_yup=True)
