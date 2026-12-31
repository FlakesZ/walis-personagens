from geo import *
H=.022
bn=['quadril','peito','pescoco']+[f'cauda{i}' for i in range(8)]+[a+l for l in 'DE' for a in('braco','mao','perna','pe')]
V,F=simp(*campo(corpo,(-.75,-.65,-2.80),(.75,1.0,1.25),H),13000); N=grad(corpo,V)
def eixo(z): # centro da barriga
    return np.interp(z,[-2.7,-1.7,-.9,-.3,.3,.7,1.0],[.05,0,.04,-.03,-.03,.2,.5])
x,y,z=V.T; bar=ss(-.38,-.52,N[:,1])*(np.abs(x)<.36)*(z>-2.3); larg=.30*ss(-2.4,-.9,z)+.02; bar=ss(larg+.02,larg-.02,np.abs(x))*ss(.02,-.06,y-eixo(z))*(y>-.6)
perto=np.minimum(np.abs(np.abs(x)-.36)/.2,1); bar=bar*(~((np.abs(x)>.24)&(y<-.28)))
fr=ss(.72,.86,z)*0
col=C['v']*(1-bar[:,None])+C['b']*bar[:,None]
sul=np.abs(((z*6.2)%1)-.5)*2; col=np.where((bar>.5)[:,None],C['b']*(1-(ss(.80,1,sul))[:,None])+C['b2']*ss(.80,1,sul)[:,None],col)
unh=((np.abs(x)>.2)&(z<-1.165)&(y<-.3))
col=np.where(unh[:,None],C['cr'],col); mao=(np.abs(x)>.3)&(z>.885)&(y<-.38); col=np.where(mao[:,None],C['cr'],col)
sola=ss(.10,.06,np.sqrt(((np.abs(x)-.37)/1)**2+((y+.40)/1)**2))*(z<-1.05)*(z>-1.168); 
W=pesos(V,bn)
for l,s in(('D',1),('E',-1)): # sem mistura entre os lados
    for a in('braco','mao','perna','pe'): W[:,NO.index(a+l)]*=ss(-.02,.12,s*x)
W/=W.sum(1,keepdims=True); poe(V,F,col,W,N=N)
# cabeca
def corcab(V,N):
    x,y,z=V.T; c=np.tile(C['v'],(len(V),1)); q=ss(.03,-.03,y-(.60-.0*z)); 
    f=ss(.70,.56,y)*ss(1.02,1.22,z); c=c*(1-f[:,None])+C['b']*f[:,None]
    b=np.exp(-(((np.abs(x)-.44)/.10)**2+((y-.78)/.085)**2+((z-1.36)/.16)**2))*.75; return c*(1-b[:,None])+C['lin']*b[:,None]
for f,o in((sup,'cabeca'),(inf,'mandibula')):
    V,F=simp(*campo(f,(-.75,.30,.40),(.75,1.55,1.95),.0155),12000 if o=='cabeca' else 4500); N=grad(f,V); c=corcab(V,N)
    m=(np.abs(boca(*V.T))<.03)&(cab(*V.T)<-.018)|((V[:,2]<1.2)&(o=='mandibula')&(cab(*V.T)<-.03))
    c=np.where(m[:,None],C['dentro'],c); nar=np.exp(-(((np.abs(V[:,0])-.150)/.03)**2+((V[:,1]-.852)/.026)**2+((V[:,2]-1.80)/.05)**2)**2); c=c*(1-.7*nar[:,None])
    W=fixo(len(V),o)
    if o=='cabeca': k=ss(.80,.62,V[:,1])*ss(1.05,.80,V[:,2]); W[:,NO.index('cabeca')]=1-k*.6; W[:,NO.index('pescoco')]=k*.6
    poe(V,F,c,W,N=N)
# garganta escura e lingua
def esf(c,r,n=14,m=10):
    a=np.linspace(0,2*np.pi,n+1); b=np.linspace(0,np.pi,m); a,b=np.meshgrid(a,b); V=np.stack([np.sin(b)*np.cos(a),np.cos(b),np.sin(b)*np.sin(a)],-1).reshape(-1,3); return V*A(*np.broadcast_to(r,3))+c,tri(grade(m,n+1)),V
