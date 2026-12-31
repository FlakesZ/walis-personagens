import bpy,numpy as np,math,sys
from mathutils import Vector
R=np.random.default_rng(7)
def limpa():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def B(p): p=np.asarray(p,float); return np.stack([p[...,0],-p[...,2],p[...,1]],-1)   # (x,y cima,z frente)->blender
def malha(nome,V,F,mat=None,cor=None,liso=True,ang=None,uv=None,attrs={}):
    me=bpy.data.meshes.new(nome); V=B(V); F=np.asarray(F)
    me.vertices.add(len(V)); me.vertices.foreach_set('co',V.astype(np.float32).ravel()); n=F.shape[1]
    me.loops.add(F.size); me.loops.foreach_set('vertex_index',F.astype(np.int32).ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start',np.arange(0,F.size,n,dtype=np.int32)); me.polygons.foreach_set('loop_total',np.full(len(F),n,dtype=np.int32))
    me.update(calc_edges=True); me.validate()
    if liso: me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool))
    if cor is not None:
        a=me.color_attributes.new('Cor','FLOAT_COLOR','POINT'); c=np.ones((len(V),4),np.float32); c[:,:cor.shape[1]]=cor; a.data.foreach_set('color',c.ravel())
    for k,v in attrs.items(): a=me.attributes.new(k,'FLOAT','POINT'); a.data.foreach_set('value',np.asarray(v,np.float32))
    if uv is not None: l=me.uv_layers.new(name='UV'); l.data.foreach_set('uv',np.asarray(uv,np.float32)[F.ravel()].ravel())
    o=bpy.data.objects.new(nome,me); bpy.context.scene.collection.objects.link(o)
    if mat: me.materials.append(mat)
    if ang is not None: me.set_sharp_from_angle(angle=math.radians(ang))
    return o
def smax(a,b,k): h=np.clip(.5+.5*(a-b)/k,0,1); return b*(1-h)+a*h+k*h*(1-h)
def smin(a,b,k): return -smax(-a,-b,k)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def srgb(h): h=h.lstrip('#'); c=np.array([int(h[i:i+2],16)/255 for i in(0,2,4)]); return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def campo(f,lo,hi,h):
    from skimage.measure import marching_cubes
    ax=[np.arange(a,b+h,h) for a,b in zip(lo,hi)]; X,Y,Z=np.meshgrid(*ax,indexing='ij'); D=f(X,Y,Z).astype(np.float32)
    v,t,_,_=marching_cubes(D,0,spacing=(h,)*3); return v+np.array(lo),t[:,::-1]
# ---- materiais
def no(m,t,**k):
    n=m.node_tree.nodes.new(t)
    for a,b in k.items():
        if a in n.inputs: n.inputs[a].default_value=b
        else: setattr(n,a,b)
    return n
