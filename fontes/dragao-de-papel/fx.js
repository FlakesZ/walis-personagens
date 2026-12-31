// Pos: cena em HDR -> reducoes -> bloom contido -> raios do sol -> composicao unica (foco, cor, vinheta, grao).
import * as T from 'three';
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
export const criaPos=(R,ex={})=>{
 const gl=R.getContext(),hdr=!!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')),tipo=hdr?T.HalfFloatType:T.UnsignedByteType;
 const alvo=(o={})=>new T.WebGLRenderTarget(4,4,{type:tipo,depthBuffer:false,generateMipmaps:false,...o});
 const cena=alvo({depthBuffer:true,samples:4});cena.depthTexture=new T.DepthTexture(4,4,T.UnsignedIntType);
 const meio=alvo(),B=[alvo(),alvo(),alvo(),alvo()],raio=alvo(),raio2=alvo();
 const cam=new T.OrthographicCamera(-1,1,1,-1,0,1),geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,2,0,0,2],2));
 const tela=new T.Mesh(geo),S=new T.Scene();tela.frustumCulled=false;S.add(tela);
 const mat=(f,u,o={})=>{const m=new T.ShaderMaterial({vertexShader:VS,fragmentShader:'varying vec2 u;'+f,uniforms:u,depthTest:false,depthWrite:false,...o});return m};
 const v=x=>({value:x}),px=new T.Vector2();
 const mDesce=mat(`uniform sampler2D t;uniform vec2 e;uniform float lim;void main(){vec3 a=texture2D(t,u+e*vec2(-1,-1)).rgb,b=texture2D(t,u+e*vec2(1,-1)).rgb,c=texture2D(t,u+e*vec2(-1,1)).rgb,d=texture2D(t,u+e).rgb;
  // media ponderada pelo inverso do brilho: ponto quente nao pisca
  vec4 w=1./(1.+vec4(max(a.r,max(a.g,a.b)),max(b.r,max(b.g,b.b)),max(c.r,max(c.g,c.b)),max(d.r,max(d.g,d.b))));vec3 s=(a*w.x+b*w.y+c*w.z+d*w.w)/(w.x+w.y+w.z+w.w);
  if(lim>0.){float m=max(s.r,max(s.g,s.b));s*=smoothstep(lim,lim*2.2,m);s=min(s,vec3(6.));}gl_FragColor=vec4(s,1.);}`,{t:v(null),e:v(px),lim:v(0)});
 const mSobe=mat(`uniform sampler2D t;uniform vec2 e;uniform float k;void main(){vec3 s=texture2D(t,u).rgb*4.+(texture2D(t,u+e*vec2(1,0)).rgb+texture2D(t,u-e*vec2(1,0)).rgb+texture2D(t,u+e*vec2(0,1)).rgb+texture2D(t,u-e*vec2(0,1)).rgb)*2.+texture2D(t,u+e).rgb+texture2D(t,u-e).rgb+texture2D(t,u+e*vec2(1,-1)).rgb+texture2D(t,u+e*vec2(-1,1)).rgb;gl_FragColor=vec4(s/16.*k,1.);}`,{t:v(null),e:v(px),k:v(1)},{blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendEquation:T.AddEquation});
 // raios: ceu claro perto do sol, tapado pela profundidade, borrado em direcao ao sol
 const mMasc=mat(`uniform sampler2D t,z;uniform vec2 sol;uniform float asp;void main(){float d=texture2D(z,u).r;vec2 q=(u-sol)*vec2(asp,1.);vec3 c=min(texture2D(t,u).rgb,vec3(2.5));gl_FragColor=vec4(c*step(.9985,d)*exp(-dot(q,q)*5.5),1.);}`,{t:v(null),z:v(null),sol:v(new T.Vector2()),asp:v(1)});
 const mRaio=mat(`uniform sampler2D t;uniform vec2 sol;uniform float n;float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}void main(){vec2 d=(sol-u)*.72/n,p=u+d*h(gl_FragCoord.xy);vec3 s=vec3(0.);float w=1.,k=0.;for(int i=0;i<24;i++){if(float(i)>=n)break;s+=texture2D(t,p).rgb*w;k+=w;w*=.955;p+=d;}gl_FragColor=vec4(s/k,1.);}`,{t:v(null),sol:mMasc.uniforms.sol,n:v(16)});
 const uF={t:v(cena.texture),t2:v(meio.texture),tb:v(B[0].texture),tq:v(B[3].texture),tr:v(raio2.texture),z:v(cena.depthTexture),nf:v(new T.Vector2(.1,220)),foco:v(new T.Vector4(3.5,9,42,130)),fF:v(0),bl:v(.5),ra:v(.5),raC:v(new T.Color('#fff')),bo:v(0),ex:v(1),ct:v(1.05),sa:v(1.05),so:v(new T.Color(0,0,0)),al:v(new T.Color(1,1,1)),vi:v(.3),asp:v(1),tt:v(0),fl:v(0)};
 const mFim=mat(`uniform sampler2D t,t2,tb,tq,tr,z;uniform vec2 nf;uniform vec4 foco;uniform float fF,bl,ra,bo,ex,ct,sa,vi,asp,tt,fl;uniform vec3 raC,so,al;
 float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
 // curva neutra: preserva a cor do papel ate .76 e so entao comprime
 vec3 curva(vec3 c){float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.72)return c;float d=.28,n=1.-d*d/(p+d-.72);c*=n/p;float g=1.-1./(.07*(p-n)+1.);return mix(c,vec3(n),g);}
 void main(){vec2 q=u-.5;vec3 c=texture2D(t,u).rgb;
  if(bo>.001){float r=smoothstep(.12,.75,length(q*vec2(1.25,1.)));vec3 s=c;for(int i=1;i<5;i++)s+=texture2D(t,u-q*bo*r*.014*(float(i)+h(gl_FragCoord.xy))).rgb;c=s/5.;}
  if(fF>0.){float d=texture2D(z,u).r,e=nf.x*nf.y/(nf.y-d*(nf.y-nf.x));float k=max(1.-smoothstep(foco.x,foco.y,e),smoothstep(foco.z,foco.w,e)*.8)*fF;c=mix(c,texture2D(t2,u).rgb,smoothstep(0.,1.,k));}
  c+=texture2D(tb,u).rgb*bl;c+=texture2D(tr,u).rgb*raC*ra;
  c*=ex*(1.-vi*smoothstep(.25,1.05,length(q*vec2(mix(1.,asp,.35),1.))*1.3));
  float l=dot(c,vec3(.2126,.7152,.0722));c=max(mix(vec3(l),c,sa),0.);c=c*al+so*(1.-smoothstep(0.,.35,l));c=pow(c/.18,vec3(ct))*.18;
  c=curva(c);c+=fl*vec3(.5,.12,.05)*smoothstep(.2,.8,length(q));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(h(gl_FragCoord.xy+tt)-.5)*.014;}`,uF);
 const passa=(m,a)=>{tela.material=m;R.setRenderTarget(a);R.render(S,cam)};
 let W=0,H=0;const c={raios:16,foco:true,bloom:true};
 return{cena,uF,c,hdr,
  tam(w,h){w=Math.max(8,w|0);h=Math.max(8,h|0);if(w===W&&h===H)return;W=w;H=h;cena.setSize(w,h);meio.setSize(w>>1,h>>1);B.forEach((b,i)=>b.setSize(Math.max(2,w>>(i+2)),Math.max(2,h>>(i+2))));raio.setSize(w>>2,h>>2);raio2.setSize(w>>2,h>>2);uF.asp.value=mMasc.uniforms.asp.value=w/h},
  amostras(n){if(cena.samples!==n){cena.samples=n;cena.dispose()}},
  /** sol: posicao na tela 0..1, forca dos raios */
  faz(sol,fr){const ac=R.autoClear;R.autoClear=false;const d=(a,b,l=0)=>{mDesce.uniforms.t.value=a.texture;mDesce.uniforms.e.value.set(.5/a.width,.5/a.height).multiplyScalar(2);mDesce.uniforms.lim.value=l;passa(mDesce,b)};
   uF.fF.value=c.foco?1:0;
   if(c.bloom||c.foco){d(cena,meio);if(c.bloom){d(meio,B[0],1.05);for(let i=1;i<4;i++)d(B[i-1],B[i]);for(let i=3;i>0;i--){mSobe.uniforms.t.value=B[i].texture;mSobe.uniforms.e.value.set(1/B[i].width,1/B[i].height);mSobe.uniforms.k.value=.9;passa(mSobe,B[i-1])}}}
   if(!c.bloom)uF.bl.value=0;const on=c.raios>0&&fr>.01;uF.ra.value=on?fr:0;if(on){mMasc.uniforms.t.value=c.foco||c.bloom?meio.texture:cena.texture;mMasc.uniforms.z.value=cena.depthTexture;mMasc.uniforms.sol.value.copy(sol);passa(mMasc,raio);mRaio.uniforms.t.value=raio.texture;mRaio.uniforms.n.value=c.raios;passa(mRaio,raio2)}
   passa(mFim,null);R.autoClear=ac},
  compila(){const r=[];for(const m of[mDesce,mSobe,mMasc,mRaio]){tela.material=m;R.setRenderTarget(meio);R.compile(S,cam)}tela.material=mFim;R.setRenderTarget(null);R.compile(S,cam)},
  solta(){[cena,meio,...B,raio,raio2].forEach(x=>x.dispose());cena.depthTexture.dispose();geo.dispose();[mDesce,mSobe,mMasc,mRaio,mFim].forEach(m=>m.dispose())}}};
