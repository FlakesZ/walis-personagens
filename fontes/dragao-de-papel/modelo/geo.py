import sys
import numpy as np
from base import campo,smax,smin,ss,srgb
R=np.random.default_rng(3)
A=lambda *a: np.array(a,float)
# ---------- esqueleto (x direita, y cima, z frente): nome:(pai,cabeca,ponta)
CAU=[A(0,.02,-.62),A(0,.04,-.90),A(0,.04,-1.18),A(0,.02,-1.45),A(0,.0,-1.72),A(0,-.01,-1.98),A(0,.0,-2.23),A(0,.03,-2.46),A(0,.07,-2.66)]
OSS={'raiz':(None,A(0,0,0),A(0,.2,0)),'quadril':('raiz',A(0,0,-.1),A(0,.02,-.62)),'peito':('raiz',A(0,0,-.1),A(0,.08,.50)),'pescoco':('peito',A(0,.08,.46),A(0,.50,.80)),'cabeca':('pescoco',A(0,.50,.80),A(0,.95,1.12)),'mandibula':('cabeca',A(0,.60,1.12),A(0,.56,1.62))}
for i in range(8): OSS[f'cauda{i}']=('quadril' if i==0 else f'cauda{i-1}',CAU[i],CAU[i+1])
P=dict(S=A(.27,.33,.24),E=A(.98,.50,-.02),W=A(1.66,.55,.40),F1=A(3.05,.50,.02),F2=A(2.72,.45,-.92),F3=A(2.02,.40,-1.42),F4=A(1.24,.36,-1.42),K=A(.62,.30,-1.12),Q=A(.20,.26,-.62))
for s,l in((1,'D'),(-1,'E')):
    m=A(s,1,1); q={k:v*m for k,v in P.items()}
    OSS['asa1'+l]=('peito',q['S'],q['E']); OSS['asa2'+l]=('asa1'+l,q['E'],q['W'])
    for i in range(1,5): OSS[f'dedo{i}{l}']=('asa2'+l,q['W'],q[f'F{i}'])
    OSS['braco'+l]=('peito',A(.30,-.14,.40)*m,A(.44,-.38,.56)*m); OSS['mao'+l]=('braco'+l,A(.44,-.38,.56)*m,A(.42,-.44,.80)*m)
    OSS['perna'+l]=('quadril',A(.27,-.16,-.42)*m,A(.36,-.34,-.78)*m); OSS['pe'+l]=('perna'+l,A(.36,-.34,-.78)*m,A(.37,-.40,-1.06)*m)
    OSS['orelha'+l]=('cabeca',A(.47,1.02,.93)*m,A(.98,1.34,.66)*m); OSS['olho'+l]=('cabeca',A(.255,.99,1.375)*m,A(.33,1.0,1.62)*m); OSS['palp'+l]=('cabeca',A(.255,.99,1.375)*m,A(.255,1.2,1.375)*m)
NO=list(OSS)
# ---------- campos
def cap(X,Y,Z,a,b,ra,rb):
    d=b-a; t=np.clip(((X-a[0])*d[0]+(Y-a[1])*d[1]+(Z-a[2])*d[2])/(d@d),0,1); return np.sqrt((X-a[0]-t*d[0])**2+(Y-a[1]-t*d[1])**2+(Z-a[2]-t*d[2])**2)-(ra+(rb-ra)*t)
def eli(X,Y,Z,c,r):
    x,y,z=(X-c[0])/r[0],(Y-c[1])/r[1],(Z-c[2])/r[2]; k=np.sqrt(x*x+y*y+z*z); g=np.sqrt((x/r[0])**2+(y/r[1])**2+(z/r[2])**2)+1e-9; return k*(k-1)/g
RC=[.37,.315,.262,.215,.172,.135,.10,.072,.045]
def corpo(X,Y,Z):
    x=np.abs(X)
    d=smin(eli(X,Y,Z,(0,-.03,.22),(.47,.45,.56)),eli(X,Y,Z,(0,-.03,-.34),(.455,.42,.52)),.22)
    for i in range(8): d=smin(d,cap(X,Y,Z,CAU[i],CAU[i+1],RC[i],RC[i+1]),.10 if i==0 else .03)
    d=smin(d,cap(X,Y,Z,A(0,.10,.46),A(0,.52,.86),.335,.29),.16)
    d=smin(d,eli(x,Y,Z,(.285,-.17,-.46),(.20,.25,.29)),.09)
    d=smin(d,cap(x,Y,Z,A(.33,-.27,-.62),A(.36,-.36,-.86),.135,.10),.06)
    d=smin(d,eli(x,Y,Z,(.37,-.40,-1.0),(.125,.095,.175)),.05)
    for k in(-1,0,1): d=smin(d,eli(x,Y,Z,(.37+k*.075,-.40-.0*k,-1.155+abs(k)*.02),(.052,.052,.065)),.03)
    d=smin(d,cap(x,Y,Z,A(.33,-.13,.42),A(.45,-.37,.55),.125,.10),.07)
    d=smin(d,cap(x,Y,Z,A(.45,-.37,.55),A(.42,-.43,.76),.10,.092),.04)
    for k in(-1,0,1): d=smin(d,cap(x,Y,Z,A(.42+k*.04,-.43,.80),A(.42+k*.075,-.46,.90-abs(k)*.02),.045,.036),.025)
    # placas da barriga: sulcos rasos
    return d
