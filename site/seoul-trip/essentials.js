"use strict";
const forecastBase=[
 {lo:-7,hi:-1,desc:'多云，有小雪',type:'snow'},
 {lo:-5,hi:2,desc:'大部分多云',type:'cloud'},
 {lo:-5,hi:3,desc:'上午有雪和冰霰',type:'snow'},
 {lo:-4,hi:4,desc:'晴',type:'sun'}
];
const forecastDates=forecastBase.map((_,i)=>'2026-12-'+(28+i));
let weatherBusy=false;
const lookDetails=[
 ['落地换装','把羽绒服和手套放在随身包里，出航站楼前穿上。晚上走弘益路，鞋底抓地力比鞋跟高度更重要。'],
 ['室内外切换','百货里暖，选开衫配薄打底，试衣服方便。傍晚汉南洞有坡，换防滑平底鞋，进店再收起围巾。'],
 ['去遁村洞','选宽松拉链外套或开襟上衣，减少穿脱时蹭脸。转车尽量走室内通道，给找电梯留十分钟。'],
 ['回深圳','里面穿轻薄长袖，外面叠保暖层。登机后把羽绒服装进收纳袋，到深圳再按当地气温减衣。']
];
function currentCast(i){const r=state.weather?.[forecastDates[i]];return r&&Number.isFinite(r.lo)&&Number.isFinite(r.hi)&&r.stamp?r:forecastBase[i]}
function lookFor(i){
 let f=currentCast(i),cold=f.lo<=-5?'中长羽绒服、保暖打底、厚袜':f.lo<=0?'羽绒外套、针织衫、保暖长裤':f.lo<10?'厚外套、针织衫和长裤':'轻外套和长袖';
 return cold+({snow:'，加防水防滑鞋和手套',rain:'，带折伞和防水鞋',sun:'，带太阳镜',cloud:'，备一条围巾'})[f.type]+'。'
}
function skyIcon(t){
 return '<svg viewBox="0 0 58 54" width="48" height="45" aria-hidden="true" fill="none"><g transform="'+(t==='sun'?'translate(4 6)':'translate(9 0)')+'"><path d="M25 1v5m0 28v5M6 20h5m28 0h5M11 6l4 4m20 20 4 4M39 6l-4 4M11 34l4-4" stroke="#e2931d" stroke-width="2.7" stroke-linecap="round"/><circle cx="25" cy="20" r="11.7" fill="#ffbf47"/></g>'+(t==='sun'?'':'<path d="M13 39C-2 39 1 22 13 22C18 5 39 11 39 23C53 20 56 39 43 39Z" fill="#fff" stroke="#8faabd" stroke-width="1.7"/>')+(t==='snow'?'<path d="M10 47h10m-5-5v10m12-5h10m-5-5v10M11 43l8 8m0-8-8 8m17-8 8 8m0-8-8 8" stroke="#4f8eae" stroke-width="1.6" stroke-linecap="round"/>':t==='rain'?'<path d="M15 43l-4 7m16-7-4 7m16-7-4 7" stroke="#4f8eae" stroke-width="3" stroke-linecap="round"/>':'')+'</svg>'
}
function weatherLine(i,compact=false){
 let w=currentCast(i);
 return '<span class="skyrow">'+skyIcon(w.type)+'<span class="grow"><strong>首尔 · '+esc(w.desc)+'</strong><small>'+(w.stamp?'更新于 '+esc(w.stamp):'12 月 20 日预报')+'</small></span><b>'+w.lo+'° 至 '+w.hi+'°C</b></span>'+(compact?'':'<div class="layers"><b>'+lookDetails[i][0]+'</b> '+lookFor(i)+'<p>'+lookDetails[i][1]+'</p></div>')
}
function weatherStrip(){
 return '<section class="skyline">'+btn('weather','<span>'+ic('sun',19)+' 首尔四日天气</span><span class="skyhint">穿衣建议</span>','skyhead')+'<div class="skycols">'+forecastDates.map((v,i)=>{let w=currentCast(i);return btn('weather:'+i,'<strong>'+(28+i)+' 日</strong>'+skyIcon(w.type)+'<span>'+w.lo+'° ~ '+w.hi+'°</span>','','12月'+(28+i)+'日 '+w.desc+'，查看穿衣建议')}).join('')+'</div><small>'+weatherSource()+'</small></section>'
}
function weatherSource(){
 let dates=forecastDates.map((_,i)=>currentCast(i).stamp).filter(Boolean);
 return dates.length?(dates.length===4&&new Set(dates).size===1?'天气更新于 '+esc(dates[0])+' · 韩国时间':'部分日期已刷新 · 逐日查看预报时间'):'12 月 20 日预报 · 可点开更新'
}
function dayCast(i){
 return '<section class="daycast">'+weatherLine(i)+btn('weather:'+i,'天气更新与四日穿搭','plain')+'</section>'
}
function showWeather(first=0){
 modal('首尔天气与穿衣','<p class="muted">预报为首尔市区当地日最低与最高气温。远期雨雪有变化，出门前再核对一次。</p>'+actions(btn('getcast:'+first,weatherBusy?'更新中…':'更新四日预报','btn accent')+link('https://www.weather.go.kr/w/index.do','韩国气象厅'))+'<small id="weatherStatus" role="status"></small>'+[first,...[0,1,2,3].filter(x=>x!==first)].map(i=>'<div class="daycast"><h3>12 月 '+days[i].day+' 日 · '+days[i].area+'</h3>'+weatherLine(i)+btn('day:'+i,'当天行程','plain')+'</div>').join('')+'<small>初始值为 12 月 20 日查询的首尔预报。更新使用 '+link('https://open-meteo.com/','Open-Meteo','creditlink')+' 的首尔市中心预报，不用手机定位。未取得新数据时保留已标日期的预报。时间均按韩国当地时间。</small>')
}
function skyCode(n){
 if(n===0||n===1)return ['sun',n?'大部晴朗':'晴'];
 if([56,57,66,67,71,73,75,77,85,86].includes(n))return ['snow',[56,57,66,67].includes(n)?'冻雨':'有雪'];
 if(n>=51)return ['rain',n>=95?'雷雨':'有雨'];
 return ['cloud',n>=45?'有雾':n===3?'阴':'多云']
}
async function refreshWeather(first){
 if(weatherBusy)return;
 const live=$('#weatherStatus');if(live)live.textContent='正在查询首尔天气…';
 weatherBusy=true;
 let timerId,msg='';
 try{
  const control=new AbortController();timerId=setTimeout(()=>control.abort(),9500);
  const response=await fetch('https://api.open-meteo.com/v1/forecast?latitude=37.55&longitude=126.98&timezone=Asia%2FSeoul&past_days=4&forecast_days=16&daily=weather_code,temperature_2m_max,temperature_2m_min',{cache:'no-store',signal:control.signal,referrerPolicy:'no-referrer'});
  if(!response.ok)throw Error('offline');
  const data=(await response.json()).daily;let countNew=0;
  const nowK=new Date(Date.now()+9*3600e3).toISOString(),stamp=nowK.slice(5,16).replace('T',' ');
  for(let date of forecastDates){
   let i=data.time.indexOf(date);if(i<0||date<nowK.slice(0,10))continue;
   let hi=data.temperature_2m_max[i],lo=data.temperature_2m_min[i],wc=data.weather_code[i];
   if(![hi,lo,wc].every(Number.isFinite)||hi<lo)continue;
   let [type,desc]=skyCode(wc);state.weather??={};state.weather[date]={lo:Math.round(lo),hi:Math.round(hi),type,desc,stamp};countNew++;
  }
  if(countNew){save();render(true);msg='已更新 '+countNew+' 天，其他日期保留原预报。';if(countNew===4)msg='四天预报已更新。'}
  else msg='服务暂未返回这些日期的新预报，已保留原有数据。'
 }catch{msg='暂时无法更新。下方仍是标注日期的预报，可查看韩国气象厅。'}
 finally{clearTimeout(timerId);weatherBusy=false}
 if(live?.isConnected){showWeather(first);$('#weatherStatus').textContent=msg}
}
const airlineTrips=[
 ['12 月 28 日 · 周一','ZH633','09:35','深圳宝安','SZX · T3','13:55','仁川国际','ICN · T1','3 小时 20 分','https://flyteam.jp/flightnumber/ZH633'],
 ['12 月 31 日 · 周四','ZH634','14:55','仁川国际','ICN · T1','18:05','深圳宝安','SZX · T3','4 小时 10 分','https://flyteam.jp/en/airline_route/icn_szx/flight_schedule']
];
function aircard(idx,small=false){
 const [date,no,t,a,b,u,c,d,duration,url]=airlineTrips[idx];
 const airportKo=code=>'<small lang="ko">'+(code.startsWith('SZX')?'선전 바오안공항':'인천국제공항')+'</small>';
 return '<section class="boarding"><div class="airtop"><b>'+date+'</b><strong>深圳航空 · '+no+'</strong></div><div class="airbody"><div><strong>'+t+'</strong>'+a+airportKo(b)+'<small>'+b+'</small></div><div class="flyto">'+ic('plane',22)+'<small>'+duration+'</small></div><div><strong>'+u+'</strong>'+c+airportKo(d)+'<small>'+d+'</small></div></div>'+(small?btn('flight','往返航班 · 当地时间','plain'):'<p>'+(idx?'10:00 从民宿出门，预计 11:10–11:30 到 T1。预留退税、托运及安检时间，登机口以当日屏幕为准。':'出发建议 06:35 前到深圳机场。落地后先取箱子去盐仓（염창）民宿，再轻装去弘大（홍대）。')+'</p>'+actions(link(url,'班表来源')+btn('day:'+(idx?3:0),'当天行程')+(!idx?btn('arrival','落地到入住','btn accent'):'')))+'</section>'
}
function flights(){
 modal('深圳往返首尔','<p>起降时间均为当地时间，首尔快 1 小时。按机票和 12 月公开班表整理，实际航站楼、柜台与登机时间以航司通知为准。</p>'+aircard(0)+aircard(1)+actions(btn('air5:in','去程分步指引')+btn('air5:out','返程分步指引'))+actions(markAt('incheon','仁川机场地图')+link(U.routeairport0,'仁川机场官网')+btn('route:0','机场交通')+btn('gallery:sz:0','深圳机场实拍')+btn('gallery:incheon:0','仁川机场实拍')))
}
const arrivalText='안녕하세요! 12월 28일에 두 명이 방문할 예정입니다. 항공편은 인천공항에 13시 55분 도착 예정이고, 숙소에는 16시~17시쯤 도착할 것 같습니다. 15시부터 셀프 체크인이 가능한가요? 조금 일찍 도착하면 짐을 어디에 맡길 수 있나요? 비용도 알려 주세요. 두 침실 모두 바닥난방이 되나요? 도착 전에 난방을 켜 주실 수 있을까요? 염창역에서 엘리베이터가 있는 출구와 숙소까지 오는 길도 부탁드립니다. 감사합니다!';
function etaClock(m){return (m>=1440?'次日 ':'')+String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function etaBody(value){
 if(!/^\d\d:\d\d$/.test(value))return '请选择走出海关的时间。';
 let [h,m]=value.split(':').map(Number),z=h*60+m;
 return '<div class="etarow"><span>铁路换地铁</span><b>'+etaClock(z+70)+'–'+etaClock(z+90)+'</b></div><div class="etarow"><span>普通出租车</span><b>'+etaClock(z+50)+'–'+etaClock(z+80)+'</b></div><small>'+(z+50<900?'可能早于 15:00 到，先向房东确认放箱地点。':z+90>1020?'晚到就缩短购物，先入住，别赶时间。':'预计已过 15:00，先去民宿放下行李。')+'</small>'+saveTime5(value)
}
function arrivalPlan(){
 modal('落地后先去放行李',aircard(0,true)+actions(btn('air5:in','按步骤去民宿','btn accent')+btn('myhome','给司机看地址'))+'<div class="etahead"><b>按原计划，约 15:50–16:55 到民宿</b><p>13:55 落地，入境、取箱和过海关较顺利时约 45–90 分钟，约 14:40–15:25 走到到达大厅。铁路到门口另留 70–90 分钟，已含找电梯、等车和末段步行。遇到降雪或排队请按两小时以上准备，到达较晚就减少购物。</p></div><div class="etabox"><label>按实际出海关时间重算（韩国时间）<input type="time" id="exittime" value="'+fClock(fState(0).exit||910)+'"></label><div id="etaoutput" aria-live="polite">'+etaBody(fClock(fState(0).exit||910))+'</div></div>'+route(0)+'<h3 class="spaced">箱子放好再出门</h3><p>按 15:00 后入住安排。爱彼迎同号房源列有行李寄存，提前放箱的时段、位置和收费仍需房东确认。若提前到且没确认，先在机场稍作休息。不要把行李留在门外。</p><p>16:30 后到民宿可省掉大创（다이소）。若很晚，先在盐仓（염창）吃饭休息。</p>'+actions(btn('hostmsg','给房东的韩文','btn accent')+btn('stay','民宿实拍与入住')+btn('atlas:y','盐仓站地图')+link('https://www.airportrailroad.com/train/normal/introduce','机场铁路')))
}
function hostMessage(){
 copyText=arrivalText;
 modal('发给房东','<p>两人预计 28 日 16:00–17:00 到，想确认 15:00 后能否自助入住、如果早到在哪里放行李及费用、两间卧室是否都有地暖、能否提前开暖气，以及哪一个出口有电梯。</p><p class="hostko" lang="ko">'+esc(arrivalText)+'</p>'+actions(btn('copycard',ic('copy',16)+' 复制韩文','btn accent')+link(U.room,'查看爱彼迎房源')+btn('arrival','到达时间估算'))+'<small>请在你的预订消息里发送，尚未代发。</small>')
}
function priorityStops(){
 return '<div class="prioritystops">'+[['stay','stay',1,'三晚住宿','盐仓 · Line9 Stay','15:00 起入住　先放行李'],['rrpage','rr',1,'必逛','RR 汉南旗舰店','29 日 17:50　预留 1 小时']].map(([a,k,j,s,n,t])=>btn(a,shot(k,j)+'<span class="staytag">'+ic(k==='stay'?'home':'heart',14)+s+'</span><span class="prioritytext"><b>'+n+'</b><small lang="ko">'+(k==='stay'?'염창역 인근 숙소':'레스트앤레크레이션 한남')+'</small><small>'+t+'</small></span>','prioritytile')).join('')+'</div>'
}
function rrPage(){
 const s=shops.find(g=>g.id==='rr');
 modal('RR · 汉南旗舰店','<div class="rrlead"><b>12 月 29 日 17:50–18:50　必逛</b><p>Rest & Recreation 汉南店每天 11:00–20:00 营业。先试长袖和鞋，再看配饰。18:50 出门，步行约 15–25 分钟去吃韩牛牛小肠（한우곱창）。</p></div>'+story('rr',1,{skip:true})+'<div class="addr" lang="ko"><b>레스트앤레크레이션 한남 플래그십 스토어</b><br>서울 용산구 이태원로42길 56</div>'+actions(map('rr','门店地图')+btn('route:3','从现代百货出发')+link(U.shopweb5,'官网地址与时间'))+'<h3 class="spaced">店内试穿</h3>'+actions(btn('shop:rr','查看 RR 全部 '+catalog6.rr.length+' 个款色','btn accent')+btn('day:1','29 日路线'))+'<small>线上参考价可能与门店不同。若百货排队，16:40 先结账，保留 RR 的时间。</small>')
}
function essentials(cmd){
 let [k,v]=cmd.split(':');
 if(k==='arrival')arrivalPlan();else if(k==='flight')flights();else if(k==='hostmsg')hostMessage();else if(k==='rrpage')rrPage();else if(k==='weather')showWeather(+v||0);else if(k==='getcast')refreshWeather(+v||0);else return false;
 return true
}
document.addEventListener('input',e=>{if(e.target.id==='exittime')$('#etaoutput').innerHTML=etaBody(e.target.value)});
