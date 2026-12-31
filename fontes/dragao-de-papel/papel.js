// Papel: recorte de geometria, texturas de fibra geradas na carga e o material PBR com luz atravessando.
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const {sin,cos,PI,abs,min,max,hypot,random,sign,floor,sqrt}=Math;
export const lim=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,sua=(a,b,x)=>{x=lim((x-a)/(b-a),0,1);return x*x*(3-2*x)},am=(k,dt)=>1-Math.exp(-k*dt);
export const semente=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const CREME='#fff3dc',KRAFT='#c79a68';
export const M=(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz));
export const junta=l=>{const g=mergeGeometries(l);l.forEach(x=>x.dispose());return g};

// Cada vertice leva: color.rgb = cor, color.a = quanto aceita a tinta da instancia,
// aP = (luz que atravessa, balanco do vento, janela/lampada acesa, oclusao assada), uv = plano do papel em unidades do mundo.
const uvPlana=g=>{const p=g.attributes.position,n=g.attributes.normal,u=new Float32Array(p.count*2);for(let i=0;i<p.count;i+=3){let x=0,y=0,z=0;for(let k=0;k<3;k++){x+=n.getX(i+k);y+=n.getY(i+k);z+=n.getZ(i+k)}x=abs(x);y=abs(y);z=abs(z);for(let k=0;k<3;k++){const j=i+k,X=p.getX(j),Y=p.getY(j),Z=p.getZ(j);u[j*2]=x>=y&&x>=z?Z:X;u[j*2+1]=y>x&&y>=z?Z:Y}}g.setAttribute('uv',new T.BufferAttribute(u,2))};
/** o: {m matriz, corte cor da espessura, tr translucido, ve vento, em emissao, ao fn(x,y,z)->0..1, tinta 0..1, liso normais suaves} */
export const pinta=(g,cor,m4,o={})=>{
 if(typeof o==='string')o={corte:o};g=g.index?g.toNonIndexed():g;for(const k of Object.keys(g.attributes))if(k!=='position'&&!(o.liso&&k==='normal'))g.deleteAttribute(k);if(!o.liso)g.computeVertexNormals();
 const P=g.attributes.position,N=g.attributes.normal,n=P.count,c=new Float32Array(n*4),e=new Uint8Array(n*4),a=new T.Color(cor),b=new T.Color(o.corte||cor),ve=typeof o.ve==='function'?o.ve:()=>o.ve||0;
 for(let i=0;i<n;i++){const bd=o.corte&&abs(N.getZ(i))<.7,q=bd?b:a;c.set([q.r,q.g,q.b,bd?0:(o.tinta||0)],i*4);e.set([(o.tr||0)*255,lim(ve(P.getX(i),P.getY(i),P.getZ(i)),0,1)*255,(o.em||0)*255,255],i*4)}
 g.setAttribute('color',new T.BufferAttribute(c,4));g.setAttribute('aP',new T.BufferAttribute(e,4,true));if(m4)g.applyMatrix4(m4);if(!o.liso)g.computeVertexNormals();uvPlana(g);return g};
/** oclusao assada: f(x,y,z,nx,ny,nz) devolve 0..1 e multiplica o que ja existe */
export const assa=(g,f)=>{const p=g.attributes.position,n=g.attributes.normal,e=g.attributes.aP;for(let i=0;i<p.count;i++)e.setW(i,e.getW(i)*lim(f(p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i)),0,1));return g};
export const venta=(g,f)=>{const p=g.attributes.position,e=g.attributes.aP;for(let i=0;i<p.count;i++)e.setY(i,lim(f(p.getX(i),p.getY(i),p.getZ(i)),0,1));return g};
const forma=pts=>{const s=new T.Shape();pts.forEach((p,i)=>s[i?'lineTo':'moveTo'](p[0],p[1]));s.closePath();return s};
export const recorte=(pts,cor,m,esp=.14,o={})=>{if(typeof o==='string')o={corte:o};return pinta(new T.ExtrudeGeometry(forma(pts),{depth:esp,bevelEnabled:false}).translate(0,0,-esp/2),cor,m,{corte:CREME,...o})};
/** folha sem espessura: metade dos triangulos, para folhagem e bandeirinha */
export const folha=(pts,cor,m,o)=>pinta(new T.ShapeGeometry(forma(pts)),cor,m,o);
export const bola=(sx,sy,sz,cor,m,d=1,o)=>pinta(new T.IcosahedronGeometry(1,d).scale(sx,sy,sz),cor,m,o);
export const cone=(r,h,l,cor,m,o)=>pinta(new T.ConeGeometry(r,h,l),cor,m,o),caixa=(x,y,z,cor,m,o)=>pinta(new T.BoxGeometry(x,y,z),cor,m,o),cil=(a,b,h,l,cor,m,o)=>pinta(new T.CylinderGeometry(a,b,h,l),cor,m,o);
export const circ=(r,n,f=()=>1,a0=0)=>Array.from({length:n},(_,i)=>{const a=a0+i/n*2*PI,k=r*f(i,a);return[cos(a)*k,sin(a)*k]});
/** faixa em fole entre duas linhas de pontos 3D (telha, saia, leque) */
export const fole=(A,B,cor,m,o)=>{const p=[];for(let i=0;i<A.length-1;i++)p.push(...A[i],...B[i],...B[i+1],...A[i],...B[i+1],...A[i+1]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));return pinta(g,cor,m,o)};

