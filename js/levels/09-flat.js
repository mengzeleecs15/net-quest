"use strict";
/* ---------- 第 9 站：HTTP（平面備用版） ---------- */
async function level9flat(){
 const A=[90,190],B=[530,190],base=()=>{stage.innerHTML=line('M90 190H530')+house(90,190,'阿嬤')+srv(530,190,'照片網站')};
 base();say('<b>阿嬤：</b>「連上網站了，然後呢？它怎麼知道我要看哪張照片？」');
 await next('<h2>像在餐廳點餐</h2><p>連線接通之後，瀏覽器要送出<b>請求</b>，說明想做什麼、對哪個東西做。網站再送回<b>回應</b>。</p>','幫阿嬤點餐');
 const Ms=[['看貓的照片','GET','/cat.jpg'],['看大家的留言','GET','/comments'],['新增一則留言','POST','/comments']];let r=0,m='GET',p='/dog.jpg';
 await task(()=>{base();stage.insertAdjacentHTML('beforeend',`<g transform="translate(310 90)">${tag(`${m} ${p}`)}</g>`);return{h:`<h2>第 ${r+1} 件：${Ms[r][0]}</h2><b>動作</b>${seg('m',[['GET','GET（拿來看）'],['POST','POST（交資料）']],m)}<b>對象</b>${seg('p',['/cat.jpg','/dog.jpg','/comments'].map(x=>[x,x]),p)}`+goBtn('送出請求'),
  b:{'m:GET':()=>m='GET','m:POST':()=>m='POST',...Object.fromEntries(['/cat.jpg','/dog.jpg','/comments'].map(x=>['p:'+x,()=>p=x])),go:async(ok,draw)=>{await land([A,B],tag(`${m} ${p}`),700);const code=p=='/dog.jpg'?404:p=='/cat.jpg'&&m=='POST'?405:m=='POST'?201:200;await land([B,A],tag(code),700);
   if(code==404)return say('<b>404</b>：網站上沒有 /dog.jpg 這個東西。','bad');if(code==405)return say('<b>405</b>：照片不接受 POST，它只能拿來看。','bad');
   if(m!=Ms[r][1]||p!=Ms[r][2])return say(`<b>${code}</b>：網站照做了，但阿嬤要的是「${Ms[r][0]}」。`,'bad');if(++r==3){say('<b>201</b>：留言新增成功！三件事都辦好了。','ok');ok()}else{draw();say(`<b>${code}</b>：成功，東西送來了。下一件。`)}}}}},['想拿東西來看，還是想交東西出去？','同一個 /comments，GET 是看留言，POST 是新增留言。','GET /cat.jpg、GET /comments、POST /comments。']);
 await next('<h2>你剛才說的語言</h2>'+learn(['HTTP','GET 與 POST']),'看懂回應的數字');

 const Q=[[404,'找不到這個網址','me'],[500,'伺服器內部出錯','sv'],[301,'永久搬到新網址了','ok'],[403,'你沒有權限看','me'],[503,'伺服器忙不過來','sv']],N={ok:'沒壞，照指示走',me:'檢查我的請求',sv:'等網站那邊修'};let q=0;
 say('居民回報了五個畫面，數字各不相同。判斷該從哪裡著手。');
 await task(()=>{base();stage.insertAdjacentHTML('beforeend',`<text x="310" y="110" text-anchor="middle" font-size="72" font-weight="900" fill="var(--ink)">${Q[q][0]}</text>`+txt(310,150,Q[q][1]));return{h:`<h2>第 ${q+1} 個，共 5 個</h2><p><b>${Q[q][0]}</b>：${Q[q][1]}</p>${Object.entries(N).map(([k,t])=>`<button data-k="go${k}" style="display:block;width:100%;text-align:left;margin:8px 0">${t}</button>`).join('')}`,
  b:Object.fromEntries(Object.keys(N).map(k=>['go'+k,async(ok,draw)=>{const w=Q[q][2],c=Q[q][0];if(k!=w)return say({ok:'3 開頭是「請到別處去」，瀏覽器會自動跟過去。',me:'4 開頭表示網站認為請求有問題，例如網址打錯或沒登入。',sv:'5 開頭是網站自己出狀況，你重打網址也沒用。'}[w],'bad');if(++q==5){say('五個都判斷對了！','ok');ok()}else{draw();say(`對，${c} 是 ${(''+c)[0]} 開頭。`)}}]))}},['只看第一個數字就好。','3 是轉址，4 是請求有問題，5 是伺服器有問題。']);
 await next('<h2>看第一個數字就夠了</h2><table><tr><td>2 開頭</td><td>成功</td></tr><tr><td>3 開頭</td><td>到別處去</td></tr><tr><td>4 開頭</td><td>請求有問題</td></tr><tr><td>5 開頭</td><td>伺服器有問題</td></tr></table>'+learn(['狀態碼']),'來一題變化題');
 let path='/weather',fd='town';say('<b>小美：</b>「我在寫一個提醒帶傘的小程式，要跟氣象站拿資料，可是拿回來一大堆排版，程式看不懂！」');
 await task(()=>{stage.innerHTML=`<rect x="30" y="30" width="560" height="290" rx="4" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/><g style="font-family:Consolas,'Microsoft JhengHei',monospace">${(path=='/weather'?['&lt;h1&gt;今天天氣&lt;/h1&gt;','&lt;img src="cloud.png"&gt;','&lt;p&gt;看起來會下雨喔&lt;/p&gt;']:['{','　"town": "小鎮",','　"temp": 21,','　"rain": true','}']).map((t,i)=>left(56,120+i*38,t,fd&&t.includes(`"${fd}"`)?'font-weight="900"':'')).join('')}</g>`+left(50,68,`GET ${path} 的回應`,'font-weight="700"');
  return{h:`<h2>帶傘小程式</h2><b>跟誰拿？</b>${seg('p',[['/weather','/weather'],['/api/weather','/api/weather']],path)}<b>看哪個欄位決定帶不帶傘？</b>${seg('f',['town','temp','rain'].map(x=>[x,x]),fd)}`+goBtn('執行小程式'),b:{'p:/weather':()=>path='/weather','p:/api/weather':()=>path='/api/weather','f:town':()=>fd='town','f:temp':()=>fd='temp','f:rain':()=>fd='rain',go:async ok=>{await wait(300);if(path=='/weather')return say('這是給人看的網頁，程式找不到欄位。有沒有專門給程式用的？','bad');if(fd!='rain')return say(`小程式說：「${fd=='town'?'小鎮':'21'}，所以……要帶傘嗎？」這個欄位沒辦法回答。`,'bad');say('rain 是 true。小程式說：「今天記得帶傘！」','ok');ok()}}}},['兩個網址都切換看看，比較回應的樣子。','程式喜歡有欄位名稱的整齊資料。','選 /api/weather 和 rain。'],()=>{path='/api/weather';fd='rain'});
 await next('<h2>給程式用的窗口</h2>'+learn(['API']),'完成這一站');
 finish(9,'瀏覽器送出請求（動作＋對象），網站回應內容和狀態碼。看第一個數字就知道問題在哪邊。',['HTTP','GET 與 POST','狀態碼','API']);
}
