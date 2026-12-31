import numpy as np,sys,pickle
from sdf import *
from skimage.measure import marching_cubes
import trimesh
ESC=300/424.; F=.22/ESC   # mm por unidade; folga de 0,22 mm por lado
Zb=194.
perfil=bez(((0,-232),(16,-190),(40,-168),(66,-118)),((66,-118),(94,-66),(108,-22),(104,14)),((104,14),(100,58),(62,84),(0,84)))
PB=Poli(np.vstack([perfil,perfil[::-1]*[-1,1]]),m=110)
raio=lambda y:np.interp(y,perfil[:,1],perfil[:,0])
corpo=lambda p:PB(np.hypot(p[0],p[1]),Zb-p[2])
def quadro(x,y,lift=0):   # base local na pele: tangente, normal, cima
    r=raio(y); e=.5; dr=(raio(y+e)-raio(y-e))/(2*e); yy=-np.sqrt(r*r-x*x); n=np.array([x/r,yy/r,-dr*-1*-1]); n[2]=dr; n/=np.linalg.norm(n); t=np.cross(n,[0,0,1]); t/=-np.linalg.norm(t); u=np.cross(t,n)*-1; u*=np.sign(u[2]); return np.array([x,yy,Zb-y])+n*lift,np.c_[t,-n,u],n
# farelo em relevo: meia-lua na pele, longe do rosto e dos encaixes
rng=np.random.default_rng(7); FAR=[]
for _ in range(4000):
    y=rng.uniform(-160,6); a=rng.uniform(-np.pi,np.pi); r=raio(y); c=np.array([r*np.sin(a),-r*np.cos(a),Zb-y]); 
    if abs(a)<1.02 and y>-150 or abs(abs(a)-np.pi/2)<.36 and y>-28: continue
    if all(np.linalg.norm(c-f[0])>30 for f in FAR): FAR.append((c,a,y,rng.uniform(6,9.5),rng.uniform(-.35,.35)))
def farelos(p):
    d=np.full(p[0].shape,50.,'f4')
    for c,a,y,t,g in FAR:
        if c[0]+20<p[0].min() or c[0]-20>p[0].max(): continue
        P=[]
        for u in(-1,-.35,.35,1): yy=y+(-(1-u*u)*t*.8)*np.cos(g)+u*t*np.sin(g); aa=a+(u*t*np.cos(g))/max(raio(yy),20); r=raio(yy); P.append((r*np.sin(aa),-r*np.cos(aa),Zb-yy))
        d=np.minimum(d,tubo(p,curva(P,12),1.7))
    return d
massa=lambda p:np.maximum.reduce([smin(corpo(p),farelos(p),2.2),p[2]-(Zb+212.1),Zb-77.1-p[2]])
# rosto
OL={}; 
for s,k in((-1,'esquerdo'),(1,'direito')): OL[k]=quadro(s*24,-78,0)
olho=lambda k:lambda p:elip(p,OL[k][0],(20,13,34),OL[k][1])
def pupila(k):
    c,R,n=OL[k]; dx=2 if k=='esquerdo' else -2
    def f(p,o=0):   # prisma reto na direcao do olhar: entra de frente, sem prender
        q=[sum((p[j]-c[j])*R[j,i] for j in range(3)) for i in range(3)]; x,z=q[0]-dx,q[2]+5; e=np.sqrt((x/12.5)**2+(z/21.5)**2)+1e-6; d=e*(e-1)/np.sqrt((x/12.5**2)**2+(z/21.5**2)**2+1e-9)
        a=(.92,.39); b=(.30,.95); cunha=np.maximum(-(a[0]*z-a[1]*x),b[0]*z-b[1]*x); return np.maximum.reduce([np.maximum(d,-cunha)-o,olho(k)(p)-1.6-o*30,-(olho(k)(p)+5.5+o),q[1]+1])
    return f