// ---------- texturas do papel (geradas uma vez, 0 KB de download)
const ruidoTil=(n,o,r)=>{const t=new Float32Array(n*n);let amp=1,som=0;for(let f=o[0];f<=o[1];f*=2,amp*=.55){const g=Array.from({length:f*f},r);som+=amp;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n*f,v=y/n*f,i=floor(u),j=floor(v),a=u-i,b=v-j,s=a*a*(3-2*a),q=b*b*(3-2*b),G=(i,j)=>g[(j%f)*f+i%f];t[y*n+x]+=amp*mix(mix(G(i,j),G(i+1,j),s),mix(G(i,j+1),G(i+1,j+1),s),q)}}for(let i=0;i<t.length;i++)t[i]/=som;return t};
const emTex=(n,h,forca,B,A)=>{const d=new Uint8Array(n*n*4),q=(x,y)=>h[((y+n)%n)*n+(x+n)%n];for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x;d[i*4]=lim(128+(q(x-1,y)-q(x+1,y))*forca,0,255);d[i*4+1]=lim(128+(q(x,y-1)-q(x,y+1))*forca,0,255);d[i*4+2]=lim(B[i]*255,0,255);d[i*4+3]=lim(A[i]*255,0,255)}const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t};
export const texturas=()=>{const r=semente(41);
 // fibra: grao fino + fios compridos. RG = inclinacao, B = manchas da polpa, A = aspereza
 {var n=512,h=ruidoTil(n,[32,256],r),b=new Float32Array(n*n).fill(.5);for(let k=0;k<1500;k++){let x=r()*n,y=r()*n,a=r()*6.283,q=.25+r()*.5,c=(r()-.42)*.5;const L=10+r()*34;for(let i=0;i<L;i++){const j=(floor(y)%n+n)%n*n+(floor(x)%n+n)%n;h[j]+=.10*q;b[j]+=c*q;x+=cos(a);y+=sin(a);a+=(r()-.5)*.22}}const m=ruidoTil(n,[4,16],r);for(let i=0;i<b.length;i++)b[i]=b[i]*.62+m[i]*.38}
 const fib=emTex(n,h,300,b,h);
 // amassado: facetas de papel que ja foi dobrado (distancia as dobras)
 const a=256,H=new Float32Array(a*a),K=new Float32Array(a*a),pl=Array.from({length:26},()=>[r(),r(),(r()-.5)*2,(r()-.5)*2]);for(let y=0;y<a;y++)for(let x=0;x<a;x++){let d1=9,d2=9,s=0;for(const p of pl){let dx=x/a-p[0],dy=y/a-p[1];dx-=Math.round(dx);dy-=Math.round(dy);const d=dx*dx+dy*dy;if(d<d1){d2=d1;d1=d;s=dx*p[2]+dy*p[3]}else if(d<d2)d2=d}{const b=sqrt(d2)-sqrt(d1);H[y*a+x]=s*sua(0,.075,b)+.25*sqrt(d1)}K[y*a+x]=1-Math.exp(-(sqrt(d2)-sqrt(d1))*42)}
 return{fib,ama:emTex(a,H,1500,ruidoTil(a,[3,12],r),K)}};

