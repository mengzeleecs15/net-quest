"use strict";
/* ---------- 第 3 站：子網路（平面備用版） ---------- */
async function level3flat(){
 const base=()=>{stage.innerHTML=`<rect x="14" y="40" width="318" height="300" rx="6" fill="#dcebdf" stroke="var(--c2)" stroke-width="3"/>`+left(28,68,'這一區 192.168.1.x','font-weight="700"')+left(450,68,'外面','font-weight="700"')+line('M90 190H560M210 190V270')+house(80,190,'阿嬤 .10')+house(210,275,'鄰居')+srv(332,190,'閘道 .1')+`<circle cx="560" cy="190" r="34" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/>`+txt(560,197,'遠方')};
 base();say('<b>阿嬤：</b>「信寫好了，但我怎麼知道是自己送到隔壁，還是要交給郵差？」');
 await next('<h2>先分內外</h2><p>同一區的裝置可以直接送。其他的要交給<b>閘道</b>，由它送出去。</p><p>阿嬤是 <code>192.168.1.10</code>。這一區的規則是：<b>前三段一樣，就是自己人</b>。</p>','開始分信');
 const Q=['192.168.1.77','198.51.100.20','192.168.2.20','192.168.1.200','192.169.1.5'];let r=0;
 await task(()=>{base();stage.insertAdjacentHTML('beforeend',`<g transform="translate(140 130)">${tag(Q[r])}</g>`);const inn=Q[r].startsWith('192.168.1.');
  return{h:`<h2>第 ${r+1} 封，共 ${Q.length} 封</h2><p>我的地址<br><code>192.168.1.10</code></p><p>收件地址<br><code style="font-size:21px"><b>${Q[r]}</b></code></p><div class="seg"><button data-k="gonear">直接送</button><button data-k="gofar">交給閘道</button></div>`,
  b:{gonear:async(ok,draw)=>{if(!inn){await lose([[80,190],[210,190],[210,260]]);return say(`在這一區找不到 ${Q[r]}，因為前三段和 192.168.1 不一樣。`,'bad')}await land([[80,190],[210,190],[210,260]]);adv(ok,draw)},
  gofar:async(ok,draw)=>{if(inn){await fly([[80,190],[332,190]]).then(drop);return say(`${Q[r]} 的前三段和你一樣，是自己人，不用麻煩閘道。`,'bad')}await land([[80,190],[332,190],[560,190]]);adv(ok,draw)}}}},
  ['一段一段比，比前三段就好。','<code>192.168.2</code> 和 <code>192.168.1</code> 不一樣，<code>192.169</code> 也不一樣。','依序是：直接送、閘道、閘道、直接送、閘道。']);
 function adv(ok,draw){if(++r==Q.length){say('五封都分對了！','ok');ok()}else{draw();say('對了，下一封。')}}
 await next('<h2>你剛才做的事</h2>'+learn(['子網路','預設閘道']),'誰規定比前三段？');

 let m=3;const mask={1:'255.0.0.0',2:'255.255.0.0',3:'255.255.255.0'},me='10.0.5.10',L=[['教室','10.0.5.44',1],['圖書室','10.0.8.7',1],['鎮公所','10.9.0.3',0]],same=(a,b,n)=>a.split('.').slice(0,n).join()==b.split('.').slice(0,n).join();
 const base2=()=>{const row=(t,ip,y,cmp)=>left(30,y,t)+ip.split('.').map((s,i)=>`<rect x="${170+i*78}" y="${y-28}" width="70" height="40" rx="3" fill="${i<m?(s==me.split('.')[i]?'#cfe5d5':'#f2cfc4'):'var(--bg)'}" stroke="var(--ink)" stroke-width="${i<m?3:1}"/>`+txt(205+i*78,y,s)).join('')+(cmp?txt(545,y,same(ip,me,m)?'自己人':'外人','font-weight="700"'):'');stage.innerHTML=row('校長室',me,60)+line('M20 90H600','stroke-dasharray="3 6"')+L.map(([t,ip],i)=>row(t,ip,140+i*70,1)).join('')};
 say('學校比較大，「前三段一樣」不適用了。教室和圖書室要算<b>自己人</b>，鎮公所要算<b>外人</b>。');
 await task(()=>{base2();return{h:`<h2>要比幾段？</h2><p>255 代表「這一段要比」，0 代表「這一段不管」。</p>${seg('m',[[1,mask[1]],[2,mask[2]],[3,mask[3]]],m)}<p>現在比前 <b>${m}</b> 段</p>`+goBtn('就用這個設定'),b:{'m:1':()=>m=1,'m:2':()=>m=2,'m:3':()=>m=3,go:async ok=>{const bad=L.find(([,ip,w])=>same(ip,me,m)!=!!w);if(bad)return say(`${bad[0]}被當成${bad[2]?'外人':'自己人'}了。${bad[2]?'比得太細。':'比得太粗。'}`,'bad');say('分得剛剛好。這串數字叫<b>子網路遮罩</b>。','ok');ok()}}}},
  ['粗框的格子才會拿來比。','圖書室第三段不一樣，所以不能比第三段。','選 255.255.0.0，只比前兩段。'],()=>m=2);
 await next('<h2>遮罩決定一區多大</h2>'+learn(['子網路遮罩'])+'<p class="mute" style="margin-top:10px">遮罩也可以切在一段的中間，不過道理一樣。</p>','來一題變化題');

 let ip='192.168.7.50',gw='192.168.2.1';say('<b>阿公：</b>「新買的機上盒什麼都連不到！」請把設定修好，讓它連得到鄰居，也連得到外面。');
 await task(()=>{base();stage.insertAdjacentHTML('beforeend',`<g transform="translate(170 116)">${tag('機上盒 '+ip)}</g>`);return{h:`<h2>機上盒的設定</h2><p>這一區是 <code>192.168.1.x</code>，閘道是 <code>.1</code>，小美的電腦是 <code>.20</code>。</p><b>自己的 IP</b>${seg('i',['192.168.7.50','192.168.1.50','192.168.1.20'].map(x=>[x,x]),ip)}<b>預設閘道</b>${seg('g',['192.168.2.1','192.168.1.20','192.168.1.1'].map(x=>[x,x]),gw)}`+goBtn('測試連線'),
  b:{...Object.fromEntries(['192.168.7.50','192.168.1.50','192.168.1.20'].map(x=>['i:'+x,()=>ip=x])),...Object.fromEntries(['192.168.2.1','192.168.1.20','192.168.1.1'].map(x=>['g:'+x,()=>gw=x])),
  go:async ok=>{if(ip.includes('.7.')){await lose([[80,190],[210,190]]);return say('鄰居連不到。機上盒的地址是 .7 那一區的，它以為大家都是外人。','bad')}if(ip.endsWith('.20'))return say('地址撞到了！小美已經在用 .20，同一區裡每台的 IP 都要不同。','bad');
   await land([[80,190],[210,190],[210,260]]);if(gw!='192.168.1.1'){await lose([[80,190],[290,190]]);return say(gw.includes('.2.1')?'鄰居通了，但外面不通。閘道設成了別區的地址，根本找不到它。':'鄰居通了，但外面不通。.20 是小美的電腦，不會幫你轉送。','bad')}
   await land([[80,190],[332,190],[560,190]]);say('裡面外面都通了！','ok');ok()}}}},['先讓機上盒和鄰居在同一區。','閘道也要在同一區，而且要是真正的閘道。','IP 選 192.168.1.50，閘道選 192.168.1.1。'],()=>{ip='192.168.1.50';gw='192.168.1.1'});
 await next('<h2>一個很好用的線索</h2><p>「鄰居連得到，外面連不到」通常要查閘道這一段。這個線索最後一站會用到。</p><p class="mute">平常不用自己填這些，路由器會用 DHCP 自動發給每台裝置。</p>','完成這一站');
 finish(3,'先用遮罩判斷是不是同一區。自己人直接送，外人交給預設閘道。',['子網路','子網路遮罩','預設閘道']);
}