V,F,_=esf(A(0,.62,1.22),(.27,.09,.16)); poe(V,F,C['dentro']*.6,fixo(len(V),'cabeca'))
V,F,_=esf(A(0,.575,1.45),(.15,.035,.24)); poe(V,F,C['lin'],fixo(len(V),'mandibula'))
# cone curvo (chifre, dente, garra)
def tubo(P,r,n=8,fecha=True):
    P=np.asarray(P,float); T=np.gradient(P,axis=0); T/=np.linalg.norm(T,axis=1,keepdims=True); up=A(0,1,0) if abs(T[0,1])<.8 else A(1,0,0); O=[]
    u=np.cross(T[0],up); u/=np.linalg.norm(u)
    for p,t,q in zip(P,T,r):
        u=u-t*(u@t); u/=np.linalg.norm(u); v=np.cross(t,u); a=np.arange(n+1)/n*2*np.pi; O.append(p+q*(np.cos(a)[:,None]*u+np.sin(a)[:,None]*v))
    return np.concatenate(O),tri(grade(len(P),n+1))
def bez(a,b,c,n): t=np.linspace(0,1,n)[:,None]; return a*(1-t)**2+2*b*t*(1-t)+c*t*t
for s,l in((1,'D'),(-1,'E')):
    m=A(s,1,1)
    n=17; p=bez(A(.235,1.36,.98)*m,A(.33,1.68,.96)*m,A(.27,1.90,.70)*m,n); t=np.linspace(0,1,n); r=.105*(1-t)**.8+.012; r*=1-.10*((np.arange(n)%4)==3); V,F=tubo(p,r,12); k=np.repeat(t,13)[:,None]; poe(V,F,C['cr']*(1-k*.9)+C['cr2']*k*.9*1.0,fixo(len(V),'cabeca'))
    p=bez(A(.20,.65,1.70)*m,A(.215,.59,1.735)*m,A(.205,.53,1.725)*m,6); V,F=tubo(p,A(.044,.042,.036,.028,.017,.002),8); poe(V,F,C['cr'],fixo(len(V),'cabeca'),'brilho')
    # olho: aneis exatos por angulo, olhando para frente e um pouco para fora
    g=A(.30*s,.02,1); g/=np.linalg.norm(g); ux=np.cross(A(0,1,0),g); ux/=np.linalg.norm(ux); uy=np.cross(g,ux); an=[0,8,19,19,24,38,38,41,41,60,85,115]; cs=['#170b0c']*3+['#ffb02e','#f28a1c','#c65a10']+['#5a1d12']*2+['#fffaf0']*4
    nn=36; a=np.arange(nn+1)/nn*2*np.pi; Vv=[];Cc=[]
    for q,h in zip(an,cs):
        q=np.radians(q); d=np.cos(q)*g+np.sin(q)*(np.cos(a)[:,None]*ux+np.sin(a)[:,None]*uy); Vv.append(d); Cc.append(np.tile(srgb(h),(nn+1,1)))
    D=np.concatenate(Vv); o=OSS['olho'+l][1]; rr=A(.195,.222,.195); poe(o+D*rr,tri(grade(len(an),nn+1))[:, ::-1],np.concatenate(Cc),fixo(len(D),'olho'+l),'brilho',D/rr/np.linalg.norm(D/rr,axis=1,keepdims=True))
    for (ox,oy,rq) in((.075*1,.10,.052),(-.07,-.085,.026)):
        c=g+ux*ox*4.6+uy*oy*4.2; c/=np.linalg.norm(c); a2=np.arange(15)/14*2*np.pi; b1=np.cross(A(0,1,0),c); b1/=np.linalg.norm(b1); b2=np.cross(c,b1); D=np.concatenate([[c]]+[[c+rq*5*(np.cos(q)*b1+np.sin(q)*b2)] for q in a2]); D/=np.linalg.norm(D,axis=1,keepdims=True); poe(o+D*rr*1.012,[[0,i,i+1] for i in range(1,15)],srgb('#ffffff'),fixo(len(D),'olho'+l),'luz')
    # palpebra: meia casca que gira
    n1,n2=13,25; th=np.linspace(-2.3,1.05,n1)[:,None]; ph=np.linspace(-np.pi/2,np.pi/2,n2)[None]; 
    D=np.stack([np.sin(ph)*np.ones_like(th),np.cos(ph)*np.cos(th*.78-.02),-np.cos(ph)*np.sin(th*.78-.02)+0*th],-1).reshape(-1,3); D[:,2]*=-1
    D=np.stack([D[:,0],D[:,1],D[:,2]],-1); D=D[:, [0,1,2]]; Fp=tri(grade(n1,n2)); ro=A(.206,.234,.234); poe(o+D*ro,Fp,C['v']*.93,fixo(len(D),'palp'+l),'papel')
    # sobrancelha de papel
    t=np.linspace(-1,1,11); c=np.stack([(.27+t*.155)*s,1.325+.055*(1-t*t)-.012*t,1.455-.05*t*t-.09*(t>0)*t],-1); w=.030*(1-.55*np.abs(t)**2); V=np.concatenate([c+A(0,1,0)*w[:,None],c-A(0,1,0)*w[:,None],c+A(0,1,0)*w[:,None]-A(0,0,.05),c-A(0,1,0)*w[:,None]-A(0,0,.05)]); i=np.arange(10); q=lambda a,b:np.stack([a+i,a+i+1,b+i+1,b+i],-1); Fb=tri(np.concatenate([q(0,11),q(22,0),q(11,33)])); poe(V,Fb,C['vs']*.7,fixo(len(V),'cabeca'))
    # orelha: leque de papel com 3 dobras
    b0,b1=A(.44,1.10,1.02)*m,A(.50,.88,.92)*m; pts=[A(1.02,1.40,.70),A(1.06,1.19,.60),A(.98,1.00,.58),A(.82,.86,.62)]; rai=np.stack([p*m for p in pts]); nt,nu=6,13; V=[];cc=[]
    for u in np.linspace(0,1,nu):
        f=u*3; k=min(int(f),2); f-=k; tip=rai[k]*(1-f)+rai[k+1]*f; base=b0*(1-u)+b1*u; tip=tip+(base-tip)*.42*(4*f*(1-f))*.55
        for t in np.linspace(0,1,nt): V.append(base*(1-t)+tip*t+A(-.03*s,.0,.06)*np.sin(t*np.pi)+A(0,0,.035)*(1 if abs(f-.5)<.3 else -.3)*t); cc.append(C['o']*(1-t)+C['o2']*t if t<.95 else C['osc'])
    poe(V,tri(grade(nu,nt)),cc,fixo(len(V),'orelha'+l),'asa')
    for u,tp in((0,rai[0]),(1/3,rai[1]),(2/3,rai[2]),(1,rai[3])):
        b=b0*(1-u)+b1*u; V,F=tubo(np.stack([b*(1-t)+tp*t+A(-.03*s,0,.055)*np.sin(t*np.pi) for t in np.linspace(-.12,1.03,6)]),np.linspace(.034 if u else .05,.008,6),6); poe(V,F,C['v'],fixo(len(V),'orelha'+l))
    # ---------- asa
    q={k:v*m for k,v in P.items()}; w1,w2='asa1'+l,'asa2'+l
    def reta(a,b,arc=0): return lambda t:a*(1-t)+b*t+A(0,arc,0)*np.sin(np.pi*t)
    d=lambda i:(reta(q['W'],q[f'F{i}'],.07),f'dedo{i}{l}')
    ray=[d(1),d(2),d(3),d(4),(reta(q['E'],q['K'],.03),w1),(reta(q['S'],q['Q'],0),'peito')]; ba=['W','W','W','W','E','S']; nt,nu=15,13
    for k in range(5):
        (fa,oa),(fb,ob)=ray[k],ray[k+1]; V=[];cc=[];W=[]
        for u in np.linspace(0,1,nu):
            esc=.24*4*u*(1-u) if k<4 else .16*4*u*(1-u)
            for t in np.linspace(0,1,nt):
                tt=t*(1-esc*.9); p=fa(tt)*(1-u)+fb(tt)*u; vin=1-abs(2*u-1); p=p+A(0,1,0)*(.10*np.sin(np.pi*u)*t+.035*(1-abs(((u*4)%2)-1))*t); V.append(p)
                c=C['osc']*(1-t)+C['o']*t if t<.5 else C['o']*(2-2*t)+C['o2']*(2*t-1); c=C['cr'] if t>.955 else c; cc.append(c)
                w=np.zeros(len(NO)); w[NO.index(oa)]+=1-u; w[NO.index(ob)]+=u
                if t<.18 and k in(3,4): z=1-t/.18; w*=1-z; w[NO.index(w2 if k==3 else w1)]+=z
                W.append(w)
        poe(V,tri(grade(nu,nt)),cc,np.array(W),'asa')
    # bordo de ataque S-E-W
    V=[];W=[]
    for u in np.linspace(0,1,9):
        a=q['S']*(1-u)+q['W']*u+A(0,0,.10*4*u*(1-u)); b=(q['S']*(1-2*u)+q['E']*2*u) if u<.5 else (q['E']*(2-2*u)+q['W']*(2*u-1))
        for t in np.linspace(0,1,5): V.append(a*t+b*(1-t)); w=np.zeros(len(NO)); k=ss(.35,.65,u); w[NO.index(w1)]=1-k; w[NO.index(w2)]=k; W.append(w)
    poe(V,tri(grade(9,5)),C['o'],np.array(W),'asa')
    # ossos da asa
    def osso(f,r0,r1,o,n=9,o0=None):
        t=np.linspace(0,1.02,n); V,F=tubo(np.stack([f(x) for x in t]),r0+(r1-r0)*t**.8,8); W=fixo(len(V),o)
        if o0: k=np.repeat(ss(.22,0,t)*.5,9); W=W*(1-k[:,None])+fixo(len(V),o0)*k[:,None]
        poe(V,F,C['v'] if r0<.07 else C['v'],W)
    osso(reta(q['S']-A(.10*s,.10,0),q['E'],.05),.125,.062,w1,11); osso(reta(q['E'],q['W'],.03),.066,.056,w2)
    for i in range(1,5): osso(ray[i-1][0],.046 if i>1 else .056,.011,f'dedo{i}{l}',11,w2)
    osso(ray[4][0],.034,.008,w1)
    for c,r,o in((q['E'],.078,w2),(q['W'],.076,w2)): V,F,_=esf(c,r,12,8); poe(V,F,C['v'],fixo(len(V),o))
    V,F=tubo(bez(q['W']+A(0,.03,.04),q['W']+A(.05*s,.10,.17),q['W']+A(.13*s,.03,.25),7),A(.045,.043,.038,.031,.022,.013,.002),8); poe(V,F,C['cr'],fixo(len(V),w2),'brilho')
