import bpy,pickle,sys,math,numpy as np
from mathutils import Vector
def hexc(h): return tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in(0,2,4))
sys.path.insert(0,'.'); from zeca import COR
from chaveiro import EK as ESC
class Cena:
    def __init__(s,arq,sp=24,fundo=None,w=700,h=900):
        bpy.ops.wm.read_factory_settings(use_empty=True); s.s=bpy.context.scene; S=s.s; S.render.engine='CYCLES'; S.cycles.samples=sp; S.cycles.use_denoising=True; S.cycles.max_bounces=5; S.view_settings.view_transform='Standard'; S.render.resolution_x,S.render.resolution_y=w,h; S.render.film_transparent=fundo is None
        s.M={}; s.O={}
        for n,(c,m) in [x for x in pickle.load(open(arq,'rb')).items() if x[0]!='_tudo']: s.O[n]=s.poe(n,m.vertices*ESC/25,m.faces,c)
        W=bpy.data.worlds.new('w'); S.world=W; W.use_nodes=True; b=next(x for x in W.node_tree.nodes if x.type=='BACKGROUND'); b.inputs[0].default_value=(1,.96,.92,1); b.inputs[1].default_value=.55
        for lc,en,sz,cl in(((-4,-6,7),420,3,(1,.94,.86)),((5,-4,3),120,4,(.85,.92,1)),((1,5,5),160,3,(1,.95,.9))):
            l=bpy.data.lights.new('l','AREA'); l.energy=en; l.size=sz; l.color=cl; o=bpy.data.objects.new('l',l); S.collection.objects.link(o); o.location=lc; o.rotation_euler=(Vector((0,0,1.5))-o.location).to_track_quat('-Z','Y').to_euler()
        c=bpy.data.cameras.new('c'); s.c=bpy.data.objects.new('c',c); S.collection.objects.link(s.c); S.camera=s.c; c.sensor_fit='VERTICAL'
        if fundo: s.chao(fundo)
    def mat(s,c):
        if c not in s.M:
            h=COR.get(c,c); m=bpy.data.materials.new(c); m.use_nodes=True; b=next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value=(*hexc(h),1); b.inputs['Roughness'].default_value=.42; s.M[c]=m
        return s.M[c]
    def poe(s,n,V,F,c):
        me=bpy.data.meshes.new(n); me.from_pydata(np.asarray(V).tolist(),[],np.asarray(F).tolist()); me.polygons.foreach_set('use_smooth',[True]*len(F)); me.materials.append(s.mat(c)); o=bpy.data.objects.new(n,me); s.s.collection.objects.link(o); m=o.modifiers.new('e','WEIGHTED_NORMAL') if 0 else None; return o
    def chao(s,h):
        n=24; V=[(x,y+0,z) for x in(-30,30) for y,z in [(-30,0),(2.5,0)]+[(2.5+3*math.sin(a),3-3*math.cos(a)) for a in np.linspace(.1,1.57,n)]+[(5.5,30)]]; k=n+3; s.poe('chao',V,[(i,i+1,k+i+1,k+i) for i in range(k-1)],h)
    def foto(s,arq,az=0,el=8,alt=3.6,alvo=(0,0,1.5),dist=14):
        a,e=math.radians(az),math.radians(el); d=Vector((math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e))); s.c.location=Vector(alvo)+d*dist; s.c.data.sensor_height=24; s.c.data.lens=24*dist/alt; s.c.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler(); s.s.render.filepath=arq; bpy.ops.render.render(write_still=True)
EXP=dict(chapeu=(0,0,1.05),fita=(0,0,.62),forminha=(0,0,-.62),base=(0,0,-1.75),nariz=(0,-1.0,0),boca=(0,-.7,0),lingua=(0,-1.15,0))
for k,s in(('esquerdo',-1),('direito',1)): EXP['olho_'+k]=(s*.12,-.65,.05); EXP['pupila_'+k]=(s*.2,-1.05,.1); EXP['braco_'+k]=(s*.55,0,.05); EXP['mao_'+k]=(s*.75,0,.55)
for k,s in(('esquerda',-1),('direita',1)): EXP['sobrancelha_'+k]=(s*.1,-.6,.3); EXP['bochecha_'+k]=(s*.45,-.6,0); EXP['perna_'+k]=(s*.1,0,-.95); EXP['sapato_'+k]=(s*.25,0,-1.2); EXP['sola_'+k]=(s*.3,0,-1.45)
if __name__=='__main__':
    c=Cena(sys.argv[1],12,w=560,h=680)
    for i,(az,el) in enumerate(((0,6),(-38,12),(180,10))): c.foto(f'a{i}.png',az,el)
    for n,o in c.O.items(): o.location=EXP.get(n,(0,0,0))
    c.foto('a3.png',-32,10,6.6,(0,-.2,1.35),20)
