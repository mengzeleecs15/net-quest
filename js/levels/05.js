"use strict";
/* ---------- 第 5 站：下一站往哪走（3D） ----------
   地圖資料 N1、N2 和 nb、nm、isCut、why 等判斷沿用 05-flat.js。 */
async function level5(){
 if(!W.init())return level5flat();
 W.open();
 const P1={H:[-12.8,1],A:[-6.6,0],B:[-.4,-6.4],C:[-.6,4.8],D:[5.6,-.6],X:[12,-1.6],Y:[6.4,7.6]},P2={H:[-13,0],A:[-7.2,0],B:[-1.6,-6.4],C:[-1.6,5.2],D:[5,-6.4],E:[5,5.2],X:[11.8,-5.8],Y:[11.8,4.8]};
 let N,T={},K={},cutL=null;
 const key=(a,b)=>[a,b].sort().join('');
 const build=(n,P,kinds)=>{N=structuredClone(n);T={};K={};M3.valley(n==N1?7:15);for(const id in P){const [x,z]=P[id];if(isR(id))T[id]=M3.tower(id,x,z);else{T[id]=M3.place(kinds[id],x,z);W.label(nm(N,id),V(x,6,z),'gold plate')}}for(const l of N.l){const [a,b]=l;if(isCut(N,a,b)){broken(a,b);continue}const c=K[key(a,b)]={c:W.cable(T[a].anchor,T[b].anchor,{sag:.55,c:'#ffe2a0',r:.05}),a};c.c.material.uniforms.rev.value=1;c.c.material.uniforms.k.value=.5}};
 const broken=(a,b)=>{const m=T[a].anchor.clone().lerp(T[b].anchor,.5);cutL=W.label('✕ 斷線',m,'cut plate')};
 const seat=id=>T[id].anchor.clone().add(V(0,2.3,0));
 /* 沿著光纜從 a 走到 b */
 const hop=(o,a,b,ms=620,li=60)=>{const e=K[key(a,b)];return W.run(o,[[e.c,e.a!=a]],ms,{li}).then(()=>{if(T[b].hit!==undefined){T[b].hit=1;W.tone(520,.12,.05,'triangle')}})};
 const beams=tb=>{for(const id in T)if(isR(id))T[id].aim(tb?.[id]?T[tb[id]].anchor:null)};
 const taps=(l,ring=true)=>{W.nodes.forEach(n=>{W.gone(n.hit);if(n.ring)W.gone(n.ring)});W.nodes=[];for(const id of l){const t=isR(id),n=W.node(id,T[id].pos,T[id].anchor,t?1.4:1.9,t?6.6:4,ring?2.7:0);if(n.ring)n.ring.position.y=.2}};
 const cam=[[.4,16.5,27],[.4,2.4,-.2]];

 /* 一、親手當路由器 */
 say('');side('<h2>有人求救</h2>');
 await W.act({mood:'early',from:[[-26,5,20],[-8,4,0]],to:cam,ms:5200,build(){build(N1,P1,{H:'home',X:'photo',Y:'lib'})}});
 say('<b>阿嬤：</b>「照片網站打不開！小美家離得近沒問題，遠的就不行。」');
 await next('<h2>有人求救</h2><p>遠方的網站不在同一條線上，中間要經過好幾台<b>路由器</b>，就是山谷裡的 A、B、C、D 四座燈塔。</p><p>你來當路由器，親手送兩個封包。</p>','開始送');
 const sign={A:{X:'B',Y:'C'},B:{X:'D',Y:'A'},C:{X:'A',Y:'Y'},D:{X:'X',Y:'C'}};taps(['A','B','C','D','X','Y']);
 for(const [goal,ip,zone] of [['X','198.51.100.20',ZX],['Y','203.0.113.7',ZY]]){
  let cur='A',m;const spawn=async()=>{m=W.tagged(ip,T.H.anchor);await hop(m,'H','A');sit()},sit=()=>{m.position.copy(seat(cur)).add(V(0,.4,0));m.rotation.set(0,0,0);beams();W.sel=cur;for(const n of W.nodes)n.idle=nb(N,cur).includes(n.key)?.7:0};
  say(`封包要去 <code>${ip}</code>。看路標，決定交給誰。`);await busy(spawn);W.onTap=i=>nb(N,cur).includes(i)&&W.press('go'+i);
  await task(()=>({h:`<h2>你現在是路由器 ${cur}</h2><p>收件地址 <code>${ip}</code></p><table><tr><th>要去這一區</th><th>交給</th></tr><tr><td><code>${ZX}</code></td><td>${nm(N,sign[cur].X)}</td></tr><tr><td><code>${ZY}</code></td><td>${nm(N,sign[cur].Y)}</td></tr></table><b>交給誰？</b><div class="seg">${nb(N,cur).map(i=>`<button data-k="go${i}">${nm(N,i)}</button>`).join('')}</div><p class="mute">也可以直接點亮著光圈的地方。x 代表任何數字，前三段一樣就算同一區。</p>`,
   b:Object.fromEntries(nb(N,cur).map(i=>['go'+i,async(ok,draw)=>{const right=sign[cur][goal]==i,from=cur;for(const n of W.nodes)n.idle=0;W.sel=null;T[from].aim(T[i].anchor);W.whoosh(.4,300,1200,.08);await wait(380);await hop(m,from,i,700);
    if(!isR(i)){if(i==goal){m.end();beams();W.emit(T[i].anchor,{n:80,v:5.5,l:1.2,up:1});W.ring(T[i].pos.clone().setY(1.1),C3.gold,5);W.chime(6);say(`送到${nm(N,i)}了！`,'ok');await wait(900);ok();return}
     await W.sink(m);m.end();cur='A';await spawn();draw();return say(`${nm(N,i)}說這不是給它的，封包被丟掉了。從路由器 A 重新送一次。`,'bad')}
    cur=i;sit();draw();say(right?`交給 ${i} 了。${i} 有自己的路標，再看一次。`:`${from} 的路標不是指向 ${i}，封包繞了路。從 ${i} 繼續看路標。`,right?'':'bad')}]))}),
   ['先看收件地址的前三段數字，再找路標上一樣的那一列。',`<code>${ip}</code> 屬於 <code>${zone}</code> 這一區。`,'照那一列寫的「交給」去按就對了。']);
  W.onTap=null}
 await next('<h2>你剛才做的事</h2><p>你從頭到尾都不需要規劃整條路，每一站只決定「下一個交給誰」。</p>'+learn(['路由器','路由表']),'等等，出事了');

 /* 依路標自動送一個封包；信封的光會隨剩餘次數變暗 */
 const ship3=async(tb,goal)=>{let cur='A',ttl=8;const o=M3.mail(),bd=o.children[0],mt=bd.material=bd.material.clone();mt.keep=false;o.position.copy(T.H.anchor);W.root.add(o);const lb=W.label(ttl,()=>o.position.clone().add(V(0,1.1,0)),'big gold frame'),dim=()=>{lb.el.textContent=ttl;mt.emissiveIntensity=.04+ttl*.075;mt.color.set(C3.gold).lerp(new THREE.Color('#4a4a44'),1-ttl/8);W.tone(260+ttl*45,.14,.07,'triangle')},end=()=>{W.unlabel(lb);W.gone(o)};
  await hop(o,'H','A',480,40);
  for(;;){ttl--;dim();if(!ttl){W.emit(o.position,{n:40,c:'#8a8f8c',v:2.4,l:1.2,s:.5,g:-.3});await W.sink(o);end();return{r:'ttl',cur}}
   const to=tb[cur];T[cur].hit=1;
   if(isCut(N,cur,to)){const p=T[cur].anchor,e=p.clone().lerp(T[to].anchor,.36);await W.run(o,[[new THREE.LineCurve3(p.clone(),e)]],380,{li:ttl*8});W.emit(e,{n:30,c:'#ff8a66',v:4,l:.7});await W.sink(o);end();return{r:'cut',cur,to}}
   await hop(o,cur,to,430,ttl*9);cur=to;
   if(!isR(cur)){if(cur==goal){end();W.emit(T[cur].anchor,{n:80,v:5.5,l:1.2,up:1});W.ring(T[cur].pos.clone().setY(1.1),C3.gold,5);W.chime(6);return{r:'ok'}}await W.sink(o);end();return{r:'wrong',cur}}}};

 /* 二、挖土機挖斷線 */
 let tb={A:'B',B:'D',C:'A',D:'X'},loop=false,dg;W.sel=null;say('');
 await W.act({mood:'morn',from:[[-14,7,10],[-4,3,-3]],to:[[-3.4,8.4,11],[-3.4,3.2,-3]],ms:2600,build(){build(N1,P1,{H:'home',X:'photo',Y:'lib'});M3.rock(-3.5,-3.2,1.9,{seed:3});dg=M3.digger();dg.position.set(-4.3,.95,-3);dg.rotation.y=.15;dg.scale.setScalar(.8)}});
 await busy(async()=>{say('一台挖土機正在施工……');W.noise(1.3,120,70,.2);await tween(700,k=>{dg.arm.rotation.z=.7+.75*k;dg.fore.rotation.z=.5*k});const e=K.AB;await tween(260,k=>{dg.arm.rotation.z=1.45-.8*k;dg.fore.rotation.z=.5-.8*k});const p=e.c.curve.getPoint(.5);W.fx.uniforms.flash.value=calm?.05:.18;W.shake(.7);W.noise(.4,3000,200,.4);W.emit(p,{n:110,c:'#ffd9a0',v:8,l:1.1,s:.3,g:9});e.c.material.uniforms.c.value.set('#ff4a24');delete K.AB;W.shrink(e.c,650);N.cut='AB';broken('A','B');await wait(900);W.shot(...cam,1700);await wait(1000)});
 beams(tb);taps(['A','B','C','D','X','Y']);W.sel='A';
 say('挖土機把 A 和 B 之間的線挖斷了，照片網站又連不上。這次換你<b>改路標</b>，封包會自己照著走。');
 const pickers=(set,draw)=>{W.onTap=i=>{if(isR(i)){W.sel=i;draw()}};W.onLink=(a,b)=>{if(!isR(a))return say('要從燈塔開始拖，路標在燈塔上。','bad');if(!nb(N,a).includes(b))return say(`${nm(N,a)} 和${isR(b)?' '+b+' ':nm(N,b)}之間沒有線，只能指向相鄰的地方。`,'bad');W.sel=a;set(a,b);draw()}};
 await task(draw=>{pickers((a,b)=>tb[a]=b,draw);beams(tb);const s=W.sel;return{h:`<h2>修改路標</h2><p>綠色光束是「往照片網站」的路標。從一座燈塔<b>拖到</b>相鄰的燈塔或網站，就能轉向。也可以用按鈕。</p>${seg('r',[...'ABCD'].map(i=>[i,i]),s)}<p><b>路由器 ${s}</b>：要去照片網站，交給</p>${seg('t',nb(N,s).map(i=>[i,nm(N,i)+(isCut(N,s,i)?'（斷線）':'')]),tb[s])}`+goBtn('送一個封包試試')+'<p class="mute" style="margin-top:10px">信封上的數字是還能轉送幾次。</p>',
  b:{...Object.fromEntries([...'ABCD'].map(i=>['r:'+i,()=>W.sel=i])),...Object.fromEntries(nb(N,s).map(i=>['t:'+i,()=>tb[s]=i])),go:async ok=>{say('封包出發了……');const o=await ship3(tb,'X');if(o.r=='ok'){say('改道成功！封包從 C 繞過去了。','ok');await wait(500);ok()}else{if(o.r=='ttl')loop=true;say(why(N,o,'照片網站'),'bad')}}}}},
  ['先送一個看看它卡在哪一台，再去改那一台的路標。','A 不能再交給 B。改完 A 之後，也檢查接手的那台指向哪裡。','A 交給 C，C 交給 D。'],()=>tb={A:'C',B:'D',C:'D',D:'X'});
 W.onTap=W.onLink=null;W.sel=null;
 if(!loop){await next('<h2>一次就修好了</h2><p>你連 C 的路標都改了。那如果忘了改 C，會怎樣？</p>','看看會怎樣');const bad={...tb,A:'C',C:'A'};beams(bad);say('C 的路標指回 A……');await busy(()=>ship3(bad,'X'));say('封包在 A 和 C 之間繞圈，數字歸零後被丟掉。')}
 await next('<h2>兩個新名詞</h2>'+learn(['改道','TTL']),'來一題變化題');

 /* 三、大一點的山谷 */
 let view='X';const M={A:{X:'B',Y:'C'},B:{X:'D',Y:'C'},C:{X:'B',Y:'E'},D:{X:'X',Y:'E'},E:{X:'D',Y:'Y'}},rt=z=>Object.fromEntries(Object.entries(M).map(([i,r])=>[i,r[z]]));say('');
 await W.act({mood:'morn',from:[[26,8,18],[8,3,0]],to:cam,ms:3000,build(){build(N2,P2,{H:'home',X:'photo',Y:'school'})}});taps(['A','B','C','D','E','X','Y']);W.sel='A';
 say('換一個大一點的網路，B 和 D 之間斷線了。要讓<b>照片網站</b>和<b>學校</b>兩邊都收得到封包。');
 await task(draw=>{pickers((a,b)=>M[a][view]=b,draw);beams(rt(view));const s=W.sel;return{h:`<h2>修改路標</h2><p style="margin:0">光束和拖曳，現在代表</p>${seg('w',[['X','往照片網站'],['Y','往學校']],view)}${seg('r',[...'ABCDE'].map(i=>[i,i]),s)}<p style="margin:0"><b>路由器 ${s}</b></p>${['X','Y'].map(z=>`去${nm(N,z)}，交給${seg(z,nb(N,s).map(i=>[i,nm(N,i)+(isCut(N,s,i)?'（斷線）':'')]),M[s][z])}`).join('')}`+goBtn('各送一個封包'),
  b:{...Object.fromEntries([...'ABCDE'].map(i=>['r:'+i,()=>W.sel=i])),...Object.fromEntries(['X','Y'].flatMap(z=>[['w:'+z,()=>view=z],...nb(N,s).map(i=>[z+':'+i,()=>{M[s][z]=i;view=z}])])),
  go:async(ok,draw)=>{for(const z of 'XY'){view=z;beams(rt(z));say(`送往${nm(N,z)}……`);await wait(400);const o=await ship3(rt(z),z);if(o.r!='ok'){draw();return say(`往${nm(N,z)}：`+why(N,o,nm(N,z)),'bad')}await wait(300)}draw();for(const i of 'ABCDE')T[i].hit=2;say('兩邊都送到了！','ok');await wait(600);ok()}}}},
  ['學校那邊本來就通，先專心看往照片網站的光束。','照片網站接在 D 後面。B 到 D 斷了，還有誰可以走到 D？','去照片網站：B 交給 C，C 交給 E，E 交給 D。'],()=>{Object.assign(M,{A:{X:'B',Y:'C'},B:{X:'C',Y:'C'},C:{X:'E',Y:'E'},D:{X:'X',Y:'E'},E:{X:'D',Y:'Y'}});view='X'});
 W.onTap=W.onLink=null;W.sel=null;
 await next('<h2>網路為什麼不容易全倒</h2><p>只要還有一條路可走，改掉幾個路標就能繞過去。不過路標之間要互相配合，只改一台可能會讓封包繞圈。</p>','完成這一站');
 finish(5,'路由器只看收件地址，決定下一站交給誰。線路斷了就改道，繞太久的封包會被丟掉。',['路由器','路由表','改道','TTL']);
}
