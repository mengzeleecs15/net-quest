"use strict";
/* ---------- 第 8 站：查號台（3D） ---------- */
async function level8(){
 if(!W.init())return level8flat();
 W.open();
 const ME=V(-11.4,3.2,1.6),RS=V(-4.6,3.9,1),O=['root','tld','auth'],SV={root:[5.4,-5,8.6,'根伺服器',C3.red],tld:[11.2,.2,6.8,'管 .example 的伺服器',C3.teal],auth:[5,5,5,'photo.example 的伺服器','#d9a13f']},T={};let gran,op,words=[];
 const top=o=>V(SV[o][0],SV[o][2]+1.4,SV[o][1]);
 /* 查號塔：還不知道在哪的塔藏在霧裡 */
 const tower=o=>{const [x,z,h,n,c]=SV[o],g=new THREE.Group;g.position.set(x,.95,z);W.root.add(g);const st=mat(C3.cream);cyl(g,1.7,1.95,.5,8,mat('#8f8b7d'),0,.25,0);cyl(g,1.05,1.4,h-1.6,8,st,0,(h-1.6)/2+.4,0);for(let i=0;i<Math.floor(h-3);i++)box(g,.5,.62,.1,glow('#ffc672',1.3),0,1.5+i*1.15,1.22-i*.05).castShadow=false;cyl(g,1.45,1.2,.35,8,mat(c),0,h-1,0);cyl(g,1.05,1.05,1.1,8,st,0,h-.3,0);const l=new THREE.MeshBasicMaterial,b=cyl(g,.8,.8,.7,8,l,0,h-.3,0);b.scale.set(1.36,1,1.36);b.castShadow=false;mesh(new THREE.ConeGeometry(1.4,1.5,8),mat(c),g,0,h+.95,0);
  if(o=='root'){for(let i=0;i<7;i++){const a=i*.9,r=cyl(g,.1,.26,2.2,6,mat('#7a5136'),Math.cos(a)*1.9,.1,Math.sin(a)*1.9);r.rotation.set(Math.sin(a)*.95,0,-Math.cos(a)*.95)}}
  const fg=[M3.puff(W.root,x,h*.42+1,z+1.6,1.3,.8),M3.puff(W.root,x+.4,h*.75+1,z+1.5,1.1,.8)],s={know:0,hit:0,v:0};W.anim.push((t,dt)=>{s.v+=(s.know-s.v)*Math.min(1,dt*2.4);s.hit=Math.max(0,s.hit-dt*1.6);l.color.set(C3.gold).multiplyScalar(.12+s.v*1.3+s.hit*3);fg.forEach((f,i)=>{f.scale.setScalar(Math.max(.001,(1-s.v)*(1.3-i*.2)));f.position.x=x+(i?.4:0)+(calm?0:Math.sin(t*.5+i)*.25)})});s.lab=W.label('？',V(x,h+3.3,z),'plate');s.show=()=>{s.know=1;s.lab.el.textContent=innerWidth>760?n:{root:'根',tld:'.example',auth:'photo'}[o];s.lab.el.classList.add('gold')};T[o]=s;return s};
 const scene=known=>{M3.quay(32,17,3);O.forEach(tower);if(known)O.forEach(o=>{T[o].show();T[o].v=1});
  M3.cottage(W.root,-13,1,-1.6,{s:1.15});gran=M3.folk(W.root,-11.6,1,1.4,{coat:'#b85c6b',style:'bun',apron:'#f0e2c4',ry:.8});M3.table(W.root,-10.2,1.6,1,1.3);M3.laptop(W.root,-10.2,2,1.6,-.6);
  M3.desk3(W.root,-4.6,1.5,3.4,{c:C3.teal});op=M3.folk(W.root,-4.6,1.1,.2,{coat:'#2f6f9a',hair:'#3b2a24',style:'cap'});for(const k of [-1,1])box(W.root,.2,4.4,.2,mat('#6b4a2c'),-4.6+k*2,3.2,-.8);box(W.root,4.7,.25,2.7,mat(C3.gold,{roughness:.45}),-4.6,5.4,.2);M3.neon('查號台',-4.6,6.1,.6,{w:3,h:1});for(let i=0;i<3;i++){const p=cyl(W.root,.13,.13,.4,10,mat(C3.red),-5.7+i*.5,2.45,1.5);p.rotation.z=Math.PI/2}
  M3.lampost(-8,4.8);M3.lampost(.6,5.6);W.label('阿嬤',V(-11.6,3.7,1.4),'plate')};
 const cam=[[0,13.4,28.5],[0,4.5,0]];
 const ask=async(o,q,a,ms=700)=>{const m=W.tagged(q,RS);await W.run(m,[[W.arc(RS,top(o),1.6)]],ms);T[o].hit=1;W.tone(560,.14,.06,'triangle');m.lab.el.textContent=a;await wait(ms*.3);await W.run(m,[[W.arc(top(o),RS,1.6)]],ms);m.end()};

 say('');side('<h2>名字給人看，數字給機器用</h2>');
 await W.act({mood:'city',from:[[-30,5,16],[-10,3,0]],to:cam,ms:5200,build(){scene();
  /* 網址拆成三塊，從右邊開始一塊一塊點亮 */
  words=[['www',-3.9,2.7],['.photo',0,3.8],['.example',5,5.2]].map(([t,x,w])=>{const g=M3.neon(t,x-.6,10.6,-3,{w,h:1.35,c:'#fff0cf'}),m=g.children[1].material;W.anim.push(()=>m.color.setScalar(g.on?2.1:.42));return g})}});
 say('<b>阿嬤：</b>「我記得網址是 www.photo.example，可是電腦說它要的是數字！」');gran.no();
 await next('<h2>名字給人看，數字給機器用</h2><p>封包上只能寫 IP。所以打開網頁前，要先把網址換成 IP，像打電話前先查號碼。</p><p>沒有一台機器記得全世界的網址，得一層一層問。</p>','我來當查號台');
 let k=0;const RP=['我不知道答案，但 .example 歸這台管，去問它。','我只知道 photo.example 歸這台管，去問它。','www.photo.example 就是 198.51.100.20！'],NM={auth:'photo.example 的伺服器',tld:'管 .example 的伺服器',root:'根伺服器'};
 T.root.show();for(const o of O)W.node(o,V(SV[o][0],.9,SV[o][1]),top(o),1.9,SV[o][2]+1.6,2.2).ring.position.y=1.08;W.nodes[0].idle=.8;W.onTap=o=>W.press('go'+o);
 say('你是查號台的接線生。霧裡的塔，要有人告訴你在哪，你才找得到。');
 await task(()=>({h:`<h2>${['www','.photo','.example'].map((t,i)=>i>2-k?`<span style="border-bottom:4px solid currentColor">${t}</span>`:t).join('')} 在哪？</h2>${k?'<p class="mute">畫底線的是已經問到的部分。</p>':''}<p>你現在只知道：<b>${['根伺服器在哪裡','根伺服器、.example 在哪裡','三台都知道在哪裡了'][k]}</b></p><p>接下來問誰？也可以點塔。</p>${['auth','tld','root'].map(o=>`<button data-k="go${o}" style="display:block;width:100%;text-align:left;margin:8px 0">${NM[o]}</button>`).join('')}`,
  b:Object.fromEntries(O.map((o,i)=>['go'+o,async(ok,draw)=>{if(i>k){op.no();W.tone(170,.3,.09,'square');return say('你還不知道這台的地址，要有人告訴你才行。','bad')}say('去問問看……');W.nodes.forEach(n=>n.idle=0);await ask(o,'www 在哪？',i==2?'198.51.100.20':'去問下一台');if(i<k){W.nodes[k].idle=.8;return say('它的回答和剛才一樣，換問它介紹的那台吧。','bad')}
   words[2-i].on=1;W.chime(i*2+2);W.emit(words[2-i].position,{n:40,v:4,l:.9});k++;if(k==3){const m=W.tagged('198.51.100.20',RS);await W.run(m,[[W.arc(RS,ME,1.2)]],800);m.end();gran.hop(3);op.hop(2);W.ring(V(-11.6,1.1,1.4),C3.gold,4);W.onTap=null;say('查到了！阿嬤的電腦拿到 IP，可以開始連線了。','ok');await wait(500);ok()}else{T[O[k]].show();W.nodes[k].idle=.8;draw();say(`<b>${SV[o][3]}：</b>「${RP[i]}」`)}}]))}),['一開始你只認得一台，從它開始。','每一台都會介紹你去問更清楚的那台。','順序：根伺服器、.example、photo.example。']);
 await next('<h2>網址要從右邊讀</h2><p>先找 .example，再找 photo，最後找 www，範圍愈來愈小，像地址先看縣市再看街道。</p>'+learn(['DNS','網域階層']),'每次都要問三台嗎？');

 /* 二、紙條快取 */
 const Q=[[10,'photo','cache'],[45,'photo','cache'],[50,'music','ask'],[75,'photo','ask']];let r=0,bd;say('');
 const slip=(c,s=0)=>{const old=s>60;c.fillStyle=old?'#b98d78':'#fff3cf';c.fillRect(0,0,900,480);c.fillStyle=old?'#6b3a2c':'#2a2110';c.textBaseline='middle';c.font='900 56px "Microsoft JhengHei",sans-serif';c.fillText('photo.example',40,70);c.font='900 74px Consolas,monospace';c.fillText('198.51.100.20',40,170);c.font='900 46px "Microsoft JhengHei",sans-serif';c.fillText(old?'過期了！':'有效到第 60 秒',40,270);c.fillStyle='rgba(0,0,0,.16)';c.fillRect(40,330,820,60);c.fillStyle=old?'#c2452c':'#2c8a63';c.fillRect(40,330,820*Math.min(1,s/75),60);c.fillStyle='#1b2628';c.fillRect(40+820*.8-4,316,8,88);c.font='900 40px "Microsoft JhengHei",sans-serif';c.fillText(`現在第 ${s} 秒`,40,436)};
 await W.act({mood:'city',from:[[14,8,22],[4,4,0]],to:cam,ms:2600,build(){scene(true);bd=M3.board(-4.6,9.6,.4,6,3.2,slip,{post:false})}});
 say('第 0 秒時，你把答案抄在紙條上：photo.example 是 198.51.100.20，<b>有效 60 秒</b>。');let sec=0;
 const clock=async()=>{const a=sec,b=Q[r][0];await tween(700,q=>{const s=Math.round(a+(b-a)*q);if(s!=sec){sec=s;bd.up(s);if(s%5==0)W.tone(900,.03,.03,'square')}});const m=W.tagged(`${Q[r][1]}.example？`,ME);gran.hop(1);await W.run(m,[[W.arc(ME,RS,1)]],650);m.end()};await busy(clock);
 await task(()=>{const [t,n]=Q[r];return{h:`<h2>第 ${r+1} 題，共 4 題</h2><p>現在是第 <b>${t}</b> 秒，有人要查 <b>${n}.example</b>。</p><table><tr><th>紙條</th><th>答案</th><th>有效到</th></tr><tr><td>photo.example</td><td>198.51.100.20</td><td>第 60 秒</td></tr></table><div class="seg"><button data-k="gocache">用紙條回答</button><button data-k="goask">重新去問</button></div>`,
  b:Object.fromEntries(['cache','ask'].map(a=>['go'+a,async(ok,draw)=>{const w=Q[r][2];if(a!=w){op.no();return say(w=='cache'?'紙條還有效，直接回答就好，不用再跑一趟。':n=='music'?'紙條上沒有 music.example，不能亂答。':'紙條第 60 秒就過期了，對方可能已經搬家。','bad')}
   if(a=='ask'){say('重新去問三台……');for(const o of O)await ask(o,n+'？',o=='auth'?'找到了':'下一台',430)}else{W.emit(V(-4.6,8.4,1),{n:20,v:2.4,l:.6});W.tone(1046,.12,.07,'triangle')}
   const m=W.tagged('答案',RS);await W.run(m,[[W.arc(RS,ME,1)]],a=='cache'?320:650);m.end();gran.hop(1);W.chime(r+3);if(++r==4){sec=0;bd.up(0);say('用紙條一下就好，重問要跑三趟。感覺得到差別吧？','ok');await wait(500);ok()}else{say(a=='cache'?'瞬間回答完畢。':'重新問了三台，花了比較久。');await clock();draw()}}]))}},['先看名字對不對，再看時間過了沒。','第 60 秒之後的紙條不能用。','紙條、紙條、重問、重問。']);
 await next('<h2>記住答案，省下很多時間</h2>'+learn(['DNS 快取'])+'<p class="mute" style="margin-top:10px">這個有效時間也叫 TTL，和第 5 站封包上的 TTL 名字一樣，但這裡算的是秒數。</p>','來一題變化題');

 /* 三、搬家 */
 let hs;const OLD=V(-6,1,-1),NEW=V(7,1,-1);say('');
 await W.act({mood:'city',from:[[-18,5,16],[-6,3,0]],to:[[0,9,22],[0,3.6,0]],ms:2600,build(){M3.quay(28,14,9);for(const [p,t] of [[OLD,'舊地址'],[NEW,'新地址']]){cyl(W.root,3,3.1,.12,28,mat('#8f9a93'),p.x,1.05,p.z);W.label(t,V(p.x,.4,4.6),'plate')}hs=new THREE.Group;hs.position.copy(OLD);W.root.add(hs);box(hs,3.6,2.6,2.4,mat(C3.cream),0,1.3,0);box(hs,3.9,.22,2.7,mat(C3.blue),0,2.7,0);M3.photo(hs,0,1.5,1.27,2);M3.neon('照片網站',0,3.5,0,{w:3.4,h:1,p:hs});[-9.6,-8.2,1].forEach((x,i)=>M3.folk(W.root,x,1,3+i*.6,{coat:['#b85c6b','#5f7a9a','#e0a13c'][i],style:['bun','cap','tails'][i],hair:['#dcd8d0','#e6e2da','#4a2d22'][i],ry:.6-i*.4}));M3.lampost(0,4.6)}});
 say('照片網站<b>後天要搬家</b>，會換新的 IP。現在紙條的有效時間是 1 天。');
 await quiz('怎麼搬才不會有人走錯？','搬家後，拿著舊紙條的人會跑去舊地址，最久會錯一整天。',[['搬完之後，再把有效時間改成 5 分鐘',false,'太晚了。大家手上的舊紙條還是寫著 1 天。'],['現在就把有效時間改成 5 分鐘，後天再搬',true,'對。到後天，舊的 1 天紙條都過期了，大家手上只剩 5 分鐘的，很快就會查到新地址。'],['把有效時間改成 1 年，讓大家記牢一點',false,'那會有人整整一年都走錯。']],['紙條寫好之後就不能遠端修改，只能等它過期。']);
 await busy(async()=>{W.whoosh(1,150,900,.25);await tween(1200,q=>{hs.position.lerpVectors(OLD,NEW,q);hs.position.y=1+Math.sin(q*Math.PI)*4;hs.rotation.z=Math.sin(q*Math.PI*2)*-.12});W.shake(.5);W.noise(.4,400,60,.4);W.emit(NEW,{n:80,c:'#d9c9a8',v:6,l:1});W.ripple(7,8);await Promise.all([0,1,2].map(async i=>{await wait(1+i*220);const m=M3.mail();await W.run(m,[[W.arc(V(-10+i*5,2.6,3.4),V(7,3,.4),2)]],800);W.root.remove(m);W.chime(i+4)}))});
 await next('<h2>「我這邊可以，你那邊不行」</h2><p>網站剛搬家時，有人連得到、有人連不到，常常就是因為各自手上的紙條新舊不同。</p>','完成這一站');
 finish(8,'DNS 把網址換成 IP：從根開始一層一層問，問到後記一段時間，過期再重問。',['DNS','網域階層','DNS 快取']);
}