def cab(X,Y,Z):
    x=np.abs(X)
    d=eli(X,Y,Z,(0,.93,1.02),(.60,.53,.55))
    d=smin(d,eli(X,Y,Z,(0,.70,1.46),(.385,.265,.37)),.20)
    d=smin(d,eli(x,Y,Z,(.33,.74,1.18),(.26,.24,.27)),.12)      # bochecha
    d=smin(d,eli(x,Y,Z,(.13,.845,1.735),(.085,.07,.075)),.07)    # narina
    d=smin(d,eli(x,Y,Z,(.27,1.20,1.36),(.20,.055,.10)),.09)      # arcada
    d=smax(d,-eli(x,Y,Z,(.150,.852,1.812),(.026,.022,.05)),.02)
    d=smax(d,-eli(x,Y,Z,(.255,.99,1.40),(.212,.242,.20)),.03)
    return d
def boca(X,Y,Z): return Y-(.590+.62*X*X-.05*np.clip(Z-1.45,0,1)-.10*ss(1.42,1.16,Z)*0+.035*ss(.30,.42,np.abs(X)))
def sup(X,Y,Z): return smax(cab(X,Y,Z),np.minimum(1,-(boca(X,Y,Z)-.004)+(1-ss(1.19,1.23,Z))*-.5),.018)
def inf(X,Y,Z): return smax(smax(cab(X,Y,Z)+.012,boca(X,Y,Z)+.006,.02),1.20-Z,.02)
def simp(V,F,n):
    import fast_simplification as fs
    if len(F)<=n: return V,F
    v,f=fs.simplify(V.astype(np.float32),F.astype(np.int32),1-n/len(F)); return v.astype(float),f
def grad(f,V,e=.004):
    g=np.stack([f(*(V+e*np.eye(3)[i]).T)-f(*(V-e*np.eye(3)[i]).T) for i in range(3)],-1); return g/(np.linalg.norm(g,axis=1,keepdims=True)+1e-9)
# ---------- pesos
RAIO={'quadril':.42,'peito':.45,'pescoco':.30,'cabeca':.55,**{f'cauda{i}':RC[i] for i in range(8)},**{a+l:r for l in 'DE' for a,r in(('braco',.12),('mao',.10),('perna',.17),('pe',.12))}}
def pesos(V,nomes,pot=5):
    W=np.zeros((len(V),len(NO)))
    for n in nomes:
        _,a,b=OSS[n]; d=b-a; t=np.clip(((V-a)@d)/(d@d),0,1); W[:,NO.index(n)]=(1/(np.linalg.norm(V-a-t[:,None]*d,axis=1)/RAIO[n]+.12))**pot
    i=np.argsort(-W,1)[:,4:]; np.put_along_axis(W,i,0,1); return W/W.sum(1,keepdims=True)
def fixo(n,o): W=np.zeros((n,len(NO))); W[:,NO.index(o)]=1; return W
C={k:srgb(v) for k,v in dict(v='#d63a32',v2='#e8553f',vs='#a8242a',b='#fbe3b0',b2='#f1c988',o='#f79a2b',o2='#ffc04a',osc='#d9691d',cr='#fff0cf',cr2='#dfc08a',dentro='#5c1524',lin='#ef7f78').items()}
PC=[]   # (nome, V,F,cor,W,N ou None,mat)
def tri(F): return np.concatenate([F[:,[0,1,2]],F[:,[0,2,3]]]) if F.shape[1]==4 else F
def poe(V,F,cor,W,mat='papel',N=None,dn=None):
    V=np.asarray(V,float); F=tri(np.asarray(F))
    if N is None and mat!='asa' or dn is not None:
        f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); q=(f.sum(0)@dn) if dn is not None else (f*(V[F].mean(1)-V.mean(0))).sum()
        if q<0: F=F[:,::-1]
    cor=np.broadcast_to(cor,(len(V),3)); PC.append((V,np.asarray(F),np.array(cor),W,mat,N))
def grade(n,m): i=np.arange(n*m).reshape(n,m); return np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4)
