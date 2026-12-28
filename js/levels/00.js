"use strict";
/* ---------- 起點：為什麼需要網路（3D） ---------- */
async function level0(){
 if(!W.init())return level0flat();
 W.open();
 const press=k=>{const b=sideEl.querySelector(`[data-k="${k}"]:not(:disabled)`);if(b&&!sideEl.inert)b.click()};
 const spark=(p,c)=>{W.emit(p,{n:46,c:c||C3.gold,v:5,l:.9,s:.4,g:5});W.ring(p.clone().setY(.25),c||C3.gold,5)};

 /* 一、孤島：抱著磁帶跳石頭過海 */
 let A,B,me,stones=[];const TZ=2.5;
 const X=[-6.6,-3.5,-1.75,0,1.75,3.5,6.4],Y=i=>i==0||i==6?1.2:.42;
 say('先回到 <b>1960 年代</b>。那時候一台電腦可以塞滿整個房間，而且彼此完全不相連。');
 side('<h2>沒有網路的世界</h2>');
 await W.act({year:1960,cap:'年代',mood:'dusk',from:[[-22,3,26],[-8,3,0]],to:[[0,9.5,27],[0,2.2,0]],ms:5200,build(){
  A=M3.station(-9,0,{accent:C3.red,on:1,label:'甲電腦'});B=M3.station(9,0,{accent:C3.blue,on:.25,label:'乙電腦'});
  X.slice(1,6).forEach((x,i)=>{const s=cyl(W.root,.62,.78,.7,9,mat('#8b887a',{roughness:.95}),x,.08,TZ+(i%2?.35:-.25));s.rotation.y=i;const n=W.node('s'+(i+1),s.position.clone().setY(0),null,.95,2.2,.82);n.ring.position.y=.46;stones.push(s)});
  const n=W.node('s6',V(X[6],0,TZ),null,1.1,3,.7);n.ring.position.y=1.24;me=M3.person();me.position.set(X[0],Y(0),TZ);me.rotation.y=.3}});
 await next('<h2>沒有網路的世界</h2><p>電腦又大又貴，只有少數大學和機構才有。每一台都是一座孤島，資料出不去，也進不來。</p><p>你是那時候的研究員，要把甲電腦的資料交給乙電腦。</p>','去搬資料');
 let hop=0,stage3='walk',cab=null;W.shot([0,8.4,23],[0,1.8,.5],1800);
 say('資料存在你手上那捲發光的磁帶裡。點下一顆亮起的石頭，跳過去。');
 const mark=()=>W.nodes.forEach(n=>n.idle=stage3=='walk'&&n.key=='s'+(hop+1)?1:0);
 await task(draw=>{mark();
  W.onTap=k=>{if(stage3=='walk'&&k=='s'+(hop+1))press('gohop');else if(stage3=='wire'&&(k=='A'||k=='B')){if(!W.sel)W.sel=k;else if(W.sel!=k)press('gowire');else W.sel=null}};
  return{h:'<h2>把資料送過去</h2>'+{walk:`<p>現在只有一個辦法：抱著磁帶走過去。</p><p class="mute">還有 ${6-hop} 步</p>`+goBtn(hop?'再跳一步':'跳出第一步','gohop'),wire:'<p>這次換個方法。從甲島桅杆頂端的燈，<b>拖一條線</b>到乙島，也可以按按鈕。</p>'+goBtn('把線接到乙電腦','gowire'),send:'<p>線接好了，再送一次比比看。</p>'+goBtn('用線路傳','gosend')}[stage3],
  b:{gohop:async(ok,draw)=>{hop++;const a=me.position.clone(),b=V(X[hop],Y(hop),hop<6?stones[hop-1].position.z:TZ);me.busy=true;W.whoosh(.35,500,1200,.07);mark();
    W.setMood('dusk','night',Math.min(1,(hop-1)/5));tween(520,k=>W.setMood('dusk','night',Math.min(1,(hop-1+k)/5)));me.rotation.y=1.1;
    await tween(130,k=>me.body.scale.set(1+.14*k,1-.2*k,1+.14*k));
    await tween(470,k=>{me.position.lerpVectors(a,b,k);me.position.y+=Math.sin(k*Math.PI)*1.5;me.body.scale.set(.93,1.1,.93);W.emit(me.position.clone().add(V(0,.9,.3)),{n:1,v:.4,l:.9,s:.3,g:.3})});
    W.chime(hop);W.ripple(b.x,b.z);W.emit(b,{n:16,c:'#9fd6d6',v:2.6,l:.6,s:.22,up:1.5,g:7});await tween(170,k=>{const q=Math.sin(k*Math.PI);me.body.scale.set(1+.18*q,1-.22*q,1+.18*q)});me.body.scale.set(1,1,1);me.busy=false;me.rotation.y=.4;
    if(hop<6){draw();say(['走啊走……','天色暗下來了。','還沒到，手好痠。','太陽都下山了。','快到了，再一步！'][hop-1]);return}
    W.bake();B.to=1;B.hit=1;me.tape.visible=false;const tp=M3.tape();W.root.add(tp);const p0=me.position.clone().add(V(0,.9,.5)),p1=V(9.6,2.7,-.9);await tween(700,k=>{tp.position.lerpVectors(p0,p1,k);tp.position.y+=Math.sin(k*Math.PI)*1.4;tp.rotation.z=k*9});W.root.remove(tp);spark(p1);beep(523,659,784);
    say('送到了，但花了整整一個晚上，下次還得再走一趟。如果乙電腦在另一座城市呢？');await W.shot([0,7.5,25],[0,3,0],1500);
    W.nodes.forEach(n=>W.root.remove(n.ring));W.nodes=[];W.node('A',A.pos,A.anchor);W.node('B',B.pos,B.anchor);W.nodes.forEach(n=>n.idle=.8);W.onLink=()=>press('gowire');stage3='wire';draw()},
   gowire:async(ok,draw)=>{W.sel=null;W.nodes.forEach(n=>n.idle=0);cab=W.cable(A.anchor,B.anchor,{sag:1.5,r:.075});W.whoosh(1,200,1400);await W.grow(cab,1000);A.hit=B.hit=1;spark(B.anchor);W.chime(2);W.chime(4);W.shake(.12);stage3='send';W.onLink=null;draw();say('兩座島第一次連在一起。')},
   gosend:async ok=>{A.hit=1;{const m=M3.mail();await W.run(m,[[cab]],620,{trail:4,li:140});W.root.remove(m)}B.hit=1.6;spark(B.anchor);W.shake(.3);W.fx.uniforms.flash.value=.12;me.busy=true;tween(700,k=>me.position.y=Y(6)+Math.abs(Math.sin(k*Math.PI*2))*.7);say('一下就到了，人也不用動。這就是最原始的念頭：<b>把電腦連起來</b>。','ok');await wait(700);ok()}}}},
  ['點海面上發光的石頭，或按面板上的按鈕。','跳到對岸之後，把兩座島的桅杆頂端接起來。']);
 await next('<h2>為什麼要連起來</h2><p>不只是為了快。電腦太貴，不可能人人一台。連起來之後，就能<b>遠端借用別處的電腦</b>，共享資料和程式。這正是早期網路最主要的動機之一。</p>','那就全部連起來');

 /* 二、四座島兩兩接線 */
 const P={甲:[-8,-5.5],乙:[8,-5.5],丙:[-9,6],丁:[9,6]},ks=Object.keys(P),key=(a,b)=>[a,b].sort().join(''),L=new Map,T4={};
 say('');await W.act({year:1965,cap:'前後',mood:'night',from:[[-16,6,30],[0,2,0]],to:[[0,17,25],[0,1.2,.5]],build(){ks.forEach((k,i)=>{const c=[C3.red,C3.blue,C3.green,'#d9a13f'][i];T4[k]=M3.station(...P[k],{s:.72,accent:c,on:.6,label:k,cls:'big'});W.node(k,T4[k].pos,T4[k].anchor,3.6,5.5,3.5)})}});
 const toggle=(a,b)=>{const k=key(a,b);W.nodes.forEach(n=>n.bad=false);if(L.has(k)){W.shrink(L.get(k));L.delete(k);W.whoosh(.3,900,200,.08);return}const c=W.cable(T4[a].anchor,T4[b].anchor,{sag:.9});L.set(k,c);W.chime(L.size);W.grow(c,480).then(()=>{T4[a].hit=T4[b].hit=.8;W.emit(T4[b].anchor,{n:22,v:3.2,l:.7,s:.3})})};
 say('現在有四台電腦，每一台都想跟其他三台互傳。從一座島<b>拖到</b>另一座島，就能拉線。');
 await task(draw=>{const pick=c=>{if(!W.sel)W.sel=c;else{if(W.sel!=c)toggle(W.sel,c);W.sel=null}};W.onTap=c=>{pick(c);draw()};W.onLink=(a,b)=>{W.sel=null;toggle(a,b);draw()};
  return{h:`<h2>兩台兩台接線</h2><p>拖曳拉線，或依序點兩台。重複一次可以拆掉。</p><div class="seg">${ks.map(c=>`<button data-k="c${c}" aria-pressed="${W.sel==c}">${c}</button>`).join('')}</div><p>已經拉了 <b class="num">${L.size}</b> 條線</p>`+goBtn('檢查是不是都通了'),
  b:{...Object.fromEntries(ks.map(c=>['c'+c,()=>pick(c)])),go:async ok=>{W.sel=null;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(!L.has(key(ks[i],ks[j]))){W.nodes.forEach(n=>n.bad=n.key==ks[i]||n.key==ks[j]);return say(`${ks[i]}和${ks[j]}之間還沒有線，看看閃紅光的兩座島。`,'bad')}
   W.nodes.forEach(n=>n.bad=false);await Promise.all([...L.values()].map(async(c,i)=>{await wait(1+i*90);const m=M3.mail();m.scale.setScalar(.6);await W.run(m,[[c],[c,true]],620,{li:0});W.root.remove(m)}));ks.forEach(k=>{T4[k].hit=1.5;T4[k].to=1;spark(T4[k].anchor)});W.shake(.25);say('都通了！四台電腦用了 <b>6 條線</b>。','ok');ok()}}}},
  ['每一台都要接到另外三台。','別忘了兩條斜的：甲和丁、乙和丙。','一共 6 條。'],()=>{for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(!L.has(key(ks[i],ks[j])))toggle(ks[i],ks[j]);W.sel=null});
 await next('<h2>四台還好，然後呢？</h2><p>6 條線看起來不多。如果電腦愈來愈多，還是每兩台都拉一條線，會變成什麼樣子？</p>','親手試試');

 let web,n=4,mx=4,lastN=4;await W.act({year:1965,cap:'如果有更多電腦',mood:'night',from:[[0,3,40],[0,6,0]],to:[[0,12,27],[0,8.2,0]],build(){web=M3.web();W.anim.push((t,dt)=>{web.rotation.y+=dt*(calm?.01:.05);if(n>60)W.shake((n-60)/40*.05)})}});
 say('把滑桿往右拉，看看線會變多少。');const cnt4=()=>n*(n-1)/2;
 await task(()=>({h:`<h2>電腦愈多，線愈多</h2><p><b class="num" id="wn">${n}</b> 台電腦</p><input type="range" id="wr" min="2" max="100" value="${n}" aria-label="電腦數量"><p>需要 <b class="num hot" id="wl">${cnt4().toLocaleString()}</b> 條線</p>`+goBtn('我看夠了'),
  after:()=>{$('#wr').oninput=e=>{n=+e.target.value;mx=Math.max(mx,n);web.set(n);$('#wn').textContent=n;$('#wl').textContent=cnt4().toLocaleString();if(Math.abs(n-lastN)>=2){W.tone(180+n*7,.16,.04,'triangle');lastN=n}}},
  b:{go:async ok=>{if(mx<100)return say('還沒完呢，拉到 100 台看看。');W.shake(.6);W.fx.uniforms.flash.value=.25;W.thunder();say('100 台電腦，要 <b>4,950 條線</b>。根本不可能。','bad');ok()}}}),['把滑桿一路拉到最右邊。'],()=>{n=mx=100;web.set(100)});
 await next('<h2>這樣下去不行</h2><table><tr><th>電腦</th><th>需要的線</th></tr><tr><td>4 台</td><td>6 條</td></tr><tr><td>10 台</td><td>45 條</td></tr><tr><td>100 台</td><td>4,950 條</td></tr></table><p>每兩台都拉一條線，數量會爆炸。得讓大家<b>共用線路</b>。</p>','想個省線的接法');

 /* 三、暴風雨中的六座島 */
 const R6=[...Array(6).keys()].map(i=>[12.5*Math.cos(i*Math.PI/3),8.6*Math.sin(i*Math.PI/3)]),E={full:[],star:[],mesh:[]};for(let i=0;i<6;i++){E.star.push([i,6]);E.mesh.push([i,(i+1)%6].sort());if(i<3)E.mesh.push([i,i+3]);for(let j=i+1;j<6;j++)E.full.push([i,j])}
 const cnt={full:15,star:6,mesh:9};let shape='full',S6=[],hub,cs={},built='';say('');
 await W.act({year:1965,cap:'暴風雨之夜',mood:'storm',from:[[20,8,30],[0,2,0]],to:[[0,21,26],[0,1,.5]],build(){R6.forEach(([x,z],i)=>{const y=i==0||i==3;S6.push(M3.station(x,z,{s:.52,r:4.6,accent:y?'#e0a92e':C3.teal,on:.8,label:y?'要互通':'',cls:y?'gold':'hide'}));if(y){const nn=W.node('y'+i,S6[i].pos,S6[i].anchor,.1,.1,2.7);nn.idle=1.3}});
  const g=M3.rock(0,0,1.9);hub={g:new THREE.Group,anchor:V(0,4.1,0),on:1};g.add(hub.g);cyl(hub.g,.5,.8,2.4,8,mat(C3.cream),0,2.1,0);cyl(hub.g,.75,.75,.2,8,mat(C3.red),0,3.35,0);hub.o=ball(hub.g,.42,new THREE.MeshBasicMaterial,0,3.9,0);hub.g.visible=false;W.anim.push(()=>hub.o.material.color.set(hub.on?C3.gold:'#40201a').multiplyScalar(hub.on?2.6:.5));W.rain.material.uniforms.k.value=1}});
 const pt=i=>i==6?hub.anchor:S6[i].anchor,ek=(a,b)=>a<b?a+'-'+b:b+'-'+a,reset=()=>{hub.on=1;S6.forEach(s=>{s.to=.8;s.bad=0})};
 const wire=()=>{const want=new Set(E[shape].map(e=>ek(...e)));for(const k in cs)if(!want.has(k)){W.shrink(cs[k]);delete cs[k]}hub.g.visible=shape=='star';let i=0;for(const k of want)if(!cs[k]){const [a,b]=k.split('-').map(Number),c=cs[k]=W.cable(pt(a),pt(b),{sag:shape=='star'?.4:.7});const d=i++*35;wait(d+1).then(()=>cs[k]==c&&W.grow(c,420))}built=shape;W.whoosh(.5,300,1500,.1)};
 say('六台電腦。目標：<b>不超過 10 條線</b>，而且被雷劈壞一個地方之後，兩座金色的島還能互通。');
 await task(()=>{if(built!=shape){reset();wire()}return{h:`<h2>選一種接法</h2>${seg('s',[['full','兩兩相連'],['star','都接到中間'],['mesh','接成網狀']],shape)}<p>用了 <b class="num ${cnt[shape]>10?'hot':''}">${cnt[shape]}</b> 條線</p>`+goBtn('讓雷劈最要命的地方'),
  b:{'s:full':()=>shape='full','s:star':()=>shape='star','s:mesh':()=>shape='mesh',go:async ok=>{reset();if(!hub.g.visible&&shape=='star'||!cs['0-3']&&shape!='star')wire();await wait(650);say('要打雷了……');await W.shot([0,13,24],[0,2,0],900);
   if(shape=='star'){W.bolt(V(0,4.4,0));hub.on=0;W.glitch(.35);S6.forEach(s=>{s.to=0;s.bad=0});for(const k in cs)cs[k].material.uniforms.k.value=.08;await wait(1100);const m=M3.mail();S6[0].hit=1;await W.run(m,[[cs['0-6']]],900);const p=m.position.clone();await tween(700,k=>{m.position.y=p.y*(1-k*k)-.6*k;m.rotation.z=k*5});W.ripple(p.x,p.z);W.emit(V(p.x,.2,p.z),{n:40,c:'#a9dcdc',v:4,l:.8,s:.25,up:3,g:9});W.noise(.5,900,200,.2);W.root.remove(m);await W.shot([0,21,26],[0,1,.5],900);built='';return say('線很省，但中間那台一壞，<b>所有人</b>都斷線，整片海都暗了。','bad')}
   const c=cs['0-3'],mid=c.curve.getPoint(.5);W.bolt(mid);delete cs['0-3'];c.material.uniforms.c.value.set('#ff4a24');W.shrink(c,500);await wait(1100);say('直達的線斷了！看封包怎麼走……');
   const path=shape=='full'?[[0,5],[5,3]]:[[0,5],[5,4],[4,3]],m=M3.mail();S6[0].hit=1.2;
   await W.run(m,path.map(([a,b])=>[cs[ek(a,b)],a>b,async()=>{S6[b].hit=1.5;W.chime(b+2);W.emit(S6[b].anchor,{n:24,v:3,l:.7})}]),800,{trail:4,li:110});W.root.remove(m);spark(S6[3].anchor);await W.shot([0,21,26],[0,1,.5],900);built='';
   if(shape=='full')return say('繞路成功，可是用了 15 條線，超過預算了。','bad');
   say('封包繞路過去了。線不多，又不怕單點故障。','ok');W.moodTo('dawn',2600);tween(1600,k=>W.rain.material.uniforms.k.value=1-k);S6.forEach(s=>s.to=1);ok()}}}},['三種都試試看，注意線的數量和雷擊後的結果。','「兩兩相連」太花線，「都接到中間」太脆弱。','選「接成網狀」。'],()=>shape='mesh');
 await next('<h2>「網」路就是這樣來的</h2><p>線路接成網，電腦幫彼此轉送。1960 年代，保羅・巴蘭（Paul Baran）和唐納德・戴維斯（Donald Davies）各自想到再加一招：把資料<b>切成小塊</b>，輪流走共用的線路。</p><p>這一招你在第 1 站就會親手做到。</p>','1969 年，真的接起來了');

 /* 四、LOGIN */
 const LG='LOGIN';let typed='',U,I,c4,sc,kc={};say('');
 await W.act({year:1969,cap:'10 月 29 日',mood:'night',from:[[-20,4,17],[-9,3,0]],to:[[0,7.6,23],[0,2.9,1]],ms:3600,build(){U=M3.station(-9,-1.5,{accent:C3.blue,on:1,label:'UCLA 加州大學'});I=M3.station(9,-1.5,{accent:C3.red,on:1,label:'SRI 史丹佛研究所'});c4=W.cable(U.anchor,I.anchor,{sag:1.1,r:.075});W.grow(c4,1400);
  sc=M3.screen(W.root,9,2.6,4.2,3.8,2);sc.up('_');
  const d=M3.rock(-3.2,7.6,1.1);d.visible=false;W.sea.material.uniforms.isl.value[W.icount-1].z=0;
  [...LG].forEach((c,i)=>{const g=new THREE.Group,x=-8.2+i*2.15;g.position.set(x,.55,6.6);W.root.add(g);box(g,1.75,.7,1.75,mat(C3.ink),0,-.2,0);const cap=M3.letter(c,1.42);cap.rotation.x=-1.18;cap.position.y=.52;g.add(cap);kc[c]=cap;W.anim.push(t=>g.position.y=.5+(calm?0:Math.sin(t*1.1+i*.8)*.09));W.node(c,V(x,0,6.6),null,1,2.4,0)})}});
 say('ARPANET 的第一則訊息要從 UCLA 送到約 500 公里外的 SRI。你要遠端登入，請輸入 <b>LOGIN</b>。');
 W.onTap=c=>press('go'+c);W.onKey=k=>{k=k.toUpperCase();if(LG.includes(k))press('go'+k)};
 await task(()=>({h:`<h2>一個字母一個字母送</h2><p>按海面上的大按鍵，或直接用你的鍵盤打字。</p><p>接下來要送：<b class="num">${LG[typed.length]}</b></p><div class="seg">${[...LG].map(c=>`<button data-k="go${c}">${c}</button>`).join('')}</div>`,
  b:Object.fromEntries([...LG].map(c=>['go'+c,async(ok,draw)=>{const cap=kc[c];W.noise(.06,3000,900,.25);await tween(90,k=>cap.position.y=.52-.26*k);tween(260,k=>cap.position.y=.26+.26*k);
   if(c!=LG[typed.length])return say(`要照順序，現在該送 ${LG[typed.length]}。`,'bad');
   const m=M3.letter(c,.95),p0=cap.getWorldPosition(V()),up=new THREE.QuadraticBezierCurve3(p0,p0.clone().lerp(U.anchor,.4).add(V(0,2.5,0)),U.anchor),dn=new THREE.QuadraticBezierCurve3(I.anchor,V(9,6,4),V(9,3,4.4));
   await W.run(m,[[up,false,async()=>{U.hit=1.2}],[c4,false,async()=>{I.hit=1.2}],[dn]],600,{trail:4,li:90});W.root.remove(m);W.emit(V(9,3,4.6),{n:30,v:3.4,l:.7});
   if(c=='G'){I.bad=1;I.flick=1;W.glitch(1.5);W.shake(.8);W.fx.uniforms.flash.value=calm?.05:.3;W.noise(1.1,1800,60,.5,'bandpass',2);W.tone(220,1.2,.18,'sawtooth',36);sc.up('LO?#%','#ff5a36');for(let i=0;i<5;i++){W.emit(V(7.4+Math.random()*3.4,3,1-Math.random()*2),{n:34,c:i%2?'#ff7a3c':'#ffe2a0',v:7,l:1.1,s:.28,g:9});sc.up(['LO?#%','L##%0','?O$$G','LO','LO'][i],'#ff5a36');await wait(230)}
    I.to=0;I.flick=0;c4.material.uniforms.k.value=.12;W.anim.push(()=>Math.random()<.2&&W.emit(V(9,3.4,-.5),{n:1,c:'#46555a',v:.6,l:2.6,s:1.8,g:-.5,up:1}));W.onTap=W.onKey=null;
    say('對方的電腦<b>當機了</b>！所以史上第一則網路訊息其實只有「LO」。真的發生過這件事，大約一小時後才修好。','ok');
    const v=M3.voxel(['#...###','#...#.#','#...#.#','#...#.#','###.###'],1.05);v.position.set(0,-7,-7);W.shot([0,5.5,25],[0,3.4,-2],2200);for(let i=0;i<4;i++)W.ripple(-3+i*2,-6);W.tone(65,2.4,.2,'triangle',130);await tween(2200,k=>v.position.y=-7+8*k);W.anim.push(t=>v.position.y=1+Math.sin(t*.8)*.15);W.shake(.3);ok();return}
   typed+=c;sc.up(typed+'_');W.chime(typed.length+3);draw();say(`對方說：「收到 ${c} 了！」`)}]))}),['照 L、O、G、I、N 的順序按。']);
 await next('<h2>從四台開始</h2><p>1969 年底，ARPANET 接起了四個地點。後來世界各地也蓋起自己的網路，有的走電話線，有的走無線電，有的走衛星。</p><p>新的麻煩來了：每個網路的規則都不一樣。</p>','讓網路和網路互通');

 /* 五、三種網路 */
 let rule='own',shield,gears=[],shown='',cc=[];const Q=[V(-9.5,5.2,-2),V(9.5,7.2,-2),V(0,5.4,6.2)],col=['#ff7a5c','#7ff0b4','#8cc8ff'];say('');
 await W.act({year:1977,cap:'前後',mood:'dusk',from:[[24,9,24],[0,3,0]],to:[[0,13.5,29],[0,2.8,1]],ms:3200,build(){M3.phoneIsle(-9.5,-2);M3.radioIsle(9.5,-2);M3.satIsle(0,6);W.label('電話線網路',V(-9.5,.2,2.6),'low');W.label('無線電網路',V(9.5,.2,2.6),'low');W.label('衛星網路',V(0,.2,10.6),'low');
  Q[0].y=3.9;[[0,1],[1,2],[2,0]].forEach(([a,b],i)=>{const c=W.cable(Q[a],Q[b],{c:col[a],sag:.7});c.material.uniforms.rev.value=1;cc.push(c)});
  shield=new THREE.Mesh(new THREE.IcosahedronGeometry(4.7,2),new THREE.MeshBasicMaterial({color:new THREE.Color('#ff5a36').multiplyScalar(1.6),wireframe:true,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));shield.position.set(9.5,3,-2);W.root.add(shield);
  gears=[[0,1],[1,2],[2,0]].map(([a,b],i)=>{const g=M3.gear(cc[i].curve.getPoint(.5));g.scale.setScalar(.001);return g})}});
 const shapes=()=>[new THREE.BoxGeometry(.85,.85,.85),new THREE.IcosahedronGeometry(.56,2),new THREE.OctahedronGeometry(.68)],token=i=>{const m=new THREE.Mesh(shapes()[i],new THREE.MeshStandardMaterial({color:col[i],emissive:col[i],emissiveIntensity:1.3,flatShading:true}));return m};
 const look=()=>{gears.forEach(g=>{const a=g.scale.x,b=rule=='pair'?1:.001;tween(420,k=>g.scale.setScalar(a+(b-a)*k))});cc.forEach((c,i)=>{const one=rule=='one';c.material.uniforms.c.value.set(one?C3.gold:col[i]);c.material.uniforms.k.value=rule=='own'?.25:1});if(rule=='one'){W.ring(V(0,.4,1),C3.gold,20,1300);W.chime(4);W.chime(6)}else W.whoosh(.4,300,900,.08)};
 say('三個網路各說各話，連封包的形狀都不同。怎麼讓它們互通，而且以後有第 10 個、第 100 個網路加入也不怕？');
 await task(()=>{if(shown!=rule){shown=rule;look()}return{h:`<h2>選一個辦法</h2>${seg('r',[['own','各用各的規則'],['pair','每兩個網路做一台翻譯機'],['one','大家遵守同一套規則']],rule)}`+goBtn('傳傳看'),b:{'r:own':()=>rule='own','r:pair':()=>rule='pair','r:one':()=>rule='one',
  go:async ok=>{say('送出……');if(rule=='own'){const m=token(0),half=new THREE.QuadraticBezierCurve3(Q[0],cc[0].curve.getPoint(.4),cc[0].curve.getPoint(.74));await W.run(m,[[half]],1000,{c:col[0]});const p=m.position.clone();W.root.remove(m);W.emit(p,{n:90,c:col[0],v:8,l:1.1,s:.34,g:7});W.shake(.45);W.noise(.4,2500,200,.35);tween(900,k=>{shield.material.opacity=(1-k)*.8;shield.scale.setScalar(1+.05*Math.sin(k*20)*(1-k))});await wait(700);return say('無線電網路看不懂電話線網路的格式，直接彈開，碎了。','bad')}
   if(rule=='pair'){for(let i=0;i<2;i++){const m=token(i),c=cc[i].curve,h=(a,b)=>({getPoint:k=>c.getPoint(a+(b-a)*k)});await W.run(m,[[h(0,.5)]],650,{c:col[i]});W.root.remove(m);W.emit(gears[i].position,{n:34,c:'#ffd9a0',v:4,l:.6});for(let q=0;q<4;q++)W.tone(300+q*90,.08,.06,'square');await tween(500,k=>gears[i].rotation.z=Math.sin(k*30)*.12*(1-k));const m2=token(i+1);await W.run(m2,[[h(.5,1)]],650,{c:col[i+1]});W.root.remove(m2)}
    const w=M3.web(3,10.5);w.set(10);w.scale.setScalar(.01);await tween(700,k=>w.scale.setScalar(k));say('三個網路要 3 台翻譯機，還行。但看看上面，10 個網路就要 <b>45 台</b>，又爆炸了。','bad');await wait(1500);tween(700,k=>w.scale.setScalar(1.001-k)).then(()=>W.root.remove(w));return}
   await Promise.all([0,1,2].map(async i=>{const m=M3.mail();await W.run(m,[[cc[i]],[cc[(i+1)%3]],[cc[(i+2)%3]]].map(([c])=>[c,false,async()=>W.chime(i+4)]),760,{li:i?0:120,trail:4});W.root.remove(m);spark(Q[i])}));W.moodTo('dawn',2200);W.shake(.2);
   say('每個網路只要學會一套共同規則，就能和所有人互通。','ok');ok()}}}},['想想剛才兩兩拉線的問題，翻譯機也會遇到。','讓每個網路只需要學一種東西。','選「大家遵守同一套規則」。'],()=>rule='one');

 /* 六、網際網路與網頁 */
 let gl;say('');await W.act({year:1983,cap:'1 月 1 日',mood:'space',from:[[0,3,60],[0,0,0]],to:[[0,5,27],[0,0,0]],ms:4200,build(){gl=M3.globe();gl.rotation.y=1.2;gl.rotation.x=.28;gl.arcs.forEach((a,i)=>wait(1300+i*170).then(()=>{W.grow(a,900);W.tone(330+i*22,.5,.025)}))}});
 say('一座座孤島，現在連成了一整顆星球。');
 await next('<h2>網際網路誕生</h2><p>這套共同規則叫做 <b>TCP/IP</b>。1983 年 1 月 1 日，ARPANET 全面改用它。網路和網路連在一起，就叫<b>網際網路</b>（Internet）。</p>','再往前幾年');
 W.year(1989,'全球資訊網的構想');W.whoosh(1.2,200,2000);W.shot([5,6,25],[0,0,0],2200);
 const pages=[...Array(16)].map((_,i)=>{const a=i*2.4,y=(i/15-.5)*11,r=Math.sqrt(Math.max(4,92-y*y)),o=M3.page(V(),i);W.anim.push(t=>{const b=a+t*.07;o.position.set(Math.cos(b)*r,y+Math.sin(t+i)*.2,Math.sin(b)*r);o.lookAt(W.cam.position)});o.scale.setScalar(.001);wait(200+i*110).then(()=>{W.chime(i%8);return tween(450,k=>o.scale.setScalar(k*(1+.35*Math.sin(k*3.14))))});return o});
 {const g=new THREE.BufferGeometry,q=[];for(let i=0;i<15;i++)q.push([i,i+1]);for(let i=0;i<12;i++)q.push([i,i+3]);g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(q.length*6),3));const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:new THREE.Color(C3.gold).multiplyScalar(1.4),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));l.frustumCulled=false;W.root.add(l);W.anim.push(()=>{q.forEach(([a,b],i)=>{g.attributes.position.setXYZ(i*2,...pages[a].position);g.attributes.position.setXYZ(i*2+1,...pages[b].position)});g.attributes.position.needsUpdate=true});wait(2200).then(()=>tween(1200,k=>l.material.opacity=.45*k))}
 say('一頁頁文件，用連結串了起來。');
 await next('<h2>然後，有了網頁</h2><p>1989 年，提姆・柏內茲－李（Tim Berners-Lee）提出用連結把文件串起來的構想，也就是<b>全球資訊網</b>（Web）。你每天看的網頁就是它。</p>','最後確認一下');

 /* 七、道路與車 */
 let cars=[];say('');await W.act({year:1989,cap:'之後',mood:'dawn',from:[[-18,3,14],[0,1,0]],to:[[0,8.5,17],[0,1.5,0]],ms:3000,build(){const rd=mat('#38474a',{roughness:.8});box(W.root,90,.5,6.2,rd,0,.75,0);for(const z of [-3,3]){box(W.root,90,.3,.18,mat(C3.cream),0,1.1,z);const e=box(W.root,90,.07,.09,glow(C3.gold,2.4),0,1.3,z);e.castShadow=false}for(let i=0;i<30;i++)box(W.root,1.3,.03,.13,mat(C3.cream),-43+i*3,1.015,0);for(let i=-4;i<=4;i++)for(const z of [-2.3,2.3])cyl(W.root,.4,.5,2.4,9,mat('#8b887a'),i*7,-.4,z);
  ['web','mail','call'].forEach((k,i)=>{const v=M3.vehicle(k),z=[1.5,-1.4,1.5][i],x0=[-7,0,7][i];v.position.set(x0,1,z);cars.push(v);v.x=x0;v.j=0;W.anim.push((t,dt)=>{v.position.x=v.x+Math.sin(t*.55+i*2)*1.1;v.position.y=1+(calm?0:Math.abs(Math.sin(t*9+i))*.025)+v.j;if(Math.random()<.25)W.emit(V(v.position.x-1.7,1.35,z),{n:1,c:'#8a7a5a',v:.4,l:.7,s:.35,g:-.3})});W.label(['網頁','電子郵件','視訊通話'][i],()=>v.position.clone().add(V(0,2.6,0)),'gold')});W.label('網際網路（道路）',V(0,.5,3.6),'low');M3.rock(-15,-13,4);M3.rock(16,-16,5)}});
 say('道路和路上跑的車，是兩回事。');
 await quiz('網際網路和網頁，是同一件事嗎？','看看眼前的路和車，選出正確的說法。',[['是，兩個名字指同一個東西',false,'寄電子郵件、視訊通話也會用到網際網路，但它們不是網頁。'],['網際網路是道路，網頁只是上面跑的一種服務',true,'對。道路先有，網頁是後來才開上去的車。'],['網頁先出現，才有網際網路',false,'順序反了。ARPANET 在 1969 年就有了，網頁要到 1989 年才提出。']]);
 cars.forEach((v,i)=>wait(1+i*160).then(()=>{W.tone([392,494,587][i],.3,.08,'square');W.emit(v.position.clone().add(V(0,2,0)),{n:50,c:[C3.gold,'#7ff0b4','#ff8a66'][i],v:6,l:1.5,s:.34,g:5,up:3});return tween(600,k=>v.j=Math.sin(k*Math.PI)*1.5)}));
 await wait(900);await next('<h2>道路與車</h2><p>網際網路負責把資料送到，網頁、郵件、視訊都是跑在上面的服務。你之後會一一拆開來看。</p>','回到今天');

 /* 八、小鎮 */
 let tw,van;say('');await W.act({year:new Date().getFullYear(),cap:'今天，小鎮',mood:'night',from:[[0,26,34],[0,1,0]],to:[[0,9.5,21],[0,1.8,-.5]],ms:3600,build(){tw=M3.town();van=M3.van();van.position.set(-30,-5,1.5);van.visible=false}});
 say('一個普通的晚上，家家戶戶都在上網。');await wait(1200);
 for(const i of mix([...tw.H.keys()])){tw.H[i].on=0;W.tone(420-i*18,.12,.07,'square',90);W.emit(tw.H[i].h.position.clone().add(V(0,1.9,.4)),{n:9,c:'#ffb24a',v:2,l:.5,s:.22});await wait(130+Math.random()*120)}
 W.glitch(.5);W.noise(.8,900,60,.25);say('突然，整個小鎮都斷線了。');await wait(900);
 van.visible=true;const hl=W.pl[2];hl.color.set('#fff0c8');tween(2600,k=>{van.position.set(-7.2+7.4*k,1,1.5);van.position.y=1+Math.abs(Math.sin(k*40))*.03;hl.position.set(van.position.x+2.2,1.9,2.2);hl.intensity=9});W.noise(2.4,90,160,.25);W.shot([0,6.2,15.5],[0,1.7,0],3000);
 await next('<h2>回到小鎮</h2><p>今天，全世界幾十億台裝置都靠這套規則互通。壞掉的時候，就需要有人懂它。</p><p>那個人就是你，小鎮新來的網路維修員。</p>','完成前導');
 finish(0,'為了共享資料，人們把電腦連起來。為了省線又不怕斷，線路接成網。為了讓所有網路互通，大家遵守同一套規則。',['網路','網際網路','TCP/IP','全球資訊網']);
 for(const i of [11,8,7]){await wait(450);tw.H[i].on=1;W.chime(i);W.emit(tw.H[i].h.position.clone().add(V(0,1.6,.6)),{n:26,v:2.6,l:1,s:.3,up:1})}
}