# ---------- costas: linha superior por busca no campo
def topo(z,th,f=corpo,yc=None):
    c=A(0,eixo(z) if yc is None else yc,z); d=A(np.sin(th),np.cos(th),0); r=np.linspace(.02,.75,240); p=c+r[:,None]*d; D=f(*p.T); i=np.argmax(D>0); return p[i] if D[i]>0 else None
# escamas recortadas
def escama(p,n,dirz,tam,cor,W):
    d=dirz-n*(dirz@n); d/=np.linalg.norm(d); e=np.cross(n,d); o=[]
    for (a,b,h) in((-.42,-.45,.0),(.42,-.45,.0),(.56,.12,.10),(.34,.50,.17),(0,.68,.21),(-.34,.50,.17),(-.56,.12,.10),(0,.05,.17)): o.append(p+tam*(a*e+b*d+n*(h+.03)))
    V=np.array(o); base=[[7,0,1],[7,1,2],[7,2,3],[7,3,4],[7,4,5],[7,5,6],[7,6,0]]; k=np.array([.72,.72,.95,1.08,1.14,1.08,.95,.95])[:,None]
    poe(np.concatenate([V]),base,cor*k,np.tile(W,(8,1)),'papel2',dn=n)
zs=list(np.arange(.50,-2.30,-.112)); NW=lambda p:pesos(p[None],[b for b in bn if b[:-1] not in('braco','mao','perna','pe')])[0]
for i,z in enumerate(zs):
    rr=np.interp(z,[-2.66,-1.72,-.62,.5],[.05,.17,.37,.46]); n=max(3,int(round(2*1.95*rr/.128))); lim=1.75
    for j in range(n):
        th=(-lim+2*lim*(j+.5*(i%2)+.25)/n); p=topo(z,th)
        if p is None or abs(th)<.0: continue
        g=grad(corpo,p[None])[0]
        if abs(p[0])>.30 and p[1]<-.12: continue
        t=(th/lim)**2; c=(C['v2']*(.62+.0*t)+C['vs']*.38)*(1-t)+C['v2']*t; c=c*(1+.10*(R.random()-.5)*2); escama(p,g,A(0,0,-1),.128*(.55+.45*min(1,rr/.3)),c,NW(p))
