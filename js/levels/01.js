"use strict";
/* ---------- 第 1 站：拆成小包（3D） ---------- */
async function level1(){
 if(!W.init())return level1flat();
 W.open();
 const HL=V(-7.3,2.15,2.4),HR=V(7.3,2.15,2.4),groups=k=>{const r=[];for(let i=0;i<12;i+=k)r.push([...Array(Math.min(k,12-i)).keys()].map(j=>i+j));return r},L=(a,b)=>new THREE.LineCurve3(a,b);
 let hA,hB,gran,mei,A,B,C=[],tags=[];
 const street=open=>{M3.plinth(33,14);M3.far(3);M3.road(32,2.2,0,4.6);hA=M3.dollhouse(-11,-1.6,{hinge:-1,roof:C3.red});hB=M3.dollhouse(11,-1.6,{hinge:1,roof:C3.teal,wall:'#a9c4b4'});if(open){hA.f.rotation.y=-FOLD;hB.f.rotation.y=FOLD}
  F3.rug(hA.g,-.4,.6);hA.pc=F3.pc(hA.g,1.7,-.9,{r:-.35});F3.shelf(hA.g,-2.4,-1.8);F3.sofa(hA.g,-.9,-1.4,'#7d8f6c');F3.pic(hA.g,-.8,2.1,-2.14);F3.plant(hA.g,2.6,1.2);
  F3.rug(hB.g,.3,.6,C3.teal);hB.pc=F3.pc(hB.g,-1.7,-.9,{r:.35});F3.bed(hB.g,2.2,-.9);F3.shelf(hB.g,.4,-1.8);F3.pic(hB.g,-1.2,2.4,-2.14,'#e2b577');F3.plant(hB.g,-2.6,1.2,.9);
  gran=M3.folk(hA.g,.6,.16,.9,{coat:'#b85c6b',style:'bun',ry:.35,apron:'#f0e2c4'});mei=M3.folk(hB.g,-.6,.16,.9,{coat:'#e0a13c',hair:'#4a2d22',style:'tails',s:.9,ry:-.35});
  M3.lampost(-6.6,3.1);M3.lampost(6.6,3.1);for(const [x,z] of [[-15.2,1.4],[15.2,1.2],[-7,-5],[7.2,-5.2],[0,-5.6]])M3.pine(W.root,x,z,1.15,1);W.label('阿嬤家',V(-11,7.6,-1),'gold');W.label('小美家',V(11,7.6,-1),'gold');hA.light(1);hB.light(2)};
 /* 照片：12 塊立體拼圖，平常自己滑向目標位置 */
 const photo=()=>{A=M3.frame(-3.35,5.7,-3);B=M3.frame(3.35,5.7,-3);C=[...Array(12).keys()].map(i=>{const o=M3.tile(i,1.1);o.position.copy(A(i));return{o,p:A(i),s:1.1}});W.anim.push((t,dt)=>{const e=1-Math.exp(-dt*9);for(const c of C)if(!c.hold){c.o.position.lerp(c.p,e);c.o.scale.setScalar(c.o.scale.x+(c.s-c.o.scale.x)*e);c.o.rotation.x*=1-e;c.o.rotation.y*=1-e}})};
 const untag=()=>{tags.forEach(W.unlabel);tags=[]};
 const rest=k=>{untag();const mid=V(-3.35,5.7,-3);groups(k).forEach((g,n)=>{const c=g.reduce((a,i)=>a.add(A(i)),V()).divideScalar(g.length),off=c.clone().sub(mid).multiplyScalar(k<12?.17:0);off.z=k<12?.25+(n%2)*.3:0;for(const i of g)Object.assign(C[i],{hold:false,p:A(i).add(off),s:k<12?1.03:1.1});if(k<12)tags.push(W.label(n+1,c.add(off).add(V(0,0,.8)),'big gold'))})};
 /* 把幾塊拼圖捆成一包，前面掛一張金色標籤 */
 const pack=l=>{const n=l.length,cs=Math.ceil(Math.sqrt(n)),rs=Math.ceil(n/cs),sz=.62,off=l.map((_,j)=>V(0,((rs-1)/2-(j/cs|0))*sz,((cs-1)/2-j%cs)*sz)),m=M3.mail();m.scale.setScalar(.001);W.root.add(m);
  const set=(p,r=0)=>{l.forEach((i,j)=>{C[i].o.position.copy(off[j]).applyAxisAngle(V(1,0,0),r).add(p);C[i].o.rotation.x=r});m.position.copy(p).add(V(0,0,cs*sz/2+.14))};
  return{async gather(p,ms=520){const f=l.map(i=>[C[i].o.position.clone(),C[i].o.scale.x]);l.forEach(i=>C[i].hold=true);await tween(ms,k=>l.forEach((i,j)=>{const o=C[i].o;o.position.lerpVectors(f[j][0],p.clone().add(off[j]),k);o.position.y+=Math.sin(k*Math.PI)*.8;o.scale.setScalar(f[j][1]+(.58-f[j][1])*k)}));set(p);await tween(140,k=>m.scale.setScalar(.6*k+.001));W.emit(p,{n:8,v:1.6,l:.4,s:.22})},
   go:(cv,ms)=>tween(ms,k=>{const p=cv.getPoint(k);set(p,k*6.283);W.emit(p,{n:1,v:.4,l:.6,s:.32,g:0})}),
   async place(slot,ms=520){W.root.remove(m);const f=l.map(i=>C[i].o.position.clone());l.forEach(i=>C[i].o.rotation.x=0);await tween(ms,k=>l.forEach((i,j)=>{const o=C[i].o;o.position.lerpVectors(f[j],slot(j),k);o.position.y+=Math.sin(k*Math.PI)*1.1;o.scale.setScalar(.58+.52*k)}));l.forEach((i,j)=>Object.assign(C[i],{hold:false,p:slot(j),s:1.1}))},
   async drop(){W.root.remove(m);const f=l.map(i=>[C[i].o.position.clone(),V((Math.random()-.5)*2.4,0,(Math.random()-.2)*2)]);W.noise(.3,900,150,.2);await tween(620,k=>l.forEach((i,j)=>{const o=C[i].o;o.position.copy(f[j][0]).addScaledVector(f[j][1],k);o.position.y=f[j][0].y*(1-k*k)+1.3*k*k;o.rotation.y=k*5}))}}};

 /* 一、切開 */
 let gate;say('');side('<h2>有人求救</h2>');
 await W.act({mood:'home',from:[[-30,4,24],[-11,3,0]],to:[[0,9.4,30],[0,3.9,0]],ms:4600,build(){street();photo();M3.tube(L(V(-5,2.15,2.4),V(5,2.15,2.4)));for(const x of [-4,0,4])box(W.root,.22,1.2,.22,mat('#7a6a58'),x,.95,2.4);
  gate=new THREE.Group;gate.position.set(-5.1,2.15,2.4);W.root.add(gate);gate.m=mesh(new THREE.TorusGeometry(1.12,.2,12,36).rotateY(Math.PI/2),new THREE.MeshStandardMaterial({color:C3.red,emissive:'#ff3a1e',emissiveIntensity:.25,roughness:.4}),gate).material;gate.lab=W.label('線路入口：一次最多 ？ 格',V(-5.1,.75,4),'low')}});
 hA.open();await wait(260);hB.open();W.chime(2);await wait(700);
 say('<b>阿嬤：</b>「我想把貓的照片傳給隔壁小美，按了好幾次都送不出去！」');gran.no();
 await next('<h2>有人求救</h2><p>阿嬤和小美的電腦接在同一條線上，就是中間那條玻璃管。照片由 12 個小格組成，要從左邊送到右邊。</p>','去看看');
 say('先直接把整張照片送出去，看看會怎樣。');
 let k=12;W.shot([0,8.6,28],[0,3.9,0],1400);
 await task(()=>{const cnt=()=>k==12?'整張不切，共 1 包':`每包 ${k} 格，共 ${Math.ceil(12/k)} 包`;return{h:`<h2>一包要裝幾格？</h2><p>拉動滑桿，把照片切開。照片上的數字代表那一塊屬於第幾包。</p><p><b class="hl" id="cnt">${cnt()}</b></p><input type="range" id="rg" min="1" max="12" value="${k}" aria-label="每包幾格">`+goBtn('送出去'),
  after(){rest(k);$('#rg').oninput=e=>{const v=+e.target.value;if(v==k)return;k=v;$('#cnt').textContent=cnt();rest(k);W.noise(.07,2600,700,.16);W.tone(300+(12-k)*35,.12,.05,'triangle')}},
  b:{go:async(ok,draw)=>{say('送出……');untag();hA.pc.lit(C3.gold,1.6);const cs=groups(k),full='線路入口：一次最多 4 格';
   if(k>4){const P=pack(cs[0]),st=V(-7.6,2.5,2.4),hit=V(-5.75,2.3,2.4);await P.gather(st);
    for(let q=0;q<2;q++){await P.go(L(st,hit),q?300:420);W.noise(.18,1500,200,.4);W.tone(130,.35,.2,'square',60);W.shake(.4);gate.m.emissiveIntensity=2.4;W.emit(V(-5.3,2.3,2.8),{n:46,c:'#ffb27a',v:7,l:.7,s:.26,g:9});await P.go(L(hit,st),260)}
    tween(900,q=>gate.m.emissiveIntensity=2.4-2.15*q);await P.drop();gran.no();gate.lab.el.textContent=full;hA.pc.lit('#58d6c0',1);draw();return say(`太大包，被入口擋下來了。這條線一次最多收 <b>4 格</b>，你這包有 ${k} 格。`,'bad')}
   gate.lab.el.textContent=full;gate.m.color.set(C3.green);gate.m.emissive.set('#3ddc8a');
   await Promise.all(cs.map(async(c,n)=>{await wait(1+n*(k<3?230:380));const P=pack(c);await P.gather(HL,460);W.whoosh(.7,300,1800,.07);await P.go(L(HL,HR),950);await P.place(j=>B(c[j]));W.chime(n);W.emit(B(c[0]),{n:12,v:2.4,l:.6,s:.3})}));
   hB.pc.lit(C3.gold,1.6);mei.hop(3);gran.hop(2);W.ring(V(3.35,1.1,0),C3.gold,6);const n=cs.length;say(`送到了！${n} 包都通過入口。`+(k<4?`不過每包都要貼一張標籤，${n} 包就要 ${n} 張。切成 4 格一包只要 3 張，比較省。`:'而且 4 格是能通過的最大包，用的標籤最少。'),'ok');await wait(700);ok()}}}},
  ['看看照片被擋在哪裡，入口旁邊寫了什麼。','入口一次最多收 4 格。每包超過 4 格就進不去。','把每包設成 4 格，剛好 3 包。'],()=>k=4);
 await next('<h2>切開才送得出去</h2><p>線路有大小限制，所以大檔案一定要切成小包。切太碎也不好，因為每一包都要貼自己的標籤。</p><p>剛才的標籤是我先幫你貼的，接下來換你寫。</p>');

 /* 二、寫標籤 */
 const D={g:['阿嬤','192.168.1.10'],m:['小美','192.168.1.20'],f:['冰箱','192.168.1.30']},SW=V(0,2.15,2.4),FP=V(2.4,3,5.9);let src=null,dst=null,num=null,fr,bd;say('');
 await W.act({mood:'home',from:[[14,5,24],[4,3,0]],to:[[0,11,30],[0,4.8,0]],ms:2600,build(){street(true);photo();M3.tube(L(V(-5.4,2.15,2.4),V(-1,2.15,2.4)));M3.tube(L(V(1,2.15,2.4),V(5.4,2.15,2.4)));
  box(W.root,2.1,1.5,1.8,mat('#24383c'),0,2.15,2.2);const sw=mesh(geo('pl',()=>new THREE.PlaneGeometry(1,1)),M3.lights(),W.root,0,2.15,3.12);sw.scale.set(1.7,1,1);sw.castShadow=false;sw.material.uniforms.pw.value=.7;W.anim.push(t=>sw.material.uniforms.t.value=t);box(W.root,.5,.6,.5,mat('#7a6a58'),0,1.2,2.2);W.label('交換器',V(-1.9,1.35,3.8),'low');
  fr=M3.fridge(W.root,2.4,1,5.9,.86);fr.rotation.y=-.2;W.label('冰箱',V(4,1.5,6),'low');W.cable(V(.6,1.7,3),V(2.2,1.5,5.4),{sag:.15,r:.07}).material.uniforms.rev.value=1;
  bd=M3.board(0,9.4,-3.2,6.6,2.3,(c,s,d,n)=>{c.fillStyle='#f0c65a';c.fillRect(0,0,990,345);c.fillStyle='#2a2110';c.textBaseline='middle';[['寄件',s],['收件',d],['編號',n]].forEach(([a,b],i)=>{const y=66+i*106;c.font='900 58px "Microsoft JhengHei",sans-serif';c.fillText(a,40,y);c.globalAlpha=b?1:.4;c.font='900 62px Consolas,"Microsoft JhengHei",monospace';c.fillText(b||'（空白）',220,y);c.globalAlpha=1;c.fillRect(200,y+38,750,4)})},{post:false});bd.g.visible=innerWidth>760 /* 手機上放不下，面板已經顯示選了什麼 */}});
 say('照片切成 3 包了。現在幫它們寫標籤，寫好就送送看，寫錯也沒關係。');
 await task(()=>{const o=Object.entries(D).map(([a,[t]])=>[a,t]);bd.up(src&&D[src][1],dst&&D[dst][1],num&&'第 1、2、3 包');rest(4);
  return{h:`<h2>標籤要寫什麼？</h2><p>地址：阿嬤 <code>.10</code>、小美 <code>.20</code>、冰箱 <code>.30</code><br><span class="mute">（前面都是 192.168.1）</span></p><b>寄件人</b>${seg('s',o,src)}<b>收件人</b>${seg('d',o,dst)}<b>編號</b>${seg('n',[[false,'不寫'],[true,'寫上 1、2、3']],num)}`+goBtn('送出 3 包'),
  b:{...Object.fromEntries(o.flatMap(([a])=>[['s:'+a,()=>src=a],['d:'+a,()=>dst=a]])),'n:false':()=>num=false,'n:true':()=>num=true,
  go:async ok=>{say('三包出發了……');rest(4);untag();const cs=groups(4);let c=0;
   await Promise.all([1,0,2].map(async(q,n)=>{await wait(1+n*620);const P=pack(cs[q]);await P.gather(HL,420);await P.go(L(HL,SW),620);W.tone(500,.1,.05,'square');
    if(dst=='m'){await P.go(L(SW,HR),620);const s=num?q:c;c++;await P.place(j=>B(s*4+j));W.chime(n+2)}
    else if(dst=='f'){await P.go(W.arc(SW,FP,1.2),520);await P.drop()}
    else if(dst=='g'){await P.go(L(SW,HL),620);await P.drop()}else{W.noise(.3,1200,150,.25);await P.drop()}}));
   if(!dst)return say('交換器看不到收件地址，不知道該交給誰，只好丟掉。','bad');
   if(dst=='f'){fr.no();return say('三包都跑去冰箱了。<b>冰箱：</b>「我不需要貓的照片。」收件地址決定封包去哪裡。','bad')}
   if(dst=='g'){gran.no();return say('收件人寫了阿嬤自己，照片又回到阿嬤手上。','bad')}
   if(!num){W.glitch(.4);mei.no();return say('<b>小美：</b>「貓怎麼被切成好幾段？」第 2 包先到，沒有編號就不知道該怎麼排。','bad')}
   mei.hop(2);say('照片拼對了！小美要回一句「收到」……');await wait(600);const r=M3.mail();await W.run(r,[[L(V(9.6,2.6,.6),HR)],[L(HR,SW)]],520);
   if(src=='g'){await W.run(r,[[L(SW,HL)],[L(HL,V(-9.6,2.6,.6))]],480);W.root.remove(r);hA.pc.lit(C3.gold,1.8);gran.hop(3);W.emit(V(-9.6,3,1),{n:70,v:5,l:1.1,up:2});W.ring(V(-11,1.2,1),C3.gold,6);say('<b>阿嬤：</b>「小美說收到了！」三個欄位都派上用場了。','ok');await wait(800);ok();return}
   if(src=='f'){await W.run(r,[[W.arc(SW,FP,1.2)]],520);fr.no()}if(src=='m'){await W.run(r,[[L(SW,HR)]],520);mei.no()}
   W.emit(r.position,{n:30,c:'#ff8a66',v:3,l:.7});W.root.remove(r);say(src?`照片到了，但回信寄給了${D[src][0]}，因為寄件人寫的是${D[src][0]}。`:'照片到了，但沒寫寄件人，小美不知道要回信給誰。','bad')}}}},
  ['送出去後，看封包跑到哪裡、照片有沒有拼對、回信有沒有回來。','收件人決定封包去哪，寄件人決定回信去哪，編號決定怎麼拼。','寄件人選阿嬤，收件人選小美，編號要寫。'],()=>{src='g';dst='m';num=true});
 await next('<h2>你剛才做的事</h2>'+learn(['封包','標頭','IP 位址'])+'<p class="mute" style="margin-top:12px">編號是由 TCP 負責的，第 6 站會親手玩到。</p>','來一題變化題');

 /* 三、小火車：誰先上線 */
 let q=[],gp,cars=[],train,cl;const need={v:6,m:2},rem=a=>need[a]-q.filter(x=>x==a).length,X0=4.8,GAP=1.72,ST=8.6,RZ=4.6;say('');
 const crate=a=>{const v=a=='v',id='crate'+a;if(!M3.mats[id]){const {t}=M3.canvas(128,128,c=>{c.fillStyle=v?'#f0c65a':'#1f6f6a';c.fillRect(0,0,128,128);c.fillStyle=v?'#2a2110':'#fff4d8';c.font='900 84px "Microsoft JhengHei",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(v?'影':'訊',64,68)});(M3.mats[id]=new THREE.MeshStandardMaterial({map:t,emissive:'#fff',emissiveMap:t,emissiveIntensity:.4,roughness:.5})).keep=true}const o=mesh(geo('box'),M3.mats[id]);o.scale.setScalar(1.05);return o};
 await W.act({mood:'home',from:[[-20,5,20],[-6,2,2]],to:[[0,9.2,26],[.4,2.9,1]],ms:2800,build(){street(true);
  for(const z of [-.5,.5])box(W.root,31,.1,.1,mat('#aab3b0',{metalness:.7,roughness:.3}),0,1.12,RZ+z);for(let i=0;i<30;i++)box(W.root,.22,.06,1.5,mat('#5b4332'),-14.5+i,1.06,RZ);
  /* 隧道：火車開進去就看不見了 */
  mesh(new THREE.CylinderGeometry(1.75,1.75,3.4,20,1,false,-Math.PI/2,Math.PI).rotateX(-Math.PI/2).rotateY(Math.PI/2),mat('#6d6a60'),W.root,14.1,1,RZ);const hole=mesh(new THREE.CircleGeometry(1.35,24,0,Math.PI).rotateY(-Math.PI/2),glow('#020506',1),W.root,12.37,1.02,RZ);hole.castShadow=false;
  train=new THREE.Group;W.root.add(train);const wh=(p,x)=>{for(const z of [-.5,.5])cyl(p,.24,.24,.12,14,mat(C3.ink),x,1.34,RZ+z).rotation.x=Math.PI/2};
  const en=train.en=new THREE.Group;train.add(en);en.x=X0+2.2;const r=mat(C3.red,{roughness:.35});cyl(en,.48,.48,1.3,16,r,.2,2,RZ).rotation.z=Math.PI/2;box(en,.75,1.35,1.15,r,-.6,2.15,RZ);box(en,.95,.12,1.35,mat(C3.ink),-.6,2.88,RZ);cyl(en,.13,.19,.55,10,mat(C3.ink),.55,2.7,RZ);box(en,2,.25,1,mat(C3.ink),0,1.5,RZ);ball(en,.14,glow('#fff0b8',4),.9,2,RZ).castShadow=false;wh(en,-.6);wh(en,.5);
  cars=[...Array(8).keys()].map(i=>{const g=new THREE.Group;train.add(g);g.x=X0-i*GAP;box(g,1.45,.2,1.15,mat('#7a5136'),0,1.6,RZ);for(const z of [-.55,.55])box(g,1.45,.3,.07,mat('#9c6b47'),0,1.82,RZ+z);wh(g,-.45);wh(g,.45);return g});for(const g of [en,...cars])g.position.x=g.x;
  W.anim.push(()=>{if(train.mv&&en.visible&&Math.random()<.35)W.emit(V(en.position.x+.55,3.05,RZ),{n:1,c:'#7d8a8c',v:.5,l:1.6,s:.9,g:-.6,up:.8})});
  const px=X0-3.5*GAP;box(W.root,.09,2.6,.09,mat(C3.cream),px,2.3,RZ-1.1);box(W.root,.75,.5,.06,glow('#ff5a36',1.2),px+.4,3.35,RZ-1.1).castShadow=false;W.label('第 4 秒',V(px+.3,4.05,RZ-1.1),'gold');
  gp=M3.folk(W.root,-6.3,1,1.5,{coat:'#5f7a9a',hair:'#e6e2da',style:'cap',ry:.3});W.label('阿公',V(-6.3,3.4,1.5));cl=W.label('',V(ST,5.2,RZ),'big gold')}});
 const load=()=>cars.forEach((g,i)=>{if(g.t==q[i])return;if(g.c)g.remove(g.c);g.c=null;g.t=q[i];if(q[i]){const c=g.c=crate(q[i]);c.position.set(0,2.24,RZ);g.add(c);tween(260,k=>c.position.y=2.24+1.4*(1-k))}});
 say('<b>阿公：</b>「我忘了帶鑰匙，訊息要在 <b>4 秒內</b>送到小美手上！」可是阿嬤正在同一條線上傳影片。');gp.no();
 await task(()=>{load();return{h:`<h2>誰先上線？</h2><p>這條線一秒只能送一包。影片有 6 包，訊息有 2 包，由你排進車廂。最右邊的車廂最先到。</p><div class="seg"><button data-k="v" ${rem('v')?'':'disabled'}>放影片（剩 ${rem('v')}）</button><button data-k="m" ${rem('m')?'':'disabled'}>放訊息（剩 ${rem('m')}）</button><button data-k="u" ${q.length?'':'disabled'}>拿掉最後一包</button></div>`+goBtn('火車出發','go',q.length<8),
  b:{v:()=>q.push('v'),m:()=>q.push('m'),u:()=>q.pop(),go:async ok=>{const t=q.lastIndexOf('m')+1,all=[train.en,...cars],dist=ST-cars[7].x+3.6,sp=GAP/.46,t0=performance.now();let n=0,got=0,last=0;say('嗚——火車出發！');W.tone(620,.5,.09,'square');W.tone(780,.5,.07,'square');train.mv=true;
   /* 等速行駛：每 0.46 秒經過一節車廂，代表遊戲裡的一秒 */
   await tween(dist/sp*1000/slow,()=>{const d=Math.min(dist,(performance.now()-t0)/1000*sp);if(d-last>.86){last=d;W.noise(.05,700,300,.1)}for(const c of all){c.position.x=c.x+d;c.visible=c.position.x<12.6}
    while(n<8&&cars[n].position.x>=ST){const c=cars[n],a=q[n],b=c.c;n++;cl.el.textContent=`第 ${n} 秒`;W.tone(a=='m'?880:420,.18,.08,'triangle');W.root.attach(b);c.c=c.t=null;const p=b.position.clone(),e=V(9.6,2.7,.3);tween(420,k=>{b.position.lerpVectors(p,e,k);b.position.y+=Math.sin(k*Math.PI)*1.5;b.scale.setScalar(1.05*(1-.7*k))}).then(()=>{W.root.remove(b);hB.pc.lit(a=='m'?'#7ff0b4':C3.gold,1.8);if(a=='m'&&++got==2){W.emit(V(9.6,3,1),{n:60,c:t>4?'#ff8a66':'#7ff0b4',v:5,l:1,up:2});t>4?mei.no():mei.hop(3)}})}});
   train.mv=false;await wait(500);
   if(t>4){gp.no();cl.el.textContent='';load();for(const c of all)c.visible=true;await tween(1100,k=>{for(const c of all)c.position.x=c.x-24*(1-k)});return say(`訊息第 ${t} 秒才全部送到，阿公還在門外等。影片把線佔住太久了。`,'bad')}
   gp.hop(4,.7);say(`訊息第 ${t} 秒就到了，影片也在第 ${q.lastIndexOf('v')+1} 秒全部送完。`,'ok');await wait(700);ok()}}}},
  ['看紅旗。訊息的兩包都要排在紅旗右邊，也就是前四節車廂。','影片不用全部送完才輪到訊息，封包可以交錯排。','例如：影、訊、影、訊，然後把剩下的影片放完。'],()=>q=['v','m','v','m','v','v','v','v']);
 await next('<h2>切小包的另一個好處</h2><p>如果影片不能切開，阿公就得等整部影片傳完。切成小包之後，大家可以輪流用同一條線。</p>'+learn(['封包交換']),'完成這一站');
 finish(1,'大檔案會切成小封包，每包都有自己的標頭，寫著誰寄的、給誰、第幾包。',['封包','標頭','IP 位址','封包交換']);
}
