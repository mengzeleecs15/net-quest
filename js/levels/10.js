"use strict";
/* ---------- 第 10 站：記得我（3D） ---------- */
async function level10(){
 if(!W.init())return level10flat();
 W.open();
 let gran,clerk,spy,bar,card;const cam=[[0,8.8,23],[0,3.6,0]];
 /* 號碼牌 */
 const tagMesh=t=>{const {t:x}=M3.canvas(256,160,c=>{c.fillStyle='#f0c65a';c.fillRect(0,0,256,160);c.strokeStyle='#6b4a12';c.lineWidth=10;c.strokeRect(8,8,240,144);c.fillStyle='#2a2110';c.font='900 66px Consolas,"Microsoft JhengHei",monospace';c.textAlign='center';c.textBaseline='middle';c.fillText(t,128,84)}),g=new THREE.Group,q=mesh(new THREE.PlaneGeometry(1.3,.81),new THREE.MeshBasicMaterial({map:x,side:THREE.DoubleSide,color:new THREE.Color(1.25,1.25,1.25)}),g,0,0,.04);q.castShadow=false;box(g,1.36,.87,.06,mat('#a97a24'),0,0,0);W.root.add(g);return g};
 /* 衣帽間 */
 const shop=()=>{M3.quay(28,14,41);box(W.root,24,6,.25,mat('#6d3f38'),0,4,-5);box(W.root,24.2,.3,.6,mat(C3.gold,{roughness:.4}),0,7,-4.9);M3.neon('購物網站衣帽間',4.6,6.1,-4.7,{w:7.6,h:1.4});box(W.root,10,.1,.1,mat('#c9d0cc',{metalness:.7,roughness:.25}),5.4,4.5,-3.6);for(let i=0;i<9;i++){const x=1.2+i*1.05,g=new THREE.Group;g.position.set(x,4.45,-3.6);W.root.add(g);const c=[C3.red,C3.teal,'#d9a13f','#5f7a9a','#8c6b57'][i%5];box(g,.75,1.7,.4,mat(c),0,-1.15,0);for(const k of [-1,1])box(g,.2,1.2,.3,mat(c),k*.45,-1,0).rotation.z=k*.12;cyl(g,.02,.02,.4,5,mat('#c9d0cc'),0,-.15,0);W.anim.push(t=>g.rotation.z=calm?0:Math.sin(t*.8+i)*.03)}
  M3.desk3(W.root,5.4,.6,7,{c:'#8c4a3e'});clerk=M3.folk(W.root,5.4,1,-.9,{coat:'#2f6f9a',hair:'#3b2a24',style:'cap',ry:-.2});gran=M3.folk(W.root,-8.6,1,2.6,{coat:'#b85c6b',style:'bun',apron:'#f0e2c4',ry:1.2});
  /* 會員區的柵門 */
  for(const z of [1.6,4.6])box(W.root,.35,2.2,.35,mat('#c9d0cc',{metalness:.5,roughness:.3}),8.8,2.1,z);bar=new THREE.Group;bar.position.set(8.8,2.5,1.6);W.root.add(bar);box(bar,.18,.18,3,mat(C3.red),0,0,1.5);W.label('會員頁面',V(8.8,1.2,5.6),'plate');M3.lampost(-12,4.6);M3.lampost(0,5.4);W.pl[1].color.set('#ffb765');W.pl[1].position.set(4,6,2);W.pl[1].intensity=28;W.label('阿嬤',()=>gran.position.clone().add(V(0,2.35,0)),'plate');W.label('網站',V(5.4,innerWidth>760?3.6:5.2,-.9),'plate')};
 const talk=async(t,p,ms=900,c='talk')=>{const l=W.label(t,p,c);await pause(ms);W.unlabel(l)};
 const atDesk=()=>M3.walk(gran,[[-3,2.8],[3.6,2.6]],560);

 say('');side('<h2>網站很健忘</h2>');
 await W.act({mood:'city',from:[[-24,5,16],[-8,3,0]],to:cam,ms:4800,build:shop});
 say('<b>阿嬤：</b>「我每點一頁就要重新登入一次，氣死我了！」');gran.no();
 await next('<h2>網站很健忘</h2><p>HTTP 的每個請求都是獨立的。對網站來說，你點的第二頁和陌生人來訪沒兩樣。</p><p>就像衣帽間，要有<b>號碼牌</b>才認得出你。</p>','設計號碼牌');
 let give='none',bring=false;
 const reset=()=>{if(card){W.gone(card);card=null}if(spy)spy.visible=false;gran.position.set(-8.6,1,2.6);gran.rotation.y=1.2;bar.rotation.x=0};
 await task(()=>({h:`<h2>登入之後</h2><b>網站要給瀏覽器什麼？</b>${seg('g',[['none','什麼都不給'],['pw','寫著密碼的紙條'],['id','隨機號碼 x7Kq']],give)}<b>瀏覽器下次來訪時</b>${seg('b',[[false,'空手去'],[true,'帶上它']],bring)}`+goBtn('登入，再點下一頁'),
  b:{'g:none':()=>give='none','g:pw':()=>give='pw','g:id':()=>give='id','b:false':()=>bring=false,'b:true':()=>bring=true,go:async ok=>{const has=give!='none',C=V(4.6,2.9,1);say('阿嬤走到櫃台登入……');await atDesk();await talk('我要登入',V(3.6,4,2.6),700);clerk.hop(1);
   if(has){card=tagMesh(give=='pw'?'cat123':'x7Kq');const e=gran.position.clone().add(V(.3,2.6,.3));await tween(520,k=>{card.position.lerpVectors(C,e,k);card.position.y+=Math.sin(k*Math.PI)*.8;card.rotation.y=k*6.283});W.chime(3)}
   let home=false;const hold=()=>{if(card&&(bring||!home))card.position.copy(gran.position).add(V(.75,1.3,.35))};W.anim.push(hold);
   say('回去後，點下一頁……');await M3.walk(gran,[[-3,3.6],[-8,3]],480);if(card&&!bring){home=true;const a=card.position.clone();await tween(320,k=>card.position.lerpVectors(a,V(-9.6,1.6,3.8),k));await pause(350)}if(has&&bring&&give=='pw'){spy=spy||M3.spy(W.root,-2.6,1,5.2,{ry:-.6});spy.visible=true;W.emit(V(-2.6,2,5.2),{n:14,c:'#5c6a6c',v:1.5,l:.8,s:.6})}await atDesk();
   if(spy?.visible)await talk('看到了，密碼是 cat123',V(-2.6,innerWidth>760?3.7:7,5.2),1300);W.anim=W.anim.filter(x=>x!=hold);
   if(!has||!bring){clerk.no();await talk('您是哪位？請登入',V(5.4,4.5,-.4),1200);gran.no();reset();return say(has?'給了，但瀏覽器沒帶去，網站還是認不出來。':'網站：「您是哪位？請登入。」它沒給過任何可以認人的東西。','bad')}
   if(give=='pw'){W.glitch(.4);reset();return say('認得出來，但密碼每次都在路上跑，一被偷看就完了，還不能隨時作廢。','bad')}
   await talk('阿嬤您好！',V(5.4,4.5,-.4),900);clerk.hop(2);W.tone(660,.2,.08,'triangle');W.tone(880,.4,.08,'triangle');await tween(420,k=>bar.rotation.x=-1.5*k);W.anim.push(hold);await M3.walk(gran,[[7.4,3.1],[10,3.1]],620);gran.hop(3);W.emit(V(10,2.6,3.2),{n:60,v:5,l:1.1});W.chime(6);say('認出來了！號碼本身沒有意義，只有網站知道 x7Kq 是阿嬤。','ok');await wait(500);ok()}}}),['網站要先給東西，瀏覽器下次也要帶著。','紙條上寫密碼很危險，換成沒意義的號碼比較好。','選隨機號碼，並且帶上它。'],()=>{give='id';bring=true});
 await next('<h2>你剛才做的事</h2>'+learn(['Cookie','登入狀態']),'網站還是有點慢');

 /* 二、快取：家裡的櫃子 */
 const F=[['網站標誌','keep','幾乎不會變'],['頁面樣式','keep','幾個月才改一次'],['帳戶餘額','ask','隨時會變'],['購物車','ask','剛剛才加了東西']],an=['ask','ask','keep','keep'],SX=i=>-9.6+i*3.1,IT=[],glo=[];let srv;say('');
 const item=i=>{const g=new THREE.Group;if(i==0){const s=mat(C3.red);for(let k=0;k<5;k++){const b=box(g,.32,.75,.22,s,Math.sin(k*1.257)*.36,Math.cos(k*1.257)*.36,0);b.rotation.z=-k*1.257}ball(g,.3,mat(C3.gold),0,0,.08,2)}if(i==1){[C3.red,'#d9a13f',C3.teal,C3.blue].forEach((c,k)=>box(g,.26,1.1,.16,mat(c),-.45+k*.3,0,0))}if(i==2)for(let k=0;k<5;k++)cyl(g,.42,.42,.15,18,mat(C3.gold,{metalness:.5,roughness:.3}),(k%2)*.06,-.4+k*.17,0);if(i==3){box(g,1.05,.55,.65,mat('#9fb0b3',{metalness:.4,roughness:.4}),0,.1,0);for(const k of [-1,1])cyl(g,.11,.11,.1,10,mat(C3.ink),k*.35,-.38,.2).rotation.x=Math.PI/2;box(g,.35,.5,.35,mat(C3.red),-.15,.5,0);box(g,.3,.38,.3,mat(C3.gold),.25,.45,0)}return g};
 await W.act({mood:'city',from:[[-20,5,14],[-7,3,0]],to:[[0,9.4,24.5],[0,3.7,0]],ms:2800,build(){M3.quay(30,14,53);box(W.root,13.4,4.6,1.5,mat('#7a5136'),-4.95,3.3,-1.6);F.forEach(([n],i)=>{box(W.root,2.7,3.5,1.4,mat('#4c3324'),SX(i),3.3,-1.2);const o=item(i);o.position.set(SX(i),3.4,-.1);W.root.add(o);IT.push(o);W.anim.push(t=>{if(!o.hold)o.rotation.y=calm?0:Math.sin(t*.8+i)*.4});const g=new THREE.Mesh(new THREE.PlaneGeometry(2.6,3.4),new THREE.MeshBasicMaterial({transparent:true,opacity:.32,blending:THREE.AdditiveBlending,depthWrite:false}));g.position.set(SX(i),3.3,-.48);W.root.add(g);glo.push(g);W.label(innerWidth>760?n:['標誌','樣式','餘額','購物'][i],V(SX(i),.9,1.6),'plate');W.node(i,V(SX(i),1,-.4),V(SX(i),3,0),1.4,4.4,0)});
  srv=new THREE.Group;srv.position.set(9.6,1,-1);W.root.add(srv);box(srv,3,4.4,2,mat('#24383c'),0,2.2,0);for(let i=0;i<5;i++)box(srv,2.4,.12,.05,glow(i%2?'#7ff0b4':C3.gold,1.6),0,.9+i*.75,1.03).castShadow=false;W.label('網站',V(9.6,6.3,-1),'gold plate');W.label('阿嬤電腦裡的櫃子',V(-4.95,6.4,-1.4),'gold plate');gran=M3.folk(W.root,-10.6,1,2.6,{coat:'#b85c6b',style:'bun',apron:'#f0e2c4',ry:.7});M3.lampost(4.6,4.6)}});
 say('瀏覽器可以把檔案存在電腦裡，下次不用重抓。但存錯東西，就會看到過期的內容。');
 await task(draw=>{an.forEach((v,i)=>glo[i].material.color.set(v=='keep'?'#4fe39a':'#ffb63c'));W.onTap=i=>{an[i]=an[i]=='keep'?'ask':'keep';beep(500);draw()};return{h:`<h2>哪些可以存起來？</h2><p class="mute">綠光是用櫃子裡存好的，黃光是每次跟網站重拿。點櫃子也能切換。</p>${F.map(([t,,d],i)=>`<b>${t}</b> <span class="mute">${d}</span>${seg('f'+i,[['keep','存起來用'],['ask','每次重抓']],an[i])}`).join('')}`+goBtn('再打開一次網站'),b:{...Object.fromEntries(F.flatMap((_,i)=>['keep','ask'].map(m=>[`f${i}:${m}`,()=>an[i]=m]))),
  go:async ok=>{say('重新打開網站……');for(let i=0;i<4;i++){const o=IT[i];o.hold=true;if(an[i]=='ask'){const c=W.arc(V(9.2,4,.6),V(SX(i),3.4,-.1),2);W.whoosh(.5,400,1500,.09);await tween(620,k=>{o.position.copy(c.getPoint(k));o.rotation.y=k*6.283;W.emit(o.position,{n:1,v:.5,l:.7,s:.3})})}else await tween(170,k=>o.scale.setScalar(1+.3*Math.sin(k*Math.PI)));o.hold=false;W.tone(480+i*90,.12,.06,'triangle')}
   const i=F.findIndex((f,i)=>f[1]=='ask'&&an[i]=='keep');if(i>=0){const l=W.label('這是昨天的！',V(SX(i),innerWidth>760?5:9.6,.6),'talk');W.emit(IT[i].position,{n:30,c:'#8a9694',v:2,l:1.1,s:.5});gran.no();await pause(900);W.unlabel(l);return say(`阿嬤：「我的${F[i][0]}怎麼是昨天的？」這種會變的東西不能直接用舊的。`,'bad')}const j=F.findIndex((f,i)=>f[1]!=an[i]);if(j>=0)return say(`內容都對，但「${F[j][0]}」${F[j][2]}，每次重抓太浪費了。`,'bad');gran.hop(3);W.ring(V(-5,1.12,1.4),C3.gold,8);W.chime(6);say('又快又正確，只重抓真的會變的東西。','ok');await wait(500);ok()}}}},['問自己：昨天的版本今天還能用嗎？','標誌和樣式很少變，餘額和購物車常常變。'],()=>['keep','keep','ask','ask'].forEach((v,i)=>an[i]=v));
 W.onTap=null;await next('<h2>存起來，少跑一趟</h2>'+learn(['瀏覽器快取'])+'<p class="mute" style="margin-top:10px">網頁怪怪的時候，常有人叫你「清快取」，就是為了丟掉過期的檔案。</p>','來一題變化題');

 /* 三、公用電腦 */
 let gp,thief;say('');
 await W.act({mood:'city',from:[[16,5,14],[4,3,0]],to:[[0,7.4,18.5],[0,3.2,0]],ms:2600,build(){M3.quay(26,13,67);box(W.root,20,5.4,.25,mat('#3f5a4c'),0,3.7,-4.4);for(let i=0;i<3;i++)for(const s of [0,1]){const f=F3.shelf(W.root,-7.6+i*1.5+s*11.2,-3.9);f.position.y=1;f.scale.setScalar(1.35)}M3.neon('圖書館',0,6.8,-4.1,{w:4,h:1.2,c:'#8df0b8'});const d=F3.pc(W.root,0,0);d.position.y=1;d.scale.setScalar(1.5);gp=M3.folk(W.root,-1.9,1,2,{coat:'#5f7a9a',hair:'#e6e2da',style:'cap',ry:2.2});card=tagMesh('x7Kq');card.position.set(1.05,2.75,.4);M3.lampost(-9,4);M3.lampost(9,4)}});
 say('<b>阿公：</b>「我昨天在圖書館的公用電腦買東西，今天有人用我的帳號下單！」');
 await busy(async()=>{await wait(500);await M3.walk(gp,[[-4,3.4],[-7,3.6]],600);thief=M3.spy(W.root,9.6,1,3.4,{ry:-1.4});await M3.walk(thief,[[4.6,3.2],[2,1.8]],640);thief.rotation.y=-2.4;W.emit(card.position,{n:20,c:'#ff8a66',v:2,l:.8});await talk('咦，還登入著呢',V(2,4,1.8),1400)});
 await quiz('離開公用電腦前該做什麼？','號碼牌還留在那台電腦上，下一個人打開網站，就會被認成阿公。',[['把螢幕關掉',false,'號碼牌還在，打開螢幕就能用。'],['在網站上按「登出」',true,'對。登出會讓網站把這個號碼作廢，就算有人撿到號碼牌也沒用。'],['換一個 Wi-Fi',false,'網站認的是號碼牌，不是你用哪個 Wi-Fi。']],['要怎麼讓號碼牌失效？']);
 await busy(async()=>{W.tone(150,.3,.12,'square');W.shake(.2);await tween(300,k=>card.scale.setScalar(1+.4*k));W.emit(card.position,{n:90,v:6,l:1});W.gone(card);card=null;W.noise(.3,2500,300,.25);thief.no();await wait(500);await M3.walk(thief,[[5,3.4],[10.6,3.8]],420);W.gone(thief)});
 await next('<h2>號碼牌就是鑰匙</h2><p>誰拿到你的登入 Cookie，誰就能暫時當你。所以它在路上傳送時也要保護好。</p><p>接下來進入安全線，有人正在偷聽。</p>','完成這一站');
 finish(10,'網站本身不記得你，靠 Cookie 這張號碼牌認人。不太會變的檔案存進快取，就不用重抓。',['Cookie','登入狀態','瀏覽器快取']);
}