def liga(m,a,b): m.node_tree.links.new(a,b)
def papelao(nome,cor,attr=False,rug=.78,fibra=1.,vinco=1.,sss=.04,esc=1.,mancha=.18):
    """kraft: fibras finas, manchas largas, vincos leves, translucidez pequena"""
    m=bpy.data.materials.new(nome); m.use_nodes=True; P=m.node_tree.nodes['Principled BSDF']; P.inputs['Roughness'].default_value=rug; P.inputs['Specular IOR Level'].default_value=.28
    tc=no(m,'ShaderNodeTexCoord'); mp=no(m,'ShaderNodeMapping'); liga(m,tc.outputs['Object'],mp.inputs[0])
    fib=[]
    for i,(sx,sy,sz,r) in enumerate([(40,40,170,.7),(170,45,60,1.9),(70,150,80,2.9)]):
        q=no(m,'ShaderNodeMapping'); q.inputs['Scale'].default_value=(sx*esc,sy*esc,sz*esc); q.inputs['Rotation'].default_value=(r*.4,r*.3,r); liga(m,tc.outputs['Object'],q.inputs[0]); n=no(m,'ShaderNodeTexNoise',Scale=1.,Detail=3.,Roughness=.6); liga(m,q.outputs[0],n.inputs['Vector']); fib.append(n)
    so=no(m,'ShaderNodeMath',operation='ADD'); liga(m,fib[0].outputs[0],so.inputs[0]); liga(m,fib[1].outputs[0],so.inputs[1]); s2=no(m,'ShaderNodeMath',operation='ADD'); liga(m,so.outputs[0],s2.inputs[0]); liga(m,fib[2].outputs[0],s2.inputs[1]); mr=no(m,'ShaderNodeMapRange'); mr.inputs['From Min'].default_value=1.15; mr.inputs['From Max'].default_value=1.85; liga(m,s2.outputs[0],mr.inputs[0])
    big=no(m,'ShaderNodeTexNoise',Scale=5.5*esc,Detail=5.,Roughness=.62); liga(m,tc.outputs['Object'],big.inputs['Vector'])
    base=no(m,'ShaderNodeRGB'); base.outputs[0].default_value=(*srgb(cor),1); src=base.outputs[0]
    if attr:
        va=no(m,'ShaderNodeVertexColor',layer_name='Cor'); src=va.outputs[0]
    hv=no(m,'ShaderNodeHueSaturation'); liga(m,src,hv.inputs['Color']); v1=no(m,'ShaderNodeMath',operation='MULTIPLY_ADD'); v1.inputs[1].default_value=.20*fibra; v1.inputs[2].default_value=1-.10*fibra-mancha/2; liga(m,mr.outputs[0],v1.inputs[0]); v2=no(m,'ShaderNodeMath',operation='MULTIPLY_ADD'); v2.inputs[1].default_value=mancha; liga(m,big.outputs[0],v2.inputs[0]); liga(m,v1.outputs[0],v2.inputs[2]); liga(m,v2.outputs[0],hv.inputs['Value']); liga(m,hv.outputs[0],P.inputs['Base Color'])
    vo=no(m,'ShaderNodeTexVoronoi',feature='DISTANCE_TO_EDGE',Scale=7.*esc); wn=no(m,'ShaderNodeTexNoise',Scale=3.*esc); mx=no(m,'ShaderNodeMixRGB'); mx.inputs[0].default_value=.12; liga(m,tc.outputs['Object'],mx.inputs[1]); liga(m,wn.outputs[1],mx.inputs[2]); liga(m,mx.outputs[0],vo.inputs['Vector']); vr=no(m,'ShaderNodeMapRange'); vr.inputs['From Max'].default_value=.05; liga(m,vo.outputs[0],vr.inputs[0])
    b1=no(m,'ShaderNodeBump',Strength=.16*fibra,Distance=.004); liga(m,mr.outputs[0],b1.inputs['Height']); b2=no(m,'ShaderNodeBump',Strength=.10*vinco,Distance=.01); liga(m,vr.outputs[0],b2.inputs['Height']); liga(m,b1.outputs[0],b2.inputs['Normal']); b3=no(m,'ShaderNodeBump',Strength=.22*vinco,Distance=.03); liga(m,big.outputs[0],b3.inputs['Height']); liga(m,b2.outputs[0],b3.inputs['Normal']); liga(m,b3.outputs[0],P.inputs['Normal'])
    P.inputs['Subsurface Weight'].default_value=sss; P.inputs['Subsurface Radius'].default_value=(.06,.03,.015); P.inputs['Subsurface Scale'].default_value=.3
    return m
def simples(nome,cor,rug=.6,**k):
    m=bpy.data.materials.new(nome); m.use_nodes=True; P=m.node_tree.nodes['Principled BSDF']; P.inputs['Base Color'].default_value=(*srgb(cor),1); P.inputs['Roughness'].default_value=rug
    for a,b in k.items(): P.inputs[a].default_value=b
    return m
def area(nome,pos,alvo,tam,pot,cor):
    l=bpy.data.lights.new(nome,'AREA'); l.shape='DISK'; l.size=tam; l.energy=pot; l.color=tuple(srgb(cor)); o=bpy.data.objects.new(nome,l); bpy.context.scene.collection.objects.link(o); p=Vector(B(pos)); o.location=p; o.rotation_euler=(Vector(B(alvo))-p).to_track_quat('-Z','Y').to_euler(); return o
def camera(pos,alvo,lente=70,fstop=None,foco=None):
    c=bpy.data.cameras.new('cam'); c.lens=lente; o=bpy.data.objects.new('cam',c); bpy.context.scene.collection.objects.link(o); p=Vector(B(pos)); o.location=p; o.rotation_euler=(Vector(B(alvo))-p).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.camera=o
    if fstop: c.dof.use_dof=True; c.dof.aperture_fstop=fstop; c.dof.focus_distance=(Vector(B(foco or alvo))-p).length
    return o
def render(arq,w,h,am,mundo='#241a16',forca=.35,exp=0.,transp=False,look='AgX - Medium High Contrast'):
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=am; s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.03; s.cycles.use_denoising=True; s.cycles.denoiser='OPENIMAGEDENOISE'; s.cycles.max_bounces=6; s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100; s.render.film_transparent=transp; s.render.filepath=arq; s.view_settings.view_transform='AgX'
    try: s.view_settings.look=look
    except Exception as e: print(e)
    s.view_settings.exposure=exp
    if not s.world: s.world=bpy.data.worlds.new('w')
    s.world.use_nodes=True; b=s.world.node_tree.nodes.get('Background') or s.world.node_tree.nodes.new('ShaderNodeBackground'); b.inputs[0].default_value=(*srgb(mundo),1); b.inputs[1].default_value=forca
    bpy.ops.render.render(write_still=True)
