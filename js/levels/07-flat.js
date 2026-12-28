"use strict";
/* ---------- 第 7 站：UDP（平面備用版） ---------- */
async function level7flat(){
 const row=(t,y,c)=>left(16,y+7,t)+c.map((v,i)=>`<g transform="translate(${190+i*52} ${y})"><rect x="-22" y="-22" width="44" height="44" fill="${v==='x'?'#f2cfc4':v?'var(--pkt)':'none'}" stroke="var(--ink)" stroke-width="2.5" ${v?'':'stroke-dasharray="5 4"'}/><text y="7" text-anchor="middle" font-size="20">${v==='x'?'✕':v||''}</text></g>`).join('');
 let call='TCP',file='UDP',c=Array(8).fill(0),f=Array(8).fill(0),note='';
 const show=()=>{stage.innerHTML=row('視訊通話',110,c)+row('下載檔案',240,f)+txt(310,40,'兩邊都會在第 4 包遇到掉包')+(note?txt(310,175,note,'style="fill:var(--c1)" font-weight="700"'):'')};
 show();say('<b>小美：</b>「視訊一直卡住！」<b>阿公：</b>「我下載的檔案打不開！」');
 await next('<h2>重寄不一定是好事</h2><p>上一站的 TCP 會停下來補齊遺失的封包。另一種叫 <b>UDP</b>：寄出去就不管了，不等回覆，也不重寄。</p><p>有人把兩個服務的設定弄錯了。</p>','去看看');
 await task(()=>{show();return{h:`<h2>各用哪一種？</h2><b>視訊通話</b>${seg('c',[['TCP','TCP：掉了就補'],['UDP','UDP：掉了就算了']],call)}<b>下載檔案</b>${seg('f',[['TCP','TCP：掉了就補'],['UDP','UDP：掉了就算了']],file)}`+goBtn('執行看看'),b:{'c:TCP':()=>call='TCP','c:UDP':()=>call='UDP','f:TCP':()=>file='TCP','f:UDP':()=>file='UDP',
  go:async(ok)=>{c.fill(0);f.fill(0);const run=async(a,m,live)=>{for(let i=0;i<8;i++){await wait(300);if(i==3){if(m=='UDP'){a[i]='x';show();continue}if(live)note='畫面凍結，等第 4 包重寄……';show();await wait(1500);if(live)note=''}a[i]=i+1;show()}};
   await Promise.all([run(c,call,true),run(f,file)]);const e=[];if(call=='TCP')e.push('視訊凍結了一下，之後的對話全都慢半拍');if(file=='UDP')e.push('檔案缺了第 4 塊，打不開');if(e.length)return say(e.join('。')+'。','bad');say('視訊只閃了一下就繼續，檔案完整無缺。兩個都對了！','ok');ok()}}}},['視訊裡一秒前的畫面，補回來還有用嗎？','檔案少一塊就壞了，視訊少一格還能看。','視訊用 UDP，檔案用 TCP。'],()=>{call='UDP';file='TCP'});
 await next('<h2>你剛才做的取捨</h2>'+learn(['UDP','延遲']),'再分幾個');
 const Q=[['網路轉帳','TCP','金額和帳號一個字都不能少，慢一點沒關係。'],['語音通話','UDP','晚到的聲音沒有用，寧可少一小段。'],['傳文字訊息','TCP','少一段字，意思可能就變了。'],['直播打鬥遊戲的角色位置','UDP','下一個位置馬上就來，舊的不用補。']],an={};
 stage.innerHTML=line('M60 180H560','stroke-width="6"')+left(40,140,'要準（TCP）')+txt(530,140,'要快（UDP）')+txt(310,230,'每個服務該站在哪一邊？');say('幫四個服務選傳輸方式。問自己：晚到的資料還有用嗎？');
 await task(()=>({h:`<h2>四個服務</h2>${Q.map(([t],i)=>`<b>${t}</b>${seg('q'+i,[['TCP','TCP'],['UDP','UDP']],an[i])}`).join('')}`+goBtn('檢查','go',Object.keys(an).length<4),b:{...Object.fromEntries(Q.flatMap((_,i)=>['TCP','UDP'].map(m=>[`q${i}:${m}`,()=>an[i]=m]))),go:async ok=>{const i=Q.findIndex((q,i)=>an[i]!=q[1]);if(i>=0)return say(`再想想「${Q[i][0]}」：${Q[i][2]}`,'bad');say('全部正確！','ok');ok()}}}),['晚到的資料還有用，就選 TCP。','講話和動作都是即時的，過了就沒用。','轉帳 TCP、語音 UDP、文字 TCP、遊戲位置 UDP。'],()=>Q.forEach((q,i)=>an[i]=q[1]));
 await next('<h2>想清楚了嗎？</h2><p>最後一題比較難，同一個遊戲裡有兩種資料。</p>','來一題變化題');
 stage.innerHTML=`<g transform="translate(310 110)">${tag('角色走到 (31, 8)')}</g><g transform="translate(310 210)">${tag('小美買下寶劍')}</g>`+txt(310,290,'兩包都掉了');say('遊戲用 UDP 傳資料，剛好掉了兩包。');
 await quiz('遊戲該補哪一包？','UDP 不會幫你重寄，但遊戲程式可以自己決定要不要補。',[['兩包都不補，UDP 就是不管',false,'那小美付了錢卻沒拿到劍。'],['只補「買下寶劍」',true,'對。位置馬上會有新的，買東西只發生一次，不能掉。'],['兩包都補',false,'補一個舊位置，角色反而會往回跳。']],['哪一包過一秒之後還有意義？']);
 await next('<h2>不是二選一</h2><p>UDP 把決定權交給程式，要補什麼、怎麼補都自己安排。新版的網頁協定 HTTP/3 就是在 UDP 上面，自己做出可靠傳輸。</p>','完成這一站');
 finish(7,'資料要完整就用 TCP，晚到就沒用的就用 UDP。',['UDP','延遲']);
}