for q,fi in enumerate(np.arange(.10,2.45,.185)):          # nuca e alto da cabeca
    c0=A(0,.93,1.02)
    for j in range(-5,6):
        a=(j+.5*(q%2))*.215
        if abs(a)>.98: continue
        di=A(np.sin(a),np.cos(a)*np.cos(fi),-np.cos(a)*np.sin(fi)); rr=np.linspace(.2,.8,240); q0=c0+rr[:,None]*di; D=cab(*q0.T); p=q0[np.argmax(D>0)]
        if min(np.linalg.norm((p-A(s*.235,1.38,.98))*A(1,.8,1)) for s in(1,-1))<.10 or np.linalg.norm(p-A(np.sign(p[0])*.47,1.0,.96))<.15: continue
        g=grad(cab,p[None])[0]; t=min(1,abs(a)/1.)**2; c=(C['v2']*.62+C['vs']*.38)*(1-t)+C['v2']*t; c=c*(1+.10*(R.random()-.5)*2); escama(p,g,A(0,-np.sin(fi),-np.cos(fi)),.138,c,fixo(1,'cabeca')[0])
# crista
def crista(p,n,alt,comp,W,cor,cor2):
    d=A(0,0,-1); d=d-n*(d@n); d/=np.linalg.norm(d); e=A(1,0,0); pr=[(-.55,-.10),(-.30,.42),(.10,.80),(.62,1.0),(.52,.55),(.50,.10),(.45,-.12)]
    L=[]; 
    for s in(1,-1):
        V=np.array([p+d*a*comp+n*b*alt+e*s*(.030 if b<.2 else .012 if b<.9 else 0) for a,b in pr]+[p+d*.12*comp+n*.35*alt+e*s*.05]); k=np.array([b for _,b in pr]+[.35])[:,None]; Fz=np.array([[7,i,(i+1)%7] for i in range(7)]); poe(V,Fz if s<0 else Fz[:,::-1],cor*(1-np.clip(k,0,1))+cor2*np.clip(k,0,1),np.tile(W,(8,1)),dn=e*s)