// ---------- uniformes comuns a todo papel
export const NL=8,U={uT:{value:0},uVento:{value:1},uNoite:{value:0},uLuz:{value:Array.from({length:NL},()=>new T.Vector4(0,-99,0,1))},uLuzC:{value:Array.from({length:NL},()=>new T.Vector3())},uNL:{value:NL},uSol:{value:new T.Vector3(0,.5,-1)},uAstro:{value:new T.Vector3(0,.1,-1)},uNev:{value:new T.Color()},uNevS:{value:new T.Color()},uNevP:{value:new T.Vector4(26,.017,.07,1.5)},uFib:{value:null},uAma:{value:null}};
export const NEVOA=`uniform vec3 uNev,uNevS,uAstro;uniform vec4 uNevP;
vec3 corNevoa(vec3 v){return mix(uNev,uNevS,pow(max(dot(v,uAstro),0.),5.));}
vec3 nevoa(vec3 c,vec3 p){vec3 v=p-cameraPosition;float d=length(v);v/=d;float a=1.-exp(-pow(max(d-uNevP.x,0.)*uNevP.y,1.6));
 float b=(1.-exp(-max(d-14.,0.)*uNevP.z*.35))*exp(-max(p.y+.4,0.)*.55)*.62*step(.01,uNevP.z);
 return mix(c,corNevoa(v),clamp(a+b*(1.-a),0.,.96));}`;
/** Transforma qualquer MeshStandard/PhysicalMaterial (com ou sem skinning, map, normalMap) em papel do jogo.
 *  tr: luz que atravessa (0..1, soma com aP.x); trMapa: textura cujo canal R diz onde atravessa (asa); fibra: forca do grao; esc: repeticoes por unidade de uv;
 *  em: ganho da emissao marcada em aP.z; sempre: emissao tambem de dia; amassa: forca das dobras */
