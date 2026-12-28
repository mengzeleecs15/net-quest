"use strict";
/* ---------- 第 6 站：掉包了（3D） ---------- */
async function level6(){
 if(!W.init())return level6flat();
 W.open();
 const A=V(-8.4,7.4,.6),B=V(8.4,7.4,.6),EA=V(-8.8,5.4,1.8),EB=V(8.8,5.4,1.8),FR=V(12,8.7,-3.6),FW=5.6,FH=4.2;let gran,srv3,wire,strips=[],know,fog;
 const strip=(i,n)=>{const w=FW/n,o=M3.strip(i-1,n,w,FH);o.position.set(FR.x-FW/2+w*(i-.5),FR.y,FR.z+.12);strips.push(o);tween(300,k=>o.scale.set(w*k+.001,FH*(.6+.4*k),.18));W.emit(o.position,{n:14,v:2.4,l:.6,s:.28})},
  wipe=()=>{strips.forEach(o=>W.root.remove(o));strips=[]};
 const scene=()=>{M3.valley(23);for(const [x,s] of [[-13,40],[13,52]]){const g=M3.cliff(x,-.6,5.6,3.6,s);M3.pine(g,x<0?-3.6:3.8,1.6,1.1,3.5);M3.pine(g,x<0?-2.6:2.2,-3.8,1.3,3.5)}
  M3.cottage(W.root,-13.6,3.45,-1.8,{s:1.35});gran=M3.folk(W.root,-10,3.45,1.8,{coat:'#b85c6b',style:'bun',apron:'#f0e2c4',ry:.7});srv3=M3.folk(W.root,10,3.45,1.8,{coat:'#2f6f9a',hair:'#3b2a24',style:'cap',ry:-.7});
  for(const p of [A,B]){const wd=mat('#6b4a2c'),k=Math.sign(p.x);box(W.root,.3,4.6,.3,wd,p.x+k*.5,5.6,.6);box(W.root,1.3,.25,.3,wd,p.x+k*.1,7.7,.6);cyl(W.root,.3,.3,.16,14,mat(C3.ink),p.x,7.4,.6).rotation.x=Math.PI/2}
  wire=W.cable(A,B,{sag:.55,c:'#d9e2dc',r:.05});wire.material.uniforms.rev.value=1;wire.material.uniforms.k.value=.35;
  /* 對岸的相框 */
  const wd=mat('#6b4a2c');for(const k of [-1,1]){box(W.root,FW+.6,.28,.4,wd,FR.x,FR.y+k*(FH/2+.14),FR.z);box(W.root,.28,FH+.5,.4,wd,FR.x+k*(FW/2+.14),FR.y,FR.z);box(W.root,.25,4,.25,wd,FR.x+k*2,4.8,FR.z-.1)}box(W.root,FW,FH,.08,mat('#5b6668'),FR.x,FR.y,FR.z-.1);
  W.label('阿嬤',V(-10,6.1,1.8),'plate');W.label('照片網站',V(12,11.6,-3.6),'gold plate')};
 const cam=[[0,9.8,30],[0,5.3,0]];
 /* 纜車：hang 在纜繩上從一端走到另一端 */
 const ride=async(n,ms=1100,till=1,rev)=>{const g=M3.gondola(n);await tween(ms*till,k=>{const p=wire.curve.getPoint(rev?1-k*till:k*till);g.position.copy(p);g.rotation.z=Math.sin(k*9)*.06});return g},
  fall=async g=>{W.noise(.25,1800,300,.2);W.emit(g.position,{n:16,c:'#ffd9a0',v:3,l:.6});await W.sink(g);W.root.remove(g)},
  reply=async(t,ms=800)=>{const m=W.tagged(t,EB);await W.run(m,[[W.arc(EB,EA,1.6)]],ms);m.end()};

 say('');side('<h2>路上會掉東西</h2>');
 await W.act({mood:'morn',from:[[-24,4,14],[-10,5,0]],to:cam,ms:4800,build:scene});
 say('<b>阿嬤：</b>「照片傳到一半就壞掉，下面都是灰色的！」');gran.no();
 await next('<h2>路上會掉東西</h2><p>網路不保證每一包都送到。線路太擠或訊號不好時，封包就會消失，而且沒有人會通知你。</p><p>所以需要兩邊講好一套辦法。第一步是確認彼此都聽得到。</p>','先打招呼');

 /* 一、三向交握 */
 const M=[['syn','聽得到嗎？'],['synack','聽得到，你聽得到我嗎？'],['ack','我也聽得到'],['data','照片來了']];let s=0;
 know=[W.label('還不確定對方聽得到',V(-10,2.6,3.2),'plate wait'),W.label('還不確定對方聽得到',V(10,2.6,3.2),'plate wait')];const sure=i=>{know[i].el.textContent='✓ 對方聽得到我';know[i].el.classList.remove('wait');know[i].el.classList.add('sure')};
 say('隔著山谷，怎麼確定對方聽得到你？');
 await task(()=>({h:`<h2>下一句該說什麼？</h2><p>目標：在傳照片之前，<b>雙方</b>都確定自己說的話對方聽得到。</p>${['data','ack','syn','synack'].map(k=>`<button data-k="go${k}" style="display:block;width:100%;text-align:left;margin:8px 0">${k=='synack'?'網站':'阿嬤'}：${M.find(m=>m[0]==k)[1]}</button>`).join('')}`,
  b:Object.fromEntries(M.map(([k,t],i)=>['go'+k,async(ok,draw)=>{if(i<s)return say('這句說過了。','bad');if(i>s){(k=='synack'?srv3:gran).no();return say(['還沒有人開口，先由阿嬤問第一句。','網站還沒回答，阿嬤不知道對方有沒有聽到。','網站還不確定自己的聲音有沒有傳到，阿嬤要再回一句。'][s],'bad')}
   const w=i==1,f=w?srv3:gran,b=W.label(t,V(w?9:-9,8.9,1.8),'talk'),e=['SYN','SYN-ACK','ACK','照片'][i];say(`${w?'網站':'阿嬤'}：「${t}」`);f.hop(1);W.tone(w?520:660,.25,.08,'triangle');W.ring(V(w?10:-10,3.7,1.8),'#bfe6e2',4,700);await wait(500);const m=W.tagged(e,w?EB:EA);await W.run(m,[[W.arc(w?EB:EA,w?EA:EB,2)]],900);m.end();(w?gran:srv3).hop(1);W.chime(i+2);W.unlabel(b);if(i==1)sure(0);if(i==2)sure(1);
   if(++s==4){W.ring(V(-10,3.7,1.8),C3.gold,5);W.ring(V(10,3.7,1.8),C3.gold,5);say('三句話之後才開始傳，雙方都確認過了。','ok');await wait(500);ok()}else{draw();say(`${e}：「${t}」送到了。看看兩人腳下的牌子。`)}}]))}),['像打電話：先問「喂，聽得到嗎？」','對方回答後，你也要讓對方知道你聽到了。','順序是：聽得到嗎、聽得到你呢、我也聽得到、照片來了。']);
 await next('<h2>三次來回</h2><p>一共三句話，所以叫三向交握。</p>'+learn(['TCP','三向交握']),'開始傳照片');

 /* 二、掉了第 3 包 */
 know.forEach(W.unlabel);const pick=new Set;await busy(async()=>{say('照片切成五包，搭纜車一起出發……');await Promise.all([1,2,3,4,5].map(async i=>{await wait(1+i*380);const g=await ride(i,1500,i==3?.48:1);if(i==3){W.shake(.15);W.whoosh(.6,200,900,.25);await fall(g)}else{W.root.remove(g);strip(i,5);W.chime(i)}}));await wait(300);srv3.no();await reply('還缺 3')});
 say('網站回報：「1、2 收到了，<b>接下來要 3</b>。後面的 4、5 我先留著。」');
 await task(()=>({h:`<h2>要重寄哪幾包？</h2><p>看看對岸的相框，哪一條是空的。</p><div class="seg">${[1,2,3,4,5].map(i=>`<button data-k="p${i}" aria-pressed="${pick.has(i)}">${i}</button>`).join('')}</div>`+goBtn('重寄','go',!pick.size),b:{...Object.fromEntries([1,2,3,4,5].map(i=>['p'+i,()=>pick.has(i)?pick.delete(i):pick.add(i)])),
  go:async ok=>{say('重寄中……');const l=[...pick].sort();await Promise.all(l.map(async(i,n)=>{await wait(1+n*340);const g=await ride(i,1200);if(i==3&&l.length==1){W.root.remove(g);strip(3,5);W.chime(5)}else{W.root.remove(g);W.emit(B,{n:16,c:i==3?C3.gold:'#8a9694',v:2,l:.8})}}));
   if(!pick.has(3)){srv3.no();return say('網站：「這些我都有了，我缺的是 3！」','bad')}if(l.length>1)return say(`這次多寄了 ${l.filter(i=>i!=3).join('、')}，網站早就有了，重複的只能丟掉。線路已經很擠，再試一次，只寄缺的那包。`,'bad');gran.hop(3);srv3.hop(3);W.emit(FR,{n:90,v:5,l:1.2});say('補齊了，照片完整！','ok');await wait(500);ok()}}}),['看相框裡哪一條是空的。','只需要重寄缺的那一包。'],()=>{pick.clear();pick.add(3)});

 /* 三、沒有回音 */
 fog=[-3.4,0,3.2].map((x,i)=>M3.puff(W.root,x,6.6+(i%2)*.6,1.3,.001,.8));
 await busy(async()=>{wipe();say('這張照片送完了。阿嬤接著送下一張，寄出第 6 包，山谷卻起霧了……');W.whoosh(1.6,120,400,.2);tween(1300,k=>fog.forEach((f,i)=>f.scale.setScalar(1.5*k+.001)));await wait(700);const g=await ride(6,1700,.5);W.root.remove(g);await wait(900)});const qm=W.label('？',V(0,7.6,3),'big gold frame');say('過了很久，還是沒有回音。霧裡到底發生了什麼事？');gran.no();
 await quiz('完全沒有回音','阿嬤寄出第 6 包，一直沒收到「收到了」。可能是第 6 包掉了，也可能是<b>回覆</b>掉了。阿嬤分不出來，該怎麼做？',[['當作已經送到',false,'萬一是第 6 包掉了，新照片就會缺一塊。'],['從第 1 包全部重來',false,'前面的都確認過了，不用重寄。'],['等一段時間，沒回音就重寄第 6 包',true,'對。就算對方其實收過了，看到編號重複也會丟掉多的那份，不會出錯。']],['想想兩種可能性，哪個做法在兩種情況都不會出錯？']);
 W.unlabel(qm);await busy(async()=>{tween(1000,k=>fog.forEach(f=>f.scale.setScalar(1.501-1.5*k)));const g=await ride(6,1300);W.root.remove(g);srv3.hop(1);await reply('收到 6');gran.hop(2);W.chime(6)});
 await next('<h2>TCP 可靠的祕密</h2>'+learn(['序號','確認與重傳']),'來一題變化題');

 /* 四、一次送幾包 */
 let w=1,trip;wipe();trip=W.label('',V(0,10.4,.6),'big gold');say('照片有 8 包。如果每送一包就等一次回覆，太慢了。但這條纜繩同時最多只撐得住 4 台纜車。');
 await task(()=>({h:`<h2>一次送幾包再等回覆？</h2>${seg('w',[1,2,4,8].map(i=>[i,i+' 包']),w)}<p>目標：2 趟來回內送完，而且不掉包。</p>`+goBtn('開始傳'),b:{...Object.fromEntries([1,2,4,8].map(i=>['w:'+i,()=>w=i])),
  go:async ok=>{wipe();say('纜車出發……');const n=Math.ceil(8/w),sp=n>3?620:950;for(let k=0;k<n;k++){trip.el.textContent=`第 ${k+1} 趟`;W.tone(500+k*40,.12,.05,'triangle');
    if(w>4)wait(620).then(()=>{wire.material.uniforms.c.value.set('#ff4a24');wire.material.uniforms.k.value=1.2;W.shake(.5);W.noise(.4,1400,120,.4)});
    await Promise.all([...Array(w).keys()].map(async i=>{await wait(1+i*150);const g=await ride(k*w+i+1,sp,i>3?.2+(i-4)*.07:1);if(i>3)await fall(g);else{W.root.remove(g);strip(k*w+i+1,8)}}));await reply('收到',n>3?300:600)}
   wire.material.uniforms.c.value.set('#d9e2dc');wire.material.uniforms.k.value=.35;
   if(w>4){srv3.no();return say('一口氣塞 8 包，線路爆了，掉了 4 包，還得重寄。','bad')}if(n>2)return say(`沒掉包，但來回了 ${n} 趟，大部分時間都在等。`,'bad');gran.hop(3);srv3.hop(3);W.emit(FR,{n:100,v:5.5,l:1.3});say('一次 4 包，2 趟就送完，剛好把線路用滿。','ok');await wait(500);ok()}}}),['試試不同的數量，看趟數和掉包。','線路一次最多容納 4 包。'],()=>w=4);
 W.unlabel(trip);
 await next('<h2>TCP 會自己試探</h2><p>真實世界沒有人告訴你線路塞得下幾包。TCP 會先送少一點，順利就慢慢加，一掉包就趕快減。所以下載速度常常是慢慢爬上去的。</p>'+learn(['壅塞控制']),'完成這一站');
 finish(6,'TCP 先打招呼確認雙方都在，再用序號和確認找出掉包並重寄，還會看路況調整速度。',['TCP','三向交握','序號','確認與重傳','壅塞控制']);
}
