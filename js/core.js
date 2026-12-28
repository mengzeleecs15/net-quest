"use strict";
const $=s=>document.querySelector(s),stage=$('#stage'),sideEl=$('#side'),sayEl=$('#say'),hintEl=$('#hint'),hintB=$('#hintb');
const slow=matchMedia('(prefers-reduced-motion:reduce)').matches?.4:1;

/* ---------- 存檔 ---------- */
const KEY='net-quest-v1';
let S={done:{},terms:[],mute:false,all:false,day:''};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&typeof o=='object')S={done:o.done&&typeof o.done=='object'?o.done:{},terms:Array.isArray(o.terms)?o.terms.filter(t=>typeof t=='string'):[],mute:!!o.mute,all:!!o.all,day:typeof o.day=='string'?o.day:''}}catch(e){}
function store(){try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}}

/* ---------- 音效 ---------- */
let ac;
function beep(...fs){if(S.mute)return;try{ac=ac||new AudioContext();ac.resume();fs.forEach((f,i)=>{const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+i*.09;o.type='triangle';o.frequency.value=f;v.gain.setValueAtTime(.12,t);v.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+.17)})}catch(e){}}

/* ---------- 關卡共用工具 ----------
   離開關卡後 G.dead 為真，尚未完成的動畫不再 resolve，舊流程就停在那裡。 */
let G={dead:true};
function tween(ms,fn){const g=G,t0=performance.now();ms*=slow;return new Promise(r=>{(function f(){if(g.dead)return;const k=Math.min(1,(performance.now()-t0)/ms);fn(k<.5?2*k*k:1-2*(1-k)*(1-k));k<1?requestAnimationFrame(f):r()})()})}
const wait=ms=>tween(ms,()=>{});
/* 給人讀字用的停頓：減少動態時也不縮短 */
const pause=ms=>tween(ms/slow,()=>{});
function say(t,c=''){sayEl.className=c;sayEl.innerHTML=t;if(c=='bad')beep(220,165);if(c=='ok')beep(523,659,784)}
/* 面板重畫或鎖住後，把鍵盤焦點還給原本的按鈕；找不到就給第一個可用的 */
let fk=null;
const focusKey=()=>{const a=document.activeElement;return a==document.body?fk:sideEl.contains(a)?a.dataset.k??null:null};
function refocus(){if(fk===null||sideEl.inert||document.activeElement!=document.body)return;const b=sideEl.querySelector(`[data-k="${fk}"]:not(:disabled)`)||sideEl.querySelector('.go:not(:disabled)')||sideEl.querySelector('button:not(:disabled)');if(b){b.focus({preventScroll:true});fk=null}}
function side(h){fk=focusKey();sideEl.innerHTML=h;refocus()}
const on=(k,f)=>{const b=sideEl.querySelector(`[data-k="${k}"]`);if(b)b.onclick=f};
const next=(h,l='繼續')=>new Promise(r=>{hints();side(h+`<button class="go" data-k="next">${l}</button>`);on('next',r)});
/* bz 計數：前一段收尾時，若下一段動畫已經開始，就不能先解鎖 */
let bz=0;
async function busy(f){fk=focusKey();bz++;sideEl.inert=true;hintB.disabled=true;hintEl.inert=true;await f();if(--bz)return;sideEl.inert=false;hintEl.inert=false;hintB.disabled=!H.length;refocus()}
let H=[],hi=0,demo=null;
function hints(l=[],d=null){H=l;hi=0;demo=d;hintEl.hidden=true;hintEl.innerHTML='';hintB.disabled=!l.length;hintB.textContent='提示'}
hintB.onclick=()=>{if(hi<H.length){hintEl.hidden=false;hintEl.insertAdjacentHTML('beforeend',`<p><b>提示 ${hi+1}</b>　${H[hi++]}</p>`);
 if(hi==H.length&&demo){const b=document.createElement('button');b.textContent='幫我設定好';b.onclick=()=>demo();hintEl.append(b)}
 hintB.textContent=hi<H.length?`提示（還有 ${H.length-hi} 個）`:'提示用完了'}};
