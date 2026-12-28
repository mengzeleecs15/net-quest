"use strict";
/* ---------- 第 10 站：Cookie 與快取（平面備用版） ---------- */
async function level10flat(){
 const A=[90,190],B=[530,190],base=()=>{stage.innerHTML=line('M90 190H530')+house(90,190,'阿嬤')+srv(530,190,'購物網站')};
 base();say('<b>阿嬤：</b>「我每點一頁就要重新登入一次，氣死我了！」');
 await next('<h2>網站很健忘</h2><p>HTTP 的每個請求都是獨立的。對網站來說，你點的第二頁和陌生人來訪沒兩樣。</p><p>就像衣帽間，要有<b>號碼牌</b>才認得出你。</p>','設計號碼牌');
 let give='none',bring=false;
 await task(()=>{base();return{h:`<h2>登入之後</h2><b>網站要給瀏覽器什麼？</b>${seg('g',[['none','什麼都不給'],['pw','寫著密碼的紙條'],['id','隨機號碼 x7Kq']],give)}<b>瀏覽器下次來訪時</b>${seg('b',[[false,'空手去'],[true,'帶上它']],bring)}`+goBtn('登入，再點下一頁'),
  b:{'g:none':()=>give='none','g:pw':()=>give='pw','g:id':()=>give='id','b:false':()=>bring=false,'b:true':()=>bring=true,go:async ok=>{const t={none:'OK',pw:'密碼',id:'x7Kq'}[give];await land([A,B],tag('登入'),600);await land([B,A],tag(t),600);await land([A,B],tag(bring&&give!='none'?'下一頁＋'+t:'下一頁'),700);await land([B,A],tag(bring&&give!='none'?'阿嬤您好':'請登入'),600);
   if(give=='none')return say('網站：「您是哪位？請登入。」它沒給過任何可以認人的東西。','bad');if(!bring)return say('給了，但瀏覽器沒帶去，網站還是認不出來。','bad');if(give=='pw')return say('認得出來，但密碼每次都在路上跑，一被偷看就完了，還不能隨時作廢。','bad');say('認出來了！號碼本身沒有意義，只有網站知道 x7Kq 是阿嬤。','ok');ok()}}}},['網站要先給東西，瀏覽器下次也要帶著。','紙條上寫密碼很危險，換成沒意義的號碼比較好。','選隨機號碼，並且帶上它。'],()=>{give='id';bring=true});
 await next('<h2>你剛才做的事</h2>'+learn(['Cookie','登入狀態']),'網站還是有點慢');
 const F=[['網站標誌','keep','幾乎不會變'],['頁面樣式','keep','幾個月才改一次'],['帳戶餘額','ask','隨時會變'],['購物車','ask','剛剛才加了東西']],an=['ask','ask','keep','keep'];
 const st=()=>{base();stage.insertAdjacentHTML('beforeend',F.map(([t],i)=>`<g transform="translate(${100+i*140} 60)">${tag(t,an[i]=='keep'?'#dcebdf':'var(--pkt)')}</g>`).join('')+txt(310,110,'綠色：用存好的　黃色：每次重抓'))};
 say('瀏覽器可以把檔案存在電腦裡，下次不用重抓。但存錯東西，就會看到過期的內容。');
 await task(()=>{st();return{h:`<h2>哪些可以存起來？</h2>${F.map(([t,,d],i)=>`<b>${t}</b> <span class="mute">${d}</span>${seg('f'+i,[['keep','存起來用'],['ask','每次重抓']],an[i])}`).join('')}`+goBtn('再打開一次網站'),b:{...Object.fromEntries(F.flatMap((_,i)=>['keep','ask'].map(m=>[`f${i}:${m}`,()=>an[i]=m]))),
  go:async ok=>{for(let i=0;i<4;i++)if(an[i]=='ask')await land([B,A],tag(F[i][0]),500);const i=F.findIndex((f,i)=>f[1]=='ask'&&an[i]=='keep');if(i>=0)return say(`阿嬤：「我的${F[i][0]}怎麼是昨天的？」這種會變的東西不能直接用舊的。`,'bad');const j=F.findIndex((f,i)=>f[1]!=an[i]);if(j>=0)return say(`內容都對，但「${F[j][0]}」${F[j][2]}，每次重抓太浪費了。`,'bad');say('又快又正確，只重抓真的會變的東西。','ok');ok()}}}},['問自己：昨天的版本今天還能用嗎？','標誌和樣式很少變，餘額和購物車常常變。'],()=>['keep','keep','ask','ask'].forEach((v,i)=>an[i]=v));
 await next('<h2>存起來，少跑一趟</h2>'+learn(['瀏覽器快取'])+'<p class="mute" style="margin-top:10px">網頁怪怪的時候，常有人叫你「清快取」，就是為了丟掉過期的檔案。</p>','來一題變化題');
 base();say('<b>阿公：</b>「我昨天在圖書館的公用電腦買東西，今天有人用我的帳號下單！」');
 await quiz('離開公用電腦前該做什麼？','號碼牌還留在那台電腦上，下一個人打開網站，就會被認成阿公。',[['把螢幕關掉',false,'號碼牌還在，打開螢幕就能用。'],['在網站上按「登出」',true,'對。登出會讓網站把這個號碼作廢，就算有人撿到號碼牌也沒用。'],['換一個 Wi-Fi',false,'網站認的是號碼牌，不是你用哪個 Wi-Fi。']],['要怎麼讓號碼牌失效？']);
 await next('<h2>號碼牌就是鑰匙</h2><p>誰拿到你的登入 Cookie，誰就能暫時當你。所以它在路上傳送時也要保護好。</p><p>接下來進入安全線，有人正在偷聽。</p>','完成這一站');
 finish(10,'網站本身不記得你，靠 Cookie 這張號碼牌認人。不太會變的檔案存進快取，就不用重抓。',['Cookie','登入狀態','瀏覽器快取']);
}
