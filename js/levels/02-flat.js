"use strict";
/* ---------- 第 2 站：MAC、ARP、交換器（平面備用版） ---------- */
async function level2flat(){
 const D={1:['阿嬤','A1',80,80],2:['小美','B2',540,80],3:['冰箱','C3',80,260],4:['印表機','D4',540,260]},SW=[310,170];
 let code={A1:1,B2:2,C3:3,D4:4};
 const net2=(names,port)=>{stage.innerHTML=Object.values(D).map(d=>line(`M${SW}L${d[2]} ${d[3]}`)).join('')+`<rect x="262" y="146" width="96" height="48" rx="4" fill="var(--ink)"/>`+txt(310,177,'交換器','style="fill:#fff"')+Object.entries(D).map(([p,d])=>house(d[2],d[3],names||p==1?d[0]:'？？？')+txt(d[2],d[3]+74,d[1],'font-weight="700" style="fill:var(--c1)"')+(port?`<g transform="translate(${SW[0]+(d[2]-SW[0])*.34} ${SW[1]+(d[3]-SW[1])*.34})"><circle r="15" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/><text y="7" text-anchor="middle" font-size="19">${p}</text></g>`:'')).join('')};
 const pos=p=>[D[p][2],D[p][3]];
 net2();say('<b>阿嬤：</b>「我知道小美的 IP 是 192.168.1.20，可是交換器說它只認得機器上的編號？」');
 await next('<h2>兩種地址</h2><p>每張網路卡出廠時都有一組編號，圖上用紅字表示，例如 <b>B2</b>。</p><p class="mute">真正的編號比較長，像 3C-22-FB-A1-07-9E，這裡縮短成兩個字。上一站為了簡單，先讓交換器看 IP，其實它看的是這組編號。</p><p>你手上只有 IP，卻要先知道對方的編號才能送。</p>','幫阿嬤找人');
 let asked=false;
 await task(()=>{net2(asked);return{h:`<h2>要送給 192.168.1.20</h2><p>${asked?'小美回答了：「192.168.1.20 是我，我的編號是 <b>B2</b>。」':'哪一台才是 192.168.1.20？你可以猜，也可以問。'}</p>${asked?'':goBtn('對所有人喊：誰是 .20？','goask')}<p style="margin-top:12px">直接送給：</p><div class="seg">${['B2','C3','D4'].map(c=>`<button data-k="go${c}">${c}</button>`).join('')}</div>`,
  b:{goask:async(ok,draw)=>{const a=await fly([pos(1),SW],tag('誰是 .20？'));a.remove();await Promise.all([lose([SW,pos(3)],tag('誰？')),lose([SW,pos(4)],tag('誰？')),land([SW,pos(2)],tag('誰？'))]);await land([pos(2),SW,pos(1)],tag('我是 B2'));asked=true;draw();say('大家都聽到了，只有小美回答。冰箱和印表機發現不是自己，就不理會。')},
  ...Object.fromEntries(['B2','C3','D4'].map(c=>['go'+c,async(ok)=>{const p=code[c];if(p!=2){await lose([pos(1),SW,pos(p)]);return say(`${c} 說：「我不是 192.168.1.20。」丟掉了。`,'bad')}await land([pos(1),SW,pos(2)]);if(!asked)return say('被你猜中了！但運氣不能每次都靠，有沒有可靠的辦法？','bad');say('送到小美手上了，而且不是用猜的。','ok');ok()}]))}}},
  ['有沒有辦法讓對方自己站出來？','先按「對所有人喊」。','喊完會知道小美是 B2，再送給 B2。']);
 await next('<h2>你剛才做的事</h2>'+learn(['MAC 位址','ARP']),'換我當交換器');

 const Q=[[1,2],[2,1],[4,3],[1,4]],tb={};let r=0;
 say('交換器剛開機，什麼都不記得。你來決定每一包要從哪個孔送出去。');
 await task(()=>{const [f,t]=Q[r];net2(true,true);stage.insertAdjacentHTML('beforeend',`<g transform="translate(310 110)">${tag(`${D[f][1]} 給 ${D[t][1]}`)}</g>`);
  return{h:`<h2>第 ${r+1} 包，從孔 ${f} 進來</h2><p>寄件 <b>${D[f][1]}</b>，收件 <b>${D[t][1]}</b></p><table><tr><th>記得的編號</th><th>在哪個孔</th></tr>${Object.keys(tb).map(k=>`<tr><td>${k}</td><td>孔 ${tb[k]}</td></tr>`).join('')||'<tr><td colspan="2">（還沒有紀錄）</td></tr>'}</table><p>從哪裡送出去？</p><div class="seg">${[1,2,3,4].filter(p=>p!=f).map(p=>`<button data-k="go${p}">孔 ${p}</button>`).join('')}<button data-k="goall">其他孔全送</button></div>`,
  b:Object.fromEntries([1,2,3,4,'all'].map(p=>['go'+p,async(ok,draw)=>{const know=tb[D[t][1]];
   if(p=='all'){if(know)return say(`表上明明寫著 ${D[t][1]} 在孔 ${know}，不用吵到大家。`,'bad');await Promise.all([1,2,3,4].filter(x=>x!=f).map(x=>(x==t?land:lose)([SW,pos(x)])))}
   else{if(!know)return say(`表上沒有 ${D[t][1]}，你怎麼知道是孔 ${p}？不確定的時候有別的做法。`,'bad');if(p!=know){await lose([SW,pos(p)]);return say(`孔 ${p} 不是 ${D[t][1]}，被丟掉了。看看表。`,'bad')}await land([SW,pos(p)])}
   tb[D[f][1]]=f;const msg=`送到了。而且你看到 ${D[f][1]} 從孔 ${f} 寄信來，就順手記下來。`;if(++r==Q.length){say('四包都處理好了。交換器就是這樣邊送邊學的。','ok');ok()}else{draw();say(msg)}}]))}},
  ['先看收件編號有沒有在表上。','表上有，就只送那個孔。表上沒有，就全部都送。','四包依序是：全送、孔 1、全送、孔 4。']);
 await next('<h2>交換器會自己學</h2>'+learn(['交換器','廣播']),'來一題變化題');
 D[2][1]='E5';net2(true);say('<b>阿嬤：</b>「小美換了新電腦，IP 一樣是 .20，可是我又傳不過去了！」');
 await quiz('問題出在哪？','阿嬤的電腦還記著「.20 就是 B2」。新電腦的編號是 E5。',[['幫小美換一個新的 IP',false,'IP 沒有錯，換了反而要通知所有人。'],['清掉舊紀錄，重新喊一次「誰是 .20？」',true,'對。小美會回答 E5，紀錄更新後就通了。實際上這種紀錄過一陣子也會自動過期。'],['把阿嬤的網路線換掉',false,'線是好的，只是阿嬤的電腦還在找已經不在的 B2。']],['IP 沒變，變的是什麼？','紀錄裡的 B2 已經過時了，要怎麼得到新的編號？']);
 await next('<h2>為什麼要兩種地址</h2><p>MAC 像身分證字號，跟著機器走。IP 像住址，跟著位置走。IP 指出最終要去哪裡，途中的每一小段，則靠 MAC 交到下一台手上。</p>','完成這一站');
 finish(2,'IP 說明要去哪裡，MAC 說明是哪一台機器。不知道 MAC，就用 ARP 問大家。',['MAC 位址','ARP','交換器','廣播']);
}