cN,RN,_=quadro(0,-46,3); nariz=lambda p:elip(p,cN,(14,11,11),RN)
bp=bez(((-44,-26),(-30,-18),(30,-18),(44,-26)),((44,-26),(38,22),(-38,22),(-44,-26))); PBo=Poli(bp); lp=bez(((-23,3),(-12,-14),(12,-14),(23,3)),((23,3),(12,14),(-12,14),(-23,3))); PL=Poli(lp)
fr=lambda p:p[1]+10
boca_b=lambda p:PBo(p[0],Zb-p[2]); ling_b=lambda p:np.maximum(PL(p[0],Zb-p[2]),boca_b(p)+3)
faixa=lambda b,d,a,z:np.maximum.reduce([d,b-a,-(b+z)])
boca=lambda p:np.maximum(faixa(corpo(p),boca_b(p),-2.2,11),fr(p))
lingua=lambda p:np.maximum(faixa(corpo(p),ling_b(p),.2,6.5),fr(p))
def pele(P2,l):   # curva sobre a pele
    return np.array([quadro(x,y,l)[0] for x,y in P2])
SB={k:pele(bez(((s*46,-122),(s*36,-133),(s*24,-137),(s*12,-126)),n=14),1.) for s,k in((-1,'esquerda'),(1,'direita'))}
sobr=lambda k:lambda p:tubo(p,SB[k],4.6)
BC={k:quadro(s*63,-28,0) for s,k in((-1,'esquerda'),(1,'direita'))}
def boch(k):
    c,R,n=BC[k]
    def f(p): q=[sum((p[j]-c[j])*R[j,i] for j in range(3)) for i in range(3)]; return np.maximum(faixa(corpo(p),(np.sqrt((q[0]/15)**2+(q[2]/10.5)**2)-1)*10.5,1.2,5),p[1])
    return f
# membros
BR={'esquerdo':curva([(-74,0,Zb-12),(-104,0,Zb-10),(-134,-5,Zb-14),(-152,-10,Zb+8),(-154,-12,Zb+40)]),'direito':curva([(74,0,Zb-12),(104,0,Zb-8),(134,-5,Zb+4),(148,-10,Zb+38),(146,-12,Zb+78)])}
braco=lambda k:lambda p:tubo(p,BR[k],8.6)
PR={k:curva([(s*36,0,Zb-52),(s*38,0,Zb-84),(s*44,3,80),(s*46,6,54),(s*46,6,30),(s*46,6,7)]) for s,k in((-1,'esquerda'),(1,'direita'))}
perna=lambda k:lambda p:np.maximum(tubo(p,PR[k],9.6),6.5-p[2])
SG=dict(esquerda=-1,direita=1,esquerdo=-1,direito=1)
def pe_loc(k,p): s=SG[k]; a=np.radians(16*s); x,y=p[0]-s*46,p[1]-6; return x*np.cos(a)+y*np.sin(a),-x*np.sin(a)+y*np.cos(a)
def planta(k,p): x,y=pe_loc(k,p); d=lambda a,b,cy:(np.sqrt((x/a)**2+((y-cy)/b)**2)-1)*min(a,b); return smin(d(23,23,0),d(28,30,-38),14)
def sapato0(k,p): x,y=pe_loc(k,p); q=(x,y,p[2]); return smin(elip(q,(0,1,34),(22,22,25)),elip(q,(0,-37,29),(27.5,30,22)),13)
pino_s=lambda k,p,r,z0,z1:(lambda q:cilz((q[0],q[1],p[2]),(0,-42),r,z0,z1))(pe_loc(k,p))
sapato=lambda k:lambda p:np.maximum(sapato0(k,p),26-p[2])
sola=lambda k:lambda p:np.minimum(np.maximum.reduce([planta(k,p)-2,17-p[2],p[2]-26]),pino_s(k,p,5.5,8,34))
def mao(k):
    e=BR[k][-1]; s=SG[k]; inc=np.radians(8*s); U=np.array([np.sin(inc),0,np.cos(inc)]); X=np.array([np.cos(inc),0,-np.sin(inc)]); Y=np.array([0,1,0]); o=e-U*10
    def f(p):
        v=[p[i]-o[i] for i in range(3)]; q=[sum(v[i]*A[i] for i in range(3)) for A in(X,Y,U)]
        d=elip(q,(0,0,22),(20,13,21))
        for a,b,r in(((-12,0,32),(-17,-1,56),8.3),((1,0,36),(1,-1,63),8.6),((13,0,31),(20,-1,53),8.3)): d=smin(d,cap(q,a,b,r),5)
        d=smin(d,cap(q,(-s*13,-1,16),(-s*31,-3,30),8),6); pu=np.hypot(np.hypot(q[0],q[1])-12.5,q[2]-1)-6; pu=np.minimum(pu,np.maximum(np.hypot(q[0],q[1])-13,np.abs(q[2]-1)-6)); d=np.minimum(d,pu)
        for x in(-8,0,8): d=np.maximum(d,-cap(q,(x*.9,-14.2,17),(x*1.15,-12.8,28),2.4))
        return d
    return f
