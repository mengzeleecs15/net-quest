"use strict";
/* ---------- 第 6 站：TCP（平面備用版） ---------- */
async function level6flat(){
 const A=[80,190],B=[540,190],base=()=>{stage.innerHTML=line('M80 190H540')+house(80,190,'阿嬤')+srv(540,190,'照片網站')};
 base();say('<b>阿嬤：</b>「照片傳到一半就壞掉，下面都是灰色的！」');
 await next('<h2>路上會掉東西</h2><p>網路不保證每一包都送到。線路太擠或訊號不好時，封包就會消失，而且沒有人會通知你。</p><p>所以需要兩邊講好一套辦法。第一步是確認彼此都聽得到。</p>','先打招呼');
 const M=[['syn','聽得到嗎？'],['synack','聽得到，你聽得到我嗎？'],['ack','我也聽得到'],['data','照片來了']];let s=0;const log=[];
 await task(()=>{base();log.forEach((t,i)=>stage.insertAdjacentHTML('beforeend',left(i==1?250:130,40+i*34,`${i==1?'網站':'阿嬤'}：${t}`)));return{h:`<h2>下一句該說什麼？</h2><p>目標：在傳照片之前，<b>雙方</b>都確定自己說的話對方聽得到。</p>${['data','ack','syn','synack'].map(k=>`<button data-k="go${k}" style="display:block;width:100%;text-align:left;margin:8px 0">${k=='synack'?'網站':'阿嬤'}：${M.find(m=>m[0]==k)[1]}</button>`).join('')}`,
  b:Object.fromEntries(M.map(([k,t],i)=>['go'+k,async(ok,draw)=>{if(i<s)return say('這句說過了。','bad');if(i>s)return say(['還沒有人開口，先由阿嬤問第一句。','網站還沒回答，阿嬤不知道對方有沒有聽到。','網站還不確定自己的聲音有沒有傳到，阿嬤要再回一句。'][s],'bad');
   await land(i==1?[B,A]:[A,B],tag(['SYN','SYN-ACK','ACK','照片'][i]),700);log.push(t);s++;if(s==4){say('三句話之後才開始傳，雙方都確認過了。','ok');draw();ok()}else{draw();say(`${['SYN','SYN-ACK','ACK'][i]}：「${t}」`)}}]))}},['像打電話：先問「喂，聽得到嗎？」','對方回答後，你也要讓對方知道你聽到了。','順序是：聽得到嗎、聽得到你呢、我也聽得到、照片來了。']);
 await next('<h2>三次來回</h2>'+learn(['TCP','三向交握']),'開始傳照片');

 const pick=new Set;const base2=got=>{base();for(let i=1;i<=5;i++)stage.insertAdjacentHTML('beforeend',`<g transform="translate(${360+(i-1)*48} 70)"><rect x="-20" y="-20" width="40" height="40" fill="${got.includes(i)?'var(--pkt)':'none'}" stroke="var(--ink)" stroke-width="2.5" ${got.includes(i)?'':'stroke-dasharray="5 4"'}/><text y="7" text-anchor="middle" font-size="20">${i}</text></g>`)};
 base2([]);await busy(async()=>{say('五包一起出發……');await Promise.all([1,2,3,4,5].map(async i=>{await wait(1+i*260);await(i==3?lose([A,[300,190]],tag(i)):land([A,B],tag(i),900))}));base2([1,2,4,5]);await land([B,A],tag('還缺 3'),900)});
 say('網站回報：「1、2 收到了，<b>接下來要 3</b>。後面的 4、5 我先留著。」');
 await task(()=>{base2([1,2,4,5]);return{h:`<h2>要重寄哪幾包？</h2><div class="seg">${[1,2,3,4,5].map(i=>`<button data-k="p${i}" aria-pressed="${pick.has(i)}">${i}</button>`).join('')}</div>`+goBtn('重寄','go',!pick.size),b:{...Object.fromEntries([1,2,3,4,5].map(i=>['p'+i,()=>pick.has(i)?pick.delete(i):pick.add(i)])),
  go:async(ok,draw)=>{const l=[...pick].sort();await Promise.all(l.map(async(i,n)=>{await wait(1+n*250);await land([A,B],tag(i),800)}));if(!pick.has(3))return say('網站：「這些我都有了，我缺的是 3！」','bad');if(l.length>1)return say(`這次多寄了 ${l.filter(i=>i!=3).join('、')}，網站早就有了，重複的只能丟掉。線路已經很擠，再試一次，只寄缺的那包。`,'bad');base2([1,2,3,4,5]);say('補齊了，照片完整！','ok');ok()}}}},['看右上角哪一格是空的。','只需要重寄缺的那一包。'],()=>{pick.clear();pick.add(3)});
 base();stage.insertAdjacentHTML('beforeend',txt(310,80,'第 6 包送出後，過了很久……')+txt(310,250,'？','font-weight="900" style="font-size:44px"'));
 await quiz('完全沒有回音','阿嬤寄出第 6 包，一直沒收到「收到了」。可能是第 6 包掉了，也可能是<b>回覆</b>掉了。阿嬤分不出來，該怎麼做？',[['當作已經送到',false,'萬一是第 6 包掉了，照片就會缺一塊。'],['從第 1 包全部重來',false,'前面的都確認過了，不用重寄。'],['等一段時間，沒回音就重寄第 6 包',true,'對。就算對方其實收過了，看到編號重複也會丟掉多的那份，不會出錯。']],['想想兩種可能性，哪個做法在兩種情況都不會出錯？']);
 await next('<h2>TCP 可靠的祕密</h2>'+learn(['序號','確認與重傳']),'來一題變化題');

 let w=1;say('照片有 8 包。如果每送一包就等一次回覆，太慢了。但這條線同時最多只塞得下 4 包。');
 await task(()=>{base();return{h:`<h2>一次送幾包再等回覆？</h2>${seg('w',[1,2,4,8].map(i=>[i,i+' 包']),w)}<p>目標：2 趟來回內送完，而且不掉包。</p>`+goBtn('開始傳'),b:{...Object.fromEntries([1,2,4,8].map(i=>['w:'+i,()=>w=i])),
  go:async ok=>{const n=Math.ceil(8/w);for(let k=0;k<n;k++){say(`第 ${k+1} 趟`);await Promise.all([...Array(w).keys()].map(async i=>{await wait(1+i*90);await(i>3?lose([A,[250+i*10,190]],tag(k*w+i+1),350):land([A,B],tag(k*w+i+1),450))}));await land([B,A],tag('收到'),n>3?200:400)}
   if(w>4)return say('一口氣塞 8 包，線路爆了，掉了 4 包，還得重寄。','bad');if(n>2)return say(`沒掉包，但來回了 ${n} 趟，大部分時間都在等。`,'bad');say('一次 4 包，2 趟就送完，剛好把線路用滿。','ok');ok()}}}},['試試不同的數量，看趟數和掉包。','線路一次最多容納 4 包。'],()=>w=4);
 await next('<h2>TCP 會自己試探</h2><p>真實世界沒有人告訴你線路塞得下幾包。TCP 會先送少一點，順利就慢慢加，一掉包就趕快減。所以下載速度常常是慢慢爬上去的。</p>'+learn(['壅塞控制']),'完成這一站');
 finish(6,'TCP 先打招呼確認雙方都在，再用序號和確認找出掉包並重寄，還會看路況調整速度。',['TCP','三向交握','序號','確認與重傳','壅塞控制']);
}
