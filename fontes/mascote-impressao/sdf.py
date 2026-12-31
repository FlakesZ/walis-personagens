# solidos por funcao de distancia: cada peca nasce fechada, e a folga do encaixe e so um deslocamento
import numpy as np
from scipy.spatial import cKDTree
from scipy.ndimage import map_coordinates
from matplotlib.path import Path
def bez(*S,n=60):
    P=[]
    for a,b,c,d in S:
        t=np.linspace(0,1,n,endpoint=False)[:,None]; a,b,c,d=map(np.array,(a,b,c,d)); P.append((1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d)
    return np.vstack(P)
class Poli:   # distancia com sinal a um poligono 2D
    def __init__(s,P,m=60,h=.5):
        P=np.asarray(P,float); L=[]
        for a,b in zip(P,np.roll(P,-1,0)): k=max(2,int(np.hypot(*(b-a))/.15)); L.append(a+(b-a)*np.linspace(0,1,k,endpoint=False)[:,None])
        s.o=P.min(0)-m; q=P.max(0)+m; s.h=h; n=((q-s.o)/h).astype(int)+2; X,Y=np.meshgrid(*[s.o[i]+h*np.arange(n[i]) for i in(0,1)],indexing='ij'); Q=np.c_[X.ravel(),Y.ravel()]; d=cKDTree(np.vstack(L)).query(Q)[0]; d[Path(P).contains_points(Q)]*=-1; s.g=d.reshape(X.shape).astype('f4')
    def __call__(s,a,b): return map_coordinates(s.g,[(a-s.o[0])/s.h,(b-s.o[1])/s.h],order=1,mode='nearest')
def elip(p,c,r,R=None):
    q=[p[i]-c[i] for i in range(3)]
    if R is not None: q=[sum(q[j]*R[j,i] for j in range(3)) for i in range(3)]
    k0=np.sqrt(sum((q[i]/r[i])**2 for i in range(3))); k1=np.sqrt(sum((q[i]/r[i]**2)**2 for i in range(3)))+1e-6; return k0*(k0-1)/k1
def cap(p,a,b,r,r2=None):
    a=np.array(a,float); b=np.array(b,float); ab=b-a; t=np.clip(sum((p[i]-a[i])*ab[i] for i in range(3))/(ab@ab),0,1); d=np.sqrt(sum((p[i]-a[i]-t*ab[i])**2 for i in range(3))); return d-(r if r2 is None else r+(r2-r)*t)
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def curva(P,n=22):
    P=np.array(P,float); Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); O=[]
    for i in range(1,len(Q)-2):
        for t in np.linspace(0,1,max(3,n//(len(P)-1)),endpoint=False): O.append(.5*((2*Q[i])+(-Q[i-1]+Q[i+1])*t+(2*Q[i-1]-5*Q[i]+4*Q[i+1]-Q[i+2])*t*t+(-Q[i-1]+3*Q[i]-3*Q[i+1]+Q[i+2])*t**3))
    return np.vstack(O+[P[-1]])
def tubo(p,P,r): 
    d=None
    for a,b in zip(P[:-1],P[1:]): e=cap(p,a,b,r); d=e if d is None else np.minimum(d,e)
    return d
def cilz(p,c,r,z0,z1,re=0):   # cilindro em pe, borda arredondada re
    d=np.hypot(p[0]-c[0],p[1]-c[1])-r+re; e=np.maximum(z0+re-p[2],p[2]-z1+re); return np.minimum(np.maximum(d,e),0)+np.hypot(np.maximum(d,0),np.maximum(e,0))-re