# forminha, chapeu, base
def forminha(p):
    a=np.arctan2(p[1],p[0]); b=corpo(p); y=Zb-p[2]; k=(a*18/(2*np.pi)+.25)%1; borda=30+9*(np.abs(k*2-1)*2-1); pl=1.6*np.cos(a*36)*np.clip((y-34)/16,0,1); return np.maximum.reduce([b-10-pl,(borda-y)*.75,(y-88.6)*1.])
aH=np.radians(8); cH=np.array([0,0,Zb+178.]); RH=np.array([[np.cos(aH),0,np.sin(aH)],[0,1,0],[-np.sin(aH),0,np.cos(aH)]])
def loch(p): v=[p[i]-cH[i] for i in range(3)]; return [sum(v[j]*RH[j,i] for j in range(3)) for i in range(3)]
cp=np.array([(0,-4),(47,-4),(46,8),(41,40),(37,46),(30,48.5),(0,47)],float); PC=Poli(np.vstack([cp,cp[::-1]*[-1,1]]),m=70)
def copa(q): return PC(np.hypot(q[0],q[1]),q[2])
def aba(q): r=np.hypot(q[0],q[1]); z=q[2]+1-2.5*np.cos(np.arctan2(q[1],q[0])*2)*(r/80)**2; d=r-76; e=np.abs(z)-1.; return np.minimum(np.maximum(d,e),0)+np.hypot(np.maximum(d,0),np.maximum(e,0))-4.6
def chapeu(p): q=loch(p); return smin(copa(q)-1,aba(q),3)
def fita(p): q=loch(p); return np.maximum.reduce([copa(q)-5,6.4-q[2],q[2]-21])
miolo=lambda p:copa(loch(p))-1
base=lambda p:cilz(p,(0,-14),122,0,17,3.5)
neg=lambda f,o=F:(lambda p:-(f(p)-o))
def menos(f,*G): return lambda p:np.maximum.reduce([f(p)]+[g(p) for g in G])
corte_boca=lambda p:-(np.maximum.reduce([boca_b(p)-F*1.2,-(corpo(p)+11+F*1.5),fr(p)]))
corte_boch=lambda k:neg(boch(k),F*1.5)
L=('esquerdo','direito'); LA=('esquerda','direita')
COR=dict(massa='F09A2E',papel='FFF6E2',palha='FFE08F',verm='E23D3D',vermE='A81F33',luva='FFFDF6',preto='1D1420',nariz='C96D1F',boca='5A1424',ling='FF7D74',boch='F0573F',base='2C1F4D')
PEC={'corpo':('massa',menos(massa,*[neg(olho(k)) for k in L],neg(nariz),corte_boca,*[neg(sobr(k)) for k in LA],*[corte_boch(k) for k in LA],*[neg(braco(k)) for k in L],*[neg(perna(k)) for k in LA]),((-108,-108,Zb-86),(108,108,Zb+214)),.9),
'forminha':('papel',menos(forminha,neg(lambda p:np.maximum(corpo(p),Zb-77.1-p[2])),*[neg(perna(k)) for k in LA]),((-117,-117,Zb-98),(117,117,Zb-18)),.8),
'chapeu':('palha',menos(chapeu,neg(lambda p:np.maximum(corpo(p)-2,p[2]-(Zb+212)))),((-84,-84,Zb+162),(84,84,Zb+230)),.8),
'fita':('verm',menos(fita,neg(chapeu)),((-56,-56,Zb+176),(60,56,Zb+206)),.6),
'nariz':('nariz',nariz,((-17,cN[1]-14,cN[2]-14),(17,cN[1]+14,cN[2]+14)),.4),
'boca':('boca',menos(boca,neg(lingua)),((-48,-112,Zb-20),(48,-60,Zb+30)),.45),
'lingua':('ling',lingua,((-26,-112,Zb-18),(26,-80,Zb+14)),.35),
'base':('base',menos(base,*[neg(perna(k)) for k in LA],*[(lambda p,k=k:-pino_s(k,p,5.5+F,7.4,40)) for k in LA]),((-124,-138,-1),(124,110,18)),.8)}
for k in L:
    c=OL[k][0]; PEC['olho_'+k]=('luva',menos(olho(k),(lambda p,k=k:-pupila(k)(p,F))),(tuple(c-[24,22,37]),tuple(c+[24,22,37])),.45); PEC['pupila_'+k]=('preto',pupila(k),(tuple(c-[20,24,32]),tuple(c+[20,14,28])),.25)
    b=BR[k]; PEC['braco_'+k]=('preto',braco(k),(tuple(b.min(0)-10),tuple(b.max(0)+10)),.5); e=b[-1]; PEC['mao_'+k]=('luva',menos(mao(k),neg(braco(k))),(tuple(e-[42,18,18]),tuple(e+[42,18,64])),.5)
