"use strict";
/* ---------- 第 11 站：加密（3D） ---------- */
async function level11(){
 if(!W.init())return level11flat();
 W.open();
 const A=V(-8.2,3.4,2.2),E=V(0,4.6,2.4),B=V(7.6,3.6,2.2),cam=[[0,9.2,24.5],[0,4,0]];let gran,spy,clerk,bd,copy;
 const scene=()=>{M3.quay(29,14,83,true);
  M3.cottage(W.root,-11.4,1,-2,{s:1.35,roof:C3.teal});M3.neon('咖啡店 Wi-Fi',-11.2,5.6,-.6,{w:4.6,h:1,c:'#ffb27a'});M3.table(W.root,-8,2.2,1,1.6);M3.laptop(W.root,-8,2,2.1,.4);gran=M3.folk(W.root,-9.8,1,2.4,{coat:'#b85c6b',style:'bun',apron:'#f0e2c4',ry:1});
  box(W.root,6.4,4.4,2.4,mat(C3.cream),9.4,3.2,-3);for(let i=0;i<5;i++)cyl(W.root,.2,.24,4.2,10,mat('#fff8ea'),6.8+i*1.3,3.1,-1.6);mesh(geo('bkg',()=>M3.gable(7.2,1.5,3.4)),mat(C3.blue),W.root,9.4,5.4,-2.8);M3.neon('銀行',9.4,5,-1.3,{w:2.6,h:.95});clerk=M3.folk(W.root,9.2,1,1.8,{coat:'#2f6f9a',hair:'#3b2a24',style:'cap',ry:-1});
  M3.table(W.root,0,2.9,1,1.8,'#3c3230');spy=M3.spy(W.root,0,1,1.7,{});
  bd=M3.board(0,8.5,-1.4,6.6,2.6,(c,l=[])=>{c.fillStyle='#1b0f12';c.fillRect(0,0,990,390);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ff9a7c';c.font='900 54px "Microsoft JhengHei",sans-serif';c.fillText('偷聽的人看到',495,58);c.fillStyle='#f4ecd8';if(!l.length)return c.fillText('……',495,220);const s=l.length>2?48:76;l.forEach((t,i)=>{c.font=`900 ${s}px Consolas,"Microsoft JhengHei",monospace`;c.fillText(t,495,235+(i-(l.length-1)/2)*(s+18))})},{post:false});
  M3.lampost(-4.4,5);M3.lampost(4.4,5);W.pl[1].color.set('#ffb765');W.pl[1].position.set(-8,5,4);W.pl[1].intensity=24;W.pl[2].color.set('#ff6a45');W.pl[2].position.set(0,5,4);W.pl[2].intensity=14;
  W.label('阿嬤',V(-9.8,3.5,2.4),'plate');W.label('偷聽的人',V(0,1.1,4.4),'cut plate');W.label('銀行',V(9.2,3.6,1.8),'plate')};
 const make={card:()=>M3.mail(),box:()=>M3.strongbox(),key:()=>M3.key(),lock:()=>M3.padlock(true)};
 /* 東西都會從偷聽的人面前經過；see 是他抄到的內容 */
 let saw=[];const seen=()=>{bd.up(saw);const e=$('#saw');if(e)e.textContent=saw.join('、')||'……'};const send=async(k,t,see,back)=>{const o=make[k](),a=back?B:A,b=back?A:B;o.position.copy(a);W.root.add(o);const l=W.label(t,()=>o.position.clone().add(V(0,1.05,0)),'gold plate');await W.run(o,[[W.arc(a,E,1.2)]],700);W.tone(240,.25,.07,'square');W.emit(E,{n:16,c:'#ff8a66',v:2,l:.6});spy.hop(1,.25);if(see){saw.push(see);seen()}await wait(420);await W.run(o,[[W.arc(E,b,1.2)]],700);W.unlabel(l);W.root.remove(o)},
  clean=()=>{saw=[];seen();if(copy){W.root.remove(copy);copy=null}},steal=k=>{copy=make[k]();copy.position.set(1.5,3.7,2.2);W.root.add(copy);W.emit(copy.position,{n:20,c:'#ff8a66',v:2.4,l:.7})};
 say('');side('<h2>封包像明信片</h2>');
 await W.act({mood:'late',from:[[-24,4,16],[-9,3,0]],to:cam,ms:4800,build:scene});
 say('<b>阿嬤：</b>「我在咖啡店用 Wi-Fi 登入銀行，結果密碼好像被看光了！」');gran.no();
 await next('<h2>封包像明信片</h2><p>封包會經過很多人的設備。如果內容直接寫在上面，經手的人都能看。</p><p>你的任務是讓密碼 <b>cat123</b> 送到銀行，但偷聽的人看不懂。</p>','試試看');
 let lock='no',key='no';
 await task(()=>({h:`<h2>怎麼寄？</h2><b>內容</b>${seg('l',[['no','直接寫'],['yes','用鑰匙上鎖']],lock)}<b>鑰匙</b>${seg('k',[['no','不寄'],['yes','另外寄過去']],key)}<p>偷聽的人看到：<b id="saw">${saw.join('、')||'……'}</b></p>`+goBtn('寄出去'),b:{'l:no':()=>lock='no','l:yes':()=>lock='yes','k:no':()=>key='no','k:yes':()=>key='yes',
  go:async ok=>{clean();say('寄出去了……');if(lock=='no'){await send('card','cat123','cat123');clerk.hop(1);return say('銀行收到了，偷聽的人也看得一清二楚。','bad')}
   if(key=='no'){await send('box','＃9!x@Q','#9!x@Q');clerk.no();return say('偷聽的人看不懂，可是<b>銀行也打不開</b>，因為它沒有鑰匙。那把鑰匙也寄過去呢？','bad')}
   await send('key','鑰匙','抄到一把鑰匙');steal('key');await send('box','＃9!x@Q','打開了：cat123');W.chime(3);clerk.hop(2);W.glitch(.3);say('銀行打開了。但鑰匙也經過偷聽的人，他抄了一把！看來上鎖還不夠，<b>怎麼給鑰匙</b>才是難題。','ok');await wait(500);ok()}}}),['三種組合都試試看。','先上鎖，再想辦法讓銀行打得開。','上鎖，並且把鑰匙另外寄過去，看看會怎樣。'],()=>{lock='yes';key='yes'});
 await next('<h2>一個聰明的辦法</h2><p>想像銀行做了很多<b>打開的鎖頭</b>，免費發給大家。任何人都能用它鎖上箱子，但<b>只有銀行有鑰匙</b>能打開。</p><p>鎖頭叫公鑰，鑰匙叫私鑰。</p>','用用看');
 clean();let pub='pri',use='none';
 await task(()=>({h:`<h2>安全地約好共同密碼</h2><b>銀行公開發送</b>${seg('p',[['pri','私鑰（鑰匙）'],['pub','公鑰（鎖頭）']],pub)}<b>阿嬤寄「共同密碼」時</b>${seg('u',[['none','直接寄'],['it','用收到的東西鎖起來']],use)}<p>偷聽的人看到：<b id="saw">${saw.join('、')||'……'}</b></p>`+goBtn('開始交換'),b:{'p:pri':()=>pub='pri','p:pub':()=>pub='pub','u:none':()=>use='none','u:it':()=>use='it',
  go:async ok=>{clean();say('銀行先把東西發給阿嬤……');const k=pub=='pub'?'lock':'key';await send(k,pub=='pub'?'公鑰（鎖頭）':'私鑰（鑰匙）',pub=='pub'?'鎖頭':'私鑰！',true);steal(k);gran.hop(1);say('阿嬤把共同密碼寄回去……');
   if(use=='none'){await send('card','共同密碼','共同密碼');gran.no();return say('沒鎖就寄，偷聽的人直接看到了。','bad')}
   if(pub=='pri'){await send('box','＊＊＊＊','打開了：共同密碼');clerk.no();return say('銀行把私鑰公開了，偷聽的人也拿到一把，什麼都能打開。私鑰絕對不能給人。','bad')}
   await send('box','＊＊＊＊','＊＊＊＊');spy.no();W.chime(5);W.emit(B,{n:70,v:5,l:1.1});W.ring(V(9.2,1.12,1.8),C3.gold,5);clerk.hop(3);gran.hop(3);say('偷聽的人拿到鎖頭也沒用，鎖頭只能鎖，不能開。只有銀行打得開！','ok');await wait(500);ok()}}}),['哪一個給別人看到也沒關係？','鎖頭可以公開，鑰匙要自己留著。','銀行發公鑰，阿嬤用它鎖起來。'],()=>{pub='pub';use='it'});
 await next('<h2>然後就能放心聊天</h2><p>雙方都有共同密碼之後，後面的內容就用它上鎖，因為這樣快得多。</p>'+learn(['加密','公鑰與私鑰','HTTPS'])+'<p class="mute" style="margin-top:10px">鎖頭的比喻有簡化。現在的 HTTPS 多半是雙方各出一半材料，各自算出同一個密碼，連鎖起來的密碼都不必寄。</p>','來一題變化題');
 /* 三、鎖箱一直來回，偷聽的人還看得到什麼 */
 clean();const I=[['你連到哪個 IP',1],['網站的網域名稱',1],['你輸入的密碼',0],['你看的頁面內容',0],['大概傳了多少資料',1]],s=new Set;
 for(let i=0;i<3;i++){const o=M3.strongbox(),c=W.arc(A,B,2.2);o.scale.setScalar(.75);W.root.add(o);W.anim.push(t=>{const k=((calm?0:t*.11)+i/3+.12)%1;o.position.copy(c.getPoint(k));o.rotation.y=calm?0:t*.6+i})}
 say('阿嬤現在用 HTTPS 了。偷聽的人還在，他還看得到什麼？');
 await task(()=>{return{h:`<h2>勾出他還看得到的</h2>${I.map(([t],i)=>`<button data-k="i${i}" aria-pressed="${s.has(i)}" style="display:block;width:100%;text-align:left;margin:8px 0">${s.has(i)?'✓ ':''}${t}</button>`).join('')}`+goBtn('檢查'),b:{...Object.fromEntries(I.map((_,i)=>['i'+i,()=>s.has(i)?s.delete(i):s.add(i)])),go:async ok=>{const i=I.findIndex(([,v],i)=>!!v!=s.has(i));if(i>=0){spy.no();return say(I[i][1]?`「${I[i][0]}」其實還看得到。`+['沒有它，路由器就不知道送去哪。','查 DNS 和剛開始連線時，網域名稱通常沒有加密。','','','內容看不懂，但大小藏不住。'][i]:`「${I[i][0]}」已經加密，他看不到。`,'bad')}bd.up(I.filter(x=>x[1]).map(x=>x[0]));W.chime(6);gran.hop(3);W.emit(E,{n:60,v:4.5,l:1});say('對。HTTPS 藏住內容，但藏不住你去了哪裡。','ok');await wait(400);ok()}}}},['信封外面的資訊還是看得到，裡面的看不到。','路由器需要的東西一定是公開的。','IP、網域名稱、資料量看得到。'],()=>{s.clear();[0,1,4].forEach(i=>s.add(i))});
 await next('<h2>還有一個漏洞</h2><p>萬一一開始發鎖頭給你的，根本<b>不是銀行</b>，而是偷聽的人呢？</p><p>下一站來解決這個問題。</p>','完成這一站');
 finish(11,'公鑰拿來鎖，私鑰拿來開。雙方先安全地約好共同密碼，之後內容就算被攔到也看不懂。',['加密','公鑰與私鑰','HTTPS']);
}
