"use strict";
/* ---------- 第 5 站（平面備用版） ---------- */
const N1={n:{H:[50,180,'阿嬤家'],A:[175,180],B:[310,70],C:[310,270],D:[440,180],X:[560,180,'照片網站'],Y:[500,300,'圖書館']},l:['HA','AB','AC','BD','CD','DX','CY'],cut:null};
const N2={n:{H:[50,180,'阿嬤家'],A:[165,180],B:[290,70],C:[290,280],D:[430,70],E:[430,280],X:[560,70,'照片網站'],Y:[560,280,'學校']},l:['HA','AB','AC','BC','BD','CE','DE','DX','EY'],cut:'BD'};
const ZX='198.51.100.x',ZY='203.0.113.x';
const isR=id=>'ABCDE'.includes(id);
const isCut=(N,a,b)=>N.cut&&(N.cut==a+b||N.cut==b+a);
const nb=(N,id)=>N.l.filter(l=>l.includes(id)).map(l=>l.replace(id,'')).filter(x=>x!='H').sort();
const nm=(N,id)=>isR(id)?id:N.n[id][2];
function net(N,{sel,arrows,view,pick}={}){
 let h='';
 for(const l of N.l){const [a,b]=[N.n[l[0]],N.n[l[1]]],c=isCut(N,l[0],l[1]),x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;
  h+=`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c?'var(--c1)':'var(--ink)'}" stroke-width="4" ${c?'stroke-dasharray="6 9"':''}/>`;
  if(c)h+=`<path d="M${x-11} ${y-11}l22 22M${x+11} ${y-11}l-22 22" stroke="var(--c1)" stroke-width="6"/>`}
 if(arrows)for(const id in arrows){const a=N.n[id],b=N.n[arrows[id]],d=Math.atan2(b[1]-a[1],b[0]-a[0]);
  h+=`<g transform="translate(${a[0]} ${a[1]}) rotate(${d*180/Math.PI})"><path d="M26 0H52" stroke="var(--c2)" stroke-width="9"/><path d="M48-13L68 0L48 13Z" fill="var(--c2)"/></g>`}
 for(const id in N.n){const [x,y,t]=N.n[id];
  h+=isR(id)?`<g data-r="${id}" ${pick?`tabindex="0" role="button" aria-label="路由器 ${id}" style="cursor:pointer"`:''}><circle cx="${x}" cy="${y}" r="26" fill="${id==sel?'var(--ink)':'var(--paper)'}" stroke="var(--ink)" stroke-width="3"/>${txt(x,y+8,id,`font-weight="900" style="font-size:23px;fill:${id==sel?'#fff':'var(--ink)'};pointer-events:none"`)}</g>`:house(x,y,t)}
 if(view)h+=txt(10,350,`綠箭頭：往${view}的路標`,'style="text-anchor:start;fill:var(--c2)"');
 stage.innerHTML=h;
 if(pick)stage.querySelectorAll('[data-r]').forEach(g=>{const f=()=>{if(!sideEl.inert)pick(g.dataset.r)};g.onclick=f;g.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();f()}}})}
/* 依路由表自動送一個封包，回傳結果 */
async function ship(N,tb,goal){
 let cur='A',ttl=8;const g=add(envelope(ttl)),go=id=>move(g,N.n[id][0],N.n[id][1],430);
 at(g,N.n.H[0],N.n.H[1]);await go('A');
 for(;;){
  ttl--;g.innerHTML=envelope(ttl);beep(300+ttl*30);
  if(!ttl){await drop(g);return{r:'ttl',cur}}
  const to=tb[cur];
  if(isCut(N,cur,to)){const [a,b]=[N.n[cur],N.n[to]];await move(g,a[0]+(b[0]-a[0])*.38,a[1]+(b[1]-a[1])*.38,350);await drop(g);return{r:'cut',cur,to}}
  await go(to);cur=to;
  if(!isR(cur)){if(cur==goal){g.remove();return{r:'ok'}}await drop(g);return{r:'wrong',cur}}
 }}
const why=(N,o,g)=>o.r=='cut'?`封包卡在路由器 ${o.cur}。它的路標還指向 ${o.to}，但那條線斷了。`:o.r=='ttl'?'封包一直繞圈，信封上的數字從 8 倒數到 0，就被丟掉了。看看是哪幾個路標把它指回頭。':`封包被送到${nm(N,o.cur)}，但它要去的是${g}，所以被丟掉了。`;