for z in np.arange(.40,-2.40,-.20):
    p=topo(z,0); n=grad(corpo,p[None])[0]; k=np.interp(z,[-2.4,-1.2,-.2,.5],[.45,.95,1.45,1.15]); crista(p-n*.02,n,.21*k,.15*k,NW(p),C['osc'],C['o2'])
for a,k in((1.30,1.25),(.75,1.35),(.18,1.2),(-.36,1.0)):   # cabeca e nuca
    di=A(0,np.cos(-a*1+0),-np.sin(a)) if 0 else A(0,np.sin(np.pi/2+ .55-a),np.cos(np.pi/2+.55-a)); c0=A(0,.93,1.02); r=np.linspace(.1,.9,300); q0=c0+r[:,None]*di; D=cab(*q0.T); p=q0[np.argmax(D>0)]; n=grad(cab,p[None])[0]; crista(p-n*.02,n,.20*k,.17*k,fixo(1,'cabeca')[0],C['osc'],C['o2'])
# ponta do rabo: folha de papel dobrada
b=CAU[8]; pr=[(0,0),(.17,.10),(.25,.28),(.16,.48),(0,.74),(-.16,.48),(-.25,.28),(-.17,.10)]
for s in(1,-1):
    V=np.array([b+A(a*1.15,.012*s,-.02-c*1.05)+A(0,.10*c,0) for a,c in pr]+[b+A(0,.05*s+.03,-.34)]); cc=np.array([C['osc']]+[C['o2']]*7+[C['o']]); Fz=np.array([[8,i,(i+1)%8] for i in range(8)]); poe(V,Fz if s>0 else Fz[:,::-1],cc,fixo(9,'cauda7'),'asa',dn=A(0,s,0))
V,F=tubo(np.stack([b+A(0,.10*c,-1.05*c+.03) for c in np.linspace(0,.70,7)]),np.linspace(.045,.008,7),8); poe(V,F,C['v'],fixo(len(V),'cauda7'))
