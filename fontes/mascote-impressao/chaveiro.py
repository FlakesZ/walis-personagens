# chaveiro de 75 mm: redesenhado, nao encolhido. Costas retas, tracos grossos, cores separadas que se tocam
import zeca as Z; from zeca import *
EK=75/376.; ZK=122.; A=.44
def rd(p): return (p[0],p[1]/A,p[2]-ZK+Zb)       # corpo achatado, na escala do mascote
co=lambda p:corpo(rd(p))*.62
frm=lambda p:np.maximum(co(p)-7,(lambda y,a:(34+10*(np.abs(((a/26)%1)*2-1)*2-1)-y)*.7)(ZK-p[2],p[0]+13))
def frente(p,x,y,a,b,prof=9,alto=2.4):   # disco oval na pele da frente
    e=np.sqrt(((p[0]-x)/a)**2+((ZK-p[2]-y)/b)**2)+1e-6; d=e*(e-1)/np.sqrt(((p[0]-x)/a**2)**2+((ZK-p[2]-y)/b**2)**2+1e-9); return np.maximum.reduce([d,co(p)-alto,-(co(p)+prof),p[1]+3])
ol=lambda p:np.minimum(frente(p,-27,-74,25,38,10,3.4),frente(p,27,-74,25,38,10,3.4))
def pup(p):
    D=[]
    for s in(-1,1):
        d=frente(p,s*25,-68,16.5,26,8,5.4); x,z=p[0]-s*25,ZK-p[2]; z=-(z+68); a=(.94,.34); b=(.26,.96); D.append(np.maximum(d,-np.maximum(-(a[0]*z-a[1]*x),b[0]*z-b[1]*x)))
    return np.minimum(*D)
nz=lambda p:elip(p,(0,-raio(-32)*A,ZK+32),(17,12,13))
bc=lambda p:np.maximum.reduce([Poli_b(p[0],ZK-p[2]),co(p)-1.2,-(co(p)+9),p[1]+3])
Poli_b=Poli(bez(((-48,-12),(-32,-4),(32,-4),(48,-12)),((48,-12),(42,34),(-42,34),(-48,-12))))
lg=lambda p:np.maximum.reduce([np.sqrt(p[0]**2*.45+(ZK-p[2]-26)**2)-13,Poli_b(p[0],ZK-p[2])+3.5,co(p)-2.6,-(co(p)+7),p[1]+3])
bh=lambda p:np.minimum(frente(p,-73,-14,14,11,6,1.6),frente(p,73,-14,14,11,6,1.6))
def sb(p):
    d=None
    for s in(-1,1):
        P=[]
        for x,y in((s*46,-122),(s*36,-132),(s*24,-133),(s*13,-126)): P.append((x,-np.sqrt(max(raio(y)**2-x*x,1))*A-1,ZK-y))
        e=tubo(p,curva(P),7.5); d=e if d is None else np.minimum(d,e)
    return d
