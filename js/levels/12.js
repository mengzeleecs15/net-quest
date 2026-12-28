"use strict";
/* ---------- 第 12 站：憑證（3D） ---------- */
async function level12(){
 if(!W.init())return level12flat();
 W.open();
 let gran,fake,real,bar,card,who=[];const cam=[[0,9,24],[0,4,0]];
 const cert=(c,q=['','',''],mark='')=>{c.fillStyle='#f7efdc';c.fillRect(0,0,990,570);c.strokeStyle='#2f6f9a';c.lineWidth=14;c.strokeRect(20,20,950,530);c.fillStyle='#1b2628';c.textBaseline='middle';c.textAlign='center';c.font='900 64px "Microsoft JhengHei",sans-serif';c.fillText('網站憑證',495,92);c.textAlign='left';['網址','期限','簽發者'].forEach((t,i)=>{c.fillStyle='#5f6d6c';c.font='700 46px "Microsoft JhengHei",sans-serif';c.fillText(t,70,210+i*110);c.fillStyle='#1b2628';c.font='900 58px Consolas,"Microsoft JhengHei",monospace';c.fillText(q[i],250,210+i*110)});if(mark){c.save();c.translate(790,130);c.rotate(-.2);c.strokeStyle=c.fillStyle=mark=='放行'?'#2c8a63':'#bf432e';c.lineWidth=12;c.strokeRect(-130,-58,260,116);c.textAlign='center';c.font='900 78px "Microsoft JhengHei",sans-serif';c.fillText(mark,0,5);c.restore()}};
 say('');side('<h2>要看證件</h2>');
 await W.act({mood:'late',from:[[22,5,16],[7,3,0]],to:cam,ms:4800,build(){M3.quay(29,14,97,true);
  gran=M3.folk(W.root,-10.6,1,2.6,{coat:'#b85c6b',style:'bun',apron:'#f0e2c4',ry:1.1});M3.cottage(W.root,-12,1,-2,{s:1.2});
  M3.desk3(W.root,-4.4,1.2,3,{c:C3.teal});const g=M3.folk(W.root,-4.4,1.1,-.2,{coat:'#2f6f9a',hair:'#3b2a24',style:'cap'});M3.neon('證件檢查站',-4.4,4.9,-.8,{w:5,h:1.1,c:'#8df0b8'});for(const k of [-1,1])box(W.root,.2,4,.2,mat('#6b4a2c'),-4.4+k*2.2,3,-.9);
  for(const z of [1.7,4.9])box(W.root,.35,2.2,.35,mat('#c9d0cc',{metalness:.5,roughness:.3}),-7.4,2.1,z);bar=new THREE.Group;bar.position.set(-7.4,2.4,1.7);W.root.add(bar);box(bar,.18,.18,3.2,mat(C3.red),0,0,1.6);
  fake=M3.spy(W.root,2,1,2.6,{ry:-1});real=M3.folk(W.root,10.6,1,1.4,{coat:'#d9a13f',hair:'#3b2a24',style:'cap',ry:-1});box(W.root,5,4,2.2,mat(C3.cream),10.4,3,-3);mesh(geo('bk2',()=>M3.gable(5.6,1.3,3)),mat(C3.blue),W.root,10.4,5,-2.9);M3.neon('銀行',10.4,4.6,-1.6,{w:2.4,h:.9});
  who=[real,M3.folk(W.root,0,1,3,{coat:'#8c6b57',hair:'#e6e2da',style:'none',ry:-1.4}),M3.folk(W.root,0,1,3,{coat:'#4f8f7d',hair:'#4a2d22',style:'tails',ry:-1.4}),fake];who[1].visible=who[2].visible=false;
  card=M3.board(2.6,7.6,-1.6,6.6,3.8,cert,{post:false});card.g.visible=false;M3.lampost(-1,5.2);M3.lampost(6.6,5.2);W.pl[1].color.set('#ffb765');W.pl[1].position.set(-4,5.4,4);W.pl[1].intensity=26;W.pl[2].color.set('#8df0b8');W.pl[2].position.set(5,5,4);W.pl[2].intensity=12;W.label('阿嬤',V(-10.6,3.4,2.6),'plate')}});
 const t1=W.label(innerWidth>760?'我就是銀行，這是我的鎖頭':'我就是銀行',V(2,innerWidth>760?4.1:5.6,2.6),'talk'),t2=W.label('真正的銀行',V(10.6,3.5,1.4),'plate');
 say('<b>阿嬤：</b>「網頁明明有上鎖，錢還是不見了！」原來有人站在中間，假裝自己是銀行。');gran.no();
 await next('<h2>要看證件</h2><p>所以網站要出示<b>憑證</b>，就像身分證，上面寫著網址、有效期限，還有是誰簽發的，也附上這個網址的公鑰，就是上一站的鎖頭。</p><p>你來當檢查員。阿嬤要去的是 <code>bank.example</code>。</p>','開始檢查');
 W.unlabel(t1);W.unlabel(t2);
 const Q=[['bank.example','剩 60 天','綠丘憑證中心','ok'],['bank.example','過期 12 天','綠丘憑證中心','date'],['shop.example','剩 90 天','綠丘憑證中心','name'],['bank.example','剩 300 天','我自己簽的','sign']],N={ok:'沒問題，放行',name:'名字不對',date:'過期了',sign:'簽發的人不可信'};let r=0;
 const come=async()=>{who.forEach((f,i)=>f.visible=i==r);const f=who[r];f.position.set(9.4,1,3.3);await M3.walk(f,[[3,3.2],[-3.4,3.2]],620);f.rotation.y=-Math.PI/2;card.g.visible=true;card.up(Q[r]);W.tone(700,.12,.06,'triangle');await tween(260,k=>card.g.scale.setScalar(.4+.6*k))};
 say('第一位帶著證件來了。');await busy(come);
 await task(()=>({h:`<h2>第 ${r+1} 張，共 4 張</h2><p>阿嬤要去：<code><b>bank.example</b></code><br>信任的簽發者：<b>綠丘憑證中心</b></p><table><tr><td>網址</td><td>${Q[r][0]}</td></tr><tr><td>期限</td><td>${Q[r][1]}</td></tr><tr><td>簽發者</td><td>${Q[r][2]}</td></tr></table>${Object.entries(N).map(([k,t])=>`<button data-k="go${k}" style="display:block;width:100%;text-align:left;margin:8px 0">${t}</button>`).join('')}`,b:Object.fromEntries(Object.keys(N).map(k=>['go'+k,async(ok,draw)=>{const w=Q[r][3],f=who[r];if(k!=w)return say(k=='ok'?'等等，這張有問題，再看仔細一點。':w=='ok'?'這張三項都符合，沒有問題。':'這一項沒問題，檢查其他欄位。','bad');
   W.noise(.14,900,120,.4);W.shake(.15);card.up(Q[r],w=='ok'?'放行':'退回');await wait(600);if(w=='ok'){W.chime(4);await tween(380,q=>bar.rotation.x=-1.5*q);await M3.walk(f,[[-9,3.2]],700);f.hop(2);gran.hop(2);await wait(500);await tween(260,q=>bar.rotation.x=-1.5*(1-q))}else{W.tone(150,.3,.1,'square');f.no();await wait(400);await M3.walk(f,[[4,4.4],[13,4.6]],420)}
   f.visible=false;card.g.visible=false;if(++r==4){say('四張都檢查對了。瀏覽器每次連線都會自動做這些事。','ok');ok()}else{await come();draw();say('正確，下一張。')}}]))}),['三項都要看：網址、期限、簽發者。','網址要和阿嬤要去的一模一樣。','依序是：放行、過期、名字不對、簽發的人不可信。']);
 await next('<h2>你剛才擋下的攻擊</h2>'+learn(['憑證','中間人攻擊'])+'<p style="margin-top:10px">騙子抄走一張真憑證也沒用。憑證裡的公鑰，要搭配銀行自己留著的私鑰才能用，他沒有那把私鑰。</p>','那簽發的人又是誰？');

 /* 二、信任鏈：一張一張往上接 */
 const C={mid:['綠丘中繼','綠丘根'],bad:['黑巷中繼','黑巷根'],root:['綠丘根','自己'],br:['黑巷根','自己']},ch=[],P=[[-7,3.6],[0,5.6],[7,7.6]];say('');
 const plate=async(i,n,s)=>{const [x,y]=P[i],b=M3.board(x,y,0,5,2.4,c=>{const g=n=='綠丘根';c.fillStyle=g?'#d9f0dc':'#f7efdc';c.fillRect(0,0,750,360);c.strokeStyle=g?'#2c8a63':'#2f6f9a';c.lineWidth=14;c.strokeRect(14,14,722,332);c.fillStyle='#1b2628';c.textAlign='center';c.textBaseline='middle';c.font='900 80px Consolas,"Microsoft JhengHei",monospace';c.fillText(n,375,130);c.font='700 54px "Microsoft JhengHei",sans-serif';c.fillText('簽發：'+s,375,250)},{post:false});b.up();if(i){const [a,d]=P[i-1];for(let k=0;k<4;k++){const l=mesh(geo('lnk',()=>new THREE.TorusGeometry(.26,.08,8,16)),mat(C3.gold,{metalness:.6,roughness:.25}),W.root,a+2.7+(x-a-5.4)*(k+.5)/4,d+(y-d)*(.38+k*.09),.1);l.rotation.x=k%2?1.3:0}}W.emit(V(x,y,.6),{n:36,v:3.4,l:.8});W.chime(i*2+2);await tween(320,k=>b.g.scale.setScalar(.3+.7*k))};
 await W.act({mood:'late',from:[[-18,5,16],[-7,3,0]],to:[[0,9.4,24],[0,4.8,0]],ms:2800,build(){M3.quay(28,13,101,true);for(const [x] of P)cyl(W.root,1.5,1.7,.4,20,mat('#8f8b7d'),x,1.2,0);W.pl[1].color.set('#8df0b8');W.pl[1].position.set(7,6,4);W.pl[1].intensity=16;W.pl[2].color.set('#ffb765');W.pl[2].position.set(-7,5,4);W.pl[2].intensity=18;M3.lampost(-11.6,4.4);M3.lampost(11.6,4.4);W.label('電腦內建的信任名單：綠丘根',V(0,1.2,5),'gold plate')}});
 await busy(()=>plate(0,'bank.example','綠丘中繼'));say('簽發者自己也需要別人擔保。從銀行的憑證往上追，直到找到電腦<b>本來就信任</b>的那一個。');
 await task(()=>{const last=[['bank.example','綠丘中繼'],...ch.map(k=>C[k])].at(-1);return{h:`<h2>誰簽了「${last[0]}」？</h2><p>上面寫著簽發：<b>${last[1]}</b>。找出簽發者的憑證，接上去。</p>${['bad','root','mid','br'].map(k=>`<button data-k="go${k}" style="display:block;width:100%;text-align:left;margin:8px 0">${C[k][0]} 的憑證</button>`).join('')}`,b:Object.fromEntries(Object.keys(C).map(k=>['go'+k,async(ok,draw)=>{if(C[k][0]!=last[1]){W.tone(170,.3,.09,'square');return say(`「${last[0]}」上面寫的簽發者是「${last[1]}」，不是${C[k][0]}。`,'bad')}ch.push(k);await plate(ch.length,...C[k]);if(k=='root'){W.ring(V(7,1.45,0),'#8df0b8',6);W.emit(V(7,7.6,.6),{n:90,c:'#8df0b8',v:5.5,l:1.2});say('綠丘根在信任名單上，整條鏈都可信！','ok');await wait(500);ok()}else{draw();say('接上了。但它不在信任名單上，還要再往上追。')}}]))}},['看最後接上的那張寫著誰簽發。','先接綠丘中繼，再接綠丘根。']);
 await next('<h2>信任是一條鏈</h2>'+learn(['憑證機構'])+'<p style="margin-top:10px">駭客也能自己簽一張，但他的「黑巷根」不在你電腦的名單上，瀏覽器就會跳出警告。所以看到警告，不要隨便按「繼續前往」。</p>','來一題變化題');

 /* 三、釣魚：信真的掛在魚鉤上 */
 let hook,gp,sp;say('');
 await W.act({mood:'late',from:[[16,5,14],[5,3,0]],to:[[0,8.6,22],[0,4.4,0]],ms:2600,build(){M3.quay(26,12,113,true);gp=M3.folk(W.root,-7.4,1,2.6,{coat:'#5f7a9a',hair:'#e6e2da',style:'cap',ry:1});sp=M3.spy(W.root,9.6,1,1.6,{ry:-1.2});const rod=cyl(W.root,.05,.12,9,8,mat('#7a5136'),6.6,6.2,1.4);rod.rotation.z=.75;
  hook=new THREE.Group;hook.position.set(0,5.6,1.2);W.root.add(hook);cyl(hook,.025,.025,5.6,5,mat('#d8e4e2'),0,4.4,0);const h=mesh(geo('hk',()=>new THREE.TorusGeometry(.42,.08,8,18,4.4)),mat('#cfd6d4',{metalness:.7,roughness:.25}),hook,0,1.75,0);h.rotation.z=2.4;
  const b=M3.board(0,0,0,6.4,3,c=>{c.fillStyle='#fffaf0';c.fillRect(0,0,960,450);c.fillStyle='#1b2628';c.textBaseline='middle';c.font='900 52px "Microsoft JhengHei",sans-serif';c.fillText('寄件人：銀行客服',50,76);c.fillText('您的帳戶即將停用！',50,176);c.fillText('請在 10 分鐘內點連結登入：',50,266);c.fillStyle='#bf432e';c.font='900 74px "Microsoft JhengHei",sans-serif';c.fillText('？？？',50,372)},{post:false});hook.add(b.g);b.up();W.anim.push(t=>hook.rotation.z=calm?0:Math.sin(t*.9)*.05);
  M3.lampost(-10.6,4);W.pl[1].color.set('#ffb765');W.pl[1].position.set(-4,5,5);W.pl[1].intensity=26;W.label('阿公',V(-7.4,3.5,2.6),'plate')}});
 say('阿公收到一封很急的信。網址的主人是看<b>第一個單斜線前面、最右邊</b>那幾段。');
 await quiz('哪個連結真的屬於 bank.example？','信上寫著：「寄件人：銀行客服。您的帳戶即將停用！請在 10 分鐘內點連結登入。」<br>底下三個連結都有 https，也都有鎖頭圖示。',[['https://bank.example.login-help.example/',false,'從右邊讀：主人是 login-help.example，前面的 bank.example 只是裝飾。'],['https://bank-example.example/',false,'這是另一個名字，只是長得像。'],['https://my.bank.example/login',true,'對。最右邊是 bank.example，my 是它底下的分支。']],['和第 8 站一樣，網址要從右邊讀起。','找到第一個單斜線，這題往左看最後兩段就夠了。像 .com.tw 這種結尾，要再多看一段。']);
 await busy(async()=>{gp.hop(2);sp.no();W.whoosh(.8,300,1400,.2);const y=hook.position.y;await tween(1100,k=>hook.position.y=y+k*k*13)});
 await next('<h2>鎖頭不代表好人</h2><p>鎖頭只保證兩件事：連線有加密，而且對方真的是網址列上那個名字。騙子也能替自己的網址申請憑證。</p>'+learn(['釣魚'])+'<p style="margin-top:10px">最安全的做法：不點信裡的連結，自己打開銀行網站。</p>','完成這一站');
 finish(12,'憑證證明對方真的是那個網址，由可信的機構擔保。但網址本身對不對，還是要自己看。',['憑證','憑證機構','中間人攻擊','釣魚']);
}
