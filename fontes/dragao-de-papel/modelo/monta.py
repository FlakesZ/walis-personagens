import sys,time,pickle; t0=time.time()
import pecas; from geo import *
print(len(pecas.PC),'pecas',sum(len(p[1]) for p in pecas.PC),'tri',round(time.time()-t0)); pickle.dump((PC,OSS,NO),open('dr.pkl','wb'))
