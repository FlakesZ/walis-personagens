import rend
c=rend.Cena('zeca.pkl',48,w=900,h=900); c.foto('p0.png',-24,8,3.45); 
c.s.render.resolution_x=1300
for n,o in c.O.items(): o.location=rend.EXP.get(n,(0,0,0))
c.foto('p1.png',-26,8,6.5,(0,-.2,1.12),20)
