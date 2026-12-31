import pickle,numpy as np,trimesh,zipfile,os,struct,json,fast_simplification as fs
from zeca import COR,ESC; from chaveiro import EK
NOMES={'massa':'laranja','papel':'creme','palha':'palha','verm':'vermelho','vermE':'vermelho_escuro','luva':'branco','preto':'preto','nariz':'marrom','boca':'vinho','ling':'rosa','boch':'coral','base':'roxo'}
def leve(m,alvo):
    if len(m.faces)<=alvo: return m
    v,f=fs.simplify(m.vertices.astype('f4'),m.faces.astype('i4'),target_count=alvo); q=trimesh.Trimesh(v,f,process=True); return q
def limpa(m,alvo):   # reduz sem abrir a malha
    for a in(alvo,alvo*2,alvo*4):
        q=leve(m,a)
        if q.is_watertight and abs(q.volume/m.volume-1)<.004: return q
    return m
def tresmf(arq,P,E,titulo):
    cs=list(dict.fromkeys(c for c,_ in P.values())); x=['<?xml version="1.0" encoding="UTF-8"?><model unit="millimeter" xml:lang="pt-BR" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Title">'+titulo+'</metadata><resources><basematerials id="1">'+''.join(f'<base name="{NOMES[c]}" displaycolor="#{COR[c]}FF"/>' for c in cs)+'</basematerials>']
    lo=np.min([m.bounds[0] for _,m in P.values()],0)
    for i,(n,(c,m)) in enumerate(P.items()): v=(m.vertices-lo)*E; x.append(f'<object id="{i+2}" name="{n}" type="model" pid="1" pindex="{cs.index(c)}"><mesh><vertices>'+''.join('<vertex x="%.3f" y="%.3f" z="%.3f"/>'%tuple(q) for q in v)+'</vertices><triangles>'+''.join('<triangle v1="%d" v2="%d" v3="%d"/>'%tuple(q) for q in m.faces)+'</triangles></mesh></object>')
    k=len(P)+2; x.append(f'<object id="{k}" name="{titulo}" type="model"><components>'+''.join(f'<component objectid="{i+2}"/>' for i in range(len(P)))+f'</components></object></resources><build><item objectid="{k}"/></build></model>')
    with zipfile.ZipFile(arq,'w',zipfile.ZIP_DEFLATED) as z: z.writestr('[Content_Types].xml','<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>'); z.writestr('_rels/.rels','<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="r0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>'); z.writestr('3D/3dmodel.model',''.join(x))
O='/mnt/user-data/outputs/Zeca_impressao/'; os.makedirs(O+'mascote_30cm_pecas',exist_ok=True); os.makedirs(O+'chaveiro_75mm_cores',exist_ok=True)
Z=pickle.load(open('zeca.pkl','rb')); K=pickle.load(open('chaveiro.pkl','rb'))
T=lambda m,E:(lambda q:(q.apply_translation(-np.array([*q.bounds.mean(0)[:2],q.bounds[0][2]])),q)[1])(trimesh.Trimesh(m.vertices*E,m.faces,process=False))
ZL={n:(c,limpa(m,60000 if n in('corpo','forminha') else 16000)) for n,(c,m) in Z.items()}; KL={n:(c,limpa(m,30000 if n=='_tudo' else 14000)) for n,(c,m) in K.items()}
for n,(c,m) in ZL.items(): T(m,ESC).export(f'{O}mascote_30cm_pecas/{n}__{NOMES[c]}.stl')
for n,(c,m) in KL.items():
    if n!='_tudo': q=trimesh.Trimesh(m.vertices*EK,m.faces); q.export(f'{O}chaveiro_75mm_cores/{n}__{NOMES[c]}.stl')
q=KL['_tudo'][1]; d=trimesh.Trimesh(q.vertices*EK,q.faces); d.apply_transform(trimesh.transformations.rotation_matrix(-np.pi/2,[1,0,0])); T(d,1).export(O+'chaveiro_75mm_uma_cor.stl'); g=trimesh.load(O+'chaveiro_75mm_uma_cor.stl'); g=max(g.split(only_watertight=False),key=lambda x:len(x.faces)); g=limpa(g,120000); assert g.is_watertight; g.export(O+'chaveiro_75mm_uma_cor.stl')
tresmf(O+'Zeca_30cm_montado.3mf',ZL,ESC,'Zeca 30 cm'); KK={n:v for n,v in KL.items() if n!='_tudo'}
KR={n:(c,(lambda q:(q.apply_transform(trimesh.transformations.rotation_matrix(-np.pi/2,[1,0,0])),q)[1])(m.copy())) for n,(c,m) in KK.items()}; tresmf(O+'Zeca_chaveiro_cores.3mf',KR,EK,'Zeca chaveiro')
print('fechadas',all(m.is_watertight for _,m in ZL.values()),all(m.is_watertight for _,m in KL.values()),'pecas',len(ZL),'tri',sum(len(m.faces) for _,m in ZL.values()))
for a in('Zeca_30cm_montado.3mf','Zeca_chaveiro_cores.3mf'): s=trimesh.load(O+a); print(a,os.path.getsize(O+a)//1024,'KB',np.round(s.extents,1),len(s.geometry))
print('volume total cm3',round(sum(m.volume for _,m in Z.values())*ESC**3/1000))
# modelo leve para o site
from rend import EXP
def web(P,E,esc,alvos,arq,exp):
    B=b'';J=[]
    for n,(c,m) in P.items():
        q=leve(m,alvos.get(n,alvos['*'])); v=q.vertices*E/esc; lo=v.min(0); hi=v.max(0); u=np.round((v-lo)/(hi-lo)*65535).astype('<u2'); f=q.faces.astype('<u2'); assert len(v)<65536
        J.append(dict(n=n,c=COR[c],lo=lo.round(4).tolist(),hi=hi.round(4).tolist(),v=len(u),f=len(f),e=list(exp.get(n,(0,0,0))))); B+=u.tobytes()+f.tobytes()
    h=json.dumps(J,separators=(',',':')).encode(); h+=b' '*(-len(h)%4); open(arq,'wb').write(struct.pack('<I',len(h))+h+B); print(arq,(len(B)+len(h))//1024,'KB')
os.makedirs('/home/claude/p/site3/imp',exist_ok=True)
web(ZL,ESC,100,{'*':1300,'corpo':11000,'forminha':9000,'chapeu':3000,'mao_esquerdo':2600,'mao_direito':2600,'sapato_esquerda':2000,'sapato_direita':2000,'sola_esquerda':2000,'sola_direita':2000},'/home/claude/p/site3/imp/zeca.bin',EXP)
XK=dict(argola=(0,0,0)); XK.update(chapeu=(0,0,.6),fita=(0,-.3,.35),olhos=(0,-.6,0),pupilas=(0,-1.,0),nariz=(0,-.8,0),boca=(0,-.6,0),lingua=(0,-.95,0),sobrancelhas=(0,-.6,.15),bochechas=(0,-.6,0),forminha=(0,0,-.5),sapatos=(0,0,-.75),maos=(0,-.45,.2),bracos=(0,.4,0))
web(KK,EK,25,{'*':1800,'corpo':3000,'maos':4000,'chapeu':3000,'forminha':3000},'/home/claude/p/site3/imp/chaveiro.bin',XK)
