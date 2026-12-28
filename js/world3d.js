"use strict";
/* ---------- 3D 世界 ----------
   一個共用的場景：海、天空、光暈後製、粒子、鏡頭、標籤、音效。
   關卡用 W.open() 進場，session 結束（G.dead）時會自己關閉。 */
const W={ready:false,on:false,t:0,anim:[],labels:[],nodes:[],lowfx:false};
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const calm=slow<1;

const NOISE=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}`;

const MOOD={
 dusk:{top:'#0f3444',mid:'#3f6f7c',bot:'#c98a68',sun:'#ff9d5c',deep:'#0a3540',key:'#ffe6cc',sd:[-.16,.1,-1],li:1.9,hemi:.95,stars:.25,cloud:.5,sea:1},
 night:{top:'#03090f',mid:'#0a2632',bot:'#256069',sun:'#cfe4ee',deep:'#04161c',key:'#b9d8e6',sd:[.4,.36,-1],li:1.25,hemi:.75,stars:1,cloud:.2,sea:1},
 home:{top:'#040a14',mid:'#102c3c',bot:'#3d6670',sun:'#dbe9ee',deep:'#05202a',key:'#c3dbe8',sd:[.34,.3,-1],li:1.15,hemi:.8,stars:1,cloud:.3,sea:1},
 early:{top:'#0c2c44',mid:'#36677c',bot:'#bd8c78',sun:'#ffa869',deep:'#0a3442',key:'#ffe2c4',sd:[-.3,.09,-1],li:2.1,hemi:1,stars:.35,cloud:.45,sea:1,haze:.75},
 morn:{top:'#1c5a7c',mid:'#4f93a4',bot:'#d3a27f',sun:'#ffcb90',deep:'#0d4756',key:'#fff0d6',sd:[.3,.16,-1],li:2.4,hemi:1.05,stars:0,cloud:.6,sea:1,haze:.7},
 day:{top:'#1d6c98',mid:'#5aa3b8',bot:'#a5c8c4',sun:'#fff0c8',deep:'#0f5362',key:'#fff6e2',sd:[-.5,.42,-1],li:2.6,hemi:1.1,stars:0,cloud:.7,sea:1,haze:.55},
 city:{top:'#10243a',mid:'#3c6076',bot:'#d08a68',sun:'#ffb07a',deep:'#0a2c3a',key:'#ffe0c4',sd:[-.2,.1,-1],li:1.7,hemi:.95,stars:.5,cloud:.5,sea:1,haze:.6},
 late:{top:'#02060b',mid:'#0a1f2a',bot:'#234a52',sun:'#bcd6e0',deep:'#04151c',key:'#bcd4e0',sd:[.36,.34,-1],li:1.15,hemi:.75,stars:.9,cloud:.4,sea:1,haze:.5},
 storm:{top:'#090e11',mid:'#1b282c',bot:'#3f5456',sun:'#7f9ea3',deep:'#081a1e',key:'#c4d8da',sd:[.4,.4,-1],li:1.1,hemi:.8,stars:0,cloud:1,sea:1},
 dawn:{top:'#1d5b78',mid:'#4f93a2',bot:'#c98f6c',sun:'#ffcf96',deep:'#0d4a57',key:'#fff1d8',sd:[-.3,.2,-1],li:2.1,hemi:1.05,stars:0,cloud:.6,sea:1},
 space:{top:'#010308',mid:'#02070d',bot:'#04101a',sun:'#d8ecf4',deep:'#02080c',key:'#d8ecf4',sd:[-.8,.4,-.5],li:1.5,hemi:.5,stars:1.4,cloud:0,sea:0}};

W.init=function(){
 if(W.ready)return true;
 try{
  const cv=document.createElement('canvas');cv.id='c3';cv.setAttribute('aria-hidden','true');
  const R=W.R=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});
  if(!R.capabilities.isWebGL2)return false;
  R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.autoClear=true;
  W.cv=cv;document.body.prepend(cv);
 }catch(e){return false}
 W.lay=document.createElement('div');W.lay.id='lay3';W.lay.setAttribute('aria-hidden','true');W.cv.after(W.lay);
 W.yr=document.createElement('div');W.yr.id='yr';$('#level').append(W.yr);
 const sc=W.scene=new THREE.Scene();W.cam=new THREE.PerspectiveCamera(36,1,.1,900);W.scene.fog=new THREE.FogExp2(0,.011);
 W.root=new THREE.Group();sc.add(W.root);

 /* 天空 */
 W.sky=new THREE.Mesh(new THREE.SphereGeometry(500,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{top:{value:new THREE.Color},mid:{value:new THREE.Color},bot:{value:new THREE.Color},sun:{value:new THREE.Color},sd:{value:V(0,.2,-1)},stars:{value:0},cloud:{value:0},t:{value:0}},
  vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform vec3 top,mid,bot,sun,sd;uniform float stars,cloud,t;varying vec3 d;${NOISE}
  void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(bot,mid,smoothstep(0.,.2,h));c=mix(c,top,smoothstep(.12,.7,h));
   float s=max(dot(n,normalize(sd)),0.);
   vec2 q=vec2(atan(n.x,n.z)*42.,asin(clamp(n.y,-1.,1.))*46.);vec2 id=floor(q);float r=h21(id);vec2 o=vec2(h21(id+3.1),h21(id+7.7))*.7+.15;
   float st=step(.86,r)*smoothstep(.09,.0,length(fract(q)-o))*(.5+.5*sin(t*(1.+r*3.)+r*90.));c+=st*stars*2.2*r*vec3(.9,.97,1.);
   vec2 cp=n.xz/(h+.16);float cl=smoothstep(.45,.85,fbm(cp*1.1+t*.012))*cloud*smoothstep(.02,.2,h);c=mix(c,mix(mid,bot,.35)*1.15,cl*.75);
   c+=sun*(smoothstep(.9994,.9997,s)*3.*(1.-cl)+pow(s,60.)*.32+pow(s,7.)*.13);gl_FragColor=vec4(c,1.);}`}));
 W.sky.frustumCulled=false;W.sky.renderOrder=-10;sc.add(W.sky);

 /* 燈光數量固定，增減燈會讓所有材質重新編譯 */
 W.hemi=new THREE.HemisphereLight(0xffffff,0x334444,1);W.key=new THREE.DirectionalLight(0xffffff,1);W.rim=new THREE.DirectionalLight(0xffffff,1);
 W.key.position.set(-10,20,16);W.key.castShadow=true;W.key.shadow.mapSize.set(2048,2048);const c=W.key.shadow.camera;c.left=-24;c.right=24;c.top=20;c.bottom=-20;c.far=70;W.key.shadow.bias=-.0006;W.key.shadow.normalBias=.04;
 sc.add(W.hemi,W.key,W.rim);W.pl=[0,1,2].map(()=>{const l=new THREE.PointLight(0xffc860,0,22,1.6);sc.add(l);return l});

 /* 海面：鏡射場景＋波紋法線＋島邊浪花＋漣漪 */
 W.mRT=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType});W.mCam=new THREE.PerspectiveCamera();W.mMat=new THREE.Matrix4();
 W.sea=new THREE.Mesh(new THREE.PlaneGeometry(900,900).rotateX(-Math.PI/2),new THREE.ShaderMaterial({
  uniforms:{mir:{value:W.mRT.texture},mm:{value:W.mMat},t:{value:0},deep:{value:new THREE.Color},bot:W.sky.material.uniforms.bot,sun:W.sky.material.uniforms.sun,sd:W.sky.material.uniforms.sd,isl:{value:[...Array(8)].map(()=>new THREE.Vector4(0,0,0,0))},rip:{value:[...Array(8)].map(()=>V(0,0,-99))},chop:{value:1},fogc:{value:new THREE.Color}},
  vertexShader:'uniform mat4 mm;varying vec4 mp;varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;mp=mm*p;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:`uniform sampler2D mir;uniform float t,chop;uniform vec3 deep,bot,sun,sd,fogc;uniform vec4 isl[8];uniform vec3 rip[8];varying vec4 mp;varying vec3 w;${NOISE}
  float H(vec2 p){return vn(p*.55+vec2(t*.22,t*.13))*.6+vn(p*1.3-vec2(t*.3,-t*.2))*.3+vn(p*3.1+t*.35)*.1;}
  void main(){vec2 p=w.xz;float e=.06,d=length(cameraPosition-w);float a=H(p);vec2 g=vec2(H(p+vec2(e,0.))-a,H(p+vec2(0.,e))-a)/e*.34*chop/(1.+d*.018);
   for(int i=0;i<8;i++){float age=t-rip[i].z;if(age>0.&&age<4.){vec2 q=p-rip[i].xy;float r=length(q),k=r-age*3.2;g+=q/max(r,.1)*sin(k*5.)*exp(-k*k*1.4)*(1.-age/4.)*.55;}}
   vec3 n=normalize(vec3(-g.x,1.,-g.y)),v=normalize(cameraPosition-w);float f=.05+.95*pow(1.-max(dot(n,v),0.),4.);
   vec2 uv=mp.xy/mp.w+n.xz*.075;vec3 rf=texture2D(mir,clamp(uv,.002,.998)).rgb;
   float sh=0.,fo=0.;for(int i=0;i<8;i++)if(isl[i].z>0.){float k=length(p-isl[i].xy)-isl[i].z+(vn(p*1.7+float(i)*9.)-.5)*.7;sh=max(sh,exp(-max(k,0.)*.9));float b=k-.5-.35*sin(t*.9+float(i)*2.);fo=max(fo,smoothstep(.22,.0,abs(b))*step(.36,vn(p*5.+t*.4)));fo=max(fo,smoothstep(.45,.0,k));}
   vec3 c=mix(deep*(.75+a*.6),vec3(.12,.5,.5)*(.35+dot(bot,vec3(.33))),sh*.55);c=mix(c,rf,clamp(f*1.05+.1,0.,.92));
   vec3 hv=reflect(-v,n);c+=sun*pow(max(dot(hv,normalize(sd)),0.),220.)*.55;c+=fo*(.16+dot(bot,vec3(.33))*.8);
   c=mix(c,fogc,1.-exp(-d*d*.000028));c=mix(c,bot,smoothstep(130.,400.,d));gl_FragColor=vec4(c,1.);}`}));
 W.sea.renderOrder=-5;sc.add(W.sea);

 /* 粒子池 */
 const N=W.PN=1600;W.P=[...Array(N)].map(()=>({l:0}));W.pi=0;const pg=new THREE.BufferGeometry;pg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));pg.setAttribute('col',new THREE.BufferAttribute(new Float32Array(N*4),4));
 W.pts=new THREE.Points(pg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{px:{value:700}},
  vertexShader:'attribute vec4 col;uniform float px;varying vec3 c;void main(){c=col.rgb;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=min(col.a*px/-m.z,90.);gl_Position=projectionMatrix*m;}',
  fragmentShader:'varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=exp(-r*r*5.)-.007;if(a<=0.)discard;gl_FragColor=vec4(c*a,1.);}'}));
 W.pts.frustumCulled=false;sc.add(W.pts);
 /* 空氣中的微光與雨 */
 const amb=(n,sz,vs,fs,seg)=>{const g=new THREE.BufferGeometry,a=new Float32Array(n*3*(seg?2:1));for(let i=0;i<n;i++){const r=[Math.random()*60-30,Math.random()*18,Math.random()*50-28];a.set(r,i*3*(seg?2:1));if(seg)a.set([r[0],r[1]+.9,r[2]],i*6+3)}g.setAttribute('position',new THREE.BufferAttribute(a,3));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},k:{value:0},px:W.pts.material.uniforms.px},vertexShader:vs,fragmentShader:fs});const o=seg?new THREE.LineSegments(g,m):new THREE.Points(g,m);o.frustumCulled=false;sc.add(o);return o};
 W.dust=amb(220,1,'uniform float t,px;varying float a;void main(){vec3 p=position;p.x+=sin(t*.3+p.z)*1.2;p.y=mod(p.y+t*.18+sin(t*.5+p.x),14.)+.4;a=.4+.6*sin(t*1.4+p.x*7.);vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=.09*px/-m.z;gl_Position=projectionMatrix*m;}','uniform float k;varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.8,.45)*max(a,0.)*k*max(0.,1.-r),1.);}');
 W.rain=amb(700,1,'uniform float t;varying float a;void main(){vec3 p=position;float b=mod(p.y-t*20.,18.);a=1.;p.y=b;p.x+=b*.12;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}','uniform float k;void main(){gl_FragColor=vec4(vec3(.5,.65,.68)*k*.3,1.);}',true);

 W.post();W.input();W.ready=true;
 addEventListener('resize',W.size);new ResizeObserver(W.size).observe(sideEl.parentElement);
 return true};

/* ---------- 後製：光暈、色散、暈影、顆粒、故障 ---------- */
W.post=function(){
 const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',M=(u,fs,o={})=>new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:'varying vec2 u;'+fs,depthTest:false,depthWrite:false,...o});
 W.qs=new THREE.Scene;W.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);W.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));W.q.frustumCulled=false;W.qs.add(W.q);
 const o={type:THREE.HalfFloatType,depthBuffer:false};W.main=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4});W.mips=[...Array(6)].map(()=>new THREE.WebGLRenderTarget(4,4,o));
 W.down=M({tx:{value:null},px:{value:new THREE.Vector2},first:{value:0}},`uniform sampler2D tx;uniform vec2 px;uniform float first;
  vec3 s(vec2 o){vec3 c=min(texture2D(tx,u+o*px).rgb,vec3(14.));if(first>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.75,1.7,l);}return c;}
  void main(){gl_FragColor=vec4(s(vec2(0))*.25+(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125+(s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625,1.);}`);
 W.up=M({tx:{value:null},px:{value:new THREE.Vector2}},`uniform sampler2D tx;uniform vec2 px;void main(){vec3 c=texture2D(tx,u).rgb*4.;for(int i=-1;i<2;i+=2){c+=2.*(texture2D(tx,u+vec2(float(i),0.)*px).rgb+texture2D(tx,u+vec2(0.,float(i))*px).rgb);for(int j=-1;j<2;j+=2)c+=texture2D(tx,u+vec2(float(i),float(j))*px).rgb;}gl_FragColor=vec4(c/16.,1.);}`,{blending:THREE.AdditiveBlending,transparent:true});
 W.fx=M({sc:{value:W.main.texture},bl:{value:W.mips[0].texture},t:{value:0},glitch:{value:0},flash:{value:0},fade:{value:1},ca:{value:.0006}},`uniform sampler2D sc,bl;uniform float t,glitch,flash,fade,ca;${NOISE}
  vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
  void main(){vec2 p=u,c=u-.5;if(glitch>0.){float b=floor(u.y*26.+floor(t*14.)*3.);p.x+=(h21(vec2(b,floor(t*18.)))-.5)*.16*glitch*step(.62,h21(vec2(b*1.7,floor(t*11.))));}
   float k=ca*(1.+glitch*36.);vec2 o=c*dot(c,c)*k*22.+vec2(glitch*.006,0.);
   vec3 col=vec3(texture2D(sc,p+o).r,texture2D(sc,p).g,texture2D(sc,p-o).b)+texture2D(bl,p).rgb*.34;
   col+=flash*vec3(.55,.68,.72);col=aces(col*.92);col*=1.-dot(c,c)*.75;col=pow(col,vec3(1./2.2));
   col+=(h21(u*vec2(913.,717.)+fract(t))-.5)*(.016+glitch*.12);gl_FragColor=vec4(mix(col,vec3(.016,.035,.042),fade),1.);}`);
};
W.pass=(m,t)=>{W.q.material=m;W.R.setRenderTarget(t);W.R.render(W.qs,W.qc)};
W.size=()=>{if(!W.on)return;const w=innerWidth,h=innerHeight,p=Math.min(devicePixelRatio,W.maxPR||1.75);W.R.setPixelRatio(p);W.R.setSize(w,h,false);const a=w*p|0,b=h*p|0;W.main.setSize(a,b);W.mips.forEach((m,i)=>m.setSize(Math.max(2,a>>i+1),Math.max(2,b>>i+1)));W.mRT.setSize(a>>1,b>>1);W.pts.material.uniforms.px.value=b*1.55;
 const r=sideEl.parentElement.getBoundingClientRect(),tall=w<=760;W.pad=tall?[0,h-r.top]:[w-r.left+10,0];W.view=W.view||W.pad};

/* ---------- 每一幀 ---------- */
W.loop=function(){
 if(!W.on)return;if(W.ses.dead){W.close();return}
 requestAnimationFrame(W.loop);
 const now=performance.now(),raw=(now-W.last)/1000,dt=Math.min(.05,raw);W.last=now;W.t+=dt;const t=W.t,cam=W.cam;
 for(const f of W.anim)f(t,dt);
 /* 鏡頭：距離依可見區域放大，畫面中心避開面板 */
 const w=innerWidth,h=innerHeight,e=1-Math.exp(-dt*5);W.view=[W.view[0]+(W.pad[0]-W.view[0])*e,W.view[1]+(W.pad[1]-W.view[1])*e];
 const ew=w-W.view[0],top=W.view[1]>1?230:0,eh=h-W.view[1]-top,k=Math.min(4.8,Math.max(1,(h>w?2.05:1.62)*h/ew,.86*h/eh));
 W.mx+=(W.tx-W.mx)*e*.6;W.my+=(W.ty-W.my)*e*.6;const L=W.eye.clone().sub(W.tgt).multiplyScalar(k),dl=L.length();
 const sw=calm?0:1,sx=(Math.sin(t*.23)*.012+W.mx*.05)*sw,sy=(Math.sin(t*.31)*.007-W.my*.025)*sw;L.applyAxisAngle(V(0,1,0),sx);L.y=Math.max(1.2-W.tgt.y,L.y+dl*sy);
 cam.position.copy(W.tgt).add(L);cam.up.set(0,1,0);cam.lookAt(W.tgt);
 if(W.shk>.002&&!calm){cam.position.x+=(Math.random()-.5)*W.shk;cam.position.y+=(Math.random()-.5)*W.shk}W.shk*=Math.exp(-dt*4);
 cam.aspect=w/h;cam.setViewOffset(w,h,W.view[0]/2,(W.view[1]-top)/2,w,h);cam.updateMatrixWorld();
 W.scene.fog.density=.011/Math.sqrt(k);
 /* 粒子 */
 const pa=W.pts.geometry.attributes.position,ca=W.pts.geometry.attributes.col;
 W.P.forEach((p,i)=>{if(p.l<=0){ca.array[i*4+3]=0;return}p.l-=dt;p.vy-=p.g*dt;const f=Math.exp(-dt*p.d);p.vx*=f;p.vy*=f;p.vz*=f;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<.02&&p.g>0){p.y=.02;p.vy*=-.3}const a=Math.max(0,p.l/p.m);pa.setXYZ(i,p.x,p.y,p.z);ca.setXYZW(i,p.c.r*a*2.4,p.c.g*a*2.4,p.c.b*a*2.4,p.s*(.4+.6*a))});pa.needsUpdate=ca.needsUpdate=true;
 for(const m of [W.sky,W.sea,W.dust,W.rain])m.material.uniforms.t.value=t;
 const U=W.fx.uniforms;U.t.value=t%100;U.flash.value*=Math.exp(-dt*6);U.glitch.value*=Math.exp(-dt*1.9);if(U.glitch.value<.02)U.glitch.value=0;
 W.rain.visible=W.rain.material.uniforms.k.value>.01;W.sky.position.copy(cam.position).setY(0);
 W.hoverTick(dt);W.sfxTick();
 /* 畫倒影 */
 const R=W.R;
 if(W.sea.visible&&!W.lowfx){const m=W.mCam;m.position.copy(cam.position);m.position.y*=-1;const f=V(0,0,-1).applyQuaternion(cam.quaternion),u=V(0,1,0).applyQuaternion(cam.quaternion);f.y*=-1;u.y*=-1;m.up.copy(u);m.lookAt(m.position.clone().add(f));m.updateMatrixWorld();m.projectionMatrix.copy(cam.projectionMatrix);m.projectionMatrix.elements[8]*=-1; /* 鏡射後左右相反，畫面偏移也要反過來 */
  W.mMat.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse);
  const P=new THREE.Plane(V(0,1,0),.02).applyMatrix4(m.matrixWorldInverse),c=new THREE.Vector4(P.normal.x,P.normal.y,P.normal.z,P.constant),E=m.projectionMatrix.elements,q=new THREE.Vector4((Math.sign(c.x)+E[8])/E[0],(Math.sign(c.y)+E[9])/E[5],-1,(1+E[10])/E[14]);c.multiplyScalar(2/c.dot(q));E[2]=c.x;E[6]=c.y;E[10]=c.z+1;E[14]=c.w;m.projectionMatrixInverse.copy(m.projectionMatrix).invert();
  W.sea.visible=false;R.shadowMap.autoUpdate=false;R.setRenderTarget(W.mRT);R.render(W.scene,m);R.shadowMap.autoUpdate=true;W.sea.visible=true}
 R.setRenderTarget(W.main);R.render(W.scene,cam);
 /* 光暈 */
 let src=W.main;W.mips.forEach((m,i)=>{W.down.uniforms.tx.value=src.texture;W.down.uniforms.first.value=i?0:1;W.down.uniforms.px.value.set(1/src.width,1/src.height);W.pass(W.down,m);src=m});
 R.autoClear=false;for(let i=5;i>0;i--){W.up.uniforms.tx.value=W.mips[i].texture;W.up.uniforms.px.value.set(1/W.mips[i].width,1/W.mips[i].height);W.pass(W.up,W.mips[i-1])}R.autoClear=true;
 W.pass(W.fx,null);
 /* 標籤 */
 for(const l of W.labels){const p=(typeof l.at=='function'?l.at():l.at).clone().project(cam);l.el.style.opacity=p.z<1&&l.show!==false?1-U.fade.value:0;l.el.style.transform=`translate(-50%,-50%) translate(${((p.x+1)*w/2).toFixed(1)}px,${((1-p.y)*h/2).toFixed(1)}px)`}
 /* 太慢就自動降畫質 */
 if(document.visibilityState=='visible'&&raw<.5){W.ft=(W.ft||.016)*.97+raw*.03;if(++W.fc>150&&W.ft>.03){W.fc=0;W.ft=.016;if((W.maxPR||1.75)>1){W.maxPR=1;W.size()}else if(!W.lowfx)W.lowfx=true;else if(W.maxPR>.7){W.maxPR=.7;W.size()}}}
};
W.open=function(){W.ses=G;document.body.classList.add('is3d');const was=W.on;W.on=true;W.last=performance.now();W.fc=0;W.shk=0;W.mx=W.my=W.tx=W.ty=0;W.eye=V(0,10,30);W.tgt=V();W.yr.textContent='';W.yrv=0;W.fx.uniforms.fade.value=1;W.fx.uniforms.glitch.value=0;W.clear();W.size();W.view=W.pad;if(!was)requestAnimationFrame(W.loop)};
W.close=function(){W.on=false;W.clear();document.body.classList.remove('is3d');W.hush()};
W.clear=function(){W.anim=[];W.labels.forEach(l=>l.el.remove());W.labels=[];W.nodes=[];W.onTap=W.onLink=W.onKey=null;W.sel=W.hov=null;W.endDrag();W.pl.forEach(l=>l.intensity=0);W.P.forEach(p=>p.l=0);W.rain.material.uniforms.k.value=0;W.sea.material.uniforms.isl.value.forEach(v=>v.set(0,0,0,0));
 W.root.traverse(o=>{if(o.geometry&&!o.geometry.keep)o.geometry.dispose();for(const m of [o.material||[]].flat())if(!m.keep){m.map?.dispose();m.dispose()}});W.root.clear();W.icount=0};

/* ---------- 導演：情緒、鏡頭、換幕、年代 ---------- */
const uS=()=>W.sky.material.uniforms;
/* 移除並釋放一次性的物件；標了 keep 的共用資源不動 */
W.gone=o=>{o.removeFromParent();o.traverse(x=>{if(x.geometry&&!x.geometry.keep)x.geometry.dispose();for(const m of [x.material||[]].flat())if(!m.keep){m.map?.dispose();m.dispose()}})};
W.setMood=function(a,b=a,k=1){const A=MOOD[a],B=MOOD[b],C=n=>new THREE.Color(A[n]).lerp(new THREE.Color(B[n]),k),N=n=>A[n]+(B[n]-A[n])*k,u=uS();for(const n of ['top','mid','bot','sun'])u[n].value.copy(C(n));u.stars.value=N('stars');u.cloud.value=N('cloud');u.sd.value.set(...A.sd.map((v,i)=>v+(B.sd[i]-v)*k)).normalize();
 W.sea.material.uniforms.deep.value.copy(C('deep'));W.sea.visible=B.sea>0;W.scene.fog.color.copy(C('bot')).lerp(C('mid'),B.haze||0);W.sea.material.uniforms.fogc.value.copy(W.scene.fog.color);W.hemi.color.copy(C('mid')).lerp(new THREE.Color('#fff'),.45);W.hemi.groundColor.copy(C('deep'));W.hemi.intensity=N('hemi')*1.5;W.key.color.copy(C('key'));W.key.intensity=N('li')*1.25;W.rim.color.copy(C('sun'));W.rim.intensity=N('li')*1.3;W.rim.position.copy(u.sd.value).multiplyScalar(40);W.mood=b};
W.bake=()=>{const s=new THREE.Scene,m=W.sky.clone();m.position.set(0,0,0);s.add(m);W.pm=W.pm||new THREE.PMREMGenerator(W.R);W.envRT?.dispose();W.envRT=W.pm.fromScene(s,0,.1,1000);W.scene.environment=W.envRT.texture};
W.moodTo=(m,ms)=>{const a=W.mood,id=W.mid=(W.mid||0)+1;return tween(ms,k=>{if(id==W.mid)W.setMood(a,m,k)}).then(()=>{if(id==W.mid)W.bake()})};
W.shot=(p,q,ms=1600)=>{if(calm){W.sid=(W.sid||0)+1;W.eye.set(...p);W.tgt.set(...q);return wait(1)}const a=W.eye.clone(),b=W.tgt.clone(),P=V(...p),Q=V(...q),id=W.sid=(W.sid||0)+1;return tween(ms,k=>{if(id!=W.sid)return;k=k*k*(3-2*k);W.eye.lerpVectors(a,P,k);W.tgt.lerpVectors(b,Q,k)})};
W.year=(n,t)=>{const a=W.yrv||n;W.yrv=n;return tween(900,k=>W.yr.innerHTML=`<b>${Math.round(a+(n-a)*k)}</b><span>${t}</span>`)};
W.act=async function({year,cap,mood,build,from,to,ms=2600,fog}){
 const f=W.fx.uniforms.fade;if(f.value<1){side('');W.whoosh(.7,300,60,.12);await tween(550,k=>f.value=k)}
 W.clear();W.mid=(W.mid||0)+1;W.setMood(mood);W.bake();W.dust.material.uniforms.k.value=mood=='storm'||mood=='space'?0:{dawn:.25,morn:.3,day:.12}[mood]??.8;build();W.eye.set(...from[0]);W.tgt.set(...from[1]);W.sid++;W.pad&&(W.fc=0);
 if(year)W.year(year,cap);else W.yr.textContent='';tween(900,k=>f.value=1-k);W.shot(to[0],to[1],ms);await wait(ms*.55)};
W.label=(t,at,c='')=>{const el=document.createElement('div');el.className='lb '+c;el.innerHTML=t;W.lay.append(el);const l={el,at};W.labels.push(l);return l};
W.unlabel=l=>{l.el.remove();W.labels=W.labels.filter(x=>x!=l)};

/* ---------- 特效 ---------- */
W.emit=(p,{n=20,c='#f0c65a',v=3,l=1,s=.35,g=3,up=0,d=.8,r=0}={})=>{c=new THREE.Color(c);for(let i=0;i<n;i++){const a=Math.random()*6.283,z=Math.random()*2-1,q=Math.sqrt(1-z*z),w=v*(.35+Math.random()*.65),o=W.P[W.pi=(W.pi+1)%W.PN];Object.assign(o,{x:p.x+(Math.random()-.5)*r,y:p.y+(Math.random()-.5)*r,z:p.z+(Math.random()-.5)*r,vx:q*Math.cos(a)*w,vy:z*w+up,vz:q*Math.sin(a)*w,l:l*(.5+Math.random()*.5),m:l,s:s*(.5+Math.random()*.8),g,d,c})}};
W.ripple=(x,z)=>{const a=W.sea.material.uniforms.rip.value;W.ri=((W.ri||0)+1)%8;a[W.ri].set(x,z,W.t)};
W.ring=(p,c='#f0c65a',r=6,ms=900)=>{const m=new THREE.Mesh(new THREE.RingGeometry(.86,1,64).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(3),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.position.copy(p);W.root.add(m);return tween(ms,k=>{m.scale.setScalar(.2+r*k);m.material.opacity=1-k}).then(()=>W.gone(m))};
/* 帶著文字牌的信；end() 收掉信和牌子 */
W.tagged=(t,p,c='gold plate')=>{const m=M3.mail();m.position.copy(p);W.root.add(m);m.lab=W.label(t,()=>m.position.clone().add(V(0,1.05,0)),c);m.end=()=>{W.unlabel(m.lab);W.root.remove(m)};return m};
/* 掉進水裡 */
W.sink=async o=>{const p=o.position.clone();W.tone(300,.5,.07,'triangle',90);await tween(620,k=>{o.position.y=p.y*(1-k*k)-.7*k;o.rotation.z=k*5});W.ripple(p.x,p.z);W.emit(V(p.x,.2,p.z),{n:34,c:'#bfe6e2',v:4,l:.8,s:.25,up:3,g:9});W.noise(.5,900,200,.2)};
W.press=k=>{const b=sideEl.querySelector(`[data-k="${k}"]:not(:disabled)`);if(b&&!sideEl.inert)b.click()};
W.arc=(a,b,h=2)=>new THREE.QuadraticBezierCurve3(a.clone(),a.clone().lerp(b,.5).add(V(0,h*2,0)),b.clone());
W.shake=v=>W.shk=Math.max(W.shk,v);
W.glitch=v=>W.fx.uniforms.glitch.value=calm?v*.25:v;
W.bolt=async function(p){
 const g=new THREE.Group,m=new THREE.MeshBasicMaterial({color:new THREE.Color(7,9,10),fog:false,transparent:true}),mk=(a,b,r,j)=>{const q=[];for(let i=0;i<=9;i++){const v=a.clone().lerp(b,i/9);if(i&&i<9){v.x+=(Math.random()-.5)*j;v.z+=(Math.random()-.5)*j}q.push(v)}const c=new THREE.CurvePath;for(let i=0;i<9;i++)c.add(new THREE.LineCurve3(q[i],q[i+1]));g.add(new THREE.Mesh(new THREE.TubeGeometry(c,60,r,5),m));return q};
 const top=p.clone().add(V(3,24,-3)),q=mk(top,p,.1,3.2);for(const i of [3,5,6])mk(q[i],q[i].clone().add(V((Math.random()-.5)*10,-6,(Math.random()-.5)*5)),.04,1.8);
 W.root.add(g);W.fx.uniforms.flash.value=calm?.1:.42;W.shake(.9);W.thunder();const L=W.pl[1];L.color.set('#cfeaf2');L.position.copy(p).add(V(0,2,2));W.emit(p,{n:130,c:'#ffd9a0',v:11,l:1.3,s:.32,g:9});W.emit(p,{n:40,c:'#bfe6f2',v:5,l:.8,s:.8,g:0});W.ripple(p.x,p.z);W.ring(p.clone().setY(.3),'#cfeaf2',9,800);
 await tween(520,k=>{m.opacity=calm?1-k:(1-k)*(Math.random()<.25?.35:1);L.intensity=600*(1-k)});L.intensity=0;W.gone(g)};

/* ---------- 點選與拖線 ---------- */
W.input=function(){
 const rc=new THREE.Raycaster,m=new THREE.Vector2;rc.layers.set(2);
 const hit=e=>{m.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);rc.setFromCamera(m,W.cam);W.root.updateMatrixWorld();const h=rc.intersectObjects(W.nodes.map(n=>n.hit),false)[0];return h?W.nodes.find(n=>n.hit==h.object):null};
 const ok=()=>W.on&&!sideEl.inert&&(W.onTap||W.onLink);
 addEventListener('pointermove',e=>{if(!W.on)return;W.tx=e.clientX/innerWidth*2-1;W.ty=e.clientY/innerHeight*2-1;if(e.target!=W.cv&&!W.drag){W.hov=null;return}
  const n=ok()?hit(e):null;W.hov=n&&(!W.drag||n!=W.drag.n)?n:null;W.cv.style.cursor=n?'pointer':W.drag?'grabbing':'';
  if(W.drag){const p=n&&n!=W.drag.n?n.anchor.clone():rc.ray.intersectPlane(new THREE.Plane(V(0,1,0),-2.4),V());if(p){W.drag.mv=true;W.drag.show(p)}}});
 W.cv.addEventListener('pointerdown',e=>{if(W.drag||!ok())return;const n=hit(e);if(!n)return;if(!W.onLink){W.onTap(n.key);return}W.cv.setPointerCapture(e.pointerId);const c={n,mv:false,show(p){this.end();if(p.distanceTo(n.anchor)>.5){this.c=W.cable(n.anchor,p,{sag:.8});this.c.material.uniforms.rev.value=1}},end(){this.c?.kill();this.c=null}};W.drag=c});
 W.cv.addEventListener('pointerup',e=>{const d=W.drag;if(!d)return;W.endDrag();if(!ok())return;const n=hit(e);if(n&&n!=d.n)W.onLink(d.n.key,n.key);else if(n&&W.onTap)W.onTap(n.key)});
 W.cv.addEventListener('pointercancel',()=>W.endDrag());
 addEventListener('keydown',e=>{if(W.on&&W.onKey&&!sideEl.inert&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!$('#dlg').open)W.onKey(e.key)})};
W.endDrag=()=>{W.drag?.end();W.drag=null};
W.hoverTick=dt=>{for(const n of W.nodes){if(!n.ring)continue;const g=n==W.hov?1.6:n.key==W.sel?2.2:n.bad?2.4:n.idle||0;n.g=(n.g||0)+(g-(n.g||0))*Math.min(1,dt*9);n.ring.material.color.set(n.bad?'#ff6a45':'#ffce62').multiplyScalar(n.g*(n.bad?.7+.3*Math.sin(W.t*12):1));n.ring.visible=n.g>.02}};
W.node=(key,obj,anchor,r=4,h=5,ring=4.6)=>{const hit=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,12),new THREE.MeshBasicMaterial);hit.position.copy(obj).add(V(0,h/2,0));hit.layers.set(2);W.root.add(hit);let g=null;if(ring){g=new THREE.Mesh(new THREE.RingGeometry(ring,ring+.14,72).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));g.position.copy(obj).setY(.12);W.root.add(g)}const n={key,hit,anchor,ring:g,pos:obj};W.nodes.push(n);return n};

/* ---------- 音效（全部即時合成） ---------- */
W.ctx=()=>{if(!ac)try{ac=new AudioContext}catch(e){return null}if(ac.state=='suspended')ac.resume();return ac};
W.noise=(dur,f0,f1,v,type='lowpass',q=1)=>{if(S.mute)return;const a=W.ctx();if(!a)return;const b=a.createBuffer(1,a.sampleRate*dur|0,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;s.buffer=b;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+dur*.12);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f).connect(g).connect(a.destination);s.start()};
W.tone=(f,dur=.5,v=.08,type='sine',f1=f)=>{if(S.mute)return;const a=W.ctx();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(a.destination);o.start();o.stop(t+dur+.02)};
W.whoosh=(d=.6,a=300,b=1800,v=.16)=>W.noise(d,a,b,v,'bandpass',.8);
W.thunder=()=>{W.noise(.25,5000,900,.4,'lowpass');W.noise(2.2,320,40,.6);W.tone(70,1.4,.25,'sine',28)};
W.chime=i=>{const f=[262,294,330,392,440,523,587,659,784,880][i%10];W.tone(f,.9,.09,'triangle');W.tone(f*2,1.3,.03)};
W.sfxTick=()=>{if(!ac)return;if(!W.pad0){const a=ac,m=W.pad0=a.createGain();m.gain.value=0;m.connect(a.destination);const b=a.createBuffer(1,a.sampleRate*4,a.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.98+(Math.random()*2-1)*.02;d[i]=l*4}const s=a.createBufferSource(),g=a.createGain();s.buffer=b;s.loop=true;g.gain.value=.3;s.connect(g).connect(m);s.start();const f=a.createBiquadFilter();f.frequency.value=520;f.connect(m);W.osc=[110,164.8,220,277.2].map((q,i)=>{const o=a.createOscillator(),v=a.createGain();o.type=i%2?'triangle':'sawtooth';o.frequency.value=q;o.detune.value=i*4-6;v.gain.value=.05;o.connect(v).connect(f);o.start();return o})}
 const ch={dusk:[110,164.8,220,277.2],night:[98,146.8,220,293.7],home:[130.8,164.8,196,246.9],storm:[87.3,130.8,174.6,207.7],dawn:[130.8,196,261.6,329.6],early:[110,164.8,246.9,277.2],city:[116.5,174.6,220,293.7],late:[92.5,138.6,185,220],morn:[130.8,196,261.6,329.6],day:[146.8,220,293.7,370],space:[82.4,123.5,185,246.9]}[W.mood];if(ch&&W.chm!=W.mood){W.chm=W.mood;W.osc.forEach((o,i)=>o.frequency.setTargetAtTime(ch[i],ac.currentTime,.8))}
 W.pad0.gain.setTargetAtTime(S.mute||document.hidden?0:.32,ac.currentTime,.4)};
W.hush=()=>{if(W.pad0)W.pad0.gain.setTargetAtTime(0,ac.currentTime,.2)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)W.hush()});