async function level5flat(){
 let N=structuredClone(N1);net(N);
 say('<b>阿嬤：</b>「照片網站打不開！小美家離得近沒問題，遠的就不行。」');
 await next('<h2>有人求救</h2><p>遠方的網站不在同一條線上，中間要經過好幾台<b>路由器</b>，就是圖上的 A、B、C、D。</p><p>你來當路由器，親手送兩個封包。</p>','開始送');
 const sign={A:{X:'B',Y:'C'},B:{X:'D',Y:'A'},C:{X:'A',Y:'Y'},D:{X:'X',Y:'C'}};
 for(const [goal,ip,zone] of [['X','198.51.100.20',ZX],['Y','203.0.113.7',ZY]]){
  net(N);let cur='A',g=add(envelope());at(g,N.n.H[0],N.n.H[1]);say(`封包要去 <code>${ip}</code>。看路標，決定交給誰。`);
  await busy(()=>move(g,175,180,600));
  hints(['先看收件地址的前三段數字，再找路標上一樣的那一列。',`<code>${ip}</code> 屬於 <code>${zone}</code> 這一區。`,'照那一列寫的「交給」去按就對了。']);
  await new Promise(ok=>{
   const draw=()=>{net(N,{sel:cur});stage.append(g);const [x,y]=N.n[cur];at(g,x,y-40);
    side(`<h2>你現在是路由器 ${cur}</h2><p>收件地址 <code>${ip}</code></p><table><tr><th>要去這一區</th><th>交給</th></tr><tr><td><code>${ZX}</code></td><td>${nm(N,sign[cur].X)}</td></tr><tr><td><code>${ZY}</code></td><td>${nm(N,sign[cur].Y)}</td></tr></table><b>交給誰？</b><div class="seg">${nb(N,cur).map(i=>`<button data-k="${i}">${nm(N,i)}</button>`).join('')}</div><p class="mute">x 代表任何數字，前三段一樣就算同一區。</p>`);
    for(const i of nb(N,cur))on(i,()=>busy(async()=>{const right=sign[cur][goal]==i,from=cur;await move(g,N.n[i][0],N.n[i][1],600);
     if(!isR(i)){if(i==goal){g.remove();say(`送到${nm(N,i)}了！`,'ok');ok();return}
      await drop(g);g=add(envelope());cur='A';draw();say(`${nm(N,i)}說這不是給它的，封包被丟掉了。從路由器 A 重新送一次。`,'bad');return}
     cur=i;draw();beep(440);say(right?`交給 ${i} 了。${i} 有自己的路標，再看一次。`:`${from} 的路標不是指向 ${i}，封包繞了路。從 ${i} 繼續看路標。`,right?'':'bad')}))};
   draw()});
  await busy(()=>wait(700));
 }
 await next('<h2>你剛才做的事</h2><p>你從頭到尾都沒看整張地圖，每一站只決定「下一個交給誰」。</p>'+learn(['路由器','路由表']),'等等，出事了');

 /* 改道 */
 N.cut='AB';let tb={A:'B',B:'D',C:'A',D:'X'},sel='A',loop=false;
 say('挖土機把 A 和 B 之間的線挖斷了，照片網站又連不上。這次換你<b>改路標</b>，封包會自己照著走。');
 await new Promise(ok=>{
  const draw=()=>{net(N,{sel,arrows:tb,view:'照片網站',pick:r=>{sel=r;draw()}});
   side(`<h2>修改路標</h2><p>選一台路由器，也可以直接點地圖。</p>${seg('r',[...'ABCD'].map(i=>[i,i]),sel)}<p><b>路由器 ${sel}</b>：要去照片網站，交給</p>${seg('t',nb(N,sel).map(i=>[i,nm(N,i)+(isCut(N,sel,i)?'（斷線）':'')]),tb[sel])}<button class="go" data-k="send">送一個封包試試</button><p class="mute" style="margin-top:10px">信封上的數字是還能轉送幾次。</p>`);
   for(const i of 'ABCD')on('r:'+i,()=>{sel=i;draw()});
   for(const i of nb(N,sel))on('t:'+i,()=>{tb[sel]=i;draw()});
   on('send',()=>busy(async()=>{net(N,{arrows:tb,view:'照片網站'});say('封包出發了……');const o=await ship(N,tb,'X');draw();
    if(o.r=='ok'){say('改道成功！封包從 C 繞過去了。','ok');ok()}else{if(o.r=='ttl')loop=true;say(why(N,o,'照片網站'),'bad')}}))};
  hints(['先送一個看看它卡在哪一台，再去改那一台的路標。','A 不能再交給 B。改完 A 之後，也檢查接手的那台指向哪裡。','A 交給 C，C 交給 D。'],()=>{tb={A:'C',B:'D',C:'D',D:'X'};draw()});
  draw()});
 if(!loop){await next('<h2>一次就修好了</h2><p>你連 C 的路標都改了。那如果忘了改 C，會怎樣？</p>','看看會怎樣');
  const bad={...tb,A:'C',C:'A'};net(N,{arrows:bad,view:'照片網站'});say('C 的路標指回 A……');await busy(()=>ship(N,bad,'X'));say('封包在 A 和 C 之間繞圈，數字歸零後被丟掉。')}
 await next('<h2>兩個新名詞</h2>'+learn(['改道','TTL']),'來一題變化題');

 /* 變化題 */
 N=structuredClone(N2);sel='A';let view='X';
 const M={A:{X:'B',Y:'C'},B:{X:'D',Y:'C'},C:{X:'B',Y:'E'},D:{X:'X',Y:'E'},E:{X:'D',Y:'Y'}},rt=z=>Object.fromEntries(Object.entries(M).map(([i,r])=>[i,r[z]]));
 say('換一個大一點的網路，B 和 D 之間斷線了。要讓<b>照片網站</b>和<b>學校</b>兩邊都收得到封包。');
 await new Promise(ok=>{
  const draw=()=>{net(N,{sel,arrows:rt(view),view:nm(N,view),pick:r=>{sel=r;draw()}});
   side(`<h2>修改路標</h2>${seg('r',[...'ABCDE'].map(i=>[i,i]),sel)}<p><b>路由器 ${sel}</b></p>${['X','Y'].map(z=>`去${nm(N,z)}，交給${seg(z,nb(N,sel).map(i=>[i,nm(N,i)+(isCut(N,sel,i)?'（斷線）':'')]),M[sel][z])}`).join('')}<p style="margin:0">地圖上的箭頭顯示</p>${seg('w',[['X','往照片網站'],['Y','往學校']],view)}<button class="go" data-k="send">各送一個封包</button>`);
   for(const i of 'ABCDE')on('r:'+i,()=>{sel=i;draw()});
   for(const z of 'XY'){on('w:'+z,()=>{view=z;draw()});for(const i of nb(N,sel))on(z+':'+i,()=>{M[sel][z]=i;view=z;draw()})}
   on('send',()=>busy(async()=>{for(const z of 'XY'){view=z;net(N,{arrows:rt(z),view:nm(N,z)});say(`送往${nm(N,z)}……`);const o=await ship(N,rt(z),z);if(o.r!='ok'){draw();say(`往${nm(N,z)}：`+why(N,o,nm(N,z)),'bad');return}}
    draw();say('兩邊都送到了！','ok');ok()}))};
  hints(['學校那邊本來就通，先專心看往照片網站的箭頭。','照片網站接在 D 後面。B 到 D 斷了，還有誰可以走到 D？','去照片網站：B 交給 C，C 交給 E，E 交給 D。'],()=>{Object.assign(M,{A:{X:'B',Y:'C'},B:{X:'C',Y:'C'},C:{X:'E',Y:'E'},D:{X:'X',Y:'E'},E:{X:'D',Y:'Y'}});view='X';draw()});
  draw()});
 await next('<h2>網路為什麼不容易全倒</h2><p>只要還有一條路可走，改掉幾個路標就能繞過去。不過路標之間要互相配合，只改一台可能會讓封包繞圈。</p>','完成這一站');
 finish(5,'路由器只看收件地址，決定下一站交給誰。線路斷了就改道，繞太久的封包會被丟掉。',['路由器','路由表','改道','TTL']);
}
