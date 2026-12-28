"use strict";
/* ---------- 3D 模型（全部用程式產生，沒有外部檔案） ---------- */
const M3={mats:{},geos:{}};
const mat=(c,o={})=>{const k=c+JSON.stringify(o);if(!M3.mats[k]){const m=M3.mats[k]=new THREE.MeshStandardMaterial({color:c,roughness:.75,metalness:0,flatShading:true,...o});m.keep=true}return M3.mats[k]};
const glow=(c,k=2.5)=>{const n='g'+c+k;if(!M3.mats[n]){const m=M3.mats[n]=new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k)});m.keep=true}return M3.mats[n]};
const geo=(k,f)=>{if(!M3.geos[k]){M3.geos[k]=f();M3.geos[k].keep=true}return M3.geos[k]};
const mesh=(g,m,p,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p?.add(o);return o};
const box=(p,w,h,d,m,x,y,z)=>{const o=mesh(geo('box',()=>new THREE.BoxGeometry(1,1,1)),m,p,x,y,z);o.scale.set(w,h,d);return o};
const cyl=(p,a,b,h,n,m,x,y,z)=>mesh(geo(`c${a},${b},${h},${n}`,()=>new THREE.CylinderGeometry(a,b,h,n)),m,p,x,y,z);
const ball=(p,r,m,x,y,z,d=2)=>mesh(geo(`s${r},${d}`,()=>new THREE.IcosahedronGeometry(r,d)),m,p,x,y,z);
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const C3={gold:'#f0c65a',cream:'#e8dfca',teal:'#2d6a6a',dteal:'#1c4245',red:'#d3553c',green:'#4f9a72',blue:'#4b86c4',ink:'#1b2628',wood:'#8a5a3a'};

/* 島：同一位置的頂點用相同的亂數，接縫才不會裂開 */
M3.rock=(x,z,r=4.2,o={})=>{const g=new THREE.Group,sd=o.seed??x*3.1+z*7.7;g.position.set(x,0,z);
 const jit=(q,k)=>{const p=q.attributes.position;for(let i=0;i<p.count;i++){const a=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*50)/50),s=a[0]*1.7+a[1]*5.3+a[2]*9.1+sd;p.setXYZ(i,a[0]*(1+(rnd(s)-.5)*k),a[1]+(rnd(s+1)-.5)*k*.5,a[2]*(1+(rnd(s+2)-.5)*k))}q.computeVertexNormals();return q};
 mesh(jit(new THREE.CylinderGeometry(r*.97,r*1.12,2.2,18,3),.16),mat('#6d6a60',{roughness:.95}),g,0,-.42,0);
 mesh(jit(new THREE.CylinderGeometry(r*.93,r*1.0,.34,22,1),.07),mat('#c7a878'),g,0,.6,0);
 mesh(jit(new THREE.CylinderGeometry(r*.84,r*.9,.3,20,1),.06),mat(o.grass||'#5a8a5e'),g,0,.8,0);
 for(let i=0;i<5;i++){const a=rnd(sd+i)*6.28,q=r*(.98+rnd(sd+i*3)*.12);const s=ball(g,.42,mat('#7d7b70',{roughness:.95}),Math.cos(a)*q,.22,Math.sin(a)*q,0);s.scale.setScalar(.5+rnd(sd+i*5));s.rotation.set(a,a*2,0)}
 W.root.add(g);const I=W.sea.material.uniforms.isl.value;if(W.icount<8)I[W.icount++].set(x,z,r*1.02,0);return g};
M3.pine=(p,x,z,s=1,y=.9)=>{const g=new THREE.Group;g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);cyl(g,.09,.13,.5,6,mat(C3.wood),0,.25,0);[[.62,.9,.75],[.48,.8,1.25],[.32,.7,1.72]].forEach(([r,h,q],i)=>mesh(geo('pine'+i,()=>new THREE.ConeGeometry(r,h,7)),mat(i%2?'#3f7a5b':'#356b51'),g,0,q,0).rotation.y=i+x);const o=x*3+z;W.anim.push(t=>g.rotation.z=calm?0:Math.sin(t*.9+o)*.022);return g};

