"use strict";
/* ---------- 第 14 站：綜合診斷（3D） ----------
   七種檢查的資料 CK 沿用 14-flat.js。 */
async function level14(){
 if(!W.init())return level14flat();
 W.open();
 const cases=mix([0,1,2,3,4,5,6]).slice(0,3),who=['阿嬤','小美','阿公'],X=i=>-10.8+i*3.6,top=i=>V(X(i),4.5,-.6),SH=['電腦','閘道','線路','查號','連線','憑證','網站'],cam=[[0,10,25.5],[0,3.7,0]];let c=0,res={},n=0,LP=[],LB=[],CB=[],F=[],HL=[],talk;
 const model=i=>{const g=new THREE.Group;g.position.set(X(i),1,-.6);W.root.add(g);const dk=mat('#24383c'),wd=mat('#6b4a2c');cyl(g,1.3,1.4,.16,20,mat('#8f8b7d'),0,.08,0);
  if(i==0){const p=F3.pc(g,0,0);p&&(p.position.y=.1)}
  if(i==1){box(g,1.6,.5,1,mat(C3.cream),0,1,0);box(g,1.2,.8,.8,wd,0,.4,0);for(const k of [-1,1])cyl(g,.04,.05,1.1,6,dk,k*.6,1.75,-.3);for(let k=0;k<3;k++)ball(g,.06,glow('#7ff0b4',2),-.4+k*.4,1,.52,1)}
  if(i==2){cyl(g,.12,.16,3,8,wd,0,1.5,0);box(g,1.7,.14,.14,wd,0,2.5,0);for(const k of [-1,0,1])cyl(g,.08,.1,.25,8,mat(C3.teal),k*.65,2.7,0)}
  if(i==3){cyl(g,.55,.75,2.2,8,mat(C3.cream),0,1.2,0);mesh(geo('t14',()=>new THREE.ConeGeometry(.85,.8,8)),mat(C3.red),g,0,2.7,0)}
  if(i==4){for(const k of [-1,1])box(g,.5,2.5,.7,mat('#7d8583'),k*.85,1.3,0);box(g,2.3,.5,.8,mat('#5f6b6a'),0,2.75,0)}
  if(i==5){box(g,1.7,1.25,.12,mat('#f7efdc'),0,1.9,0);box(g,.12,1.4,.12,wd,0,.7,-.1);for(let k=0;k<3;k++)box(g,1-k*.2,.09,.03,mat('#5f6d6c'),-.15,2.2-k*.27,.08);cyl(g,.2,.2,.05,14,mat(C3.red),.5,1.55,.09).rotation.x=Math.PI/2}
  if(i==6){box(g,1.6,2.7,1.1,dk,0,1.45,0);for(let k=0;k<4;k++)box(g,1.2,.1,.04,glow(k%2?'#7ff0b4':C3.gold,1.4),0,.7+k*.5,.57).castShadow=false}
  const m=new THREE.MeshBasicMaterial;const b=ball(g,.28,m,0,3.5,0,2);b.castShadow=false;LP.push(m);LB[i]=W.label('',V(X(i),.35,innerWidth>760?3.2:2.6),'plate');W.node(i,V(X(i),1,-.6),V(X(i),2.6,-.6),1.45,3.6,1.5).ring.position.y=1.2};
 const mk=i=>res[i]===1?'✓ ':res[i]===0?'✕ ':'',paint=()=>{LP.forEach((m,i)=>m.color.set(res[i]===1?'#4fe39a':res[i]===0?'#ff4a2a':'#8fa3a5').multiplyScalar(res[i]===undefined?.45:1.9));LB.forEach((l,i)=>l.el.textContent=mk(i)+(innerWidth>760?`${i+1} ${CK[i][0]}`:i+1));CB.forEach((b,i)=>{const on=res[i]===1&&res[i+1]===1;b.material.uniforms.c.value.set(on?'#8df0b8':'#7d8f90');b.material.uniforms.k.value=on?1:.22})};
 const call=()=>{if(talk)W.unlabel(talk);talk=W.label('網頁打不開！',V(X(1)+c*7.2,4,4.6),'talk');F[c].no()};
 say('');side('<h2>全部串起來</h2>');
 await W.act({mood:'late',from:[[-26,3.4,15],[-9,2.6,0]],to:cam,ms:5200,build(){M3.quay(30,15,151,true);W.city.value=.97; /* 數值愈大，亮著的窗愈少 */for(let i=0;i<7;i++)model(i);for(let i=0;i<6;i++){const q=W.cable(top(i),top(i+1),{sag:.4,r:.05});q.material.uniforms.rev.value=1;CB.push(q)};
  const O=[{coat:'#b85c6b',style:'bun',apron:'#f0e2c4'},{coat:'#e0a13c',hair:'#4a2d22',style:'tails',s:.92},{coat:'#5f7a9a',hair:'#e6e2da',style:'cap'}];O.forEach((o,i)=>{const x=X(1)+i*7.2;F.push(M3.folk(W.root,x,1,4.6,o));const m=new THREE.MeshStandardMaterial({color:'#20343a',emissive:'#ffc672',emissiveIntensity:0});box(W.root,2.4,1.9,1.6,mat(['#efe3cb','#d9c7a8','#c9d0cc'][i]),x,1.95,-5.2);mesh(geo('h14',()=>M3.gable(3,1.2,2.2)),mat([C3.red,C3.teal,C3.blue][i]),W.root,x,2.9,-5.2);for(const k of [-1,1])box(W.root,.6,.7,.08,m,x+k*.6,2.1,-4.38);HL.push(m)});paint()}});
 W.label('阿嬤',V(X(1),.35,6.4),'plate wide');W.label('小美',V(X(3),.35,6.4),'plate wide');W.label('阿公',V(X(5),.35,6.4),'plate wide');
 say('整個小鎮的電話同時響起，每個人都只說一句：<b>「網頁打不開！」</b>');F.forEach(f=>f.no());
 await next('<h2>全部串起來</h2><p>打開一個網頁要依序通過七關，前面的關卡壞了，後面的檢查也會失敗。</p><p>你有七種檢查工具，要找出<b>第一個</b>壞掉的地方。總共三件，每次玩都不一樣。</p>','接第一通電話');
 call();W.onTap=i=>W.press('goc'+i);
 await task(()=>{const f=cases[c];paint();return{h:`<h2>第 ${c+1} 件，${who[c]}的網頁打不開</h2><b>檢查</b> <span class="mute">已用 ${n} 次，也可以點畫面上的站</span><div class="seg">${CK.map(([,t],i)=>`<button data-k="goc${i}">${mk(i)}${i+1}. ${t}</button>`).join('')}</div><b>動手修</b> <span class="mute">確定了再修</span><div class="seg">${CK.map((k,i)=>`<button data-k="gof${i}">${k[4]}</button>`).join('')}</div>`,
  b:{...Object.fromEntries(CK.flatMap((k,i)=>[['goc'+i,async(ok,draw)=>{n++;W.ring(V(X(i),1.2,-.6),'#bfe6e2',2.6,600);W.whoosh(.4,400,1500,.1);await wait(520);res[i]=i<f?1:0;W.tone(i<f?760:160,.25,.09,i<f?'triangle':'square');W.emit(top(i),{n:20,c:i<f?'#8df0b8':'#ff8a66',v:2.6,l:.7});draw();if(i<f)say(`<b>${k[1]}：</b>${k[2]}。這一段和前面都沒問題。`);else if(i==f)say(`<b>${k[1]}：</b>${k[3]}。`,'bad');else say(`<b>${k[1]}：</b>失敗。可能是這一段，也可能是更前面就壞了。`,'bad')}],
  ['gof'+i,async(ok,draw)=>{W.noise(.12,2500,700,.2);W.emit(V(X(i),2.6,.4),{n:30,c:'#ffd9a0',v:4,l:.6,g:6});await wait(420);if(i!=f){F[c].no();return say(`修了${k[0]}，但網頁還是打不開。${i<f?'問題在更後面。':'問題在更前面。'}`,'bad')}
   const used=n;W.unlabel(talk);talk=null;for(let j=0;j<7;j++){res[j]=1;paint();W.tone(420+j*70,.12,.06,'triangle');await wait(110)}F[c].hop(3);W.chime(c*2+3);const a=W.city.value,h=HL[c];await tween(1100,q=>{W.city.value=a-.12*q;h.emissiveIntensity=2*q});W.emit(V(X(1)+c*7.2,3.4,-4),{n:50,v:4,l:1});
   if(++c==3){say('全鎮恢復連線！','ok');ok();return}res={};n=0;draw();call();say(`修好了！${used?`你檢查了 ${used} 次。`+(used>3?'試試從中間開始查，可以更快。':'很有效率。'):'沒檢查就猜中，運氣真好。'}下一通電話又來了。`,'ok')}]]))}}},
  ['從中間（第 4 個）開始查。成功的話，問題在後面。失敗的話，問題在它或更前面。','要找的是「前一個成功、這一個失敗」的交界處。','打 ✓ 的下一站如果是 ✕，那就是壞掉的地方，修它。']);
 W.onTap=null;await next('<h2>你剛才用的方法</h2>'+learn(['分段排查']),'最後回顧一次');
 /* 終幕：一封信走完全程，天慢慢亮 */
 const T=['電腦確認自己的 IP，判斷對方是不是同一區','用 ARP 找到閘道，把封包交給它','經過閘道，向 DNS 查出網址對應的 IP','NAT 換上公開地址，路由器一站一站轉送','TCP 三向交握，掉包就重寄','檢查憑證，約好密碼，開始加密','送出 HTTP 請求，帶上 Cookie','網站回應 200，照片出現在螢幕上'],AT=[[0],[1],[2,3],[0,1,2],[4],[5],[6],[0]];
 say('按下網址之後，到底發生了什麼事？');
 await busy(async()=>{const ls=i=>`<h2>從按下網址到看見照片</h2><ol>${T.slice(0,i).map(t=>`<li>${t}</li>`).join('')}</ol>`;side(ls(0));W.moodTo('early',9000);const m=M3.mail();m.position.copy(top(0));W.root.add(m);let at=0;for(let i=0;i<8;i++){for(const q of AT[i])if(q!=at){await W.run(m,[[W.arc(top(at),top(q),1+Math.abs(q-at)*.35)]],AT[i].length>1?400:560);at=q}W.ring(V(X(at),1.2,-.6),C3.gold,2.8,600);W.chime(i);side(ls(i+1));say(`<b>${i+1}.</b> ${T[i]}`);await pause(calm?1300:850)}
  W.root.remove(m);const p=M3.photo(W.root,0,8.4,-1.5,4.6);await tween(500,k=>p.scale.setScalar(.1+.9*k));F.forEach((f,i)=>f.hop(5+i));const a=W.city.value;tween(1600,k=>W.city.value=a-.15*k);for(let i=0;i<(calm?1:9);i++){const q=V(-10+rnd(i+3)*20,9+rnd(i*7)*4,-5);W.emit(q,{n:70,c:[C3.gold,'#8df0b8','#ff8a66','#bfeef2'][i%4],v:7,l:1.5,s:.35,g:3});W.noise(.3,700,120,.14);await wait(230)}say('整個小鎮都亮了。','ok')});
 await next(`<h2>現在你看得懂了</h2><ol>${T.map(t=>`<li>${t}</li>`).join('')}</ol><p>這八件事通常不到一秒就做完。剛開始時，這些名詞對你來說可能只是字，現在每一個你都親手做過。</p>`,'完成最後一站');
 finish(14,'遇到「連不上」，就把整條路切成幾段，一段一段確認，找到第一個壞掉的地方。',['分段排查']);
}
