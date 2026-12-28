"use strict";
/* ---------- 第 4 站：出門換名牌（3D） ---------- */
async function level4(){
 if(!W.init())return level4flat();
 W.open();
 const RT=V(0,3.1,.4),WB=V(10.2,3.6,-.4),HM={10:V(-10.6,3,-2.6),20:V(-10.4,3,3.6),30:V(-5.2,3,5.4)},V4={10:'阿嬤',20:'小美',30:'電視'};let who={},st,post,web;
 const scene=tv=>{M3.valley(4);M3.rock(-9,.6,8.6,{seed:31,grass:'#5d9468'});
  M3.cottage(W.root,-12.6,.95,-3.4,{s:1.15,ry:.25});M3.cottage(W.root,-12.6,.95,3,{s:1.1,roof:C3.teal,ry:.15});who[10]=M3.folk(W.root,-10.4,.95,-2.6,{coat:'#b85c6b',style:'bun',apron:'#f0e2c4',ry:.5});who[20]=M3.folk(W.root,-10.2,.95,3.8,{coat:'#e0a13c',hair:'#4a2d22',style:'tails',s:.9,ry:.5});
  if(tv){who[30]=M3.telly(W.root,-5.2,.95,5.4);who[30].mood(true);who[30].rotation.y=.4}
  for(const [i,h] of Object.entries(HM))if(i!=30||tv)W.label(`${V4[i]} .${i}`,h.clone().add(V(0,1.5,0)),'plate');
  for(const [x,z,s] of [[-15.6,.2,1],[-7.6,-5.8,1.2],[-14.4,6,.9],[-3,-4,1]])M3.pine(W.root,x,z,s,.95);M3.fence(-9,-5.4,-4.6,.95);
  /* 路由器：河中央的關口，中間有一座蓋章機 */
  const g=M3.rock(0,.4,3.1,{seed:8});for(const z of [-1.7,1.7])box(g,1,4.6,.7,mat('#8f8b7d'),0,3.1,z);box(g,1.3,.7,4.4,mat(C3.gold,{roughness:.45}),0,5.7,0);const rf=mesh(geo('rtg',()=>M3.gable(2.2,1.1,5)),mat(C3.red),g,0,6.05,0);
  st=new THREE.Group;st.position.set(0,5.2,0);g.add(st);cyl(st,.16,.16,1.4,10,mat('#c9d0cc',{metalness:.6,roughness:.3}),0,.4,0);box(st,1.3,.4,1.3,mat(C3.red),0,-.3,0);box(st,1.15,.1,1.15,glow(C3.gold,1.3),0,-.54,0).castShadow=false;
  post=M3.folk(W.root,1.9,.95,2.3,{coat:'#2f6f9a',hair:'#3b2a24',style:'cap',ry:.3});
  const wd=mat('#7a5136'),br=(x0,x1,z)=>{const n=Math.round((x1-x0)/.55);for(let i=0;i<=n;i++)box(W.root,.48,.12,1.7,wd,x0+i*.55,.95+Math.sin(i/n*Math.PI)*.3,z)};br(-2.7,-2.4,.4);br(3,8.6,.2);
  web=M3.place('photo',11.6,-.6);W.label('路由器',V(0,8.3,.4),'gold plate');W.label('對外地址 203.0.113.5',V(0,.3,4.3),'low plate');W.label('網站',V(11.6,5.6,-.6),'gold plate')};
 /* 蓋章：把信上的名牌換掉 */
 const stamp=async(m,t)=>{await tween(150,k=>st.position.y=5.2-1.35*k);W.noise(.14,900,120,.4);W.tone(110,.2,.18,'square',60);W.shake(.18);W.emit(RT,{n:26,c:C3.gold,v:4,l:.6,s:.28,g:4});m.lab.el.innerHTML=t;await tween(320,k=>st.position.y=3.85+1.35*k)};
 const fl=(m,a,b,h=1.2,ms=800,o)=>W.run(m,[[W.arc(a,b,h)]],ms,o),cam=[[-.6,11.4,27],[-.6,2.7,0]];

 say('');side('<h2>家裡的地址，外面不認得</h2>');
 await W.act({mood:'early',from:[[-30,6,16],[-10,2,0]],to:cam,ms:4600,build(){scene()}});
 say('<b>阿嬤：</b>「我的信寄出去了，網站說它也回信了，可是我什麼都沒收到。」');who[10].no();
 await next('<h2>家裡的地址，外面不認得</h2><p><code>192.168.x.x</code> 是<b>私有</b>地址。你家有 192.168.1.10，別人家也有，就像每棟大樓都有「3 樓之 1」。</p><p>這個家對外只有一個<b>公開</b>地址：<code>203.0.113.5</code>。</p>','寄寄看');
 let src='192.168.1.10';
 await task(()=>({h:`<h2>出門時，寄件人寫什麼？</h2><p>信經過路由器時，可以蓋章換掉寄件人。</p>${seg('s',[['192.168.1.10','192.168.1.10（阿嬤）'],['203.0.113.5','203.0.113.5（整個家）']],src)}`+goBtn('寄給網站'),b:{'s:192.168.1.10':()=>src='192.168.1.10','s:203.0.113.5':()=>src='203.0.113.5',
  go:async ok=>{say('信出發了……');const m=W.tagged('寄件 192.168.1.10',HM[10]);await fl(m,HM[10],RT);if(src[0]!='1')await stamp(m,'寄件 203.0.113.5');else await wait(200);await fl(m,RT,WB,1.4);W.emit(WB,{n:24,v:3,l:.7});W.chime(3);m.lab.el.textContent='回信給 '+src;await wait(350);
   if(src[0]=='1'){const gs=(innerWidth>760?[[-17,7.5,-22],[-5,9.6,-26],[5,6.8,-23],[13,10.4,-24]]:[[-7,15,-22],[7,6.5,-23]]).map(p=>W.label('我也是 192.168.1.10',V(...p),'talk dim'));const c=new THREE.CatmullRomCurve3([WB,V(8,8.5,-6),V(3,7.5,-9),V(9,8.5,-8),V(5.4,5.5,3)]);await W.run(m,[[c]],2600,{c:'#ff9a70'});await W.sink(m);m.end();gs.forEach(W.unlabel);who[10].no();return say('網站要回信給 192.168.1.10，但全世界有無數個 192.168.1.10，外面的路由器不會送。','bad')}
   await fl(m,WB,RT,1.4);m.end();post.hop(3);W.ring(V(0,1.1,.4),C3.gold,5);W.chime(5);say('回信到了家門口的路由器！','ok');await wait(500);ok()}}}),['回信會寄到「寄件人」寫的地方。','外面只認得公開地址。','選 203.0.113.5。'],()=>src='203.0.113.5');
 await next('<h2>到門口了，然後呢？</h2><p>路由器把寄件人換成了公開地址。但如果阿嬤和小美同時上網，兩封回信都寫著 203.0.113.5，路由器怎麼知道哪封是誰的？</p><p>辦法是再加一組號碼，叫<b>連接埠</b>，寫在地址後面。</p>','幫每個人編號');

 let a=50001,b=50001;
 await task(()=>({h:`<h2>對外用哪個號碼？</h2><p>阿嬤（.10）</p>${seg('a',[[50001,'50001'],[50002,'50002']],a)}<p>小美（.20）</p>${seg('b',[[50001,'50001'],[50002,'50002']],b)}`+goBtn('兩個人一起上網'),b:{'a:50001':()=>a=50001,'a:50002':()=>a=50002,'b:50001':()=>b=50001,'b:50002':()=>b=50002,
  go:async ok=>{say('兩封信一起出門……');await Promise.all([[10,a],[20,b]].map(async([i,p],n)=>{await wait(1+n*950);const m=W.tagged('寄件 .'+i,HM[i]);await fl(m,HM[i],RT,1.2,700);await stamp(m,'203.0.113.5:'+p);await fl(m,RT,WB,1.4,800);m.end();W.chime(n+2)}));
   say('網站回信了……');const m=W.tagged('給 :'+a,WB);await fl(m,WB,RT,1.4);
   if(a==b){m.lab.el.textContent='給誰？';for(let i=0;i<2;i++){for(const h of [10,20]){const e=RT.clone().lerp(HM[h],.28);await tween(230,k=>m.position.lerpVectors(RT,e,Math.sin(k*Math.PI)))}}post.no();W.emit(RT,{n:30,c:'#ff8a66',v:3,l:.7});await fl(m,RT,V(2.5,2,4.6),.8,420,{c:'#ff9a70'});await W.sink(m);m.end();return say(`兩封回信都寫 ${a}，路由器分不出來是誰的。`,'bad')}
   m.lab.el.textContent=`:${a} → .10`;await fl(m,RT,HM[10]);m.end();who[10].hop(2);W.chime(4);const q=W.tagged('給 :'+b,WB);await fl(q,WB,RT,1.4,700);q.lab.el.textContent=`:${b} → .20`;await fl(q,RT,HM[20]);q.end();who[20].hop(3);W.chime(6);say('號碼不同，回信就各自回到對的人手上。','ok');await wait(500);ok()}}}),['兩個人的號碼一樣，會發生什麼事？','讓兩個號碼不同就好。'],()=>{a=50001;b=50002});
 await next('<h2>你剛才做的事</h2>'+learn(['私有與公開 IP','連接埠','NAT']),'來一題變化題');

 const Q=[[50003,30],[50001,10],[50009,0]],tb={50001:10,50002:20,50003:30};let r=0,m;say('');
 await W.act({mood:'early',from:[[20,8,20],[8,3,0]],to:cam,ms:2600,build(){scene(true);for(const i in HM){const n=W.node(+i,HM[i].clone().setY(.95),HM[i],1.7,3.4,1.5);n.idle=.8;n.ring.position.y=1.08}}});
 const come=async()=>{m=W.tagged('給 :'+Q[r][0],WB,'big gold frame');await fl(m,WB,RT,1.4,900);m.rotation.set(0,0,0);post.hop(1)};await busy(come);W.onTap=i=>W.press('go'+i);
 say('現在你是路由器，照著對照表分信。小心，不是每封都該收。');
 await task(()=>({h:`<h2>第 ${r+1} 封，共 3 封</h2><p>收件 <code>203.0.113.5:<b>${Q[r][0]}</b></code></p><table><tr><th>對外號碼</th><th>家裡是誰</th></tr>${Object.entries(tb).map(([p,i])=>`<tr><td>${p}</td><td>${V4[i]} .${i}</td></tr>`).join('')}</table><p>按按鈕，或直接點畫面上的人。</p><div class="seg">${[10,20,30].map(i=>`<button data-k="go${i}">${V4[i]}</button>`).join('')}<button data-k="go0">丟掉</button></div>`,
  b:Object.fromEntries([10,20,30,0].map(i=>['go'+i,async(ok,draw)=>{const w=Q[r][1];if(i!=w){post.no();return say(w?`表上寫 ${Q[r][0]} 是${V4[w]}。`:'表上沒有 50009，家裡沒人要求過這封信，不該亂給。','bad')}
   if(i){await fl(m,RT,HM[i]);W.emit(HM[i],{n:30,v:3.4,l:.8});W.chime(r+4);who[i].hop(2)}else{await stamp(m,'查無此號');await fl(m,RT,V(2.6,2.4,4.8),.8,420,{c:'#ff9a70'});await W.sink(m)}m.end();
   if(++r==3){W.onTap=null;W.nodes.forEach(n=>n.idle=0);for(const x in who)who[x].hop(3);say('全部分對了。沒人要求過的信會被擋在門外，算是附帶的保護。','ok');await wait(500);ok()}else{say('對了，下一封。');await come();draw()}}]))}),['拿收件號碼去對照表找。','表上找不到的，就不要送進家裡。','電視、阿嬤、丟掉。']);
 await next('<h2>一個地址，全家共用</h2><p>IPv4 地址只有約 43 億個，不夠每台裝置一個。NAT 讓一整個家共用一個，也因此撐了很多年。</p>','完成這一站');
 finish(4,'出門時，路由器把私有地址換成公開地址，並用連接埠記住是誰寄的，回信才找得到人。',['私有與公開 IP','連接埠','NAT']);
}
