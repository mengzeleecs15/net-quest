"use strict";
/* ---------- 第 8 站：DNS（平面備用版） ---------- */
async function level8flat(){
 const ME=[80,190],RS=[260,190],SV={root:[510,60,'根伺服器'],tld:[510,170,'.example'],auth:[510,280,'photo.example']};
 const base=()=>{stage.innerHTML=line('M80 190H260')+Object.values(SV).map(([x,y])=>line(`M260 190L${x} ${y}`,'stroke-dasharray="4 8"')).join('')+house(80,190,'阿嬤')+srv(260,190,'查號台','var(--pkt)')+Object.values(SV).map(([x,y,t])=>srv(x,y,'')+left(x-60,y+50,t)).join('')};
 base();say('<b>阿嬤：</b>「我記得網址是 www.photo.example，可是電腦說它要的是數字！」');
 await next('<h2>名字給人看，數字給機器用</h2><p>封包上只能寫 IP。所以打開網頁前，要先把網址換成 IP，像打電話前先查號碼。</p><p>沒有一台機器記得全世界的網址，得一層一層問。</p>','我來當查號台');
 let k=0;const O=['root','tld','auth'],R=['我不知道答案，但 .example 歸這台管，去問它。','我只知道 photo.example 歸這台管，去問它。','www.photo.example 就是 198.51.100.20！'];
 await task(()=>{base();return{h:`<h2>www.photo.example 在哪？</h2><p>你現在只知道：<b>${['根伺服器在哪裡','根伺服器、.example 在哪裡','三台都知道在哪裡了'][k]}</b></p><p>接下來問誰？</p>${O.map(o=>`<button data-k="go${o}" style="display:block;width:100%;text-align:left;margin:8px 0">${{auth:'photo.example 的伺服器',tld:'管 .example 的伺服器',root:'根伺服器'}[o]}</button>`).reverse().join('')}`,
  b:Object.fromEntries(O.map((o,i)=>['go'+o,async(ok,draw)=>{if(i>k)return say('你還不知道這台的地址，要有人告訴你才行。','bad');const p=SV[o].slice(0,2);await land([RS,p],tag('www 在哪？'));await land([p,RS],tag(i==2?'198.51.100.20':'去問下一台'));if(i<k)return say('它的回答和剛才一樣，換問它介紹的那台吧。','bad');k++;if(k==3){await land([RS,ME],tag('198.51.100.20'));say('查到了！阿嬤的電腦拿到 IP，可以開始連線了。','ok');ok()}else{draw();say(`<b>${SV[o][2]}：</b>「${R[i]}」`)}}]))}},['一開始你只認得一台，從它開始。','每一台都會介紹你去問更清楚的那台。','順序：根伺服器、.example、photo.example。']);
 await next('<h2>網址要從右邊讀</h2><p>先找 .example，再找 photo，最後找 www，範圍愈來愈小，像地址先看縣市再看街道。</p>'+learn(['DNS','網域階層']),'每次都要問三台嗎？');

 const Q=[[10,'photo','cache'],[45,'photo','cache'],[50,'music','ask'],[75,'photo','ask']];let r=0;
 say('第 0 秒時，你把答案抄在紙條上：photo.example 是 198.51.100.20，<b>有效 60 秒</b>。');
 await task(()=>{base();const [t,n]=Q[r];stage.insertAdjacentHTML('beforeend',`<g transform="translate(150 60)">${tag('第 '+t+' 秒')}</g>`+txt(150,110,`有人問 ${n}.example`));return{h:`<h2>第 ${r+1} 題，共 4 題</h2><p>現在是第 <b>${t}</b> 秒，有人要查 <b>${n}.example</b>。</p><table><tr><th>紙條</th><th>答案</th><th>有效到</th></tr><tr><td>photo.example</td><td>198.51.100.20</td><td>第 60 秒</td></tr></table><div class="seg"><button data-k="gocache">用紙條回答</button><button data-k="goask">重新去問</button></div>`,
  b:Object.fromEntries(['cache','ask'].map(a=>['go'+a,async(ok,draw)=>{const w=Q[r][2];if(a!=w)return say(w=='cache'?'紙條還有效，直接回答就好，不用再跑一趟。':n=='music'?'紙條上沒有 music.example，不能亂答。':'紙條第 60 秒就過期了，對方可能已經搬家。','bad');if(a=='cache')await land([RS,ME],envelope(),350);else for(const o of O){await land([RS,SV[o].slice(0,2)],envelope(),260);await land([SV[o].slice(0,2),RS],envelope(),260)}if(++r==4){say('用紙條一下就好，重問要跑三趟。感覺得到差別吧？','ok');ok()}else{draw();say(a=='cache'?'瞬間回答完畢。':'重新問了三台，花了比較久。')}}]))}},['先看名字對不對，再看時間過了沒。','第 60 秒之後的紙條不能用。','紙條、紙條、重問、重問。']);
 await next('<h2>記住答案，省下很多時間</h2>'+learn(['DNS 快取'])+'<p class="mute" style="margin-top:10px">這個有效時間也叫 TTL，和第 5 站封包上的 TTL 名字一樣，但這裡算的是秒數。</p>','來一題變化題');
 base();say('照片網站<b>後天要搬家</b>，會換新的 IP。現在紙條的有效時間是 1 天。');
 await quiz('怎麼搬才不會有人走錯？','搬家後，拿著舊紙條的人會跑去舊地址，最久會錯一整天。',[['搬完之後，再把有效時間改成 5 分鐘',false,'太晚了。大家手上的舊紙條還是寫著 1 天。'],['現在就把有效時間改成 5 分鐘，後天再搬',true,'對。到後天，舊的 1 天紙條都過期了，大家手上只剩 5 分鐘的，很快就會查到新地址。'],['把有效時間改成 1 年，讓大家記牢一點',false,'那會有人整整一年都走錯。']],['紙條寫好之後就不能遠端修改，只能等它過期。']);
 await next('<h2>「我這邊可以，你那邊不行」</h2><p>網站剛搬家時，有人連得到、有人連不到，常常就是因為各自手上的紙條新舊不同。</p>','完成這一站');
 finish(8,'DNS 把網址換成 IP：從根開始一層一層問，問到後記一段時間，過期再重問。',['DNS','網域階層','DNS 快取']);
}
