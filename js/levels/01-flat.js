"use strict";
/* ---------- 第 1 站（平面備用版） ---------- */
const PIC=`<defs><g id="pic"><rect width="120" height="90" fill="#a9cfe0"/><circle cx="98" cy="18" r="11" fill="#fff3c4"/><path d="M0 60Q30 35 62 55T120 46V90H0Z" fill="#6f9f6a"/><path d="M30 82V44L38 30L47 40H61L70 30L78 44V82Z" fill="#33393b"/><circle cx="45" cy="52" r="4.5" fill="#f6df72"/><circle cx="63" cy="52" r="4.5" fill="#f6df72"/><path d="M51 60H57L54 64Z" fill="#e79a94"/><path d="M78 78Q100 80 97 62" fill="none" stroke="#33393b" stroke-width="7" stroke-linecap="round"/></g></defs>`;
const cell=(i,x,y,s)=>`<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="${i%4*30} ${(i/4|0)*30} 30 30"><use href="#pic"/></svg>`;
const parcel=c=>{const s=18,w=c.length*s+16;return{w,h:`<rect x="${-w/2}" y="-14" width="${w}" height="28" fill="var(--pkt)" stroke="var(--ink)" stroke-width="2.5"/>${c.map((i,j)=>cell(i,w/2-3-(c.length-j)*s,-9,s)).join('')}`}};
const chunk=k=>{const r=[];for(let i=0;i<12;i+=k)r.push([...Array(Math.min(k,12-i)).keys()].map(j=>i+j));return r};
const LY=215;
function photo(k){return `${[...Array(12).keys()].map(i=>{const x=20+i%4*30,y=14+(i/4|0)*30;return cell(i,x,y,30)+(k?`<text x="${x+15}" y="${y+22}" text-anchor="middle" font-size="18" font-weight="900" fill="#fff" stroke="#1c2a2b" stroke-width="4" paint-order="stroke">${(i/k|0)+1}</text>`:'')}).join('')}<rect x="20" y="14" width="120" height="90" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`}
const frame=`<rect x="480" y="14" width="120" height="90" fill="#e3e8e1" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="6 5"/>`;
const put=(pos,i)=>add(cell(i,480+pos%4*30,14+(pos/4|0)*30,30));

