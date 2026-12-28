"use strict";
/* ---------- 第 3 站：子網路（3D） ---------- */
async function level3(){
 if(!W.init())return level3flat();
 W.open();
 const Y=.95,ME=V(-7,2.3,2.4),NB=V(-1.2,2.3,.9),GT=V(4.9,2.4,1.2),FAR=V(16.6,5.4,-2);let hs,nh,me,nb,post,dome,beam,bub;
 const press=k=>{const b=sideEl.querySelector(`[data-k="${k}"]:not(:disabled)`);if(b&&!sideEl.inert)b.click()};
 /* 一區：罩著光罩的街區，只有閘道通往外面 */
 const zone=who=>{M3.rock(-3,0,9.4,{seed:12,grass:'#4a7559'});M3.far(21);
  hs=M3.dollhouse(-8,-2.6,{w:5,h:3.1,d:3.6,roof:C3.red,y:Y});hs.f.rotation.y=-FOLD;F3.pc(hs.g,1.2,-.8,{r:-.3});F3.shelf(hs.g,-1.7,-1.4);F3.rug(hs.g,0,.4,'#b9584a',1);F3.pic(hs.g,-.2,2,-1.64);hs.light(1);
  nh=M3.dollhouse(-1.4,-4.2,{w:4.6,h:2.9,d:3.4,roof:C3.teal,y:Y});if(who!='tv')me=M3.folk(W.root,-7.6,Y,2.3,{coat:'#b85c6b',style:'bun',apron:'#f0e2c4',ry:.5});nb=M3.folk(W.root,-.4,Y,.5,{coat:'#e0a13c',hair:'#4a2d22',style:'tails',ry:-.1});
  dome=new THREE.Mesh(new THREE.SphereGeometry(9.1,48,20,0,6.2832,0,1.5708),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},c:{value:new THREE.Color('#5fe0a8')},hit:{value:0}},vertexShader:'varying vec3 p,n,v;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
   fragmentShader:'uniform float t,hit;uniform vec3 c;varying vec3 p,n,v;void main(){float f=pow(1.-abs(dot(n,v)),3.);float a=atan(p.z,p.x)*7.64,b=p.y*1.5;float g=max(smoothstep(.95,1.,abs(fract(a)-.5)*2.),smoothstep(.95,1.,abs(fract(b)-.5)*2.));float w=smoothstep(.5,0.,abs(p.y-mod(t*1.6,12.)));gl_FragColor=vec4(c*(f*.42+g*.055+w*g*.35+smoothstep(.5,0.,p.y)*.5+hit*(f+g)*.8),1.);}'}));dome.position.set(-3,.75,0);dome.scale.y=.86;W.root.add(dome);W.anim.push((t,dt)=>{const u=dome.material.uniforms;u.t.value=t;u.hit.value*=Math.exp(-dt*3)});
  /* 閘道：拱門、燈、郵差 */
  const st=mat('#8f8b7d'),g=new THREE.Group;g.position.set(5.7,Y,1.2);W.root.add(g);for(const z of [-1.25,1.25]){box(g,.9,3.3,.8,st,0,1.65,z);ball(g,.24,glow(C3.gold,2.6),0,3.95,z).castShadow=false}box(g,1.1,.6,3.5,st,0,3.4,0);box(g,.9,.9,1.6,mat(C3.gold),0,4.1,0);post=M3.folk(W.root,4.6,Y,3.3,{coat:'#2f6f9a',hair:'#3b2a24',style:'cap',ry:-.4});
  /* 橋與燈塔 */
  const wd=mat('#7a5136');for(let i=0;i<13;i++)box(W.root,.5,.12,1.9,wd,6.9+i*.56,.98+Math.sin(i/12*Math.PI)*.35,1.2-i*.14);for(const z of [-.9,.9])for(let i=0;i<7;i++)box(W.root,.1,.75,.1,wd,6.9+i*1.12,1.35+Math.sin(i/6*Math.PI)*.35,1.2+z-i*.28);
  const r=M3.rock(16.6,-2,3.3,{seed:5});cyl(r,.85,1.25,3.6,14,mat(C3.cream),0,2.6,0);cyl(r,1.0,1.08,.7,14,mat(C3.red),0,3,0);cyl(r,1.2,1.2,.16,14,mat(C3.ink),0,4.45,0);const lb=cyl(r,.5,.5,.8,12,new THREE.MeshBasicMaterial,0,4.95,0);lb.castShadow=false;mesh(new THREE.ConeGeometry(.85,.7,14),mat(C3.red),r,0,5.7,0);M3.pine(r,-2,1,.8);M3.pine(r,1.9,-1,1);
  beam=new THREE.Group;beam.position.set(16.6,4.95,-2);W.root.add(beam);const bm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{k:{value:0}},vertexShader:'varying float y;void main(){y=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float k;varying float y;void main(){gl_FragColor=vec4(vec3(1.,.86,.55)*k*pow(max(y,0.),2.)*.32,1.);}'});for(const s of [0,Math.PI]){const c=new THREE.Mesh(new THREE.ConeGeometry(2,15,22,1,true).translate(0,-7.5,0).rotateZ(Math.PI/2),bm);c.rotation.y=s;beam.add(c)}beam.on=.22;beam.v=.2;W.anim.push((t,dt)=>{beam.v+=(beam.on-beam.v)*dt*4;beam.on+=(.22-beam.on)*dt*.5;bm.uniforms.k.value=beam.v;lb.material.color.set('#ffdf9a').multiplyScalar(.5+beam.v*2.6);beam.rotation.y+=dt*(calm?.1:.5)});
  for(const [x,z,s] of [[-10.6,.6,1],[-4.8,-6.4,1.2],[2.4,-5.4,1.1],[-6,5.8,.8],[3.6,-3.4,.9]])M3.pine(W.root,x,z,s,.95);M3.lampost(-3.6,4.8,Y);M3.road(9.6,1.5,.2,1.4+.9,Y+.02);
  W.label('這一區 192.168.1.x',V(-3,.2,9.6),'low zone');W.label('閘道 .1',V(5.7,6.6,1.2),'gold');W.label('外面',V(16.6,8.6,-2),'gold');W.label(who=='tv'?'鄰居小美 .20':'鄰居',V(-1.4,7.2,-3.4))};
 const near=o=>W.run(o,[[W.arc(ME,NB,1.6)]],850,{trail:3}),gate=o=>W.run(o,[[W.arc(ME,GT,1.2)]],1000,{trail:3}),out=o=>W.run(o,[[new THREE.CatmullRomCurve3([GT,V(7.4,3,1.1),V(11,3.6,.3),FAR])]],1100,{trail:4}),
  cheer=async()=>{beam.on=2.6;W.emit(FAR,{n:60,v:5,l:1.1});W.chime(5);W.chime(7);await wait(350)};
 const letter=()=>{const m=M3.mail();m.position.copy(ME);W.root.add(m);return m},rm=o=>W.root.remove(o);
 const fall=async o=>{const p=o.position.clone();W.emit(p,{n:22,c:'#ff8a66',v:3,l:.7});W.tone(200,.3,.09,'square',90);await tween(520,k=>{o.position.y=p.y-(p.y-1.1)*k*k;o.rotation.z=k*4;o.scale.setScalar(1.15*(1-k*.6))});rm(o)};
 const nodes=()=>{const a=W.node('me',V(-7.3,0,2.4),ME,1.3,3.6,1.1),b=W.node('near',V(-1,0,-1.6),NB,3,5,2.4),c=W.node('far',V(5.4,0,1.6),GT,2,5.4,2);for(const n of [a,b,c])n.ring.position.y=1.08;a.idle=.9;b.idle=c.idle=.5};

 /* 一、分信 */
 say('');side('<h2>先分內外</h2>');
 await W.act({mood:'home',from:[[28,10,18],[14,3,-2]],to:[[3,11.5,26],[3,2.6,0]],ms:5000,build(){zone('gran')}});
 say('<b>阿嬤：</b>「信寫好了，但我怎麼知道是自己送到隔壁，還是要交給郵差？」');
 await next('<h2>先分內外</h2><p>同一區的裝置可以直接送。其他的要交給<b>閘道</b>，由它送出去。</p><p>阿嬤是 <code>192.168.1.10</code>。這一區的規則是：<b>前三段一樣，就是自己人</b>。</p>','開始分信');
 const Q=['192.168.1.77','198.51.100.20','192.168.2.20','192.168.1.200','192.169.1.5'];let r=0,m,tg;nodes();
 const fresh=()=>{if(tg)W.unlabel(tg);m=letter();const o=m;tg=W.label(Q[r],()=>o.position.clone().add(V(0,1,0)),'big gold')};fresh();
 W.onLink=(a,b)=>{const k=a=='me'?b:b=='me'?a:0;if(k)press('go'+k)};W.onTap=k=>k!='me'&&press('go'+k);
 say('把信<b>拖</b>到鄰居家，或拖到右邊的閘道。用按鈕也可以。');
 const adv=async(ok,draw)=>{if(++r==Q.length){W.unlabel(tg);tg=null;W.onTap=W.onLink=null;W.nodes.forEach(n=>n.idle=0);dome.material.uniforms.hit.value=1.5;me.hop(3);nb.hop(3);post.hop(3);say('五封都分對了！','ok');await wait(600);ok()}else{fresh();draw();say('對了，下一封。')}};
 await task(()=>{const inn=Q[r].startsWith('192.168.1.');return{h:`<h2>第 ${r+1} 封，共 ${Q.length} 封</h2><p>我的地址<br><code>192.168.1.10</code></p><p>收件地址<br><code style="font-size:21px"><b>${Q[r]}</b></code></p><div class="seg"><button data-k="gonear">直接送</button><button data-k="gofar">交給閘道</button></div>`,
  b:{gonear:async(ok,draw)=>{say('直接送到鄰居家……');await near(m);if(!inn){nb.no();await fall(m);fresh();return say(`在這一區找不到 ${Q[r]}，因為前三段和 192.168.1 不一樣。`,'bad')}rm(m);W.emit(NB,{n:36,c:'#7ff0b4',v:4,l:.9});W.chime(r+2);nb.hop(2);await wait(420);await adv(ok,draw)},
  gofar:async(ok,draw)=>{say('交給閘道……');await gate(m);if(inn){post.no();dome.material.uniforms.hit.value=1.2;W.tone(200,.3,.09,'square',90);await W.run(m,[[W.arc(GT,ME,1.6)]],800,{c:'#ff8a66'});m.rotation.set(0,0,0);return say(`${Q[r]} 的前三段和你一樣，是自己人，不用麻煩閘道。`,'bad')}post.hop(1);await out(m);rm(m);await cheer();await adv(ok,draw)}}}},
  ['一段一段比，比前三段就好。','<code>192.168.2</code> 和 <code>192.168.1</code> 不一樣，<code>192.169</code> 也不一樣。','依序是：直接送、閘道、閘道、直接送、閘道。']);
 await next('<h2>你剛才做的事</h2>'+learn(['子網路','預設閘道']),'誰規定比前三段？');

 /* 二、遮罩：玻璃板蓋住的欄位才比對 */
 let k3=3,gl,cells=[],ver=[];const mask={1:'255.0.0.0',2:'255.255.0.0',3:'255.255.255.0'},self='10.0.5.10',L=[['教室','10.0.5.44',1],['圖書室','10.0.8.7',1],['鎮公所','10.9.0.3',0]],same=(a,b,n)=>a.split('.').slice(0,n).join()==b.split('.').slice(0,n).join(),CX=i=>-3+i*2.05,RY=j=>j?6.75-j*1.62:7.25;say('');
 await W.act({mood:'home',from:[[-12,5,18],[-2,4,0]],to:[[0,6.4,20.5],[0,4.6,0]],ms:2600,build(){M3.plinth(20,8);M3.far(33);const wd=mat('#6b4a2c');box(W.root,17.6,7.8,.25,mat('#24383c'),-.2,4.9,-.6);for(const y of [1.05,8.85])box(W.root,18,.25,.6,wd,-.2,y,-.5);for(const x of [-9.1,8.7])box(W.root,.3,8,.6,wd,x,4.9,-.5);box(W.root,17,.07,.12,glow(C3.gold,1.4),-.2,6.25,-.4).castShadow=false;
  [['校長室',self],...L].forEach(([n,ip],j)=>{W.label(n,V(-6.6,RY(j),.2),j?'':'gold');cells.push(ip.split('.').map((s,i)=>M3.numCube(W.root,s,CX(i),RY(j),.1,1.85)));if(j)ver.push(W.label('',V(6.5,RY(j),.2),'big'))});
  gl=new THREE.Group;W.root.add(gl);const pm=new THREE.MeshStandardMaterial({color:'#ffdf94',transparent:true,opacity:.13,roughness:.05,depthWrite:false});gl.pane=box(gl,1,7.2,.08,pm,0,4.95,.75);gl.pane.castShadow=false;gl.bars=[0,1].map(()=>box(gl,.13,7.4,.2,mat(C3.gold,{metalness:.5,roughness:.3}),0,4.95,.75));gl.w=0;W.anim.push((t,dt)=>{const to=k3*2.05;gl.w+=(to-gl.w)*(1-Math.exp(-dt*9));const l=CX(0)-1.02;gl.pane.scale.x=gl.w;gl.pane.position.x=l+gl.w/2;gl.bars[0].position.x=l;gl.bars[1].position.x=l+gl.w});
  M3.lampost(-8.6,3);M3.lampost(8.6,3);W.pl[1].color.set('#ffd9a0');W.pl[1].position.set(0,8,6);W.pl[1].intensity=40}});
 const paint=()=>{const s=self.split('.');cells.forEach((c,j)=>c.forEach((o,i)=>{const inn=i<k3,eq=!j||L[j-1][1].split('.')[i]==s[i];o.tint(inn?eq?'#a8efc4':'#ff9a80':'#5f6b6c',inn?.42:.05)}));ver.forEach((v,j)=>{const y=same(L[j][1],self,k3);v.el.textContent=y?'自己人':'外人';v.el.style.color=y?'#8df0b8':'#ffab92'})};
 say('學校比較大，「前三段一樣」不適用了。教室和圖書室要算<b>自己人</b>，鎮公所要算<b>外人</b>。');
 let seen=0;await task(()=>{paint();if(seen&&seen!=k3){W.whoosh(.35,400,1400,.1);W.tone(260+k3*90,.3,.06,'triangle')}seen=k3;return{h:`<h2>要比幾段？</h2><p>255 代表「這一段要比」，0 代表「這一段不管」。金框玻璃蓋住的數字才會拿來比。</p>${seg('m',[[1,mask[1]],[2,mask[2]],[3,mask[3]]],k3)}<p>現在比前 <b>${k3}</b> 段</p>`+goBtn('就用這個設定'),b:{'m:1':()=>k3=1,'m:2':()=>k3=2,'m:3':()=>k3=3,
  go:async ok=>{say('一列一列比對……');for(let j=0;j<3;j++){const g=same(L[j][1],self,k3)==!!L[j][2],y=RY(j+1);for(const c of cells[j+1]){const z=c.position.z;tween(260,q=>c.position.z=z+Math.sin(q*Math.PI)*.5)}W.tone(g?440+j*110:170,.25,.09,g?'triangle':'square');W.emit(V(6.5,y,.6),{n:g?18:30,c:g?'#8df0b8':'#ff8a66',v:3,l:.7});await wait(420);
    if(!g){W.shake(.25);const [n,,w]=L[j];return say(`${n}被當成${w?'外人':'自己人'}了。${w?'比得太細。':'比得太粗。'}`,'bad')}}
   W.ring(V(0,1.3,2),C3.gold,9);W.emit(V(0,5,1.4),{n:90,v:6,l:1.2});say('分得剛剛好。這串數字叫<b>子網路遮罩</b>。','ok');await wait(500);ok()}}}},
  ['玻璃蓋住的格子才會拿來比。','圖書室第三段不一樣，所以不能比第三段。','選 255.255.0.0，只比前兩段。'],()=>k3=2);
 await next('<h2>遮罩決定一區多大</h2>'+learn(['子網路遮罩'])+'<p class="mute" style="margin-top:10px">遮罩也可以切在一段的中間，不過道理一樣。</p>','來一題變化題');

 /* 三、修好機上盒 */
 let ip='192.168.7.50',gw='192.168.2.1',tv,gp,tl;say('');
 await W.act({mood:'home',from:[[-20,5,16],[-8,2,2]],to:[[3,11.5,26],[3,2.6,0]],ms:3200,build(){zone('tv');tv=M3.telly(W.root,-7,Y,2.2);gp=M3.folk(W.root,-9.1,Y,3,{coat:'#5f7a9a',hair:'#e6e2da',style:'cap',ry:.6});tl=W.label('',V(-7,4.6,2.2),'gold');
  bub=new THREE.Mesh(new THREE.SphereGeometry(1.9,28,16),new THREE.MeshBasicMaterial({color:new THREE.Color('#ff7a4c').multiplyScalar(.5),transparent:true,opacity:.3,wireframe:true,blending:THREE.AdditiveBlending,depthWrite:false}));bub.position.set(-7,2.1,2.2);W.root.add(bub);W.anim.push(t=>{bub.rotation.y=t*.3;const a=ip.includes('.7.')?1:0;bub.scale.setScalar(Math.max(.001,bub.scale.x+(a-bub.scale.x)*.12))})}});
 say('<b>阿公：</b>「新買的機上盒什麼都連不到！」請把設定修好，讓它連得到鄰居，也連得到外面。');gp.no();
 const ips=['192.168.7.50','192.168.1.50','192.168.1.20'],gws=['192.168.2.1','192.168.1.20','192.168.1.1'];
 await task(()=>{tl.el.textContent='機上盒 '+ip;return{h:`<h2>機上盒的設定</h2><p>這一區是 <code>192.168.1.x</code>，閘道是 <code>.1</code>，小美的電腦是 <code>.20</code>。</p><b>自己的 IP</b>${seg('i',ips.map(x=>[x,x]),ip)}<b>預設閘道</b>${seg('g',gws.map(x=>[x,x]),gw)}`+goBtn('測試連線'),
  b:{...Object.fromEntries(ips.map(x=>['i:'+x,()=>ip=x])),...Object.fromEntries(gws.map(x=>['g:'+x,()=>gw=x])),
  go:async ok=>{say('測試中……');tv.mood(false);let o;if(ip.includes('.7.')){o=letter();await W.run(o,[[W.arc(ME,V(-5.2,2.6,1.9),.5)]],420);W.shake(.2);W.emit(o.position,{n:40,c:'#ff8a66',v:5,l:.7});await fall(o);tv.no();return say('鄰居連不到。機上盒的地址是 .7 那一區的，它以為大家都是外人。','bad')}
   if(ip.endsWith('.20')){nb.no();tv.no();W.glitch(.5);W.shake(.3);W.tone(180,.4,.12,'square');W.tone(190,.4,.12,'square');await wait(500);return say('地址撞到了！小美已經在用 .20，同一區裡每台的 IP 都要不同。','bad')}
   o=letter();await near(o);rm(o);nb.hop(1);W.chime(3);W.emit(NB,{n:30,c:'#7ff0b4',v:3.6,l:.8});await wait(350);o=letter();
   if(gw!='192.168.1.1'){if(gw.endsWith('.20'))await near(o);else await W.run(o,[[W.arc(ME,V(1.6,2.6,2.6),1.4)]],800);await fall(o);tv.no();return say(gw.includes('.2.1')?'鄰居通了，但外面不通。閘道設成了別區的地址，根本找不到它。':'鄰居通了，但外面不通。.20 是小美的電腦，不會幫你轉送。','bad')}
   await gate(o);post.hop(1);await out(o);rm(o);await cheer();tv.mood(true);tv.hop(4,.6);gp.hop(4,.6);W.emit(V(-7,3,2.4),{n:80,v:5.5,l:1.2,up:2});say('裡面外面都通了！','ok');await wait(700);ok()}}}},['先讓機上盒和鄰居在同一區。','閘道也要在同一區，而且要是真正的閘道。','IP 選 192.168.1.50，閘道選 192.168.1.1。'],()=>{ip='192.168.1.50';gw='192.168.1.1'});
 await next('<h2>一個很好用的線索</h2><p>「鄰居連得到，外面連不到」通常要查閘道這一段。這個線索最後一站會用到。</p><p class="mute">平常不用自己填這些，路由器會用 DHCP 自動發給每台裝置。</p>','完成這一站');
 finish(3,'先用遮罩判斷是不是同一區。自己人直接送，外人交給預設閘道。',['子網路','子網路遮罩','預設閘道']);
}
