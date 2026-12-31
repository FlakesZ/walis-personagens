// Dragao de papel: malha com esqueleto lida de dragao.bin e movimento todo calculado (nada gravado).
import*as T from'three';
const {sin,cos,PI,min,max,abs,exp,random}=Math,lim=(v,a,b)=>min(b,max(a,v)),mix=(a,b,t)=>a+(b-a)*t,sua=(a,b,x)=>{x=lim((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const RUIDO=`
 float dH(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float dN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(dH(i),dH(i+vec3(1,0,0)),f.x),mix(dH(i+vec3(0,1,0)),dH(i+vec3(1,1,0)),f.x),f.y),mix(mix(dH(i+vec3(0,0,1)),dH(i+vec3(1,0,1)),f.x),mix(dH(i+vec3(0,1,1)),dH(i+vec3(1)),f.x),f.y),f.z);}
 float dP(vec3 p){return dN(p*vec3(9,26,11))*.45+dN(p*vec3(38,17,30)+7.)*.33+dN(p*vec3(70,90,64))*.22;}`;
export function criaDragao(buf){
 const dv=new DataView(buf),nj=dv.getUint32(0,true),M=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,nj))),b0=4+nj;
 const uni={luzB:{value:new T.Color(1,.75,.45)},trans:{value:.85},brasa:{value:0}};
 const papel=(o,asa)=>{const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,metalness:0,...o});m.onBeforeCompile=s=>{Object.assign(s.uniforms,uni);
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRe;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRe=position;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vRe;uniform vec3 luzB;uniform float trans,brasa;'+RUIDO)
    .replace('#include <color_fragment>','#include <color_fragment>\nfloat fib=dP(vRe);diffuseColor.rgb*=.90+.20*fib;'+(asa?'float vei=abs(dN(vRe*vec3(7,3,7)+3.)-.5);diffuseColor.rgb*=1.-.16*(1.-smoothstep(.0,.05,vei));':''))
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
     {vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=dFdx(fib),hy=dFdy(fib);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 g=sign(det)*(hx*r1+hy*r2);normal=normalize(abs(det)*normal-.009*g);}`)
    .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n'+(asa?`#if NUM_DIR_LIGHTS>0
     {float k=max(0.,-dot(normal,directionalLights[0].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*diffuseColor.rgb*directionalLights[0].color*k*trans*.55;}
     #endif
     totalEmissiveRadiance+=diffuseColor.rgb*luzB*.05;`:`{float bo=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);totalEmissiveRadiance+=diffuseColor.rgb*luzB*bo*.35;}`)+(asa?'':'\ntotalEmissiveRadiance+=vec3(1.,.35,.06)*brasa*smoothstep(1.25,1.75,vRe.z)*smoothstep(.62,.5,vRe.y);'))};m.customProgramCacheKey=()=>'dragao'+(asa?1:0);return m};
 const mats={corpo:papel({side:T.DoubleSide}),asa:papel({side:T.DoubleSide,roughness:.72},true),brilho:new T.MeshStandardMaterial({vertexColors:true,roughness:.13}),luz:new T.MeshBasicMaterial({color:'#fff'})};
 const O={},L=[];M.ossos.forEach(([n,p,x,y,z])=>{const b=new T.Bone();b.name=n;const q=p<0?[0,0,0]:M.ossos[p].slice(2);b.position.set(x-q[0],y-q[1],z-q[2]);b.userData.p=b.position.clone();if(p>=0)L[p].add(b);L.push(b);O[n]=b});
 const g=new T.Group(),gira=new T.Group();gira.rotation.y=PI;g.add(gira);gira.add(L[0]);g.updateMatrixWorld(true);
 const inv=M.ossos.map(([,,x,y,z])=>new T.Matrix4().makeTranslation(-x,-y,-z)),esq=new T.Skeleton(L,inv),malhas=[],lin=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4,LT=new Float32Array(256).map((_,i)=>lin(i/255));
 for(const k in M.g){const a=M.g[k],ge=new T.BufferGeometry(),at=(n,A,c,o,nz)=>ge.setAttribute(n,new T.BufferAttribute(A,c,nz)),P=new Float32Array(a.n*3),I=new Int16Array(buf,b0+a.p,a.n*3),C=new Float32Array(a.n*3),U=new Uint8Array(buf,b0+a.c,a.n*4),Nn=new Float32Array(a.n*3),Ni=new Int8Array(buf,b0+a.N,a.n*4);
  for(let i=0;i<a.n*3;i++)P[i]=I[i]/8000;for(let i=0;i<a.n;i++)for(let j=0;j<3;j++){C[i*3+j]=LT[U[i*4+j]];Nn[i*3+j]=Ni[i*4+j]/127}
  at('position',P,3);at('normal',Nn,3);at('color',C,3);at('skinIndex',new Uint8Array(buf,b0+a.j,a.n*4),4);at('skinWeight',new Uint8Array(buf,b0+a.w,a.n*4),4,0,true);ge.setIndex(new T.BufferAttribute(new Uint16Array(buf,b0+a.i,a.t),1));
  const m=new T.SkinnedMesh(ge,mats[k]);m.frustumCulled=false;m.castShadow=k!=='luz';m.receiveShadow=k==='corpo';m.bind(esq,new T.Matrix4());gira.add(m);malhas.push(m)}
 const boca=new T.Object3D();boca.position.set(0,0,.72);O.mandibula.add(boca);
 // ---------- movimento
 const E={f:0,amp:.55,pl:0,vx:0,vy:0,fx:Array(8).fill(0),fy:Array(8).fill(0),olX:0,olY:0,bo:0,pis:2,pf:0,cabX:0,cabY:0,fe:0,me:0,ac:0,pvx:0,z:0};let tt=0;
 const am=(k,dt)=>1-exp(-k*dt);
 // e: vx,vy lateral e vertical (tela), fogo 0..1, dano 0..1, feliz 0..1, medo 0..1, rapido 0..1, olho:[x,y] -1..1, parado
 function anima(dt,e={}){tt+=dt;const vx=-(e.vx||0),vy=e.vy||0;E.vx=mix(E.vx,vx,am(7,dt));E.vy=mix(E.vy,vy,am(7,dt));E.ac=mix(E.ac,lim((vx-E.pvx)/max(dt,.004)*.01,-1,1),am(6,dt));E.pvx=vx;
  const sobe=lim(E.vy/6,-1,1),rap=e.rapido||0;let pl=sua(-.15,-.75,sobe)*.95;pl=max(pl,rap*.8);if(!e.parado)pl=max(pl,sua(.72,.9,sin(tt*.63)+.12*sin(tt*1.7))*(1-abs(sobe))*.75);E.pl=mix(E.pl,pl,am(4,dt));
  E.amp=mix(E.amp,(.62+.22*max(0,sobe))*(1-.86*E.pl),am(6,dt));E.f+=dt*(6.6+3.6*max(0,sobe)+(e.fogo?.8:0))*(1-.35*E.pl);
  // descida rapida, subida mais lenta
  const f=E.f+.38*sin(E.f),c=cos(f),s=sin(f),sub=max(0,-s)*(1-E.pl),A=E.amp,tre=E.pl*.018*sin(tt*21);
  for(const[l,k]of[['D',1],['E',-1]]){const vi=lim(E.vx*.05*k,-.3,.3);
   O['asa1'+l].rotation.set(-.10*s*(1-E.pl)-.05,k*(.16*sub+.30*rap-.05+.10*max(0,-vi)),k*(.16+A*c+.12*E.pl+vi*.45),'ZYX');
   O['asa2'+l].rotation.set(0,k*(.42*sub+.22*rap-.03),k*(-.10+A*.62*cos(f-.95)-.10*E.pl),'ZYX');
   for(let i=1;i<=4;i++){const q=(i-1)/3;O[`dedo${i}${l}`].rotation.set(0,k*mix(.40,-.10,q)*(sub+.35*rap),k*(A*.42*cos(f-1.55-q*.25)-.05+tre*(4-i)*k),'ZYX')}
   const o=O['orelha'+l];o.rotation.set(0,k*(.10+.28*rap+.35*(e.medo||0)+.05*sin(tt*9+k)),k*(-.05-.45*(e.dano||0)-.30*(e.medo||0)+.14*(e.feliz||0)+.06*sin(E.f-.8)-lim(E.vy*.03,-.2,.2)),'ZYX');
   O['braco'+l].rotation.set(.18*sin(E.f-1.2)*(1-E.pl)-.25+E.vy*.03,0,k*(.05+.10*(e.feliz||0))+E.ac*.3);O['mao'+l].rotation.x=-.35+.12*sin(E.f-1.8);
   O['perna'+l].rotation.set(.10*sin(E.f-1.6+k*.4)+E.vy*.04-.05,E.ac*.35,0);O['pe'+l].rotation.x=.14*sin(E.f-2.4+k*.4)+.15;
  }
  const bob=(1-E.pl)*A;O.raiz.position.y=-.13*bob*cos(f-.35)*1;O.peito.rotation.set(-.05*bob*s-sobe*.10,E.vx*.018,0);O.quadril.rotation.set(.07*bob*s+sobe*.08,-E.vx*.022,0);
  // rabo: cada osso segue o anterior com atraso
  let ax=E.vx*.055,ay=E.vy*.042;for(let i=0;i<8;i++){const a=am(15-i*1.2,dt);E.fx[i]=mix(E.fx[i],ax,a);E.fy[i]=mix(E.fy[i],ay,a);ax=E.fx[i];ay=E.fy[i];const q=i/7;O['cauda'+i].rotation.set(E.fy[i]*(.35+q*.4)+.055*(.4+q)*sin(E.f-1-i*.55)*(1-.5*E.pl),-E.fx[i]*(.35+q*.45)+.045*(.3+q)*sin(tt*2.1-i*.6)+(e.feliz||0)*.16*sin(tt*9-i*.7),E.fx[i]*.06)}
  // cabeca: olha para onde vai
  const ol=e.olho||[0,0],lx=lim(-ol[0],-1,1),ly=lim(ol[1],-1,1);E.cabX=mix(E.cabX,ly,am(6,dt));E.cabY=mix(E.cabY,lx,am(6,dt));E.olX=mix(E.olX,lx,am(16,dt));E.olY=mix(E.olY,ly,am(16,dt));
  O.pescoco.rotation.set(-E.cabX*.16+.05*bob*s+(e.fogo||0)*.08,E.cabY*.22,0);O.cabeca.rotation.set(-E.cabX*.22+.05*bob*sin(f-.5)-(e.fogo||0)*.12+(e.dano||0)*.25*sin(tt*30),E.cabY*.34,-E.cabY*.10+(e.rola||0)*.6+.04*sin(tt*1.3));
  for(const l of'DE')O['olho'+l].rotation.set(-E.olY*.26,E.olX*.30,0);
  // boca e palpebra
  E.fe=mix(E.fe,e.fogo?1:0,am(e.fogo?26:9,dt));E.bo=mix(E.bo,max(e.dano?.5:0,(e.feliz||0)*(.30+.10*sin(tt*8)),e.boca||0),am(10,dt));O.mandibula.rotation.x=max(E.fe*(.60+.05*sin(tt*47)),E.bo);uni.brasa.value=E.fe*(1.2+.4*sin(tt*39));
  E.pis-=dt;if(E.pis<0){E.pf=1;E.pis=1.6+random()*3.4}E.pf=max(0,E.pf-dt*6);const pc=max(sin(E.pf*PI)*1.55,(e.dano||0)*1.35,(e.feliz||0)*.30,E.fe*.22)-(e.medo||0)*.28;O.palpD.rotation.x=O.palpE.rotation.x=pc;
 }
 return{g,O,mats,uni,malhas,boca,anima,E,solta(){malhas.forEach(m=>m.geometry.dispose());Object.values(mats).forEach(m=>m.dispose());esq.dispose()}};
}
