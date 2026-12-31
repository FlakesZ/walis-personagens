# encaixe: distancia de cada vertice de uma peca ate o solido vizinho. Negativo = invade; ~0,2 mm = folga certa
import pickle,trimesh,numpy as np,itertools
from scipy.spatial import cKDTree
from zeca import PEC,ESC
O=pickle.load(open('zeca.pkl','rb')); N=list(O); ruim=0
for a,b in itertools.permutations(N,2):
    A,B=O[a][1],O[b][1]; lo=B.bounds[0]-2; hi=B.bounds[1]+2; v=A.vertices[((A.vertices>lo)&(A.vertices<hi)).all(1)]
    if not len(v): continue
    if len(v)>60000: v=v[::len(v)//60000+1]
    d=PEC[b][1]([v[:,0],v[:,1],v[:,2]])*ESC; m=d.min()
    if m<1.2 and a<b or m<.05: print(f'{a:20s} em {b:20s} menor distancia {m:+.2f} mm'); ruim+=m<-.03
print('invasoes:',ruim); print('maior peca',max((m.extents.max()*ESC,n) for n,(c,m) in O.items()))
