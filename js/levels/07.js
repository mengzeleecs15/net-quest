"use strict";
/* ---------- 第 7 站：要快還是要準（3D） ---------- */
async function level7(){
 if(!W.init())return level7flat();
 W.open();
 const VA=V(-8.6,6,-2.4),VB=V(5,6.2,-2.4),FA=V(8.6,5,3.4),FB=V(-7.6,5,3.4),SX=10.4,RX=-10.4;let mei,gp,tv,blocks=[],stl;
 /* 視訊畫面：正常、雜訊、凍結 */
 const face=(c,mode='idle',n=0)=>{c.fillStyle=mode=='wait'?'#31474b':'#7fb7b0';c.fillRect(0,0,690,480);const g=(f,x,y,a,b)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fill()};c.globalAlpha=mode=='wait'?.45:1;const dx=(n%2)*22-11;g('#5f7a9a',345+dx,470,170,130);g('#eab990',345+dx,250,120,130);g('#5d6f58',345+dx,150,130,62);g('#4b5c48',345+dx,185,145,20);c.strokeStyle='#1b2628';c.lineWidth=9;for(const k of [-1,1]){c.beginPath();c.arc(345+dx+k*48,250,34,0,7);c.stroke();g('#1b2628',345+dx+k*48,250,9,12)}g('#8a4b3b',345+dx,322,30,n%2?20:7);c.globalAlpha=1;
  if(mode=='bad')for(let i=0;i<26;i++){c.fillStyle=['#f0c65a','#d3553c','#1b2628','#7ff0b4'][i%4];c.fillRect(rnd(i+n)*690,rnd(i*3+n)*480,60+rnd(i)*170,14)}
  if(mode=='wait'){c.strokeStyle='#f4ecd8';c.lineWidth=22;c.beginPath();c.arc(345,240,70,.4,5.3);c.stroke()}};
 const SZ=[[1.9,.55,C3.red],[1.5,.55,C3.cream],[1.4,.55,C3.teal],[1.4,.55,C3.cream],[1.4,.55,C3.red],[1.3,.55,C3.cream],[1.05,.55,C3.teal],[.7,.7,C3.gold]],BY=i=>3.95+i*.57;
 const block=i=>{const [w,h,c]=SZ[i],o=i==7?mesh(geo('nose',()=>new THREE.ConeGeometry(.62,.9,12)),mat(c),W.root):cyl(W.root,w/2,w/2+.03,h,12,mat(c),0,0,0);o.position.set(RX,BY(i)+(i==7?.16:0),3.4);const y=o.position.y;blocks[i]=o;tween(260,k=>o.position.y=y+1.6*(1-k)).then(()=>W.tone(300+i*50,.12,.06,'triangle'))};
 const clean=()=>{blocks.forEach(o=>o&&W.root.remove(o));blocks=[]};
 const scene=()=>{M3.valley(41);M3.cliff(-13,0,6,3.6,61);M3.cliff(11.6,0,6.4,3.6,77);M3.cottage(W.root,-14.6,3.45,-2.4,{s:1.3,roof:C3.teal});gp=M3.folk(W.root,-10.6,3.45,-1.4,{coat:'#5f7a9a',hair:'#e6e2da',style:'cap',ry:.7});mei=M3.folk(W.root,6.9,3.45,-.4,{coat:'#e0a13c',hair:'#4a2d22',style:'tails',s:.9,ry:-2.4});M3.pine(W.root,-16,1.6,1.2,3.5);M3.pine(W.root,15.8,-2.6,1.3,3.5);M3.pine(W.root,14.8,3.8,.9,3.5);
  tv=M3.board(9.6,7.2,-3,4.6,3.2,face);cyl(W.root,1.4,1.55,.3,18,mat('#a89a7e'),RX,3.5,3.4);W.label('視訊通話',V(9.6,9.5,-3),'gold plate');W.label('下載檔案：積木火箭',V(RX,3,5.4),'low plate');W.label('阿公',V(-10.6,6.2,-1.4),'plate');W.label('檔案伺服器',V(SX,2.9,5.8),'low plate');box(W.root,1.1,2,1,mat('#24383c'),SX,4.45,3.4);for(let i=0;i<3;i++)box(W.root,.8,.12,.05,glow(i%2?'#7ff0b4':C3.gold,1.8),SX,4+i*.45,3.93).castShadow=false};
 const cam=[[0,11,30],[0,5,0]];

 say('');side('<h2>重寄不一定是好事</h2>');
 await W.act({mood:'day',from:[[26,6,16],[10,5,0]],to:cam,ms:4600,build:scene});
 say('<b>小美：</b>「和阿公視訊一直卡住！」<b>阿公：</b>「我下載的檔案打不開！」');mei.no();gp.no();
 await next('<h2>重寄不一定是好事</h2><p>上一站的 TCP 會停下來補齊遺失的封包。另一種叫 <b>UDP</b>：寄出去就不管了，不等回覆，也不重寄。</p><p>有人把兩個服務的設定弄錯了。</p>','去看看');
 let call='TCP',file='UDP';
 /* 一條線送 8 包，第 4 包會掉。TCP 後到的先在門口等，UDP 直接跳過 */
 const lane=async(a,b,mode,show,hold,skip)=>{const q=[];let done4=mode=='UDP',late=[];const go=async(i,lost,ms=760)=>{const o=mode=='UDP'?M3.plane():M3.mail();if(mode!='UDP')o.scale.setScalar(.8);const l=W.label(i+1,()=>o.position.clone().add(V(0,.85,0)),'gold plate'),end=()=>{W.unlabel(l);W.root.remove(o)};o.position.copy(a);if(mode=='UDP'&&a.x>b.x)o.rotation.y=Math.PI;W.root.add(o);const c=W.arc(a,b,1);await tween(lost?ms*.5:ms,k=>{const u=lost?k*.5:k,p=c.getPoint(u);o.position.copy(p);if(mode=='UDP')o.rotation.z=(.5-u)*.6;else o.rotation.y=k*3});if(lost){await W.sink(o);end();return}
   if(done4||i<=3){end();show(i);return}
   const n=late.length;o.position.copy(b).add(V((a.x<b.x?-1:1)*(1.4+n*.75),.3+n*.15,.5));o.rotation.set(0,0,0);late.push([i,end])};
  await Promise.all([...Array(8).keys()].map(async i=>{await wait(1+i*430);await go(i,i==3);if(i==3){if(mode=='UDP'){skip();return}hold(true);await wait(1100);await go(3);hold(false);done4=true;for(const [j,e] of late.sort((x,y)=>x[0]-y[0])){await wait(170);e();show(j)}late=[]}}))};
 await task(()=>({h:`<h2>各用哪一種？</h2><p>兩邊都會在第 4 包遇到掉包。</p><b>視訊通話</b>${seg('c',[['TCP','TCP：掉了就補'],['UDP','UDP：掉了就算了']],call)}<b>下載檔案</b>${seg('f',[['TCP','TCP：掉了就補'],['UDP','UDP：掉了就算了']],file)}`+goBtn('執行看看'),b:{'c:TCP':()=>call='TCP','c:UDP':()=>call='UDP','f:TCP':()=>file='TCP','f:UDP':()=>file='UDP',
  go:async ok=>{clean();tv.up('idle',0);say('開始傳……');let note=null;
   await Promise.all([lane(VA,VB,call,i=>tv.up('on',i),h=>{if(h){tv.up('wait',3);mei.no();W.tone(150,.5,.08,'square');note=W.label('畫面凍結，等第 4 包重寄……',V(2.6,innerWidth>760?9.4:12.4,-2.4),'cut plate')}else if(note){W.unlabel(note);note=null}},()=>{tv.up('bad',3);W.noise(.12,4000,1500,.12)}),
    lane(FA,FB,file,block,()=>{},()=>{})]);
   await wait(300);
   if(file=='UDP'){W.shake(.35);W.noise(.6,900,120,.35);const p=blocks.slice(4).map(o=>[o,o.position.clone(),(Math.random()-.3)*2.6,Math.random()*2+.4]);await tween(750,k=>p.forEach(([o,q,x,z],i)=>{o.position.set(q.x+x*k*1.4,Math.max(3.95,q.y-(q.y-3.95)*k*k),q.z+z*k);o.rotation.z=k*(x>0?-1.57:1.57)}));W.emit(V(RX,4.4,3.6),{n:50,c:'#d9c9a8',v:4,l:.9})}
   const e=[];if(call=='TCP')e.push('視訊凍結了一下，之後的對話全都慢半拍');if(file=='UDP')e.push('檔案缺了第 4 塊，打不開');if(e.length){if(call=='TCP')mei.no();if(file=='UDP')gp.no();return say(e.join('。')+'。','bad')}
   mei.hop(3);gp.hop(3);W.noise(1.6,200,1400,.25);const R=blocks.map(o=>[o,o.position.y]);tween(2600,k=>{R.forEach(([o,y])=>o.position.y=y+k*k*22);W.emit(V(RX,R[0][0].position.y-.4,3.4),{n:4,c:'#ffb04a',v:1.6,l:.8,s:.6,g:3})});W.shake(.25);say('視訊只閃了一下就繼續，檔案完整無缺。兩個都對了！','ok');await wait(1600);ok()}}}),['視訊裡一秒前的畫面，補回來還有用嗎？','檔案少一塊就壞了，視訊少一格還能看。','視訊用 UDP，檔案用 TCP。'],()=>{call='UDP';file='TCP'});
 await next('<h2>你剛才做的取捨</h2>'+learn(['UDP','延遲']),'再分幾個');

 /* 二、四個服務 */
 const Q=[['網路轉帳','TCP','金額和帳號一個字都不能少，慢一點沒關係。'],['語音通話','UDP','晚到的聲音沒有用，寧可少一小段。'],['傳文字訊息','TCP','少一段字，意思可能就變了。'],['遊戲角色位置','UDP','下一個位置馬上就來，舊的不用補。']],an={},QX=[-10.2,-3.4,3.4,10.2],ic=[],veh=[],nd=[];say('');
 await W.act({mood:'day',from:[[-22,5,16],[-6,3,0]],to:[[0,9,27],[0,3.6,0]],ms:2800,build(){M3.valley(58,{balloon:false});QX.forEach((x,i)=>{const g=M3.rock(x,0,2.8,{seed:i*7+3});cyl(g,1.1,1.3,.7,14,mat('#a89a7e'),0,1.25,0);const o=new THREE.Group;o.position.set(0,2.6,0);g.add(o);ic.push(o);const bob=i;W.anim.push(t=>{o.rotation.y=Math.sin(t*.7+bob)*.4;o.position.y=2.65+(calm?0:Math.sin(t*1.3+bob)*.1)});
   if(i==0){for(let k=0;k<5;k++){const c=cyl(o,.55,.55,.17,20,mat(C3.gold,{metalness:.5,roughness:.3}),-.35+(k%2)*.05,-.5+k*.19,0)}for(let k=0;k<3;k++)cyl(o,.5,.5,.17,20,mat('#d9a13f',{metalness:.5,roughness:.3}),.65,-.5+k*.19,.25)}
   if(i==1){const r=mat(C3.red,{roughness:.35}),h=box(o,.36,1.5,.36,r,0,.1,0);for(const k of [-1,1])cyl(o,.36,.42,.4,14,r,.2,.1+k*.75,0).rotation.z=Math.PI/2;o.rotation.z=-.4}
   if(i==2){const m=mat('#f4ecd8');box(o,1.7,1.05,.35,m,0,.15,0);const t=mesh(geo('btl',()=>new THREE.ConeGeometry(.25,.5,4)),m,o,-.4,-.55,0);t.rotation.z=Math.PI;for(let k=0;k<3;k++)ball(o,.11,mat(C3.teal),-.42+k*.42,.15,.2,1)}
   if(i==3){const m=mat('#3f5560');box(o,1.5,.75,.4,m,0,.1,0);for(const k of [-1,1])ball(o,.45,m,k*.72,-.02,0,2).scale.set(1,1,.5);box(o,.42,.12,.1,mat(C3.cream),-.55,.12,.25);box(o,.12,.42,.1,mat(C3.cream),-.55,.12,.25);for(const [a,b,c] of [[.45,.22,C3.red],[.72,.02,C3.gold]]){const q=cyl(o,.11,.11,.1,12,mat(c),a,b,.25);q.rotation.x=Math.PI/2}}
   W.label(Q[i][0],V(x,innerWidth<=760&&i%2?-2.2:.2,3.4),'gold plate');nd.push(W.node(i,V(x,0,0),V(x,4,0),2.4,5.6,3))})}});
 const dress=()=>Q.forEach((_,i)=>{if(veh[i]?.m==an[i])return;if(veh[i])W.root.remove(veh[i].o);veh[i]=null;if(!an[i])return;const o=an[i]=='UDP'?M3.plane():M3.mail();o.position.set(QX[i],5.3,.4);W.root.add(o);veh[i]={o,m:an[i]};W.emit(o.position,{n:20,v:3,l:.6,c:an[i]=='UDP'?'#dff0ee':C3.gold});tween(300,k=>o.scale.setScalar((.3+.7*k)*1.15))});
 W.anim.push(t=>veh.forEach((v,i)=>{if(!v)return;const a=t*1.5+i;if(v.m=='UDP'){v.o.position.set(QX[i]+Math.cos(a)*1.3,5.3+Math.sin(a*2)*.15,.4+Math.sin(a)*.8);v.o.rotation.set(0,-a-Math.PI/2,.2)}else{v.o.position.y=5.3+Math.sin(a)*.12;v.o.rotation.y=Math.sin(a*.5)*.4}}));
 say('幫四個服務選傳輸方式。問自己：晚到的資料還有用嗎？');
 await task(draw=>{dress();W.onTap=i=>{an[i]=an[i]=='TCP'?'UDP':'TCP';beep(500);draw()};nd.forEach((n,i)=>{n.bad=false;n.idle=an[i]?0:.7});return{h:`<h2>四個服務</h2><p class="mute">信封代表 TCP，紙飛機代表 UDP。點畫面上的東西也能切換。</p>${Q.map(([t],i)=>`<b>${t}</b>${seg('q'+i,[['TCP','TCP'],['UDP','UDP']],an[i])}`).join('')}`+goBtn('檢查','go',Object.keys(an).length<4),b:{...Object.fromEntries(Q.flatMap((_,i)=>['TCP','UDP'].map(m=>[`q${i}:${m}`,()=>an[i]=m]))),
  go:async ok=>{for(let i=0;i<4;i++){const g=an[i]==Q[i][1];W.tone(g?440+i*110:170,.2,.08,g?'triangle':'square');W.emit(V(QX[i],3.4,.6),{n:26,c:g?'#8df0b8':'#ff8a66',v:3.4,l:.8});await wait(380);if(!g){nd[i].bad=true;W.shake(.2);return say(`再想想「${Q[i][0]}」：${Q[i][2]}`,'bad')}}W.onTap=null;say('全部正確！','ok');await wait(500);ok()}}}},['晚到的資料還有用，就選 TCP。','講話和動作都是即時的，過了就沒用。','轉帳 TCP、語音 UDP、文字 TCP、遊戲位置 UDP。'],()=>Q.forEach((q,i)=>an[i]=q[1]));
 await next('<h2>想清楚了嗎？</h2><p>最後一題比較難，同一個遊戲裡有兩種資料。</p>','來一題變化題');

 /* 三、寶劍 */
 let m1,m2,girl;say('');
 await W.act({mood:'day',from:[[0,4,26],[0,4,0]],to:[[0,7.6,22],[0,3.8,0]],ms:2400,build(){M3.valley(66);const g=M3.rock(0,-2.4,3.4,{seed:9});girl=M3.folk(g,0,.95,.6,{coat:'#e0a13c',hair:'#4a2d22',style:'tails',s:1.15});M3.pine(g,-2.3,-.6,1);M3.pine(g,2.4,-.9,.8)}});
 await busy(async()=>{say('遊戲用 UDP 傳資料……');m1=W.tagged('角色走到 (31, 8)',V(-7,7,2.5),'big gold frame');m2=W.tagged('小美買下寶劍',V(7,7,2.5),'big gold frame');await wait(900);await Promise.all([m1,m2].map(async(m,i)=>{await wait(1+i*260);await W.sink(m);m.visible=false;m.position.y=1.2}));girl.no()});
 say('遊戲用 UDP 傳資料，剛好掉了兩包。');
 await quiz('遊戲該補哪一包？','UDP 不會幫你重寄，但遊戲程式可以自己決定要不要補。',[['兩包都不補，UDP 就是不管',false,'那小美付了錢卻沒拿到劍。'],['只補「買下寶劍」',true,'對。位置馬上會有新的，買東西只發生一次，不能掉。'],['兩包都補',false,'補一個舊位置，角色反而會往回跳。']],['哪一包過一秒之後還有意義？']);
 await busy(async()=>{m2.end();m1.end();const s=new THREE.Group;W.root.add(s);const bl=box(s,.34,2.5,.09,mat('#dff0f2',{metalness:.7,roughness:.15,emissive:'#7fd8e0',emissiveIntensity:.7}),0,1.5,0);const tp=mesh(geo('tip',()=>new THREE.ConeGeometry(.24,.5,4)),mat('#dff0f2',{metalness:.7,roughness:.15,emissive:'#7fd8e0',emissiveIntensity:.7}),s,0,2.98,0);tp.scale.z=.3;box(s,1.2,.2,.24,mat(C3.gold,{metalness:.5,roughness:.3}),0,.2,0);box(s,.2,.75,.2,mat('#7a4e33'),0,-.25,0);ball(s,.17,mat(C3.red),0,-.68,0,1);
  const a=V(5,-3,3),b=V(0,5.4,-1.2);W.ripple(5,3);W.tone(262,.8,.08);await tween(1100,k=>{s.position.lerpVectors(a,b,k);s.position.y+=Math.sin(k*Math.PI)*2.5;s.rotation.y=k*12.566;W.emit(s.position,{n:3,c:'#bfeef2',v:1.4,l:.9})});W.anim.push(t=>s.position.y=5.4+Math.sin(t*1.6)*.15);W.emit(b,{n:110,c:'#dff8ff',v:6.5,l:1.3});W.chime(5);W.chime(7);W.chime(9);W.ring(V(0,1.2,-1.8),'#bfeef2',6);girl.hop(4,.7)});
 await next('<h2>不是二選一</h2><p>UDP 把決定權交給程式，要補什麼、怎麼補都自己安排。新版的網頁協定 HTTP/3 就是在 UDP 上面，自己做出可靠傳輸。</p>','完成這一站');
 finish(7,'資料要完整就用 TCP，晚到就沒用的就用 UDP。',['UDP','延遲']);
}
