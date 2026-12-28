"use strict";
/* ---------- 起點（平面備用版：裝置不支援 WebGL 時使用） ---------- */
async function level0flat(){
 const two=(a,b,wire)=>{stage.innerHTML=(wire?line('M100 190H520'):'')+srv(100,190,a)+srv(520,190,b)};
 two('甲電腦','乙電腦');say('先回到 <b>1960 年代</b>。那時候一台電腦可以塞滿整個房間，而且彼此完全不相連。');
 await next('<h2>沒有網路的世界</h2><p>電腦又大又貴，只有少數大學和機構才有。每一台都是一座孤島，資料出不去，也進不來。</p><p>你是那時候的研究員，需要把甲電腦的資料交給乙電腦。</p>','去搬資料');
 let walked=false;
 await task(()=>{two('甲電腦','乙電腦',walked);return{h:`<h2>把資料送過去</h2><p>${walked?'線接好了，再送一次比比看。':'現在只有一個辦法：把資料存進磁帶，抱著走過去。'}</p>`+(walked?goBtn('用線路傳','go2'):goBtn('抱著磁帶走過去')),
  b:{go:async(ok,draw)=>{say('走啊走……');await lose([[100,110],[520,110]],'<circle cy="-20" r="11" fill="var(--ink)"/><path d="M0-9V18M0 18L-10 36M0 18L10 36" stroke="var(--ink)" stroke-width="5"/><circle cx="17" cy="4" r="12" fill="var(--pkt)" stroke="var(--ink)" stroke-width="3"/>',3200);walked=true;draw();say('送到了，但每送一次都要走一趟。如果乙電腦在另一座城市呢？')},
  go2:async ok=>{await land([[100,190],[520,190]],envelope(),450);say('一下就到了，人也不用動。這就是最原始的念頭：<b>把電腦連起來</b>。','ok');ok()}}}},['先走一趟，感受一下有多慢。']);
 await next('<h2>為什麼要連起來</h2><p>不只是為了快。電腦太貴，不可能人人一台。連起來之後，就能<b>遠端借用別處的電腦</b>，共享資料和程式。這正是早期網路最主要的動機之一。</p>','那就全部連起來');

 const P={甲:[170,70],乙:[450,70],丙:[170,270],丁:[450,270]},L=new Set;let s=null;const key=(a,b)=>[a,b].sort().join('');
 say('現在有四台電腦，每一台都想跟其他三台互傳。');
 await task(draw=>{const pick=c=>{if(!s)s=c;else{if(s!=c){const k=key(s,c);L.has(k)?L.delete(k):L.add(k)}s=null}};
  stage.innerHTML=[...L].map(k=>line(`M${P[k[0]]}L${P[k[1]]}`)).join('')+Object.keys(P).map(c=>`<g data-c="${c}" style="cursor:pointer">${srv(...P[c],c,s==c?'var(--pkt)':'var(--paper)')}</g>`).join('');
  stage.querySelectorAll('[data-c]').forEach(g=>g.onclick=()=>{if(!sideEl.inert){pick(g.dataset.c);draw()}});
  return{h:`<h2>兩台兩台接線</h2><p>點一台，再點另一台，就會拉一條線。點地圖或按鈕都可以。</p><div class="seg">${Object.keys(P).map(c=>`<button data-k="c${c}" aria-pressed="${s==c}">${c}</button>`).join('')}</div><p>已經拉了 <b>${L.size}</b> 條線</p>`+goBtn('檢查是不是都通了'),
  b:{...Object.fromEntries(Object.keys(P).map(c=>['c'+c,()=>pick(c)])),go:async ok=>{const c=Object.keys(P);for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(!L.has(key(c[i],c[j])))return say(`${c[i]}和${c[j]}之間還沒有線。`,'bad');say('都通了！四台電腦用了 <b>6 條線</b>。','ok');ok()}}}},
  ['每一台都要接到另外三台。','別忘了兩條斜的：甲和丁、乙和丙。','一共 6 條。'],()=>{['甲乙','甲丙','甲丁','乙丙','乙丁','丙丁'].forEach(k=>L.add(key(...k)));s=null});
 await next('<h2>這樣下去不行</h2><table><tr><th>電腦</th><th>需要的線</th></tr><tr><td>4 台</td><td>6 條</td></tr><tr><td>10 台</td><td>45 條</td></tr><tr><td>100 台</td><td>4,950 條</td></tr></table><p>每兩台都拉一條線，數量會爆炸。得讓大家<b>共用線路</b>。</p>','想個省線的接法');

 let shape='full';const R=[...Array(6).keys()].map(i=>[310+190*Math.cos(i*Math.PI/3),175+135*Math.sin(i*Math.PI/3)]);
 const E={full:[],star:[],mesh:[]};for(let i=0;i<6;i++){E.star.push([i,6]);E.mesh.push([i,(i+1)%6]);if(i<3)E.mesh.push([i,i+3]);for(let j=i+1;j<6;j++)E.full.push([i,j])}
 const pts=[...R,[310,175]],cnt={full:15,star:6,mesh:9};
 const drawShape=broken=>{stage.innerHTML=E[shape].map(([a,b])=>line(`M${pts[a]}L${pts[b]}`,broken&&shape!='star'&&a==0&&b==3?'style="stroke:var(--c1)" stroke-dasharray="6 9"':'')).join('')+(shape=='star'?`<circle cx="310" cy="175" r="24" fill="${broken?'var(--c1)':'var(--ink)'}"/>`:'')+R.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="24" fill="${i==0||i==3?'var(--pkt)':'var(--paper)'}" stroke="var(--ink)" stroke-width="3"/>`).join('')};
 say('六台電腦。目標：<b>不超過 10 條線</b>，而且弄壞一個地方之後，兩台黃色的電腦還能互通。');
 await task(()=>{drawShape();return{h:`<h2>選一種接法</h2>${seg('s',[['full','兩兩相連'],['star','都接到中間'],['mesh','接成網狀']],shape)}<p>用了 <b>${cnt[shape]}</b> 條線</p>`+goBtn('弄壞最要命的地方試試'),
  b:{'s:full':()=>shape='full','s:star':()=>shape='star','s:mesh':()=>shape='mesh',go:async ok=>{drawShape(true);
   if(shape=='star'){await lose([R[0],[350,175]]);return say('線很省，但中間那台一壞，<b>所有人</b>都斷線。','bad')}
   await land([R[0],R[5],...(shape=='mesh'?[R[4]]:[]),R[3]]);
   if(shape=='full')return say('繞路成功，可是用了 15 條線，超過預算了。','bad');
   say('直達的線斷了，封包就繞路過去。線不多，又不怕單點故障。','ok');ok()}}}},['三種都試試看，注意線的數量和弄壞後的結果。','「兩兩相連」太花線，「都接到中間」太脆弱。','選「接成網狀」。'],()=>shape='mesh');
 await next('<h2>「網」路就是這樣來的</h2><p>線路接成網，電腦幫彼此轉送。1960 年代，保羅・巴蘭（Paul Baran）和唐納德・戴維斯（Donald Davies）各自想到再加一招：把資料<b>切成小塊</b>，輪流走共用的線路。</p><p>這一招你在第 1 站就會親手做到。</p>','1969 年，真的接起來了');

 let typed='';const W='LOGIN';const st4=()=>{two('加州大學 UCLA','史丹佛 SRI',true);stage.insertAdjacentHTML('beforeend',txt(310,60,'1969 年 10 月 29 日')+txt(520,130,typed?`收到 ${typed}`:'等待中','font-weight="700"'))};
 say('ARPANET 的第一則訊息要從 UCLA 送到約 500 公里外的 SRI。你要遠端登入，請輸入 <b>LOGIN</b>。');
 await task(()=>{st4();return{h:`<h2>一個字母一個字母送</h2><p>接下來要送：<b>${W[typed.length]}</b></p><div class="seg">${[...W].map(c=>`<button data-k="go${c}">${c}</button>`).join('')}</div>`,
  b:Object.fromEntries([...W].map(c=>['go'+c,async(ok,draw)=>{if(c!=W[typed.length])return say(`要照順序，現在該送 ${W[typed.length]}。`,'bad');
   await land([[100,190],[520,190]],tag(c),700);
   if(c=='G'){stage.insertAdjacentHTML('beforeend',`<path d="M494 158l52 60M546 158l-52 60" stroke="var(--c1)" stroke-width="8"/>`);say('對方的電腦<b>當機了</b>！所以史上第一則網路訊息其實只有「LO」。真的發生過這件事，大約一小時後才修好。','ok');ok();return}
   typed+=c;draw();say(`對方說：「收到 ${c} 了！」`)}]))}},['照 L、O、G、I、N 的順序按。']);
 await next('<h2>從四台開始</h2><p>1969 年底，ARPANET 接起了四個地點。後來世界各地也蓋起自己的網路，有的走電話線，有的走無線電，有的走衛星。</p><p>新的麻煩來了：每個網路的規則都不一樣。</p>','讓網路和網路互通');

 let rule='own';const nets=[['電話線網路',110,90],['無線電網路',510,90],['衛星網路',310,270]];
 say('三個網路各說各話。怎麼讓它們互通，而且以後有第 10 個、第 100 個網路加入也不怕？');
 await task(()=>{stage.innerHTML=line('M110 90L510 90L310 270Z',rule=='own'?'stroke-dasharray="4 10"':'')+nets.map(([t,x,y])=>`<ellipse cx="${x}" cy="${y}" rx="96" ry="44" fill="${rule=='one'?'#dcebdf':'var(--paper)'}" stroke="var(--ink)" stroke-width="3"/>${txt(x,y+7,t)}`).join('');
  return{h:`<h2>選一個辦法</h2>${seg('r',[['own','各用各的規則'],['pair','每兩個網路做一台翻譯機'],['one','大家遵守同一套規則']],rule)}`+goBtn('傳傳看'),b:{'r:own':()=>rule='own','r:pair':()=>rule='pair','r:one':()=>rule='one',
  go:async ok=>{if(rule=='own'){await lose([[110,90],[400,90]]);return say('無線電網路看不懂電話線網路的格式，丟掉了。','bad')}
   await land([[110,90],[510,90],[310,270]]);if(rule=='pair')return say('三個網路要 3 台翻譯機，還行。但 10 個網路就要 45 台，又爆炸了。','bad');
   say('每個網路只要學會一套共同規則，就能和所有人互通。','ok');ok()}}}},['想想剛才兩兩拉線的問題，翻譯機也會遇到。','讓每個網路只需要學一種東西。','選「大家遵守同一套規則」。'],()=>rule='one');
 await next('<h2>網際網路誕生</h2><p>這套共同規則叫做 <b>TCP/IP</b>。1983 年 1 月 1 日，ARPANET 全面改用它。網路和網路連在一起，就叫<b>網際網路</b>（Internet）。</p><p>到了 1989 年，提姆・柏內茲－李（Tim Berners-Lee）提出用連結把文件串起來的構想，也就是<b>全球資訊網</b>（Web）。你每天看的網頁就是它。</p>','最後確認一下');
 stage.innerHTML=line('M60 270H560','style="stroke-width:26"')+txt(310,277,'網際網路（道路）','style="fill:#fff"')+[['網頁',130],['電子郵件',310],['視訊通話',490]].map(([t,x])=>`<g transform="translate(${x} 190)">${tag(t)}</g>`+line(`M${x} 209V256`)).join('');
 say('道路和路上跑的車，是兩回事。');
 await quiz('網際網路和網頁，是同一件事嗎？','看看左邊的圖，選出正確的說法。',[['是，兩個名字指同一個東西',false,'寄電子郵件、視訊通話也會用到網際網路，但它們不是網頁。'],['網際網路是道路，網頁只是上面跑的一種服務',true,'對。道路先有，網頁是後來才開上去的車。'],['網頁先出現，才有網際網路',false,'順序反了。ARPANET 在 1969 年就有了，網頁要到 1989 年才提出。']]);
 await next('<h2>回到小鎮</h2><p>今天，全世界幾十億台裝置都靠這套規則互通。壞掉的時候，就需要有人懂它。</p><p>那個人就是你，小鎮新來的網路維修員。</p>','完成前導');
 finish(0,'為了共享資料，人們把電腦連起來。為了省線又不怕斷，線路接成網。為了讓所有網路互通，大家遵守同一套規則。',['網路','網際網路','TCP/IP','全球資訊網']);
}
