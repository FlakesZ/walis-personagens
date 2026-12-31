import pickle,json,struct,math; from geo import *; from mathutils.bvhtree import BVHTree; from mathutils import Vector
PC,OSS,NO=pickle.load(open('dr.pkl','rb'))
def nor(V,F):
    n=np.zeros_like(V); f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
    # solda por posicao para nao abrir costura
    _,inv=np.unique(np.round(V,5),axis=0,return_inverse=True); inv=inv.ravel(); s=np.zeros((inv.max()+1,3)); [np.add.at(s,inv[F[:,i]],f) for i in range(3)]; n=s[inv]; return n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-12)
gr={'papel':'corpo','papel2':'corpo','asa':'asa','brilho':'brilho','luz':'luz'}; G={}
oc=[(V,tri(F)) for V,F,c,W,m,N in PC if m in('papel','brilho') or (m=='papel2')]
vs=np.concatenate([v for v,_ in oc]); k=0; fs=[]
for v,f in oc: fs.append(f+k); k+=len(v)
T=BVHTree.FromPolygons(vs.tolist(),np.concatenate(fs).tolist()); 
i=np.arange(40)+.5; ph=np.arccos(1-i/40); th=np.pi*(1+5**.5)*i; HS=np.stack([np.cos(th)*np.sin(ph),np.sin(th)*np.sin(ph),np.cos(ph)],-1)
for V,F,c,W,m,N in PC:
    F=tri(F); n=nor(V,F) if N is None else N; f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
    if (np.einsum('ij,ij->i',f,n[F[:,0]])).sum()<0: F=F[:,::-1]
    ao=np.ones(len(V))
    if m in('papel','papel2'):
        for j,(p,q) in enumerate(zip(V,n)):
            a=np.cross(q,[0,1,0] if abs(q[1])<.9 else [1,0,0]); a/=np.linalg.norm(a)+1e-9; b=np.cross(q,a); D=HS@np.stack([a,b,q]); h=0; o=Vector(p+q*.012)
            for d in D:
                r=T.ray_cast(o,Vector(d),.55)
                if r[3] is not None: h+=1-r[3]/.55*.8
            ao[j]=1-.85*h/40
    G.setdefault(gr[m],[]).append((V,F,c*(ao[:,None]**1.25),n,W))
buf=b''; meta={'ossos':[[n,NO.index(o[0]) if o[0] else -1,*np.round(o[1],4).tolist()] for n,o in OSS.items()],'g':{}}
def add(a):
    global buf; buf+=b'\0'*(-len(buf)%4); o=len(buf); buf+=a.tobytes(); return o
for g,L in G.items():
    V=np.concatenate([l[0] for l in L]); C_=np.concatenate([l[2] for l in L]); N=np.concatenate([l[3] for l in L]); W=np.concatenate([l[4] for l in L]); k=0; F=[]
    for l in L: F.append(l[1]+k); k+=len(l[0])
    F=np.concatenate(F); ix=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,ix,1); w/=w.sum(1,keepdims=True); wi=np.round(w*255).astype(int); wi[:,0]+=255-wi.sum(1); assert len(V)<65536
    # cor guardada em sRGB para nao perder escuro
    s=np.clip(C_,0,1); s=np.where(s<.0031308,s*12.92,1.055*s**(1/2.4)-.055)
    meta['g'][g]=dict(n=len(V),t=len(F)*3,p=add(np.round(V*8000).astype('<i2')),N=add(np.round(np.c_[N,np.zeros(len(N))]*127).astype('i1')),c=add(np.c_[np.round(s*255),np.full(len(s),255)].astype('u1')),j=add(ix.astype('u1')),w=add(wi.astype('u1')),i=add(F.astype('<u2')))
    print(g,len(V),len(F))
j=json.dumps(meta,separators=(',',':')).encode(); j+=b' '*(-len(j)%4); open('dragao.bin','wb').write(struct.pack('<I',len(j))+j+buf); print(len(buf))