const seg=(k,opts,cur)=>`<div class="seg">${opts.map(([v,t])=>`<button data-k="${k}:${v}" aria-pressed="${v===cur}">${t}</button>`).join('')}</div>`;
const add=h=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=h;stage.append(g);return g};
const at=(g,x,y)=>{g.p=[x,y];g.setAttribute('transform',`translate(${x} ${y})`)};
const move=(g,x,y,ms=600)=>{const [a,b]=g.p;return tween(ms,k=>at(g,a+(x-a)*k,b+(y-b)*k))};
const drop=async g=>{const [x,y]=g.p;await tween(450,k=>{at(g,x,y+34*k);g.setAttribute('opacity',1-k)});g.remove()};
const txt=(x,y,t,o='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="20" fill="var(--ink)" ${o}>${t}</text>`;
const HALO='stroke="var(--paper)" stroke-width="6" paint-order="stroke"';
const house=(x,y,t)=>`<path d="M${x-30} ${y-6}L${x} ${y-32}L${x+30} ${y-6}V${y+26}H${x-30}Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>${txt(x,y+50,t,HALO)}`;
const envelope=(t='')=>`<rect x="-24" y="-16" width="48" height="32" fill="var(--pkt)" stroke="var(--ink)" stroke-width="2.5"/>${t===''?'<path d="M-24-16L0 4L24-16" fill="none" stroke="var(--ink)" stroke-width="2.5"/>':`<text y="7" text-anchor="middle" font-size="20" font-weight="700">${t}</text>`}`;
async function finish(n,line,list){S.done[n]=true;const ok=store();learn(list);hints();
 say(ok?'完成了，進度已經存在這個瀏覽器。':'完成了，但瀏覽器不讓我存檔，關掉後進度會消失。','ok');
 side(`<h2>帶走這一句</h2><p>${line}</p>${n<LAST?`<button class="go" data-k="nextlv">下一站：${ST[n+1]}</button>`:''}<div class="row" style="margin-top:12px"><button data-k="home">回路線圖</button><button data-k="again">再玩一次</button></div>`);
 on('home',home);on('nextlv',()=>start(n+1));on('again',()=>start(n))}

/* ---------- 新關卡共用 ----------
   task：view() 畫舞台並回傳 {h:面板, b:{按鍵:動作}, after}。go 開頭的動作是動畫，期間鎖住面板；其他動作做完就重畫。 */
function task(view,hl,fix){return new Promise(ok=>{
 const draw=()=>{const {h,b={},after}=view(draw);side(h);
  for(const k in b)on(k,()=>{if(k.startsWith('go'))busy(()=>b[k](ok,draw));else{b[k]();beep(500);draw()}});after?.()};
 hints(hl,fix&&(()=>{fix();draw()}));draw()})}
const goBtn=(t,k='go',dis)=>`<button class="go" data-k="${k}" ${dis?'disabled':''}>${t}</button>`;
const quiz=(title,q,opts,hl)=>{const off=new Set;return task(()=>({h:`<h2>${title}</h2><p>${q}</p>${opts.map(([t],i)=>`<button data-k="go${i}" style="display:block;width:100%;text-align:left;margin:8px 0" ${off.has(i)?'disabled':''}>${t}</button>`).join('')}`,
 b:Object.fromEntries(opts.map(([,r,f],i)=>['go'+i,async(ok,draw)=>{say(f,r?'ok':'bad');if(r)ok();else{off.add(i);draw()}}]))}),hl)};
const line=(d,o='')=>`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="4" ${o}/>`;
const left=(x,y,t,o='')=>txt(x,y,t,`style="text-anchor:start" ${o}`);
const srv=(x,y,t,c='var(--paper)')=>`<rect x="${x-26}" y="${y-32}" width="52" height="60" rx="4" fill="${c}" stroke="var(--ink)" stroke-width="3"/><path d="M${x-16} ${y-16}H${x+16}M${x-16} ${y-2}H${x+16}M${x-16} ${y+12}H${x+4}" stroke="var(--ink)" stroke-width="3"/>${txt(x,y+52,t,HALO)}`;
const wid=t=>[...String(t)].reduce((a,c)=>a+(c>'\u2e80'?20:11.5),0);
const tag=(t,c='var(--pkt)',f='var(--ink)')=>{const w=wid(t)+18;return `<rect x="${-w/2}" y="-17" width="${w}" height="34" fill="${c}" stroke="var(--ink)" stroke-width="2.5"/><text y="7" text-anchor="middle" font-size="20" font-weight="700" fill="${f}">${t}</text>`};
const fly=async(pts,h=envelope(),ms=520)=>{const g=add(h);at(g,...pts[0]);for(const p of pts.slice(1))await move(g,...p,ms);return g};
const land=async(...a)=>{(await fly(...a)).remove();beep(480)};
const lose=async(...a)=>{await drop(await fly(...a))};
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
