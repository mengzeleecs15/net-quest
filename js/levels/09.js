"use strict";
/* ---------- 第 9 站：點餐與上菜（3D） ---------- */
async function level9(){
 if(!W.init())return level9flat();
 W.open();
 const TB=V(-6.4,3,2.4),CT=V(3.6,3.4,1.6);let gran,chef,tk,cl;
 const cam=[[0,8.6,23.5],[0,4,0]];
 /* 餐廳：左邊客人，右邊櫃台和廚房 */
 const diner=()=>{M3.quay(28,14,17);for(let i=0;i<13;i++)for(let j=0;j<6;j++)if((i+j)%2)box(W.root,1.7,.03,1.7,mat('#8d6a55'),-10.4+i*1.73,1.02,-4+j*1.73).castShadow=false;box(W.root,24,5.6,.25,mat('#2b5558'),0,3.8,-5.2);box(W.root,24.2,.3,.6,mat(C3.gold,{roughness:.4}),0,6.6,-5.1);for(let i=0;i<8;i++)box(W.root,1.5,.12,2.2,mat(i%2?C3.red:C3.cream),-5.3+i*1.5+7,5.5,-3.6).rotation.x=.3;
  M3.neon('照片網站食堂',-5.6,5,-4.9,{w:7,h:1.4});M3.desk3(W.root,5.6,1.2,7,{c:C3.red});box(W.root,6.6,.1,.8,mat('#8a5a3a'),6.4,3.2,-4.6);box(W.root,6.6,.1,.8,mat('#8a5a3a'),6.4,4.4,-4.6);
  M3.photo(W.root,4.4,3.95,-4.5,.95);W.label('/cat.jpg',V(4.4,4.9,-4.2),'wide');box(W.root,.9,1,.3,mat(C3.teal),8.3,3.75,-4.5);box(W.root,.78,.9,.32,mat('#fffaf0'),8.33,3.75,-4.48);W.label('/comments 留言簿',V(8.3,4.9,-4.2),'wide');
  chef=M3.chef(W.root,6,1,-.6,{ry:-.4});M3.table(W.root,-6.4,2.6,1,2.6);gran=M3.folk(W.root,-8.4,1,2.7,{coat:'#b85c6b',style:'bun',apron:'#f0e2c4',ry:1});for(const [x,z] of [[-11,-2.6],[-3,-3.2]]){M3.table(W.root,x,z,1,1.6);ball(W.root,.16,glow('#ffb765',2),x,2.35,z,2).castShadow=false}
  M3.lampost(-12,5);M3.lampost(12,5);for(const x of [-9.4,-1,2.4,5.7,9]){cyl(W.root,.02,.02,1.2,5,mat(C3.ink),x,6.2,.5);ball(W.root,.24,glow('#ffd08a',1.7),x,5.5,.5,2).castShadow=false}
  W.pl[1].color.set('#ffb765');W.pl[1].position.set(5,5.6,2);W.pl[1].intensity=26;W.pl[2].color.set('#ffb765');W.pl[2].position.set(-6,5.4,3);W.pl[2].intensity=22;W.label('阿嬤',V(-8.4,3.3,2.7),'plate');W.label('網站伺服器',V(6,3.7,-.6),'plate')};
 /* 餐盤：蓋子打開才看到內容 */
 const plate=()=>{const g=new THREE.Group,m=mat('#dfe5e3',{metalness:.7,roughness:.2});cyl(g,.95,.8,.1,26,m,0,0,0);const d=new THREE.Group;g.add(d);mesh(geo('dome',()=>new THREE.SphereGeometry(.82,24,12,0,6.2832,0,1.5708)),m,d,0,.05,0);ball(d,.1,mat(C3.gold,{metalness:.5,roughness:.3}),0,.95,0,1);g.dome=d;W.root.add(g);return g};
 const serve=async(code,fill)=>{const p=plate();p.position.copy(CT);const c=W.label(code,()=>p.position.clone().add(V(0,1.75,0)),'big gold frame');await tween(850,k=>{p.position.lerpVectors(CT,TB.clone().setY(2.12),k);p.position.y+=Math.sin(k*Math.PI)*1.3;if(k<1)W.emit(p.position,{n:1,v:.4,l:.6,s:.3})});W.tone(1200,.5,.06);fill?.(p);await tween(420,k=>{p.dome.position.set(k*.9,k*1.1,0);p.dome.rotation.z=-k*1.1;p.dome.scale.setScalar(1.001-k)});await pause(650);return{p,end(){W.unlabel(c);W.root.remove(p)}}};
 const ticket=(c,m='GET',p='/')=>{c.fillStyle='#fff7e2';c.fillRect(0,0,900,330);c.fillStyle=m=='GET'?'#2c7656':'#bf432e';c.fillRect(0,0,250,330);c.fillStyle='#fff';c.font='900 84px Consolas,monospace';c.textBaseline='middle';c.textAlign='center';c.fillText(m,125,168);c.fillStyle='#1b2628';c.textAlign='left';c.font='900 88px Consolas,monospace';c.fillText(p,290,168)};

 say('');side('<h2>像在餐廳點餐</h2>');
 await W.act({mood:'city',from:[[-24,6,18],[-8,3,0]],to:cam,ms:4800,build(){diner();tk=M3.board(-6.2,7.9,.6,6,2.2,ticket,{post:false});tk.g.visible=false}});
 say('<b>阿嬤：</b>「連上網站了，然後呢？它怎麼知道我要看哪張照片？」');gran.no();
 await next('<h2>像在餐廳點餐</h2><p>連線接通之後，瀏覽器要送出<b>請求</b>，說明想做什麼、對哪個東西做。網站再送回<b>回應</b>。</p>','幫阿嬤點餐');
 const Ms=[['看貓的照片','GET','/cat.jpg'],['看大家的留言','GET','/comments'],['新增一則留言','POST','/comments']];let r=0,m='GET',p='/dog.jpg';tk.g.visible=true;
 say('把點餐單寫好，送到右邊的櫃台。');
 await task(()=>{tk.up(m,p);return{h:`<h2>第 ${r+1} 件：${Ms[r][0]}</h2><b>動作</b>${seg('m',[['GET','GET（拿來看）'],['POST','POST（交資料）']],m)}<b>對象</b>${seg('p',['/cat.jpg','/dog.jpg','/comments'].map(x=>[x,x]),p)}`+goBtn('送出請求'),
  b:{'m:GET':()=>m='GET','m:POST':()=>m='POST',...Object.fromEntries(['/cat.jpg','/dog.jpg','/comments'].map(x=>['p:'+x,()=>p=x])),go:async(ok,draw)=>{say('點餐單送出……');const q=W.tagged(`${m} ${p}`,TB);await W.run(q,[[W.arc(TB,CT,1.4)]],850);q.end();chef.hop(2);W.tone(1318,.4,.08);await wait(350);const code=p=='/dog.jpg'?404:p=='/cat.jpg'&&m=='POST'?405:m=='POST'?201:200;
   const d=await serve(code,g=>{if(code==200&&p=='/cat.jpg'){const f=M3.photo(g,0,.75,0,1.35);f.rotation.x=-.2;W.emit(g.position,{n:30,v:3,l:.7})}else if(code<300){box(g,.8,1.05,.16,mat(C3.teal),0,.62,0);box(g,.7,.95,.18,mat('#fffaf0'),.02,.62,0);for(let i=0;i<4;i++)box(g,.5,.05,.2,mat(code==201&&i==3?C3.red:'#7b8785'),0,.92-i*.18,0);W.emit(g.position,{n:30,v:3,l:.7})}else{W.tone(180,.4,.09,'square');W.emit(g.position,{n:16,c:'#8a9694',v:1.4,l:1.1,s:.6,g:-.4})}});d.end();
   if(code==404){gran.no();return say('<b>404</b>：網站上沒有 /dog.jpg 這個東西。','bad')}if(code==405){chef.no();return say('<b>405</b>：照片不接受 POST，它只能拿來看。','bad')}
   if(m!=Ms[r][1]||p!=Ms[r][2]){gran.no();return say(`<b>${code}</b>：網站照做了，但阿嬤要的是「${Ms[r][0]}」。`,'bad')}gran.hop(2);W.chime(r+3);if(++r==3){say('<b>201</b>：留言新增成功！三件事都辦好了。','ok');await wait(500);ok()}else{draw();say(`<b>${code}</b>：成功，東西送來了。下一件。`)}}}}},['想拿東西來看，還是想交東西出去？','同一個 /comments，GET 是看留言，POST 是新增留言。','GET /cat.jpg、GET /comments、POST /comments。']);
 await next('<h2>你剛才說的語言</h2>'+learn(['HTTP','GET 與 POST']),'看懂回應的數字');

 /* 二、狀態碼 */
 const Q=[[404,'找不到這個網址','me'],[500,'伺服器內部出錯','sv'],[301,'永久搬到新網址了','ok'],[403,'你沒有權限看','me'],[503,'伺服器忙不過來','sv']],N={ok:'沒壞，照指示走',me:'檢查我的請求',sv:'等網站那邊修'},PX={me:V(-8.4,2.6,2.7),sv:V(6,2.6,-.6),ok:V(0,2,3)};let q=0;tk.g.visible=false;
 const cb=M3.board(0,8.6,.4,7.4,3,(c,n=0,t='')=>{c.fillStyle='#10242a';c.fillRect(0,0,1110,450);c.fillStyle='#ffd573';c.font='900 250px Consolas,monospace';c.textAlign='center';c.textBaseline='middle';c.fillText(n||'',555,170);c.fillStyle='#f4ecd8';c.font='900 72px "Microsoft JhengHei",sans-serif';c.fillText(t,555,372)},{post:false});
 say('居民回報了五個畫面，數字各不相同。判斷該從哪裡著手。');let shown=-1;
 await task(()=>{if(shown!=q){shown=q;cb.up(Q[q][0],Q[q][1]);W.tone(700,.12,.06,'square');tween(260,k=>cb.g.scale.setScalar(1.12-.12*k))}return{h:`<h2>第 ${q+1} 個，共 5 個</h2><p><b>${Q[q][0]}</b>：${Q[q][1]}</p>${Object.entries(N).map(([k,t])=>`<button data-k="go${k}" style="display:block;width:100%;text-align:left;margin:8px 0">${t}</button>`).join('')}`,
  b:Object.fromEntries(Object.keys(N).map(k=>['go'+k,async(ok,draw)=>{const w=Q[q][2],c=Q[q][0];if(k!=w)return say({ok:'3 開頭是「請到別處去」，瀏覽器會自動跟過去。',me:'4 開頭表示網站認為請求有問題，例如網址打錯或沒登入。',sv:'5 開頭是網站自己出狀況，你重打網址也沒用。'}[w],'bad');
   W.ring(PX[w].clone().setY(1.12),w=='sv'?'#ff8a66':C3.gold,4);if(w=='sv'){chef.no();for(let i=0;i<5;i++){W.emit(V(5+Math.random()*3,3.6,-3.4),{n:7,c:i%2?'#5c6a6c':'#ff8a4a',v:1.2,l:1.6,s:1,g:-.8,up:1});await wait(90)}}else if(w=='me')gran.hop(1);else{const o=M3.mail();await W.run(o,[[W.arc(V(-4,3,3),V(13,6,-3),2)]],650);W.root.remove(o)}W.chime(q+2);await wait(250);
   if(++q==5){say('五個都判斷對了！','ok');await wait(300);ok()}else{draw();say(`對，${c} 是 ${(''+c)[0]} 開頭。`)}}]))}},['只看第一個數字就好。','3 是轉址，4 是請求有問題，5 是伺服器有問題。']);
 cb.g.visible=false;
 await next('<h2>看第一個數字就夠了</h2><table><tr><td>2 開頭</td><td>成功</td></tr><tr><td>3 開頭</td><td>到別處去</td></tr><tr><td>4 開頭</td><td>請求有問題</td></tr><tr><td>5 開頭</td><td>伺服器有問題</td></tr></table>'+learn(['狀態碼']),'來一題變化題');

 /* 三、API 窗口與帶傘機器人 */
 let path='/weather',fd='town',wb,bl,bot,um,mei;const WN={'/weather':V(-3.4,3,-1.6),'/api/weather':V(5.4,3,-1.6)};say('');
 const show=(c,...a)=>{c.save();c.scale(930/1080,516/600);page(c,...a);c.restore()},page=(c,pa='/weather',f='')=>{const api=pa!='/weather';c.fillStyle=api?'#10242a':'#fffaf0';c.fillRect(0,0,1080,600);c.textBaseline='middle';if(!api){c.fillStyle='#2f7d8a';c.fillRect(0,0,1080,130);c.fillStyle='#fff';c.font='900 74px "Microsoft JhengHei",sans-serif';c.fillText('今天天氣',50,68);c.fillStyle='#b9cdd0';for(const [x,y,s] of [[230,300,80],[320,270,100],[420,305,80]]){c.beginPath();c.arc(x,y,s,0,7);c.fill()}c.fillStyle='#2a3a3e';c.font='900 56px "Microsoft JhengHei",sans-serif';c.fillText('看起來會下雨喔',540,250);c.fillStyle='#d9c9a8';c.fillRect(540,320,430,24);c.fillRect(540,366,330,24);c.fillStyle='#e0a13c';c.fillRect(50,470,980,80);c.fillStyle='#fff';c.fillText('廣告：雨傘大特價！',290,512);return}
  c.font='900 78px Consolas,"Microsoft JhengHei",monospace';['{','  "town": "小鎮",','  "temp": 21,','  "rain": true','}'].forEach((t,i)=>{const on=f&&t.includes(`"${f}"`);if(on){c.fillStyle='#ffd573';c.fillRect(30,62+i*108-48,1020,96)}c.fillStyle=on?'#10242a':'#8df0b8';c.fillText(t,50,64+i*108)})};
 await W.act({mood:'city',from:[[18,6,18],[6,3,0]],to:[[0,9,24],[0,4.4,0]],ms:2800,build(){M3.quay(28,14,29);for(const [k,t,c] of [['/weather','給人看的窗口','#ffb27a'],['/api/weather','給程式用的窗口','#7ff0b4']]){const w=WN[k];box(W.root,6.4,4.4,1.6,mat(k=='/weather'?'#b4674f':'#2b5558'),w.x,3.2,-3.2);box(W.root,3.4,1.7,.2,glow('#ffc672',.9),w.x,3.1,-2.36).castShadow=false;box(W.root,4,.18,1,mat(C3.cream),w.x,2.2,-2);M3.neon(k,w.x,4.75,-2.3,{w:k=='/weather'?4:5.4,h:.95,c});W.label(innerWidth>760?t:t.slice(0,3)+'的',V(w.x,6.2,-2.4),'plate')}
  wb=M3.board(0,9.2,-1.4,6.2,3.44,show,{post:false});mei=M3.folk(W.root,-4.6,1,3.6,{coat:'#e0a13c',hair:'#4a2d22',style:'tails',s:.95,ry:.6});W.label('小美',V(-4.6,3.4,3.6),'plate wide');
  bot=new THREE.Group;const b=new THREE.Group;bot.add(b);bot.position.set(-1.6,1,3.4);W.root.add(bot);const w=mat('#dfe5e3',{metalness:.35,roughness:.35});box(b,1.15,1.1,.9,w,0,.95,0);box(b,.9,.7,.75,w,0,1.95,0);box(b,.74,.42,.05,mat('#10242a'),0,1.98,.39);for(const k of [-1,1]){ball(b,.075,glow('#7fe0cf',2.4),k*.18,2,.42,2).castShadow=false;cyl(b,.18,.18,.24,12,mat(C3.ink),k*.32,.2,0).rotation.x=Math.PI/2;box(b,.18,.7,.22,mat(C3.gold),k*.72,1.1,0)}act3(bot,b);bl=W.label('帶傘小程式',V(-1.6,4.2,3.4),'plate');
  um=new THREE.Group;um.position.set(-.8,2.2,3.5);W.root.add(um);cyl(um,.04,.04,2.4,6,mat(C3.wood),0,.9,0);um.top=mesh(new THREE.ConeGeometry(1.5,.75,10,1,true),mat(C3.red,{side:THREE.DoubleSide}),um,0,2.2,0);um.visible=false;M3.lampost(-10,5);M3.lampost(10,5)}});
 say('<b>小美：</b>「我在寫一個提醒帶傘的小程式，要跟氣象站拿資料，可是拿回來一大堆排版，程式看不懂！」');mei.no();
 await task(()=>{wb.up(path,fd);return{h:`<h2>帶傘小程式</h2><b>跟誰拿？</b>${seg('p',[['/weather','/weather'],['/api/weather','/api/weather']],path)}<b>看哪個欄位決定帶不帶傘？</b>${seg('f',['town','temp','rain'].map(x=>[x,x]),fd)}`+goBtn('執行小程式'),b:{'p:/weather':()=>path='/weather','p:/api/weather':()=>path='/api/weather','f:town':()=>fd='town','f:temp':()=>fd='temp','f:rain':()=>fd='rain',
  go:async ok=>{say('小程式執行中……');const a=V(-1.6,3,3.2),w=WN[path],o=W.tagged('GET '+path,a);await W.run(o,[[W.arc(a,w,1.2)]],700);o.lab.el.textContent=path=='/weather'?'一整頁排版':`${fd}：${{town:'小鎮',temp:21,rain:'true'}[fd]}`;await wait(250);await W.run(o,[[W.arc(w,a,1.2)]],700);o.end();
   if(path=='/weather'){bot.no();W.glitch(.4);return say('這是給人看的網頁，程式找不到欄位。有沒有專門給程式用的？','bad')}if(fd!='rain'){bot.no();return say(`小程式說：「${fd=='town'?'小鎮':'21'}，所以……要帶傘嗎？」這個欄位沒辦法回答。`,'bad')}
   um.visible=true;bl.at=V(-1.6,.5,5);W.whoosh(.4,400,1600);await tween(420,k=>um.top.scale.set(.1+.9*k,1.6-.6*k,.1+.9*k));bot.hop(2);mei.hop(3);W.moodTo('storm',2200);tween(1500,k=>W.rain.material.uniforms.k.value=k);W.noise(2.4,900,1500,.12);say('rain 是 true。小程式說：「今天記得帶傘！」','ok');await wait(900);ok()}}}},['兩個網址都切換看看，比較回應的樣子。','程式喜歡有欄位名稱的整齊資料。','選 /api/weather 和 rain。'],()=>{path='/api/weather';fd='rain'});
 await next('<h2>給程式用的窗口</h2>'+learn(['API']),'完成這一站');
 finish(9,'瀏覽器送出請求（動作＋對象），網站回應內容和狀態碼。看第一個數字就知道問題在哪邊。',['HTTP','GET 與 POST','狀態碼','API']);
}