for k in LA:
    b=SB[k]; PEC['sobrancelha_'+k]=('preto',sobr(k),(tuple(b.min(0)-6),tuple(b.max(0)+6)),.35); c=BC[k][0]; PEC['bochecha_'+k]=('boch',boch(k),(tuple(c-[18,18,14]),tuple(c+[18,18,14])),.4)
    b=PR[k]; PEC['perna_'+k]=('preto',perna(k),(tuple(b.min(0)-[11,11,2]),tuple(b.max(0)+11)),.55); s=SG[k]; bx=((s*46-44,-78,6),(s*46+44,34,64))
    PEC['sapato_'+k]=('verm',menos(sapato(k),neg(perna(k)),(lambda p,k=k:-pino_s(k,p,5.5+F,20,34.6))),bx,.6); PEC['sola_'+k]=('vermE',menos(sola(k),neg(perna(k))),bx,.6)
def malha(f,bx,h):
    a,b=np.array(bx[0],float)-2*h,np.array(bx[1],float)+2*h; n=np.ceil((b-a)/h).astype(int)+1; ax=[(a[i]+h*np.arange(n[i])).astype('f4') for i in range(3)]; V=np.empty(n,'f4'); 
    for i in range(0,n[0],48): V[i:i+48]=f(np.meshgrid(ax[0][i:i+48],ax[1],ax[2],indexing='ij'))
    V[[0,-1]]=np.maximum(V[[0,-1]],.01);V[:,[0,-1]]=np.maximum(V[:,[0,-1]],.01);V[:,:,[0,-1]]=np.maximum(V[:,:,[0,-1]],.01)
    v,t,_,_=marching_cubes(V,0,spacing=(h,)*3); m=trimesh.Trimesh(v+a,t[:,::-1],process=True)
    if m.volume<0: m.invert()
    q=m.split(only_watertight=False); 
    if len(q)>1: q=sorted(q,key=lambda x:-abs(x.volume)); m=q[0]; m.metadata['soltos']=[round(abs(float(x.volume)),2) for x in q[1:]]
    return m
if __name__=='__main__':
    Q=float(sys.argv[1]) if len(sys.argv)>1 else 1; O={}
    for n,(c,f,bx,h) in PEC.items():
        m=malha(f,bx,h*Q); O[n]=(c,m); e=m.extents*ESC; print(f"{n:22s} fechada={m.is_watertight} {e.round(0)} mm vol={m.volume*ESC**3/1000:.1f}cm3 tri={len(m.faces)} {m.metadata.get('soltos','')}",flush=True)
    pickle.dump(O,open('zeca.pkl' if Q==1 else 'zeca_r.pkl','wb')); T=np.vstack([m.bounds for _,m in O.values()]); print('total mm',((T.max(0)-T.min(0))*ESC).round(1))
