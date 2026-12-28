"use strict";
/* ---------- 首頁 ---------- */
const ST=['為什麼需要網路','拆成小包','兩種地址','自己人還是外人','出門換名牌','下一站往哪走','掉包了','要快還是要準','查號台','點餐與上菜','記得我','上鎖的信','真的假的','守門人','全鎮大停電'];
const LV=[[level0,'從 1960 年代說起，還沒有網路的時候'],[level1,'阿嬤的照片傳不到隔壁'],[level2,'知道 IP，卻找不到是哪台機器'],[level3,'這封信要自己送，還是交給郵差？'],[level4,'信寄出去了，回信卻到不了'],[level5,'阿嬤連不上遠方的網站'],[level6,'照片傳到一半就壞掉'],[level7,'視訊卡住，檔案打不開'],[level8,'記得網址，但電腦要的是數字'],[level9,'連上了，怎麼告訴網站我要什麼？'],[level10,'每點一頁就要重新登入'],[level11,'密碼好像被看光了'],[level12,'明明有鎖頭，錢還是不見了'],[level13,'半夜有人在試門把'],[level14,'每個人都說「網頁打不開」']];
const LAST=LV.length-1,name=n=>n?`第 ${n} 站`:'起點';
const opened=n=>S.all||n<2||S.done[n]||S.done[n-1];
const col=n=>n?`var(--c${n<4?1:n<8?2:n<11?3:4})`:'var(--ink)';
function home(){G.dead=true;$('#level').hidden=true;$('#home').hidden=false;
 const nx=LV.findIndex((_,n)=>!S.done[n]),cnt=LV.filter((_,n)=>S.done[n]).length;
 let h=`<g fill="none" stroke-width="12" stroke-linecap="round"><path d="M-40 70H90" stroke="var(--ink)"/><path d="M90 70H415" stroke="var(--c1)"/><path d="M415 70H870" stroke="var(--c2)"/><path d="M870 70C1000 70 1000 220 870 220H545" stroke="var(--c3)"/><path d="M545 220H90" stroke="var(--c4)"/></g><g font-size="17" font-weight="700"><text x="-64" y="28">起點</text><text x="68" y="28" fill="var(--c1)">家裡線</text><text x="458" y="28" fill="var(--c2)">遠行線</text><text x="848" y="180" fill="var(--c3)">網站線</text><text x="458" y="180" fill="var(--c4)">安全線</text></g>`;
 ST.forEach((t,n)=>{const x=n<8?-40+n*130:870-(n-8)*130,y=n<8?70:220,o=opened(n),d=S.done[n];
  h+=`<g data-n="${n}" tabindex="0" role="button" aria-label="${name(n)} ${t}${d?'，已修好':o?'':'，還沒開放'}" style="cursor:pointer">${n==nx?`<circle cx="${x}" cy="${y}" r="34" fill="var(--pkt)"/>`:''}<circle cx="${x}" cy="${y}" r="${o?25:18}" fill="${d?col(n):'var(--paper)'}" stroke="${o?'var(--ink)':col(n)}" stroke-width="${o?5:4}"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="19" font-weight="700" fill="${d?'#fff':o?'var(--ink)':'var(--mute)'}">${d?'✓':n}</text><text x="${x}" y="${y+56}" text-anchor="middle" font-size="17" font-weight="${o?700:400}" fill="${o?'var(--ink)':'var(--mute)'}">${t}</text></g>`});
 $('#map').innerHTML=h;
 document.querySelectorAll('#map [data-n]').forEach(g=>{const n=+g.dataset.n,f=()=>opened(n)?start(n):($('#note').textContent=`「${ST[n]}」還沒開放，先修好前一站「${ST[n-1]}」。`);g.onclick=f;g.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();f()}}});
 $('#note').textContent=cnt==LV.length?'整個小鎮都修好了！每一站都可以回去重玩，最後一站每次的故障都不同。':`已完成 ${cnt} / ${LV.length}。點地圖上的站就能進去，修好一站會開放下一站。`;
 const j=nx<0?LAST:nx;
 $('#jobs').innerHTML=`<div class="job"><div><h2>${name(j)}　${ST[j]}</h2><p>${LV[j][1]}</p></div><button data-s="${j}">${nx<0?'再挑戰一次':cnt?'繼續':'開始'}</button></div>`;
 $('[data-s]').onclick=()=>start(j);$('#all').hidden=!!S.all||nx<0;scrollTo(0,0);
 const sc=$('.scroll');sc.scrollLeft=(sc.scrollWidth/1120)*((j<8?-40+j*130:870-(j-8)*130)+130)-sc.clientWidth/2;quizDay(cnt)}
function start(n){G.dead=true;G={dead:false};bz=0;sideEl.inert=hintEl.inert=false;$('#home').hidden=true;$('#level').hidden=false;$('#title').textContent=`${name(n)}　${ST[n]}`;hints();scrollTo(0,0);LV[n][0]()}

/* 隔天回來的一題快問快答，可以跳過 */
const today=()=>new Date().toLocaleDateString('sv');
function quizDay(cnt){const box=$('#daily'),ts=S.terms.filter(t=>T[t]);box.hidden=true;
 if(!S.day){S.day=today();store()}if(S.day==today()||ts.length<4||!cnt)return;
 const a=mix(ts)[0],close=()=>{S.day=today();store();box.hidden=true};
 const opts=mix([a,...mix(ts.filter(t=>t!=a)).slice(0,2)]);
 box.hidden=false;box.innerHTML=`<h2>歡迎回來，先暖身一題</h2><p>這是在說哪一個？「${T[a].split(a).join('＿＿')}」</p><div class="row">${opts.map((t,i)=>`<button data-q="${i}">${t}</button>`).join('')}<button data-q="x">跳過</button></div><p id="dq" role="status" style="margin-top:10px"></p>`;
 box.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{if(b.dataset.q=='x')return close();if(opts[b.dataset.q]==a){beep(523,659,784);box.innerHTML=`<p>答對了，就是<b>${a}</b>。</p>`;S.day=today();store()}else{beep(220,165);b.disabled=true;$('#dq').textContent='不是這個，再想想。'}})}

const muteText=()=>document.querySelectorAll('[data-a=mute]').forEach(b=>b.textContent=S.mute?'音效：關':'音效：開');
document.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;
 if(a=='home')home();
 if(a=='mute'){S.mute=!S.mute;store();muteText();beep(600)}
 if(a=='all'){S.all=true;store();home()}
 if(a=='terms'){$('#tl').innerHTML=S.terms.some(t=>T[t])?'<dl>'+S.terms.filter(t=>T[t]).map(t=>`<dt>${t}</dt><dd>${T[t]}</dd>`).join('')+'</dl>':'<p>還沒有名詞。修好第一個問題就會出現。</p>';$('#dlg').showModal()}
 if(a=='reset'&&confirm('要清除所有進度和名詞本嗎？')){S={done:{},terms:[],mute:S.mute,all:false,day:today()};store();home()}});
muteText();home();
