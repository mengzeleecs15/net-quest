"use strict";
/* ---------- 第 14 站：綜合診斷（平面備用版） ---------- */
const CK=[['電腦設定','看這台電腦的 IP 設定','IP 是 192.168.1.10，和閘道同一區','IP 是 192.168.7.10，閘道卻是 192.168.1.1','改正電腦的 IP 設定',3],
['閘道','敲敲家裡的路由器','路由器有回應','設定都對，但路由器完全沒有回應','重新啟動家裡的路由器',3],
['對外線路','敲敲遠方的 IP','198.51.100.20 有回應','路由器正常，但封包出了家門就到不了遠方','請人搶修斷掉的對外線路',5],
['查號台','查 www.photo.example','查到 198.51.100.20','遠方的 IP 敲得到，網址卻查不出 IP','換一台能用的 DNS 伺服器',8],
['連線','連到網站的 443','三向交握完成','IP 查到了，但連 443 時一直被擋','修正防火牆，放行 443',13],
['憑證','檢查網站的證件','名字、期限、簽發者都正確','連得上，但憑證 3 天前過期了','更新網站的憑證',12],
['網站回應','送出 GET /','200，網頁正常','加密連線正常，但網站回應 500','修理網站的程式',9]];
async function level14flat(){
 const cases=mix([0,1,2,3,4,5,6]).slice(0,3),who=['阿嬤','小美','阿公'];let c=0,res={},n=0;
 const draw7=()=>{stage.innerHTML=line('M50 150H570')+CK.map(([t],i)=>{const x=50+i*86.6,v=res[i];return `<circle cx="${x}" cy="150" r="25" fill="${v===1?'var(--c2)':v===0?'var(--c1)':'var(--paper)'}" stroke="var(--ink)" stroke-width="3"/><text x="${x}" y="158" text-anchor="middle" font-size="22" font-weight="900" fill="${v===undefined?'var(--ink)':'#fff'}">${v===1?'✓':v===0?'✕':i+1}</text>`+txt(x,i%2?100:205,t)}).join('')+txt(310,300,'從電腦到網站，問題藏在其中一段')};
 draw7();say('整個小鎮的電話同時響起，每個人都只說一句：<b>「網頁打不開！」</b>');
 await next('<h2>全部串起來</h2><p>打開一個網頁要依序通過七關，前面的關卡壞了，後面的檢查也會失敗。</p><p>你有七種檢查工具，要找出<b>第一個</b>壞掉的地方。總共三件，每次玩都不一樣。</p>','接第一通電話');
 await task(()=>{const f=cases[c];draw7();return{h:`<h2>第 ${c+1} 件，${who[c]}的網頁打不開</h2><b>檢查</b> <span class="mute">已用 ${n} 次</span><div class="seg">${CK.map(([,t],i)=>`<button data-k="goc${i}">${i+1}. ${t}</button>`).join('')}</div><b>動手修</b> <span class="mute">確定了再修</span><div class="seg">${CK.map((k,i)=>`<button data-k="gof${i}">${k[4]}</button>`).join('')}</div>`,
  b:{...Object.fromEntries(CK.flatMap((k,i)=>[['goc'+i,async(ok,draw)=>{n++;await wait(350);res[i]=i<f?1:0;draw();if(i<f)say(`<b>${k[1]}：</b>${k[2]}。這一段和前面都沒問題。`);else if(i==f)say(`<b>${k[1]}：</b>${k[3]}。`,'bad');else say(`<b>${k[1]}：</b>失敗。可能是這一段，也可能是更前面就壞了。`,'bad')}],
  ['gof'+i,async(ok,draw)=>{await wait(400);if(i!=f)return say(`修了${k[0]}，但網頁還是打不開。${i<f?'問題在更後面。':'問題在更前面。'}`,'bad');const used=n;if(++c==3){for(let j=0;j<7;j++)res[j]=1;draw7();say('全鎮恢復連線！','ok');ok();return}res={};n=0;draw();say(`修好了！${used?`你檢查了 ${used} 次。`+(used>3?'試試從中間開始查，可以更快。':'很有效率。'):'沒檢查就猜中，運氣真好。'}下一通電話又來了。`,'ok')}]]))}}},
  ['從中間（第 4 個）開始查。成功的話，問題在後面。失敗的話，問題在它或更前面。','要找的是「前一個成功、這一個失敗」的交界處。','綠色勾勾的下一站如果是紅叉，那就是壞掉的地方，修它。']);
 await next('<h2>你剛才用的方法</h2>'+learn(['分段排查']),'最後回顧一次');
 const F=['電腦確認自己的 IP，判斷對方是不是同一區','用 ARP 找到閘道，把封包交給它','經過閘道，向 DNS 查出網址對應的 IP','NAT 換上公開地址，路由器一站一站轉送','TCP 三向交握，掉包就重寄','檢查憑證，約好密碼，開始加密','送出 HTTP 請求，帶上 Cookie','網站回應 200，照片出現在螢幕上'];stage.innerHTML=`<path d="M40 40V330" stroke="var(--c2)" stroke-width="8"/>`;say('按下網址之後，到底發生了什麼事？');
 await busy(async()=>{for(let i=0;i<8;i++){await wait(450);stage.insertAdjacentHTML('beforeend',`<circle cx="40" cy="${36+i*41}" r="15" fill="var(--paper)" stroke="var(--c2)" stroke-width="4"/>${txt(40,43+i*41,i+1,'font-weight="700"')}`+left(68,43+i*41,F[i]));beep(400+i*50)}});
 await next('<h2>現在你看得懂了</h2><p>這八件事通常不到一秒就做完。剛開始時，這些名詞對你來說可能只是字，現在每一個你都親手做過。</p>','完成最後一站');
 finish(14,'遇到「連不上」，就把整條路切成幾段，一段一段確認，找到第一個壞掉的地方。',['分段排查']);
}
