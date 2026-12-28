"use strict";
/* ---------- 第 2 站：MAC、ARP、交換器（3D） ---------- */
async function level2(){
 if(!W.init())return level2flat();
 W.open();
 /* 一棟四個房間的公寓，中間的管線間放交換器 */
 const RW=6.3,RH=3.55,RD=4.4,SX=5,Y2=1+RH+.15,SW=V(0,4.75,1.2),D={1:['阿嬤','A1',-SX,Y2],2:['小美','B2',SX,Y2],3:['冰箱','C3',-SX,1],4:['印表機','D4',SX,1]},R={},PT={},cb={};let hub;
 const code={B2:2,C3:3,D4:4};
 const build=()=>{M3.plinth(27,13);M3.far(8);M3.road(26,2,0,5.2);const o=mat('#e9dcc1'),wall={1:'#d9b98c',2:'#a9c4b4',3:'#d8a58a',4:'#9fb7c4'};
  for(const p of [1,2,3,4]){const [,,x,y]=D[p],h=x<0?-1:1,g=new THREE.Group;g.position.set(x,y,0);W.root.add(g);box(g,RW,.16,RD,mat('#9a6b47'),0,.08,0);box(g,RW,RH,.14,o,0,RH/2,-RD/2);box(g,RW-.1,RH-.1,.04,mat(wall[p]),0,RH/2,-RD/2+.1);for(const k of [-1,1]){box(g,.14,RH,RD,o,k*RW/2,RH/2,0);box(g,.04,RH-.1,RD-.1,mat(wall[p]),k*(RW/2-.1),RH/2,0)}box(g,RW+.1,.14,RD+.1,o,0,RH,0);const lb=ball(g,.14,glow('#ffd896',1.25),0,RH-.55,.2);lb.castShadow=false;cyl(g,.02,.02,.5,5,mat(C3.ink),0,RH-.28,.2);
   const f=new THREE.Group;f.position.set(h*RW/2,0,RD/2+.08);g.add(f);const F=(a,b,c,m,px,py,pz)=>box(f,a,b,c,m,-h*RW/2+px,py,pz);F(RW,RH,.12,mat(p%2?'#e0cfae':'#e9dcc1'),0,RH/2,0);const win=new THREE.MeshBasicMaterial({color:new THREE.Color('#ffc672').multiplyScalar(.5)});for(const k of [-1.55,1.55]){F(1.6,1.6,.05,win,k,1.9,.07).castShadow=false;for(const s of [-1,1])F(.4,1.75,.09,mat(p>2?C3.teal:C3.red),k+s*1.05,1.9,.1);F(1.9,.14,.3,mat('#8a5a3a'),k,1,.16);F(.08,1.6,.09,mat('#8a5a3a'),k,1.9,.1)}
   const r=R[p]={g,f,h,win,open:0,swing:(to=1,ms=1000)=>{const a=r.open;r.open=to;W.tone(150,.4,.05,'triangle',90);return tween(ms,k=>f.rotation.y=h*FOLD*(a+(to-a)*k))},knock:()=>tween(380,k=>f.rotation.y=h*(FOLD*r.open+Math.sin(k*Math.PI*3)*.06*(1-k)))}}
  /* 各房間 */
  let g=R[1].g;F3.rug(g,.2,.7);F3.pc(g,1.9,-.9,{r:-.3});F3.shelf(g,-2.4,-1.7);F3.sofa(g,-.8,-1.3,'#7d8f6c');F3.plant(g,-2.5,1.2);R[1].who=M3.folk(g,.7,.16,.8,{coat:'#b85c6b',style:'bun',apron:'#f0e2c4',ry:.3});
  g=R[2].g;F3.rug(g,-.2,.7,C3.teal);R[2].pc=F3.pc(g,-1.9,-.9,{r:.3});F3.bed(g,2.2,-.8);F3.shelf(g,.4,-1.7);F3.plant(g,-2.6,1.3,.8);R[2].who=M3.folk(g,-.7,.16,.8,{coat:'#e0a13c',hair:'#4a2d22',style:'tails',s:.9,ry:-.3});
  g=R[3].g;box(g,3,1,.9,mat(C3.cream),-1.4,.66,-1.6);box(g,3.1,.1,1,mat('#8a5a3a'),-1.4,1.2,-1.6);cyl(g,.25,.2,.3,12,mat(C3.red),-2.1,1.4,-1.6);cyl(g,.18,.18,.4,10,mat('#c9d0cc',{metalness:.5}),-1,1.45,-1.6);F3.rug(g,.4,.8,'#d9a13f',1.1);R[3].who=M3.fridge(g,1.2,.16,-.3);R[3].who.rotation.y=.1;F3.pic(g,-1.2,2.4,-2.04,'#e2b577');
  g=R[4].g;box(g,2.6,.12,1.2,mat('#8a5a3a'),-.6,.98,-.4);for(const k of [-1,1])box(g,.12,.85,1,mat('#8a5a3a'),-.6+k*1.15,.55,-.4);R[4].who=M3.printer(g,-.6,1.04,-.4);F3.shelf(g,2,-1.7);F3.plant(g,2.4,1);F3.pic(g,-1,2.5,-2.04);
  /* 管線間、屋頂 */
  box(W.root,3.75,RH*2+.3,.14,mat('#31474b'),0,1+RH,-1.9);for(const x of [-1.2,-.8,1])cyl(W.root,.1,.1,RH*2,8,mat('#a8753f',{metalness:.6,roughness:.35}),x,1+RH,-1.7);box(W.root,3.8,.16,3.9,o,0,1.08,-.1);
  hub=new THREE.Group;hub.position.set(0,4.75,.2);W.root.add(hub);box(hub,2.9,1.7,1.3,mat('#1c2e33',{roughness:.4}),0,0,0);box(hub,3,.12,1.4,mat(C3.gold,{metalness:.4,roughness:.35}),0,.86,0);const L=mesh(geo('pl',()=>new THREE.PlaneGeometry(1,1)),M3.lights(),hub,0,.3,.66);L.scale.set(2.5,.7,1);L.castShadow=false;hub.p=.6;W.anim.push((t,dt)=>{L.material.uniforms.t.value=t;L.material.uniforms.pw.value=hub.p;hub.p+=(.6-hub.p)*dt*2});
  mesh(M3.gable(17.6,2.5,5.2),mat(C3.red),W.root,0,Y2+RH+.07,0);for(const k of [-1,1]){box(W.root,.7,1.6,.7,mat('#a5684c'),k*4.6,Y2+RH+2,-.6);const q=mesh(geo('attic',()=>new THREE.CircleGeometry(.5,24)),glow('#ffc672',1.4),W.root,0,Y2+RH+1.05,2.63);q.castShadow=false}
  for(const p in D){const [,,x,y]=D[p],s=Math.sign(x),a=p==3?V(x+1.2,y+1.2,.5):p==4?V(x-.6,y+1.5,.4):V(x-s*1.9,y+1.45,-.2);PT[p]=a;const c=cb[p]=W.cable(SW,a,{r:.06,curve:new THREE.CatmullRomCurve3([V(-.96+(p-1)*.64,4.35,.92),V(-.96+(p-1)*.64,y>3?4.5:3.9,1.5),V(s*1.75,y+.45,1.6),V(x-s*2.6,y+.32,1.7),V(a.x+s*.15,y+.34,1.5),a],false,'catmullrom',.35)});c.material.uniforms.rev.value=1;c.material.uniforms.k.value=.55}
  M3.lampost(-11,3.6);M3.lampost(11,3.6);for(const [x,z] of [[-11.6,-2],[11.8,-2.4],[-10,-4.6],[10.4,-4.8]])M3.pine(W.root,x,z,1.3,1);M3.fence(-12,-9.6,3);M3.fence(9.6,12,3);
  for(const [i,x] of [[1,-SX],[2,SX]]){const l=W.pl[i];l.color.set('#ffb765');l.position.set(x,5.2,2.8);l.intensity=24}};
 const lb={},names=(open,port)=>{for(const p in D){if(lb[p])W.unlabel(lb[p]);const [n,c,x,y]=D[p];lb[p]=W.label(`<span class="${port?'nm':''}">${open||p==1?n+(p==1?' .10':p==2?' .20':''):'？？？'} </span><b class="mac">${c}</b>${port?`　孔 ${p}`:''}`,V(x,y+RH-.42,2.7),'plate')}};
 /* 送一包：a 房間 → 交換器 → b 房間 */
 const inn=(p,o,ms=620)=>{cb[p].material.uniforms.k.value=1.4;return W.run(o,[[cb[p],true]],ms).then(()=>{cb[p].material.uniforms.k.value=.55;hub.p=3;W.tone(520,.1,.05,'square')})},
  out=(p,o,ms=620)=>{const c=cb[p];c.material.uniforms.k.value=1.4;return W.run(o,[[c,false]],ms,{li:p>2?0:80}).then(()=>c.material.uniforms.k.value=.55)},
  mail=()=>{const m=M3.mail();m.scale.setScalar(.85);return m},rm=o=>W.root.remove(o),
  yes=(p,o)=>{rm(o);W.emit(PT[p],{n:30,v:3,l:.8});W.chime(+p+2);return R[p].who.hop(2)},
  nope=(p,o)=>{W.emit(PT[p],{n:18,c:'#ff8a66',v:3,l:.6});W.tone(190,.25,.08,'square',110);rm(o);return R[p].open?R[p].who.no():R[p].knock()};

 /* 一、找人 */
 say('');side('<h2>兩種地址</h2>');
 await W.act({mood:'home',from:[[-24,3,20],[-4,3,0]],to:[[0,7.4,25],[0,4.9,0]],ms:4200,build(){build();names(false);W.label('交換器',V(0,3.35,1.6),'low')}});await R[1].swing();R[1].who.no();
 say('<b>阿嬤：</b>「我知道小美的 IP 是 192.168.1.20，可是交換器說它只認得機器上的編號？」');
 await next('<h2>兩種地址</h2><p>每張網路卡出廠時都有一組編號，圖上用橘字表示，例如 <b class="mac">B2</b>。</p><p class="mute">真正的編號比較長，像 3C-22-FB-A1-07-9E，這裡縮短成兩個字。上一站為了簡單，先讓交換器看 IP，其實它看的是這組編號。</p><p>你手上只有 IP，卻要先知道對方的編號才能送。</p>','幫阿嬤找人');
 let asked=false;const press=k=>{const b=sideEl.querySelector(`[data-k="${k}"]:not(:disabled)`);if(b&&!sideEl.inert)b.click()};
 const taps=()=>{for(const p in D){const [,,x,y]=D[p];const n=W.node(+p,V(x,y,0),PT[p],3,RH-.3,0);n.hit.geometry=new THREE.BoxGeometry(RW,RH-.2,RD+.4)}};taps();
 W.onTap=p=>p>1&&press('go'+D[p][1]);
 say('其他三間的門都關著，看不出裡面是誰。要怎麼找到小美？');
 await task(()=>({h:`<h2>要送給 192.168.1.20</h2><p>${asked?'小美回答了：「192.168.1.20 是我，我的編號是 <b class="mac">B2</b>。」':'哪一台才是 192.168.1.20？你可以猜，也可以問。'}</p>${asked?'':goBtn('對所有人喊：誰是 .20？','goask')}<p style="margin-top:12px">直接送給（也可以點房間）：</p><div class="seg">${Object.keys(code).map(c=>`<button data-k="go${c}">${c}</button>`).join('')}</div>`,
  b:{goask:async(ok,draw)=>{say('阿嬤對整棟樓喊了一聲……');const b=W.label('誰是 .20？',V(-SX,Y2+2.35,2.8),'talk');R[1].who.hop(2);W.tone(660,.2,.08,'triangle');W.tone(880,.3,.08,'triangle');const a=mail();await inn(1,a);rm(a);W.ring(V(0,4.75,1.4),C3.gold,7);W.unlabel(b);
    await Promise.all([2,3,4].map(async p=>{const m=mail();await out(p,m,800);rm(m);await R[p].knock()}));
    await Promise.all([3,4].map(p=>{const l=W.label('不是我',V(D[p][2],D[p][3]+1.8,2.8),'talk dim');return wait(1300).then(()=>W.unlabel(l))}).concat(R[2].swing()));
    const l=W.label('是我！我的編號是 B2',V(SX,Y2+2.35,2.8),'talk');R[2].who.hop(3);const m=mail();await inn(2,m);await out(1,m);await yes(1,m);W.unlabel(l);asked=true;names(false);lb[2].el.innerHTML='小美 .20 <b class="mac">B2</b>';draw();say('大家都聽到了，只有小美回答。冰箱和印表機發現不是自己，就不理會。')},
  ...Object.fromEntries(Object.entries(code).map(([c,p])=>['go'+c,async ok=>{say(`送給 ${c}……`);const m=mail();await inn(1,m);await out(p,m);if(p!=2){await nope(p,m);return say(`${c} 說：「我不是 192.168.1.20。」丟掉了。`,'bad')}
    if(!asked){rm(m);await R[2].knock();return say('被你猜中了！但運氣不能每次都靠，有沒有可靠的辦法？','bad')}await yes(2,m);W.ring(V(SX,Y2+.3,1),C3.gold,5);say('送到小美手上了，而且不是用猜的。','ok');await Promise.all([R[3].swing(),R[4].swing()]);names(true);ok()}]))}}),
  ['有沒有辦法讓對方自己站出來？','先按「對所有人喊」。','喊完會知道小美是 B2，再送給 B2。']);
 W.onTap=null;await next('<h2>你剛才做的事</h2>'+learn(['MAC 位址','ARP']),'換我當交換器');

 /* 二、當交換器 */
 const Q=[[1,2],[2,1],[4,3],[1,4]],tb={};let r=0,wt=null,wl=null;const lamp={};names(true,true);W.shot([0,6.2,20.5],[0,4.9,0],1800);
 for(const p of [1,2,3,4]){const o=ball(hub,.13,new THREE.MeshBasicMaterial({color:'#24383c'}),-.96+(p-1)*.64,-.4,.68,2);o.castShadow=false;lamp[p]=o;const l=W.label(p,hub.position.clone().add(V(-.96+(p-1)*.64,-.68,.75)),'port')}
 say('交換器剛開機，什麼都不記得。你來決定每一包要從哪個孔送出去。');
 const come=async()=>{const [f,t]=Q[r];wt=mail();await inn(f,wt);wt.position.set(0,6.25,1.6);wt.rotation.set(0,0,0);wl=W.label(`${D[f][1]} 給 ${D[t][1]}`,()=>wt.position.clone().add(V(0,.75,0)),'big gold frame')};await busy(come);
 W.onTap=p=>press('go'+p);
 await task(()=>{const [f,t]=Q[r];return{h:`<h2>第 ${r+1} 包，從孔 ${f} 進來</h2><p>寄件 <b class="mac">${D[f][1]}</b>，收件 <b class="mac">${D[t][1]}</b></p><table><tr><th>記得的編號</th><th>在哪個孔</th></tr>${Object.keys(tb).map(k=>`<tr><td>${k}</td><td>孔 ${tb[k]}</td></tr>`).join('')||'<tr><td colspan="2">（還沒有紀錄）</td></tr>'}</table><p>從哪裡送出去？也可以點房間。</p><div class="seg">${[1,2,3,4].filter(p=>p!=f).map(p=>`<button data-k="go${p}">孔 ${p}</button>`).join('')}<button data-k="goall">其他孔全送</button></div>`,
  b:Object.fromEntries([1,2,3,4,'all'].map(p=>['go'+p,async(ok,draw)=>{const know=tb[D[t][1]],home=()=>{wt.position.set(0,6.25,1.6);wt.rotation.set(0,0,0);W.root.add(wt)};
   if(p=='all'){if(know)return say(`表上明明寫著 ${D[t][1]} 在孔 ${know}，不用吵到大家。`,'bad');rm(wt);W.ring(V(0,4.75,1.4),C3.gold,7);await Promise.all([1,2,3,4].filter(x=>x!=f).map(async x=>{const m=mail();await out(x,m,760);await(x==t?yes:nope)(x,m)}))}
   else{if(!know)return say(`表上沒有 ${D[t][1]}，你怎麼知道是孔 ${p}？不確定的時候有別的做法。`,'bad');await out(p,wt);if(p!=know){await nope(p,wt);home();return say(`孔 ${p} 不是 ${D[t][1]}，被丟掉了。看看表。`,'bad')}await yes(p,wt)}
   W.unlabel(wl);tb[D[f][1]]=f;lamp[f].material.color.set(C3.gold).multiplyScalar(3);W.emit(hub.position.clone().add(V(-.96+(f-1)*.64,-.4,.8)),{n:16,v:1.6,l:.6,s:.25});const msg=`送到了。而且你看到 ${D[f][1]} 從孔 ${f} 寄信來，就順手記下來。`;
   if(++r==Q.length){W.onTap=null;for(const x in R)R[x].who.hop(3);W.shot([0,7.4,25],[0,4.9,0],1600);say('四包都處理好了。交換器就是這樣邊送邊學的。','ok');await wait(600);ok()}else{say(msg);await come();draw()}}]))}},
  ['先看收件編號有沒有在表上。','表上有，就只送那個孔。表上沒有，就全部都送。','四包依序是：全送、孔 1、全送、孔 4。']);
 await next('<h2>交換器會自己學</h2>'+learn(['交換器','廣播']),'來一題變化題');

 /* 三、小美換電腦 */
 W.shot([4.6,7.2,14.5],[3.6,6,0],1700);await busy(async()=>{await wait(900);const p=R[2].pc,y=p.position.y;W.whoosh(.6,300,2000);await tween(420,k=>p.scale.setScalar(1.001-k));R[2].g.remove(p);const n=R[2].pc=F3.pc(R[2].g,-1.9,-.9,{r:.3,c:'#e58fa0'});n.lit('#ffb3c4',1.6);await tween(480,k=>n.scale.setScalar(k*(1+.3*Math.sin(k*Math.PI))));W.emit(PT[2],{n:60,c:'#ffc4d0',v:4.4,l:1.1,up:2});W.chime(5);W.chime(7);R[2].who.hop(3);D[2][1]='E5';names(true);await wait(500);W.shot([0,7.4,25],[0,4.9,0],1500);const m=mail();await inn(1,m);await out(2,m);await nope(2,m)});
 say('<b>阿嬤：</b>「小美換了新電腦，IP 一樣是 .20，可是我又傳不過去了！」');
 await quiz('問題出在哪？','阿嬤的電腦還記著「.20 就是 B2」。新電腦的編號是 <b class="mac">E5</b>。',[['幫小美換一個新的 IP',false,'IP 沒有錯，換了反而要通知所有人。'],['清掉舊紀錄，重新喊一次「誰是 .20？」',true,'對。小美會回答 E5，紀錄更新後就通了。實際上這種紀錄過一陣子也會自動過期。'],['把阿嬤的網路線換掉',false,'線是好的，只是阿嬤的電腦還在找已經不在的 B2。']],['IP 沒變，變的是什麼？','紀錄裡的 B2 已經過時了，要怎麼得到新的編號？']);
 {const go=async()=>{const m=mail();await inn(1,m);rm(m);W.ring(V(0,4.75,1.4),C3.gold,7);await Promise.all([2,3,4].map(async p=>{const q=mail();await out(p,q);rm(q)}));const l=W.label('是我！現在是 E5',V(SX,Y2+2.35,2.8),'talk');const q=mail();await inn(2,q);await out(1,q);yes(1,q);await wait(900);W.unlabel(l)};go()}
 await next('<h2>為什麼要兩種地址</h2><p>MAC 像身分證字號，跟著機器走。IP 像住址，跟著位置走。IP 指出最終要去哪裡，途中的每一小段，則靠 MAC 交到下一台手上。</p>','完成這一站');
 finish(2,'IP 說明要去哪裡，MAC 說明是哪一台機器。不知道 MAC，就用 ARP 問大家。',['MAC 位址','ARP','交換器','廣播']);
}