qH=np.radians(8); 
def lk(p): x,z=p[0],p[2]-(ZK+172); return x*np.cos(qH)-z*np.sin(qH),p[1]-2,x*np.sin(qH)+z*np.cos(qH)
PCk=Poli(np.array([(-46,-6),(46,-6),(42,36),(36,44),(-36,44),(-42,36)],float),m=70)
cpk=lambda q:np.maximum(PCk(q[0],q[2]),0)+0 if 0 else np.maximum(PCk(q[0],q[2]),np.sqrt((q[0]/50)**2+(q[1]/33)**2)*33-33)-3
abk=lambda q:np.maximum((np.sqrt((q[0]/84)**2+(q[1]/42)**2)-1)*42,np.abs(q[2]+4)-5)-3
ch=lambda p:smin(cpk(lk(p)),abk(lk(p)),4)
ft=lambda p:(lambda q:np.maximum.reduce([cpk(q)-3.4,2-q[2],q[2]-20]))(lk(p))
def argola(p): x,z=p[0]-6,p[2]-(ZK+230); return np.hypot(np.hypot(x,z)-16,(p[1]-6)*.95)-8.2
BK={s:curva([(s*78,2,ZK-8),(s*112,0,ZK-10),(s*126,-2,ZK+14),(s*124,-2,ZK+34)]) for s in(-1,1)}
br=lambda p:np.minimum(tubo(p,BK[-1],13),tubo(p,BK[1],13))
def mk(p):
    D=None
    for s in(-1,1):
        q=(p[0]-s*123,p[1]+2,p[2]-ZK-46); d=elip(q,(0,0,8),(23,17,22))
        for a,b in(((-11,0,16),(-16,0,36)),((1,0,20),(1,0,42)),((12,0,16),(18,0,34))): d=smin(d,cap(q,a,b,11),5)
        d=smin(d,cap(q,(-s*12,0,4),(-s*27,0,16),10),6); d=np.minimum(d,elip(q,(0,0,-13),(22,18,9))); D=d if D is None else np.minimum(D,d)
    return D
def sp(p):
    D=None
    for s in(-1,1): d=smin(elip(p,(s*46,-6,24),(29,24,24)),elip(p,(s*56,-14,18),(33,26,19)),12); D=d if D is None else np.minimum(D,d)
    return np.maximum(D,2.17-p[2])
COSTA=24.13
ORD=[('pupilas','preto',pup),('olhos','luva',ol),('nariz','nariz',nz),('lingua','ling',lg),('boca','boca',bc),('sobrancelhas','preto',sb),('bochechas','boch',bh),('fita','verm',ft),('chapeu','palha',lambda p:np.minimum(ch(p),argola(p))),('forminha','papel',frm),('sapatos','verm',sp),('maos','luva',mk),('corpo','massa',co),('bracos','preto',br)]
def fund(p): # tudo junto, um solido so
    d=None
    for _,_,f in ORD: e=f(p); d=e if d is None else np.minimum(d,e)
    return np.maximum(d,p[1]-COSTA)
def furo(p): x,z=p[0]-6,p[2]-(ZK+230); return np.hypot(x,z)-7.8
def malhas(h=1.):
    bx=((-162,-62,-2),(162,COSTA+4,380)); a,b=np.array(bx[0])-2.137,np.array(bx[1])+2.; n=np.ceil((b-a)/h).astype(int)+1; ax=[(a[i]+h*np.arange(n[i])).astype('f4') for i in range(3)]; p=np.meshgrid(*ax,indexing='ij'); O={}; ja=None; tudo=None
    def mc(V): v,t,_,_=marching_cubes(V,0,spacing=(h,)*3); m=trimesh.Trimesh(v+a,t[:,::-1],process=True); m.invert() if m.volume<0 else 0; return m
    for nm,c,f in ORD:
        d=np.maximum(f(p),p[1]-COSTA).astype('f4'); 
        if nm!='chapeu': pass
        d=np.maximum(d,-furo(p)); tudo=d if tudo is None else np.minimum(tudo,d)
        if ja is not None: d=np.maximum(d,-ja)
        ja=f(p).astype('f4') if ja is None else np.minimum(ja,f(p)); m=mc(d); m=trimesh.util.concatenate([x for x in m.split(only_watertight=False) if abs(x.volume)*EK**3>.4]); O[nm]=(c,m)
    O['_tudo']=('massa',mc(tudo)); return O
if __name__=='__main__':
    import sys; O=malhas(float(sys.argv[1]) if len(sys.argv)>1 else .8); pickle.dump(O,open('chaveiro.pkl','wb')); M=O['_tudo'][1]; print('um corpo so:',len(M.split())==1,'fechado:',M.is_watertight,'mm',(M.extents*EK).round(1),'cm3',round(M.volume*EK**3/1000,1))
    for n,(c,m) in O.items(): print(n,m.is_watertight,(m.extents*EK).round(1))