async function level1flat(){
 let limit='？';
 const baseA=k=>{stage.innerHTML=PIC+`<path d="M90 ${LY}H530" stroke="var(--ink)" stroke-width="5"/>`+house(60,LY,'阿嬤')+house(560,LY,'小美')+`<path d="M180 ${LY-52}V${LY-19}M180 ${LY+19}V${LY+52}" stroke="var(--c1)" stroke-width="9"/>`+txt(212,LY-64,`線路入口：一次最多 ${limit} 格`,'text-anchor="start"')+photo(k)+frame};
 baseA(0);say('<b>阿嬤：</b>「我想把貓的照片傳給隔壁小美，按了好幾次都送不出去！」');
 await next('<h2>有人求救</h2><p>阿嬤和小美的電腦接在同一條線上。照片由 12 個小格組成，要從左邊送到右邊。</p>','去看看');
 say('先直接把整張照片送出去，看看會怎樣。');
 let k=12;
 await new Promise(ok=>{
  const show=()=>{const n=Math.ceil(12/k);$('#cnt').textContent=k==12?'整張不切，共 1 包':`每包 ${k} 格，共 ${n} 包`;baseA(k)};
  side('<h2>一包要裝幾格？</h2><p>拉動滑桿決定怎麼切。照片上的數字代表那一格屬於第幾包。</p><p><b id="cnt"></b></p><input type="range" id="rg" min="1" max="12" value="12" aria-label="每包幾格"><button class="go" data-k="send">送出去</button>');
  hints(['看看照片被擋在哪裡，入口旁邊寫了什麼。','入口一次最多收 4 格。每包超過 4 格就進不去。','把每包設成 4 格，剛好 3 包。'],()=>{k=4;$('#rg').value=4;show()});
  $('#rg').oninput=e=>{k=+e.target.value;show()};show();
  on('send',()=>busy(async()=>{
   baseA(k);const cs=chunk(k);
   if(k>4){limit=4;const p=parcel(cs[0]),g=add(p.h),x=170-p.w/2;at(g,x-60,LY);await move(g,x,LY,500);beep(140);await move(g,x-45,LY,250);baseA(k);
    say(`太大包，被入口擋下來了。這條線一次最多收 <b>4 格</b>，你這包有 ${k} 格。`,'bad');return}
   limit=4;
   await Promise.all(cs.map(async(c,n)=>{await wait(1+n*230);const g=add(parcel(c).h);at(g,90,LY);await move(g,530,LY,1100);g.remove();c.forEach(i=>put(i,i));beep(440+n*30)}));
   const n=cs.length;say(`送到了！${n} 包都通過入口。`+(k<4?`不過每包都要貼一張標籤，${n} 包就要 ${n} 張。切成 4 格一包只要 3 張，比較省。`:'而且 4 格是能通過的最大包，用的標籤最少。'),'ok');ok()}));
 });
 await next('<h2>切開才送得出去</h2><p>線路有大小限制，所以大檔案一定要切成小包。切太碎也不好，因為每一包都要貼自己的標籤。</p><p>剛才的標籤是我先幫你貼的，接下來換你寫。</p>');

 const D={g:['阿嬤','192.168.1.10'],m:['小美','192.168.1.20'],f:['冰箱','192.168.1.30']};
 let src=null,dst=null,num=null;
 const baseB=()=>{stage.innerHTML=PIC+`<path d="M90 ${LY}H530M310 ${LY}V300" stroke="var(--ink)" stroke-width="5" fill="none"/>`+house(60,LY,'阿嬤')+house(560,LY,'小美')+`<rect x="283" y="${LY-15}" width="54" height="30" rx="3" fill="var(--ink)"/>`+txt(392,LY+34,'交換器')+`<rect x="288" y="292" width="44" height="58" rx="3" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/><path d="M288 312H332" stroke="var(--ink)" stroke-width="3"/>`+txt(380,330,'冰箱')+photo(4)+frame+
  `<rect x="164" y="14" width="292" height="108" fill="var(--pkt)" stroke="var(--ink)" stroke-width="2.5"/><g font-size="20"><text x="178" y="44">寄件　${src?D[src][1]:'（空白）'}</text><text x="178" y="76">收件　${dst?D[dst][1]:'（空白）'}</text><text x="178" y="108">編號　${num?'第 1、2、3 包':'（空白）'}</text></g>`};
 baseB();say('照片切成 3 包了。現在幫它們寫標籤，寫好就送送看，寫錯也沒關係。');
 await new Promise(ok=>{
  const o=Object.entries(D).map(([a,[t]])=>[a,t]);
  const draw=()=>{baseB();side(`<h2>標籤要寫什麼？</h2><p>地址：阿嬤 <code>.10</code>、小美 <code>.20</code>、冰箱 <code>.30</code><br><span class="mute">（前面都是 192.168.1）</span></p><b>寄件人</b>${seg('s',o,src)}<b>收件人</b>${seg('d',o,dst)}<b>編號</b>${seg('n',[[false,'不寫'],[true,'寫上 1、2、3']],num)}<button class="go" data-k="send">送出 3 包</button>`);
   for(const a in D){on('s:'+a,()=>{src=a;draw()});on('d:'+a,()=>{dst=a;draw()})}
   on('n:false',()=>{num=false;draw()});on('n:true',()=>{num=true;draw()});on('send',send)};
  const send=()=>busy(async()=>{baseB();const cs=chunk(4);let c=0;
   await Promise.all([1,0,2].map(async(q,n)=>{await wait(1+n*420);const g=add(parcel(cs[q]).h);at(g,90,LY);await move(g,310,LY,600);
    if(dst=='m'){await move(g,530,LY,600);g.remove();const s=num?q:c;c++;cs[q].forEach((i,j)=>put(s*4+j,i));beep(440+n*40)}
    else if(dst=='f'){await move(g,310,300,500);await drop(g)}
    else if(dst=='g'){await move(g,90,LY,600);g.remove()}
    else await drop(g)}));
   if(!dst)return say('交換器看不到收件地址，不知道該交給誰，只好丟掉。','bad');
   if(dst=='f')return say('三包都跑去冰箱了。<b>冰箱：</b>「我不需要貓的照片。」收件地址決定封包去哪裡。','bad');
   if(dst=='g')return say('收件人寫了阿嬤自己，照片又回到阿嬤手上。','bad');
   if(!num)return say('<b>小美：</b>「貓怎麼被切成好幾段？」第 2 包先到，沒有編號就不知道該怎麼排。','bad');
   say('照片拼對了！小美要回一句「收到」……');await wait(500);
   const r=add(envelope('收到'));at(r,530,LY);await move(r,310,LY,700);
   if(src=='g'){await move(r,90,LY,700);r.remove();say('<b>阿嬤：</b>「小美說收到了！」三個欄位都派上用場了。','ok');ok();return}
   if(src=='f')await move(r,310,300,500);if(src=='m')await move(r,530,LY,600);
   await drop(r);say(src?`照片到了，但回信寄給了${D[src][0]}，因為寄件人寫的是${D[src][0]}。`:'照片到了，但沒寫寄件人，小美不知道要回信給誰。','bad')});
  hints(['送出去後，看封包跑到哪裡、照片有沒有拼對、回信有沒有回來。','收件人決定封包去哪，寄件人決定回信去哪，編號決定怎麼拼。','寄件人選阿嬤，收件人選小美，編號要寫。'],()=>{src='g';dst='m';num=true;draw()});
  draw()});
 await next('<h2>你剛才做的事</h2>'+learn(['封包','標頭','IP 位址'])+'<p class="mute" style="margin-top:12px">編號是由 TCP 負責的，第 6 站會親手玩到。</p>','來一題變化題');

 let q=[];const need={v:6,m:2},left=a=>need[a]-q.filter(x=>x==a).length;
 const pk=a=>`<rect x="-20" y="-20" width="40" height="40" fill="${a=='v'?'var(--pkt)':'var(--ink)'}" stroke="${a=='v'?'var(--ink)':'var(--pkt)'}" stroke-width="3"/><text y="7" text-anchor="middle" font-size="20" font-weight="700" fill="${a=='v'?'var(--ink)':'#fff'}">${a=='v'?'影':'訊'}</text>`;
 const baseC=()=>{stage.innerHTML=`<path d="M90 160L220 220L90 290M220 220H530" fill="none" stroke="var(--ink)" stroke-width="5"/>`+house(60,150,'阿嬤')+house(60,280,'阿公')+house(560,220,'小美')+txt(18,26,'上線順序','style="text-anchor:start"')+[...Array(8).keys()].map(i=>`<g transform="translate(${40+i*54} 62)">${q[i]?pk(q[i]):`<rect x="-20" y="-20" width="40" height="40" fill="none" stroke="var(--mute)" stroke-width="2" stroke-dasharray="5 4"/>`}${i==3?'<path d="M27-26V26" stroke="var(--c1)" stroke-width="4"/>':''}</g>`).join('')+txt(228,112,'第 4 秒','style="fill:var(--c1)"')};
 baseC();say('<b>阿公：</b>「我忘了帶鑰匙，訊息要在 <b>4 秒內</b>送到！」可是阿嬤正在同一條線上傳影片。');
 await new Promise(ok=>{
  const draw=()=>{baseC();side(`<h2>誰先上線？</h2><p>這條線一秒只能送一包。影片有 6 包，訊息有 2 包，由你排順序。</p><div class="seg"><button data-k="v" ${left('v')?'':'disabled'}>放影片（剩 ${left('v')}）</button><button data-k="m" ${left('m')?'':'disabled'}>放訊息（剩 ${left('m')}）</button><button data-k="u" ${q.length?'':'disabled'}>拿掉最後一包</button></div><button class="go" data-k="send" ${q.length==8?'':'disabled'}>照這個順序送</button>`);
   on('v',()=>{q.push('v');beep(500);draw()});on('m',()=>{q.push('m');beep(620);draw()});on('u',()=>{q.pop();draw()});
   on('send',()=>busy(async()=>{baseC();await Promise.all(q.map(async(a,i)=>{await wait(1+i*420);const g=add(pk(a));at(g,90,a=='v'?160:290);await move(g,220,220,400);await move(g,530,220,800);g.remove();beep(a=='v'?400:700)}));
    const t=q.lastIndexOf('m')+1;
    if(t>4)return say(`訊息第 ${t} 秒才全部送到，阿公還在門外等。影片把線佔住太久了。`,'bad');
    say(`訊息第 ${t} 秒就到了，影片也在第 ${q.lastIndexOf('v')+1} 秒全部送完。`,'ok');ok()}))};
  hints(['看紅線。訊息的兩包都要排在紅線左邊。','影片不用全部送完才輪到訊息，封包可以交錯排。','例如：影、訊、影、訊，然後把剩下的影片放完。'],()=>{q=['v','m','v','m','v','v','v','v'];draw()});
  draw()});
 await next('<h2>切小包的另一個好處</h2><p>如果影片不能切開，阿公就得等整部影片傳完。切成小包之後，大家可以輪流用同一條線。</p>'+learn(['封包交換']),'完成這一站');
 finish(1,'大檔案會切成小封包，每包都有自己的標頭，寫著誰寄的、給誰、第幾包。',['封包','標頭','IP 位址','封包交換']);
}