export const empapela=(m,o={})=>{const L={uTr:{value:o.tr||0},uTrM:{value:o.trMapa||null},uFi:{value:new T.Vector4(o.fibra??1,o.esc??.42,o.amassa??1,o.em??2.4)},uSempre:{value:o.sempre?1:0}};
 m.defines={...m.defines,...(o.trMapa?{TR_MAPA:1}:{}),...(o.lanterna?{LANTERNA:1}:{}),...(o.chama?{CHAMA:1}:{})};m.userData.papel=L;const antes=m.onBeforeCompile;m.customProgramCacheKey=()=>'papel'+(o.trMapa?1:0)+(o.lanterna?1:0)+(o.chama?1:0)+(o.chave||'');
 m.onBeforeCompile=(s,r)=>{antes.call(m,s,r);Object.assign(s.uniforms,U,L);
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec4 aP;varying vec4 vP;varying vec3 vPM;varying vec2 vPU;varying vec3 vO;uniform float uT,uVento;uniform vec3 uSol;`)
  .replace('#include <color_vertex>',`#include <color_vertex>
#if defined(USE_INSTANCING_COLOR)&&defined(USE_COLOR_ALPHA)
 vColor=vec4(color.rgb*mix(vec3(1.),instanceColor.rgb,color.a),1.);
#endif`)
  .replace('#include <begin_vertex>',`#include <begin_vertex>
vO=position;vP=aP;vPU=uv;
if(aP.y>0.){vec3 pi=vec3(0.);
#ifdef USE_INSTANCING
 pi=instanceMatrix[3].xyz;
#endif
 float f=uT*1.5+pi.x*.35-pi.z*.22+position.x*.55;float rj=.55+.45*sin(uT*.43+pi.z*.06);
 transformed+=aP.y*uVento*rj*vec3(.34*sin(f),.10*sin(f*1.7+position.y),.30*cos(f*1.31+position.y*.6));}`)
  .replace('#include <shadowmap_vertex>',(T.ShaderChunk.shadowmap_vertex).replace('shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias','shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias + uSol * aP.x * .55'))
  .replace('#include <fog_vertex>',`vec4 pm4=vec4(transformed,1.);
#ifdef USE_INSTANCING
 pm4=instanceMatrix*pm4;
#endif
 vPM=(modelMatrix*pm4).xyz;`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec4 vP;varying vec3 vPM,vO;varying vec2 vPU;uniform float uT,uNoite,uTr,uSempre;uniform vec4 uFi;uniform sampler2D uFib,uAma;uniform vec4 uLuz[${NL}];uniform vec3 uLuzC[${NL}];uniform int uNL;
#ifdef TR_MAPA
uniform sampler2D uTrM;
#endif
float gTr;vec4 gA;${NEVOA}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
gTr=uTr;
#ifdef TR_MAPA
 gTr*=texture2D(uTrM,vPU).r;
#endif
gTr=max(gTr,vP.x);vec4 fb=texture2D(uFib,vPU*uFi.y);gA=texture2D(uAma,vPU*uFi.y*.31+.17);
diffuseColor.rgb*=1.+uFi.x*((fb.b-.5)*.42+(gA.b-.5)*.16)-uFi.z*(1.-gA.a)*.05;`)
  .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(fb.a-.5)*.25*uFi.x,.2,1.);`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec2 dn=(fb.rg-.502)*.75*uFi.x+(gA.rg-.502)*.55*uFi.z;vec3 q0=dFdx(vViewPosition),q1=dFdy(vViewPosition);vec2 s0=dFdx(vPU),s1=dFdy(vPU);
 vec3 qp=cross(q1,normal),qn=cross(normal,q0);vec3 tt=qp*s0.x+qn*s1.x,bb=qp*s0.y+qn*s1.y;float dt=max(dot(tt,tt),dot(bb,bb));float sc=dt==0.?0.:inversesqrt(dt);
 float pt=1.-smoothstep(25.,70.,length(vViewPosition));normal=normalize(normal-(tt*dn.x+bb*dn.y)*sc*pt);}`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{float e=vP.z*max(uNoite,uSempre)*uFi.w;
#ifdef LANTERNA
 // papel de seda aceso por dentro: miolo claro, gomos e pontas mais fundos
 float mi=exp(-dot(vO*vec3(1.1,1.75,1.1),vO*vec3(1.1,1.75,1.1)));float fr=abs(dot(normalize(normal),normalize(vViewPosition)));e*=(.45+1.1*mi)*(.55+.6*fr);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.60,.18),mi*.6);
#endif
#if defined(LANTERNA)||defined(CHAMA)
 totalEmissiveRadiance+=diffuseColor.rgb*e;
#else
 totalEmissiveRadiance+=vec3(1.,.56,.20)*e*(.8+.4*gA.b);
#endif
 }`)
  // luz do sol e do refletor atravessando a folha
  .replace('#include <lights_physical_pars_fragment>',T.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;',`vec3 irradiance = dotNL * directLight.color;
 {float at=saturate(-dot(geometryNormal,directLight.direction)),fw=pow(saturate(-dot(geometryViewDir,directLight.direction)),6.);
 vec3 al=material.diffuseColor;reflectedLight.directDiffuse+=gTr*directLight.color*RECIPROCAL_PI*(al*al*.55+al*.45)*(at*1.15+fw*.9);}`))
  .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
{vec3 nW=inverseTransformDirection(normal,viewMatrix),so=vec3(0.);for(int i=0;i<${NL};i++){if(i>=uNL)break;vec3 d=uLuz[i].xyz-vPM;float r2=uLuz[i].w*uLuz[i].w,q=dot(d,d);if(q<r2){float a=1.-q/r2;a*=a/(1.+q*.16);float nl=dot(nW,d)*inversesqrt(q+.01);so+=uLuzC[i]*a*(max(nl*.72+.28,0.)+gTr*max(-nl,0.)*.8);}}
 reflectedLight.directDiffuse+=so*material.diffuseColor;}`)
  .replace('#include <aomap_fragment>',`reflectedLight.indirectDiffuse*=vP.w;reflectedLight.directDiffuse*=mix(1.,vP.w,.45);`)
  .replace('#include <fog_fragment>',`
#ifdef LANTERNA
 gl_FragColor.rgb=mix(gl_FragColor.rgb,nevoa(gl_FragColor.rgb,vPM),.55);
#else
 gl_FragColor.rgb=nevoa(gl_FragColor.rgb,vPM);
#endif
`)};
 return m};