/* 會閃的燈號面板；每座島共用一個材質，可整座斷電 */
M3.lights=()=>new THREE.ShaderMaterial({uniforms:{t:{value:0},pw:{value:0},bad:{value:0}},vertexShader:'varying vec2 u;varying vec3 w;void main(){u=uv;w=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform float t,pw,bad;varying vec2 u;varying vec3 w;${NOISE.replace(/\n/g,'\n')}
 void main(){vec2 g=u*vec2(9.,5.),i=floor(g),f=fract(g)-.5;float r=h21(i+floor(w.xz*3.7)),b=step(.45,h21(i+floor(t*(1.+r*4.))*.37+w.xz));float d=smoothstep(.34,.2,max(abs(f.x),abs(f.y)*1.15));
  vec3 c=r<.55?vec3(1.,.68,.22):r<.85?vec3(.3,.95,.75):vec3(1.,.32,.2);c=mix(c,vec3(1.,.16,.08),bad);gl_FragColor=vec4(vec3(.02,.035,.038)+d*c*(.05+b*pow_(pw))*1.,1.);}`.replace('void main(){vec2 g','float pow_(float p){return p*1.9;}\n void main(){vec2 g')});

M3.room=(p,{s=1,accent=C3.red}={})=>{const g=new THREE.Group;g.position.y=.95;g.scale.setScalar(s);p.add(g);const L=M3.lights(),reels=[],cr=mat(C3.cream,{roughness:.55}),dk=mat(C3.ink,{roughness:.4}),te=mat(C3.teal);
 box(g,5.6,.22,4.3,mat('#b9b19c'),0,.08,0);for(let i=0;i<7;i++)for(let j=0;j<5;j++)if((i+j)%2)box(g,.78,.03,.82,mat('#8f9a93'),-2.35+i*.785,.195,-1.65+j*.825).castShadow=false;
 box(g,5.6,2.9,.16,te,0,1.6,-2.08);box(g,.16,2.9,2.4,te,-2.74,1.6,-.95);box(g,5.62,.16,.2,mat(accent),0,2.55,-2.06);box(g,.2,.16,2.42,mat(accent),-2.72,2.55,-.95);
 for(let i=0;i<4;i++){const x=-1.95+i*1.24;box(g,1.12,2.15,.85,cr,x,1.28,-1.5);box(g,1.0,1.06,.05,dk,x,1.74,-1.06);box(g,1.14,.09,.87,mat(accent),x,2.38,-1.5);
  for(const k of [-1,1]){const r=new THREE.Group;r.position.set(x+k*.25,1.84,-1.01);const a=cyl(r,.21,.21,.05,20,mat('#cfd4cc',{roughness:.3,metalness:.5}),0,0,0);a.rotation.x=Math.PI/2;for(let q=0;q<3;q++){const h=cyl(r,.055,.055,.06,8,dk,Math.cos(q*2.09)*.12,Math.sin(q*2.09)*.12,.006);h.rotation.x=Math.PI/2}g.add(r);reels.push(r)}
  const q=mesh(geo('pl',()=>new THREE.PlaneGeometry(1,1)),L,g,x,.82,-1.065);q.scale.set(.92,.52,1);q.castShadow=false}
 box(g,1.9,.12,.8,cr,1.2,1.0,.75);box(g,.12,.9,.7,te,.4,.55,.75);box(g,.12,.9,.7,te,2.0,.55,.75);box(g,1.7,.56,.3,cr,1.2,1.34,.55);const q=mesh(geo('pl'),L,g,1.2,1.35,.705);q.scale.set(1.5,.42,1);
 cyl(g,.3,.3,.08,12,mat(accent),1.2,.62,1.65);cyl(g,.05,.05,.45,6,dk,1.2,.4,1.65);
 cyl(g,.05,.09,5.1,8,mat('#9aa3a0',{metalness:.6,roughness:.35}),0,2.5,-2.4);for(const y of [3.9,4.3])cyl(g,.2,.24,.12,12,cr,0,y,-2.4);
 const om=new THREE.MeshBasicMaterial({color:'#33413f'}),orb=mesh(new THREE.IcosahedronGeometry(.25,3),om,g,0,5.15,-2.4);orb.castShadow=false;
 const st={p:0,to:0,bad:0};W.anim.push((t,dt)=>{st.p+=(st.to-st.p)*Math.min(1,dt*4);L.uniforms.t.value=t;L.uniforms.pw.value=st.p*(st.flick&&Math.random()<.3?.2:1);L.uniforms.bad.value=st.bad;reels.forEach((r,i)=>r.rotation.z-=dt*st.p*(1.2+(i%3)*1.4)*(Math.sin(t*.7+i)>-.4?1:.05));om.color.set(st.bad?'#ff4a2a':C3.gold).multiplyScalar(.12+st.p*2.6+(st.hit||0)*5);st.hit=Math.max(0,(st.hit||0)-dt*2.2)});
 return Object.assign(st,{g,orb})};
/* 一座有主機房的島 */
M3.station=(x,z,{s=1,r=4.4,accent,on=0,label,cls}={})=>{const g=M3.rock(x,z,r*s),m=M3.room(g,{s:s*.98,accent});m.to=on;m.rock=g;m.pos=V(x,0,z);m.anchor=V(x,.95+5.15*s*.98,z-2.4*s*.98);
 M3.pine(g,-3.35*s,1.5*s,s*.95);M3.pine(g,3.35*s,-1.2*s,s*1.15);M3.pine(g,2.9*s,1.9*s,s*.7);if(label)m.lab=W.label(label,m.anchor.clone().add(V(0,.75*s+.25,0)),cls);return m};

M3.tape=()=>{const g=new THREE.Group,a=cyl(g,.36,.36,.14,24,mat('#b98a2c',{emissive:'#f0b63a',emissiveIntensity:1.3,roughness:.4}),0,0,0);a.rotation.x=Math.PI/2;for(let i=0;i<3;i++){const h=cyl(g,.09,.09,.15,10,mat(C3.ink),Math.cos(i*2.09)*.2,Math.sin(i*2.09)*.2,.01);h.rotation.x=Math.PI/2}return g};
M3.person=()=>{const g=new THREE.Group,b=new THREE.Group;g.add(b);const co=mat('#f2efe6',{flatShading:false}),sk=mat('#e8b48c',{flatShading:false}),hr=mat('#3b2a24',{flatShading:false}),dk=mat(C3.ink);
 mesh(geo('coat',()=>new THREE.LatheGeometry([[0,0],[.4,0],[.42,.08],[.36,.5],[.27,.85],[.15,1.0],[0,1.02]].map(p=>new THREE.Vector2(...p)),20)),co,b,0,.12,0);box(b,.05,.75,.03,mat('#cfc9ba'),0,.55,.37).rotation.x=-.16;
 const tie=box(b,.09,.2,.04,mat(C3.red),0,.93,.235);tie.rotation.x=-.4;ball(b,.33,sk,0,1.38,0,3);const h=mesh(geo('hair',()=>new THREE.SphereGeometry(.36,18,12,0,6.3,0,1.75)),hr,b,0,1.42,-.05);h.rotation.x=-.42;
 for(const k of [-1,1]){const e=mesh(geo('gls',()=>new THREE.TorusGeometry(.1,.02,8,18)),dk,b,k*.125,1.38,.31);e.castShadow=false;ball(b,.035,dk,k*.125,1.38,.315,1);const a=cyl(b,.085,.095,.52,8,co,k*.3,.78,.2);a.rotation.set(-1.15,0,k*-.35);ball(b,.095,sk,k*.2,.88,.45,1);box(b,.17,.13,.28,dk,k*.15,.065,.05)}
 box(b,.05,.015,.02,dk,0,1.4,.33);const m=mesh(geo('smile',()=>new THREE.TorusGeometry(.07,.014,6,12,3.14)),mat('#8a4b3b'),b,0,1.265,.3);m.rotation.z=Math.PI;const t=M3.tape();t.position.set(0,.82,.52);b.add(t);g.body=b;g.tape=t;
 W.anim.push(q=>{if(!g.busy){b.scale.y=1+Math.sin(q*2.2)*.012}t.rotation.z=Math.sin(q)*.2});W.root.add(g);return g};

/* 光纜 */
W.cable=(a,b,{c=C3.gold,sag=1.6,r=.055,up=0,curve}={})=>{const m=a.clone().lerp(b,.5);m.y+=up-sag*2;const cv=curve||new THREE.QuadraticBezierCurve3(a,m,b),len=cv.getLength();
 const o=new THREE.Mesh(new THREE.TubeGeometry(cv,48,r,7),new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,uniforms:{t:{value:0},rev:{value:0},c:{value:new THREE.Color(c)},k:{value:1},len:{value:len},dir:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float t,rev,k,len,dir;uniform vec3 c;varying vec2 u;void main(){if(u.x>rev)discard;float f=pow(fract(u.x*len*.16*dir-t*.55),14.),tip=smoothstep(.05,0.,rev-u.x)*step(rev,.995);gl_FragColor=vec4(c*(.55+f*4.5+tip*9.)*k+vec3(.02),1.);}'}));
 o.curve=cv;o.frustumCulled=false;W.root.add(o);const f=t=>o.material.uniforms.t.value=t;if(W.anim)W.anim.push(f);o.kill=()=>{W.root.remove(o);W.anim=W.anim.filter(x=>x!=f);o.geometry.dispose();o.material.dispose()};return o};
W.grow=(o,ms=650)=>tween(ms,k=>o.material.uniforms.rev.value=k);
W.shrink=(o,ms=350)=>{const r=o.material.uniforms.rev.value;return tween(ms,k=>o.material.uniforms.rev.value=r*(1-k)).then(o.kill)};
/* 沿著一串曲線移動；[光纜, 是否反向] */
W.run=async(o,path,ms=700,{c=C3.gold,trail=2,li=60}={})=>{W.root.add(o);const L=W.pl[0];L.color.set(c);for(const [cb,rev,hop] of path){W.whoosh(ms/1000*.8,400,1900,.09);await tween(ms,k=>{const p=(cb.curve||cb).getPoint(rev?1-k:k);o.position.copy(p);o.rotation.set(Math.sin(k*3.1)*.3,k*6.28,0);L.position.copy(p).add(V(0,1.2,2.2));L.intensity=li*.6;W.emit((cb.curve||cb).getPoint(Math.max(0,Math.min(1,rev?1-k+.035:k-.035))),{n:trail,c,v:.7,l:.8,s:.42,g:.6,r:.15})});if(hop)await hop(o)}L.intensity=0};
M3.mail=(c=C3.gold)=>{const g=new THREE.Group,m=new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.55,roughness:.5}),d=mat('#5a3a08');box(g,1.0,.66,.14,m,0,0,0);for(const z of [-.08,.08])for(const k of [-1,1]){const l=box(g,.6,.045,.03,d,k*.24,.12,z);l.rotation.z=k*.62}g.scale.setScalar(1.15);return g};
M3.canvas=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;const up=(...a)=>{x.clearRect(0,0,w,h);draw(x,...a);t.needsUpdate=true};up();return{t,up}};
M3.letter=(ch,s=1.3)=>{const {t}=M3.canvas(128,128,x=>{x.fillStyle='#f3e6bd';x.fillRect(0,0,128,128);x.strokeStyle='#8c6a1f';x.lineWidth=8;x.strokeRect(4,4,120,120);x.fillStyle='#2a2110';x.font='900 92px Consolas,monospace';x.textAlign='center';x.textBaseline='middle';x.fillText(ch,64,70)}),f=new THREE.MeshStandardMaterial({map:t,emissive:'#fff',emissiveMap:t,emissiveIntensity:.35,roughness:.5}),e=mat('#a88a45');const o=mesh(new THREE.BoxGeometry(s,s,s*.42),[e,e,e,e,f,f],null);return o};
/* 立在島旁的大螢幕 */
M3.screen=(p,x,y,z,w=3.6,h=1.9)=>{const g=new THREE.Group;g.position.set(x,y,z);p.add(g);box(g,w+.3,h+.3,.3,mat(C3.cream,{roughness:.5}),0,0,-.17);box(g,w+.05,h+.05,.1,mat('#0a1414'),0,0,-.03);for(const k of [-1,1])box(g,.14,2.4,.14,mat('#7e8885'),k*w*.36,-h/2-1.1,-.2);
 const {t,up}=M3.canvas(512,270,(x,s='',c='#ffc65a')=>{x.fillStyle='#071110';x.fillRect(0,0,512,270);x.fillStyle=c;x.font='900 116px Consolas,monospace';x.textBaseline='middle';x.fillText(s,34,140);x.globalAlpha=.16;x.fillStyle='#000';for(let i=0;i<270;i+=6)x.fillRect(0,i,512,3);x.globalAlpha=1}),m=new THREE.MeshBasicMaterial({map:t,color:new THREE.Color(1.7,1.7,1.7)});const q=mesh(new THREE.PlaneGeometry(w,h),m,g,0,0,.03);q.castShadow=false;return{g,up,m}};
/* 用方塊排出大字 */
M3.voxel=(rows,s=.8,c='#ffb347')=>{const g=new THREE.Group,m=new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:1.5,roughness:.5,flatShading:true});rows.forEach((r,j)=>[...r].forEach((v,i)=>{if(v!='#')return;const b=box(g,s*.92,s*.92,s*.92,m,(i-(r.length-1)/2)*s,(rows.length-1-j)*s,0)}));W.root.add(g);g.m=m;return g};

/* ---------- 三種網路 ---------- */
M3.phoneIsle=(x,z)=>{const g=M3.rock(x,z,4),b=mat(C3.red,{roughness:.35}),cr=mat(C3.cream),dk=mat(C3.ink);const t=new THREE.Group;t.position.set(0,.95,.3);g.add(t);
 mesh(new THREE.CylinderGeometry(.95,1.6,1.25,4).rotateY(Math.PI/4),b,t,0,.62,0).scale.set(1.15,1,.85);const d=cyl(t,.66,.66,.12,24,cr,0,.78,.88);d.rotation.x=1.13;for(let i=0;i<9;i++){const a=i*.62+.5,h=cyl(t,.085,.085,.14,10,dk,Math.cos(a)*.46,.79+Math.sin(a)*.43*.45,.9-Math.sin(a)*.19+.02);h.rotation.x=1.13}
 for(const k of [-1,1]){box(t,.18,.4,.3,b,k*.5,1.4,-.1);const e=cyl(t,.42,.5,.42,14,b,k*1.15,1.55,-.1);e.position.y=1.5}const hs=box(t,2.5,.3,.42,b,0,1.86,-.1);W.anim.push(q=>{const r=Math.max(0,Math.sin(q*1.3))>.93&&!calm?Math.sin(q*60)*.03:0;t.rotation.z=r});
 for(const [a,c] of [[-2.6,-1.4],[2.6,-1.6]]){cyl(g,.09,.12,3.6,7,mat(C3.wood),a,2.6,c);box(g,1.3,.1,.1,mat(C3.wood),a,4,c)}M3.pine(g,2.7,1.5,.8);return g};
M3.radioIsle=(x,z)=>{const g=M3.rock(x,z,4),m=mat('#d9d4c5',{metalness:.3,roughness:.4}),r=mat(C3.green);for(let i=0;i<4;i++){const a=i*Math.PI/2+.78,A=V(Math.cos(a)*1.5,.9,Math.sin(a)*1.5),B=V(Math.cos(a)*.14,5.6,Math.sin(a)*.14);const p=cyl(g,.06,.07,1,6,m,0,0,0);p.scale.y=A.distanceTo(B);p.position.copy(A).lerp(B,.5);p.quaternion.setFromUnitVectors(V(0,1,0),B.clone().sub(A).normalize());for(let j=1;j<5;j++){const q=A.clone().lerp(B,j/5),s=V(-q.z,q.y,q.x),h=cyl(g,.035,.035,1,5,j%2?r:m,0,0,0);h.scale.y=q.distanceTo(s);h.position.copy(q).lerp(s,.5);h.quaternion.setFromUnitVectors(V(0,1,0),s.clone().sub(q).normalize())}}
 ball(g,.24,glow('#7ff0b4',2.2),0,5.8,0);for(let i=0;i<3;i++){const w=mesh(new THREE.TorusGeometry(1,.025,6,56).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:new THREE.Color('#7ff0b4').multiplyScalar(2),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}),g,0,5.8,0);w.castShadow=false;W.anim.push(t=>{const k=(t*.35+i/3)%1;w.scale.setScalar(.3+k*3.6);w.material.opacity=(1-k)*.7})}M3.pine(g,-2.8,1,.9);M3.pine(g,2.6,1.4,.7);return g};
M3.satIsle=(x,z)=>{const g=M3.rock(x,z,4),w=mat('#e9ecea',{roughness:.35,side:THREE.DoubleSide,flatShading:false}),d=new THREE.Group;cyl(g,.5,.8,1.3,8,mat(C3.blue),0,1.5,0);d.position.set(0,2.7,0);g.add(d);mesh(new THREE.SphereGeometry(1.9,28,10,0,6.3,0,.85),w,d,0,1.9,0).rotation.x=Math.PI;cyl(d,.03,.03,1.7,5,mat('#9aa3a0'),0,.85,0);ball(d,.16,glow('#8cc8ff',2.4),0,1.75,0);d.rotation.set(.5,0,-.25);
 const s=new THREE.Group;box(s,.8,.8,1.1,mat('#d9b25a',{metalness:.5,roughness:.35}),0,0,0);for(const k of [-1,1]){box(s,1.9,.05,.85,mat('#2d5f9a',{metalness:.4,roughness:.3,emissive:'#1a3f70',emissiveIntensity:.6}),k*1.5,0,0);for(let i=0;i<3;i++)box(s,.03,.07,.86,mat(C3.cream),k*(1+i*.5),0,0)}g.add(s);W.anim.push(t=>{s.position.set(Math.cos(t*.35)*2.6,7.3+Math.sin(t*.7)*.25,Math.sin(t*.35)*1.6);s.rotation.set(.3,-t*.35,.2)});M3.pine(g,2.8,1.3,.8);M3.pine(g,-2.8,-1,1);return g};
/* 翻譯機：會轉的齒輪箱 */
M3.gear=(p)=>{const g=new THREE.Group;g.position.copy(p);W.root.add(g);box(g,1.3,1,1,mat('#7a6a58',{metalness:.4,roughness:.45}),0,0,0);for(const [x,r,s] of [[-.32,.42,1],[.36,.32,-1.3]]){const w=new THREE.Group;w.position.set(x,0,.56);g.add(w);const c=cyl(w,r*.8,r*.8,.12,16,mat('#d8a24a',{metalness:.6,roughness:.3}),0,0,0);c.rotation.x=Math.PI/2;for(let i=0;i<8;i++){const b=box(w,.13,.13,.12,mat('#d8a24a',{metalness:.6,roughness:.3}),Math.cos(i*.785)*r*.92,Math.sin(i*.785)*r*.92,0);b.rotation.z=i*.785}W.anim.push(t=>w.rotation.z=t*1.6*s)}W.anim.push(t=>g.position.y=p.y+Math.sin(t*1.7+p.x)*.12);return g};

/* 連線爆炸：最多 100 台，每兩台一條線 */
M3.web=(R=8.2,y=9.2)=>{const N=100,g=new THREE.Group,vdc=i=>{let r=0,f=.5;while(i){r+=f*(i&1);i>>=1;f/=2}return r},p=[...Array(N)].map((_,i)=>{const a=i*2.39996,h=1-2*vdc(i+1),q=Math.sqrt(1-h*h);return V(Math.cos(a)*q*R,y+h*R,Math.sin(a)*q*R)}),a=[];for(let j=1;j<N;j++)for(let i=0;i<j;i++)a.push(...p[i].toArray(),...p[j].toArray());
 const lg=new THREE.BufferGeometry;lg.setAttribute('position',new THREE.Float32BufferAttribute(a,3));const lm=new THREE.LineBasicMaterial({transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),l=new THREE.LineSegments(lg,lm);l.frustumCulled=false;g.add(l);
 const d=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.27,1),new THREE.MeshBasicMaterial({color:new THREE.Color(C3.cream).multiplyScalar(1.7)}),N);d.frustumCulled=false;p.forEach((v,i)=>d.setMatrixAt(i,new THREE.Matrix4().setPosition(v)));g.add(d);W.root.add(g);
 g.set=n=>{d.count=n;lg.setDrawRange(0,n*(n-1));const h=Math.min(1,n/70);lm.color.set(C3.gold).lerp(new THREE.Color('#ff4a24'),h).multiplyScalar(1.3);lm.opacity=Math.max(.036,Math.min(1,4/n))};g.set(4);return g};

/* ---------- 地球 ---------- */
M3.LAND=[[50,-100,18,30],[65,-112,8,45],[35,-98,9,19],[20,-101,8,7],[72,-40,11,16],[3,-66,10,14],[-10,-55,14,18],[-25,-60,13,11],[-42,-69,13,5],[19,8,15,24],[6,26,12,20],[-12,26,18,13],[-28,24,7,8],[-19,47,7,3],[50,14,9,20],[63,16,8,10],[41,-4,5,6],[54,-3,5,4],[60,55,13,30],[60,100,14,55],[42,85,15,38],[24,79,10,9],[14,78,7,4],[29,108,10,14],[24,45,10,11],[15,102,8,6],[37,139,6,4],[0,113,5,6],[-5,140,5,9],[-25,134,11,19]];
M3.ll=(la,lo,r)=>{la*=Math.PI/180;lo*=Math.PI/180;return V(Math.cos(la)*Math.sin(lo)*r,Math.sin(la)*r,Math.cos(la)*Math.cos(lo)*r)};
M3.globe=(R=7)=>{const g=new THREE.Group;W.root.add(g);const s=mesh(new THREE.SphereGeometry(R,64,40),new THREE.MeshStandardMaterial({color:'#0b2f3a',roughness:.45,metalness:.1}),g);s.castShadow=false;
 const land=[];for(let i=0;i<15000;i++){const y=1-2*(i+.5)/15000,la=Math.asin(y)*57.2958,lo=((i*137.50776)%360)-180;if(la<-72||M3.LAND.some(([a,b,c,d])=>((la-a)/c)**2+((lo-b)/d)**2<1))land.push([la,lo])}
 const d=new THREE.InstancedMesh(new THREE.CircleGeometry(.075,6),new THREE.MeshBasicMaterial({color:new THREE.Color('#7fc7a6').multiplyScalar(1.05)}),land.length),o=new THREE.Object3D;land.forEach(([a,b],i)=>{o.position.copy(M3.ll(a,b,R+.02));o.lookAt(o.position.clone().multiplyScalar(2));o.updateMatrix();d.setMatrixAt(i,o.matrix)});g.add(d);
 const h=new THREE.Mesh(new THREE.SphereGeometry(R*1.16,48,32),new THREE.ShaderMaterial({transparent:true,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false,vertexShader:'varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(clamp(-dot(n,v)*1.9,0.,1.),3.2);gl_FragColor=vec4(vec3(.22,.75,.8)*f*1.1,1.);}'}));g.add(h);
 const city=[[34,-118],[38,-122],[40,-74],[51,0],[60,10],[25,121],[36,140],[-34,151],[-23,-46],[19,73],[1,104],[30,31],[-26,28],[55,37],[19,-99],[48,2]].map(c=>[M3.ll(...c,R+.05),c]);city.forEach(([p])=>{const q=ball(g,.1,glow(C3.gold,3),p.x,p.y,p.z,1);q.castShadow=false});
 g.arcs=[];[[0,1],[0,2],[1,2],[2,3],[3,4],[3,15],[15,11],[11,12],[3,13],[13,9],[9,10],[10,5],[5,6],[6,1],[10,7],[7,8],[8,14],[14,0],[8,2],[6,13],[5,1],[12,8]].forEach(([a,b])=>{const A=city[a][0],B=city[b][0],m=A.clone().add(B).normalize(),q=A.distanceTo(B),mid=m.multiplyScalar(R+q*.62+.3),c=W.cable(A,B,{sag:0,r:.028});W.root.remove(c);c.geometry.dispose();c.curve=new THREE.CubicBezierCurve3(A,A.clone().lerp(mid,.75),B.clone().lerp(mid,.75),B);c.geometry=new THREE.TubeGeometry(c.curve,48,.032,6);c.material.uniforms.len.value=12;g.add(c);g.arcs.push(c)});
 W.anim.push((t,dt)=>g.rotation.y+=dt*(calm?.02:.09));return g};
M3.page=(p,i)=>{const {t}=M3.canvas(200,150,x=>{x.fillStyle='#f6f1e2';x.fillRect(0,0,200,150);x.fillStyle=['#d3553c','#2d6a6a','#4b86c4','#c98b23'][i%4];x.fillRect(0,0,200,24);x.fillRect(14,38,76,56);x.fillStyle='#4a5655';for(let k=0;k<4;k++)x.fillRect(102,40+k*14,82-k%2*22,6);for(let k=0;k<2;k++)x.fillRect(14,108+k*14,170-k*50,6);x.fillStyle='#2a5f9f';x.fillRect(102,86,50,6)});const o=mesh(new THREE.PlaneGeometry(1.7,1.28),new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}),W.root,p.x,p.y,p.z);o.castShadow=false;return o};

/* ---------- 道路與車 ---------- */
M3.vehicle=(kind)=>{const g=new THREE.Group,dk=mat(C3.ink),wh=(x,z)=>{const w=cyl(g,.3,.3,.22,14,dk,x,.3,z);w.rotation.x=Math.PI/2;cyl(g,.13,.13,.24,10,mat(C3.cream),x,.3,z).rotation.x=Math.PI/2},c={web:C3.blue,mail:C3.red,call:C3.green}[kind],b=mat(c,{roughness:.35}),gl=mat('#bfe3e6',{roughness:.15,emissive:'#4a7d84',emissiveIntensity:.5});
 if(kind=='web'){box(g,2.5,.55,1.3,b,0,.62,0);box(g,1.4,.5,1.15,gl,-.1,1.1,0);box(g,1.45,.08,1.2,b,-.1,1.38,0)}
 if(kind=='mail'){box(g,1.9,1.45,1.4,mat(C3.cream),-.45,1.12,0);box(g,.85,.95,1.35,b,.98,.85,0);box(g,.5,.4,1.2,gl,1.2,1.05,0);box(g,1.92,.18,1.42,b,-.45,.7,0);const m=M3.mail();m.position.set(-.45,1.25,.78);m.scale.setScalar(.85);g.add(m)}
 if(kind=='call'){box(g,3.0,1.5,1.4,b,0,1.1,0);for(let i=0;i<4;i++)box(g,.55,.55,1.44,gl,-1.05+i*.7,1.35,0);const s=ball(g,.2,mat('#e8b48c'),-1.05,1.3,.75,2);ball(g,.2,mat('#e8b48c'),1.05,1.3,.75,2)}
 for(const x of [-.8,.8])for(const z of [-.62,.62])wh(x,z);for(const z of [-.4,.4])box(g,.06,.14,.22,glow('#fff0b8',3),kind=='call'?1.52:kind=='mail'?1.42:1.27,.65,z).castShadow=false;W.root.add(g);return g};

/* ---------- 小鎮 ---------- */
M3.town=()=>{const g=M3.rock(0,0,8.6,{seed:4}),H=[];const col=[C3.red,'#d9a13f',C3.teal,'#c9784f','#6f8f7a','#b9584a'];
 [[-5,-2.6],[-2.9,-4.4],[-.2,-5.2],[2.7,-4.5],[5,-2.4],[-5.6,.7],[5.7,.8],[-3.1,-1.5],[3.1,-1.4],[-3.9,2.9],[4,3.1],[0,-2.6]].forEach(([x,z],i)=>{const h=new THREE.Group;h.position.set(x,.95,z);h.rotation.y=-x*.07;h.scale.setScalar(.92+rnd(i)*.25);g.add(h);const w=1.5,ht=1.1+rnd(i+4)*.6;box(h,w,ht,1.4,mat(i%3?'#efe5cf':'#e0d2b6'),0,ht/2,0);const r=mesh(geo('roof',()=>new THREE.CylinderGeometry(.02,1.28,.95,4).rotateY(Math.PI/4)),mat(col[i%6]),h,0,ht+.46,0);r.scale.set(1,1,.95);box(h,.18,.5,.18,mat('#9c7a63'),.4,ht+.65,-.2);box(h,.34,.62,.06,mat(C3.wood),-.35,.31,.7);
  const m=new THREE.MeshBasicMaterial({color:'#ffc46a'}),st={on:1,v:1};for(const [a,b,c,d,e] of [[.32,ht*.55,.71,.42,.4],[-.35,ht*.8,.71,.3,.24]]){const q=box(h,d,e,.03,m,a,b,c);q.castShadow=false}W.anim.push((t,dt)=>{st.v+=(st.on-st.v)*Math.min(1,dt*(st.on?5:16));m.color.set('#ffc46a').multiplyScalar(.04+st.v*2.1)});H.push(Object.assign(st,{h}))});
 for(const [x,z,s] of [[-6.9,-1,1],[-1.6,-6.4,1.1],[1.4,-6.6,.9],[6.9,-1.2,1],[-5.8,3.6,.8],[6,3.8,.9],[1.9,-3.3,.7]])M3.pine(g,x,z,s);
 box(g,11,.05,1.3,mat('#5a6462'),0,.96,1.5);for(let i=0;i<7;i++)box(g,.6,.02,.08,mat(C3.cream),-4.5+i*1.5,.995,1.5);return{g,H}};
M3.van=()=>{const g=new THREE.Group,b=mat(C3.gold,{roughness:.35}),dk=mat(C3.ink),gl=mat('#bfe3e6',{roughness:.15});box(g,1.5,1,.95,b,-.2,.8,0);box(g,.6,.65,.93,b,.8,.62,0);box(g,.35,.35,.85,gl,.82,.95,0);box(g,2.1,.12,.97,mat(C3.teal),0,.42,0);const w=box(g,1.3,.07,.07,mat('#9aa3a0'),-.2,1.36,.25);for(let i=0;i<4;i++)box(g,.06,.05,.6,mat('#9aa3a0'),-.7+i*.33,1.36,0);for(const x of [-.65,.65])for(const z of [-.46,.46])cyl(g,.2,.2,.16,12,dk,x,.22,z).rotation.x=Math.PI/2;for(const z of [-.3,.3])box(g,.05,.12,.16,glow('#fff0b8',4),1.12,.55,z).castShadow=false;const s=ball(g,.12,glow('#ff9a3c',3),.2,1.42,0);W.root.add(g);return g};
