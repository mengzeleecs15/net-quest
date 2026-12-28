"use strict";
/* ---------- 第 11 站：加密（平面備用版） ---------- */
async function level11flat(){
 const A=[80,220],E=[310,220],B=[540,220],base=(see='')=>{stage.innerHTML=line('M80 220H540')+house(80,220,'阿嬤')+srv(540,220,'銀行網站')+`<path d="M280 190L292 166H328L340 190Z" fill="var(--ink)"/><circle cx="310" cy="220" r="28" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/><circle cx="300" cy="216" r="4"/><circle cx="320" cy="216" r="4"/>`+txt(310,275,'偷聽的人')+(see?txt(310,70,'偷聽的人看到：')+`<g transform="translate(310 110)">${tag(see,'#f2cfc4')}</g>`:'')};
 base();say('<b>阿嬤：</b>「我在咖啡店用 Wi-Fi 登入銀行，結果密碼好像被看光了！」');
 await next('<h2>封包像明信片</h2><p>封包會經過很多人的設備。如果內容直接寫在上面，經手的人都能看。</p><p>你的任務是讓密碼 <b>cat123</b> 送到銀行，但偷聽的人看不懂。</p>','試試看');
 let lock='no',key='no';
 await task(()=>{base();return{h:`<h2>怎麼寄？</h2><b>內容</b>${seg('l',[['no','直接寫'],['yes','用鑰匙上鎖']],lock)}<b>鑰匙</b>${seg('k',[['no','不寄'],['yes','另外寄過去']],key)}`+goBtn('寄出去'),b:{'l:no':()=>lock='no','l:yes':()=>lock='yes','k:no':()=>key='no','k:yes':()=>key='yes',
  go:async ok=>{if(lock=='no'){await land([A,E,B],tag('cat123'),700);base('cat123');return say('銀行收到了，偷聽的人也看得一清二楚。','bad')}if(key=='no'){await land([A,E,B],tag('#9!x@Q'),700);base('#9!x@Q');return say('偷聽的人看不懂，可是<b>銀行也打不開</b>，因為它沒有鑰匙。那把鑰匙也寄過去呢？','bad')}
   await land([A,E,B],tag('鑰匙'),700);await land([A,E,B],tag('#9!x@Q'),700);base('鑰匙，然後 cat123');say('銀行打開了。但鑰匙也經過偷聽的人，他抄了一把！看來上鎖還不夠，<b>怎麼給鑰匙</b>才是難題。','ok');ok()}}}},['三種組合都試試看。','先上鎖，再想辦法讓銀行打得開。','上鎖，並且把鑰匙另外寄過去，看看會怎樣。'],()=>{lock='yes';key='yes'});
 await next('<h2>一個聰明的辦法</h2><p>想像銀行做了很多<b>打開的鎖頭</b>，免費發給大家。任何人都能用它鎖上箱子，但<b>只有銀行有鑰匙</b>能打開。</p><p>鎖頭叫公鑰，鑰匙叫私鑰。</p>','用用看');
 let pub='pri',use='none';
 await task(()=>{base();return{h:`<h2>安全地約好共同密碼</h2><b>銀行公開發送</b>${seg('p',[['pri','私鑰（鑰匙）'],['pub','公鑰（鎖頭）']],pub)}<b>阿嬤寄「共同密碼」時</b>${seg('u',[['none','直接寄'],['it','用收到的東西鎖起來']],use)}`+goBtn('開始交換'),b:{'p:pri':()=>pub='pri','p:pub':()=>pub='pub','u:none':()=>use='none','u:it':()=>use='it',
  go:async ok=>{await land([B,E,A],tag(pub=='pub'?'鎖頭':'鑰匙'),700);await land([A,E,B],tag(use=='it'?'＊＊＊＊':'共同密碼'),700);if(use=='none'){base('共同密碼');return say('沒鎖就寄，偷聽的人直接看到了。','bad')}if(pub=='pri'){base('共同密碼');return say('銀行把私鑰公開了，偷聽的人也拿到一把，什麼都能打開。私鑰絕對不能給人。','bad')}
   base('鎖頭、＊＊＊＊');say('偷聽的人拿到鎖頭也沒用，鎖頭只能鎖，不能開。只有銀行打得開！','ok');ok()}}}},['哪一個給別人看到也沒關係？','鎖頭可以公開，鑰匙要自己留著。','銀行發公鑰，阿嬤用它鎖起來。'],()=>{pub='pub';use='it'});
 await next('<h2>然後就能放心聊天</h2><p>雙方都有共同密碼之後，後面的內容就用它上鎖，因為這樣快得多。</p>'+learn(['加密','公鑰與私鑰','HTTPS'])+'<p class="mute" style="margin-top:10px">鎖頭的比喻有簡化。現在的 HTTPS 多半是雙方各出一半材料，各自算出同一個密碼，連鎖起來的密碼都不必寄。</p>','來一題變化題');
 const I=[['你連到哪個 IP',1],['網站的網域名稱',1],['你輸入的密碼',0],['你看的頁面內容',0],['大概傳了多少資料',1]],s=new Set;base();say('阿嬤現在用 HTTPS 了。偷聽的人還在，他還看得到什麼？');
 await task(()=>({h:`<h2>勾出他還看得到的</h2>${I.map(([t],i)=>`<button data-k="i${i}" aria-pressed="${s.has(i)}" style="display:block;width:100%;text-align:left;margin:8px 0">${s.has(i)?'✓ ':''}${t}</button>`).join('')}`+goBtn('檢查'),b:{...Object.fromEntries(I.map((_,i)=>['i'+i,()=>s.has(i)?s.delete(i):s.add(i)])),go:async ok=>{const i=I.findIndex(([,v],i)=>!!v!=s.has(i));if(i>=0)return say(I[i][1]?`「${I[i][0]}」其實還看得到。`+['沒有它，路由器就不知道送去哪。','查 DNS 和剛開始連線時，網域名稱通常沒有加密。','','','內容看不懂，但大小藏不住。'][i]:`「${I[i][0]}」已經加密，他看不到。`,'bad');say('對。HTTPS 藏住內容，但藏不住你去了哪裡。','ok');ok()}}}),['信封外面的資訊還是看得到，裡面的看不到。','路由器需要的東西一定是公開的。','IP、網域名稱、資料量看得到。'],()=>{s.clear();[0,1,4].forEach(i=>s.add(i))});
 await next('<h2>還有一個漏洞</h2><p>萬一一開始發鎖頭給你的，根本<b>不是銀行</b>，而是偷聽的人呢？</p><p>下一站來解決這個問題。</p>','完成這一站');
 finish(11,'公鑰拿來鎖，私鑰拿來開。雙方先安全地約好共同密碼，之後內容就算被攔到也看不懂。',['加密','公鑰與私鑰','HTTPS']);
}
