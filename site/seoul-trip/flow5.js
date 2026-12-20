"use strict";
// Minutes in the local time printed on each itinerary card. Only the outbound
// departure is converted when comparing with the Seoul clock.
const fNames=[
 ['深圳值机与早餐','ZH633 飞往仁川','机场铁路 · 去盐仓','入住放好行李','602 路去弘大','欧利芙洋','MUSINSA 美妆','大创','土豆猪骨汤','回盐仓'],
 ['豆芽汤饭','前往汝矣岛','洗发剪发','现代百货 · 午饭','领券与圣诞村','试衣服','下午茶','试鞋与结账','出发去汉南洞','RR 汉南旗舰店','梨泰院烤牛小肠','回盐仓'],
 ['紫菜包饭','出发去遁村洞','参鸡汤','诊所登记','Cellody 面诊','本粥','回民宿收行李'],
 ['宝承会馆','退房去机场','退税、值机与安检','机场午饭','ZH634 飞往深圳']
];
const fixedStops=[[0,1],[1,2,8,9],[3,4],[1,2,4]];
const fOptional=[[7],[4,6,7],[0],[0,3]];
const fPriority=(d,i)=>fixedStops[d].includes(i)?(d===1&&i===9?'必逛':d===1&&i===2||d===2&&i===4?'拟约':'固定'):fOptional[d].includes(i)?'可选':'推荐';
const fClock=m=>m==null?'待定':(m>=1440?'次日 ':'')+String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
function fMinutes(v){let a=String(v).match(/(\d\d?):(\d\d)/);return a?60*Number(a[1])+Number(a[2]):null}
function fState(d){return state.flex?.[d]||{}}
function fSave(d,val){state.flex??={};state.flex[d]=val;save()}
function fPlan(d,st=fState(d)){
 const rows=days[d].events.map((e,i)=>({i,name:fNames[d][i],tag:fPriority(d,i),base:fMinutes(e[0]),t:fMinutes(e[0]),skip:false,done:!!st.done?.[i],lock:fixedStops[d].includes(i)}));
 const drop=(i,why)=>{if(!rows[i].lock&&!rows[i].done)rows[i].skip=why};
 const shift=(i,n)=>{if(!rows[i].lock&&!rows[i].done&&rows[i].base!=null)rows[i].t=rows[i].base+n};
 const delay=st.late||0,ext=st.extra||0;
 if(d===0){
  const leave=st.exit||0,rides=st.byTaxi?80:90;
  if(st.byTaxi)rows[2].name='普通出租车 · 去盐仓';
  if(leave){rows[2].t=leave;rows[3].t=Math.max(900,leave+rides)}
  let slip=Math.max(0,rows[3].t+30-1030)+delay;
  for(let i=4;i<10;i++)shift(i,slip+(i>=6?ext:0));
  // Use the upper end of the road-time estimate for a newly entered arrival.
  if(leave)for(let i=5;i<10;i++)rows[i].t+=5;
  if(slip+ext>5||leave&&rows[3].t>990){
   drop(7,'先省掉大创');
   for(let i of [8,9]){rows[i].t=Math.max(rows[i].base,rows[i].t-45)}
  }
  if(rows[5].t>=1110){drop(6,'只逛一家');for(let i of [8,9])rows[i].t-=35}
  if(rows[5].t>=1170){for(let i of [4,5,6,7,8,9])drop(i,'晚到，留在盐仓')}
 }
 if(d===1){
  if(delay>=30)drop(0,'早餐改外带');else shift(0,delay);
  let add=ext;
  if(add>=30)drop(6,'多留时间试衣');
  if(add>=60)drop(7,'留时间结账去 RR');
  
  if(st.lunch){if(st.lunch>=30)drop(4,'先吃午饭');shift(3,st.lunch);shift(4,st.lunch);shift(5,Math.max(0,st.lunch-35))}
  const fittingEnd=Math.min(1000,rows[5].t+115+add);
  if(fittingEnd>930)drop(6,'留时间试鞋');
  if(!rows[6].skip)shift(6,Math.max(0,fittingEnd-915));
  if(!rows[7].skip)shift(7,Math.max(0,fittingEnd-950));
 }
 if(d===2){
  if(delay>45)drop(0,'路上简单吃');else shift(0,delay);
  let delta=Math.min(delay,30);shift(1,delta);shift(2,delta);
  if(st.end!=null){rows[5].t=Math.max(st.end,900);rows[6].t=rows[5].t+45}
 }
 if(d===3){if(delay>15)drop(0,'不要推迟退房');else shift(0,delay)}
 if(st.mode==='easy')for(let i of [[6,7],[4,6,7],[0],[0,3]][d])drop(i,'轻松安排');
 if(st.mode==='snow')for(let i of [[7],[4],[],[0]][d])drop(i,'雨雪少走路');
 for(let i of st.omit||[])if(rows[i])drop(i,'手动跳过');
 for(let i of st.keep||[])if(rows[i]&&!(d===0&&rows[5].t>=1170))rows[i].skip=false;
 return rows
}
function rowTime(d,i,original,rows=fPlan(d)){
 const a=rows[i];if(a.skip)return '已跳过';
 if(a.t==null||a.base===a.t)return original;
 return fClock(a.t)
}
function sketchTime(d,j,v){
 const i=routeArt[d].nodes[j][2];
 if((d===0&&j===0)||(d===3&&j===3))return v;
 if(d===1&&j===1)return rowTime(d,3,v);
 if(d===0&&j===2){let rr=fPlan(0).slice(5,8).find(x=>!x.skip);return rr?fClock(rr.t):'盐仓休息'}
 return rowTime(d,i,v)
}
function fMessage(d,st=fState(d),rows=fPlan(d,st)){
 const hints=[];
 if(st.mode==='snow')hints.push(['先放箱子，弘益路只留两家相邻的美妆店。雪大就留在盐仓。','走地下通道进百货。16:40 开始结账，去 RR 优先打车，堵车则坐地铁。','午餐和登记都在遁村洞站一带。多留找电梯时间，回程可叫车。','优先走铁路，早餐外带。若有延误预警，提前去机场。'][d]);
 if(st.mode==='easy')hints.push(['弘大只逛一家，早吃晚饭。','取消可选停留，试完衣服在百货休息，保留 RR。','上午休息，先去遁村洞吃饭。结束后可直接回住处。','省去两段坐下吃饭的时间，饿了就近买外带。'][d]);
 if(d===0){
  if(rows[4].skip)hints.push('晚到或放弃商圈行程，去盐仓站附近吃饭，别再折返。');
  else if(st.exit||st.late||st.extra)hints.push('放箱约 '+fClock(rows[3].t)+'，'+fClock(rows[4].t)+' 出发。'+(rows[7].skip?'饿了先吃饭，省掉大创。':'购物前先休息半小时。'))
 }else if(d===1){
  if(st.extra)hints.push('试衣多留 '+st.extra+' 分钟，约 '+fClock(Math.min(1000,rows[5].t+115+st.extra))+' 结束。16:40 前开始结账。');
  if(st.late)hints.push('09:40 仍需出门去洗剪，若来不及，先联系发廊。');
  if(st.lunch)hints.push('午餐顺延 '+st.lunch+' 分钟，减少百货停留。')
 }else if(d===2&&st.late)hints.push('最晚 12:10 动身，14:20 离开餐厅。排队太长就换快餐。');
 else if(d===3&&st.late)hints.push('10:00 出门时间保留。再晚请直接去机场。');
 hints.push([st.exit?(rows[4].skip?'今晚可在盐仓站附近吃热汤饭。':('计划 '+fClock(rows[5].t)+' 到弘大。')):'出关后填实际时间，可连算入住和抵达弘大时间。','17:00 离开百货，17:50 去 RR，18:50 步行去吃饭。','14:20 离开餐厅，14:40 到诊所登记，15:00 拟约。','10:00 带箱出门，预计 11:10–11:30 到 T1。14:55 起飞。'][d]);
 return hints.join(' ')
}
function fEdited(d){let s=fState(d);return !!(s.late||s.mode||s.extra||s.lunch||s.exit||s.end||s.omit?.length||s.keep?.length)}
function fToolbar(d){
 const r=fPlan(d),n=r.filter(x=>x.skip).length;
 return '<div class="flowstrip">'+btn('flow:'+d,ic('clock',17)+(fEdited(d)?' 已调整 · '+n+' 项跳过':' 调整节奏'),'fedit')+btn('runs:'+d,'逐站清单','frun')+btn('myhome',ic('home',17)+' 回民宿','frun')+'</div>'+(fEdited(d)?'<p class="fchange">'+fMessage(d)+'</p>':'')
}
function fPreviewRows(d,rows,editable){
 return '<div class="frows">'+rows.map(x=>'<div class="frow '+(x.skip?'miss':'')+'">'+btn('node:'+d+':'+x.i,'<span>'+ (x.t==null?days[d].events[x.i][0]:fClock(x.t))+'</span><span><strong>'+x.name+'</strong><small>'+(x.done?'已完成':x.skip||x.tag+(d===0&&x.i<2?' · 深圳时间':x.base!==x.t&&x.base!=null?' · 原 '+fClock(x.base):''))+'</small></span>','frowmain')+(editable&&!x.done&&fCanDrop(d,x.i)&&!(d===0&&rows[4].skip)?btn('fo:'+d+':'+x.i,x.skip?'恢复':'跳过','plain'):editable?'<span class="fpin">'+(x.done?'完成':x.skip?'已省略':x.tag)+'</span>':x.skip?'<span class="fpin">已省略</span>':btn('fdone:'+d+':'+x.i,x.done?'已完成':'完成',x.done?'btn mapbtn':'btn'))+'</div>').join('')+'</div>'
}
function fCanDrop(d,i){return [[6,7],[0,4,6,7],[0,5],[0,3]][d].includes(i)}
function fShow(d,run=false){
 const s=fState(d),rows=fPlan(d);
 let pick=(name,val,n)=>btn('fset:'+d+':'+name+':'+val,n,'fopt '+((s[name]||0)===val?'active':''));
 let series=(name,values)=>'<div class="fopts">'+values.map(v=>pick(name,v,v?'+'+v+' 分钟':'按原计划')).join('')+'</div>';
 const pace='<h3>怎么走更舒服</h3><div class="fopts">'+pick('mode',0,'原路线')+pick('mode','easy','我累了')+pick('mode','snow','雨雪少走路')+'</div>'+
 '<h3>'+(d===0?'放好行李再歇会':'起晚了，晚点开始')+'</h3>'+series('late',[0,15,30,60])+
 (d<2?'<h3>'+(d===1?'百货试衣再逛一会':'欧利芙洋再逛一会')+'</h3>'+series('extra',[0,15,30,45,60]):'')+
 (d===1?'<h3>发廊晚结束，推迟午餐</h3>'+series('lunch',[0,15,30,45]):'')+
 (d===0?btn('arrival','按实际出关时间安排','btn accent'):d===2?'<label class="end5">实际离开诊所的时间<input id="clinicEnd" type="time" value="'+(s.end?fClock(s.end):'')+'"></label>'+btn('fend','安排晚饭和回程','btn accent'):'');
 modal('12 月 '+(28+d)+' 日 · '+(run?'逐站清单':'调整节奏'),'<div class="fmodal">'+(run?actions(btn('flow:'+d,'改时间或跳过','btn accent')+btn('myhome','回民宿')):'<small>点选即保存，只调整这一天。航班、预留预约和 RR 时间不动。切换模式会清除手动跳过。</small>'+pace)+'<p class="fchange">'+fMessage(d)+'</p>'+(d===0&&rows[4].skip?actions(btn('din:bean','盐仓站 · 豆芽汤饭','btn accent')+btn('din:rice','盐仓站 · 宝承会馆')):'')+fPreviewRows(d,rows,!run)+actions(btn('day:'+d,'查看当天行程','btn accent')+btn('freset:'+d,'恢复原计划')+btn('myhome','回民宿'))+'</div>')
}
function fUpdate(d,s,run=false){
 const y=sheet.scrollTop||0;fSave(d,s);render(true);fShow(d,run);sheet.scrollTop=y;
}
function fDo(c){
 const [op,ds,k,v]=c.split(':'),d=Number(ds),s={...fState(d)};
 if(op==='flow'||op==='runs')fShow(d,op==='runs');
 else if(op==='fset'){s[k]=isNaN(Number(v))?v:Number(v);if(k==='mode'){s.keep=[];s.omit=[]}fUpdate(d,s)}
 else if(op==='fo'){
  const i=+k;if(!fCanDrop(d,i))return toast('为保留关键行程，建议直接选回民宿。'),true;
  const had=fPlan(d)[i].skip;
  s.omit=(s.omit||[]).filter(x=>x!==i);s.keep=(s.keep||[]).filter(x=>x!==i);
  if(had)s.keep.push(i);else s.omit.push(i);
  fUpdate(d,s)
 }else if(op==='fdone'){s.done={...s.done,[k]:!s.done?.[k]};fUpdate(d,s,true)}
 else if(op==='freset')fUpdate(d,{done:s.done});
 else if(op==='fend'){
  const m=fMinutes($('#clinicEnd').value);
  if(m==null||m<900||m>1379)toast('请选择 15:00 至 22:59 的时间');else fUpdate(2,{...fState(2),end:m});
 }else if(op==='fexit'){
  const m=fMinutes($('#exittime').value);
  if(m==null||m<720||m>=1320)toast('请选择当天 12:00 至 21:59 的实际时间');
  else{fSave(0,{...fState(0),exit:m,byTaxi:ds==='taxi',keep:[]});render(true);fShow(0)}
 }else return false;
 return true
}
function fReal(now=Date.now()){
 let t=new Date(now+32400000),day=(Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())-Date.UTC(2026,11,28))/864e5;
 return {day,min:t.getUTCHours()*60+t.getUTCMinutes()}
}
function fLive(d,min){
 const all=fPlan(d),lastDone=all.reduce((n,a)=>a.done?Math.max(n,a.i):n,-1);
 const ap=all.filter(a=>!a.skip&&a.i>lastDone&&a.t!=null).map(x=>({...x,at:x.t+(d===0&&x.i<2?60:0)}));
 let current=ap.filter(x=>x.at<=min).pop(),next=ap.find(x=>x.at>min);
 if(d===0&&lastDone<2&&min>=835&&min<(fState(0).exit||910)){current={i:2,name:'已到仁川？先取行李',at:835};next=ap.find(x=>x.i>=2&&x.at>min)}
 if(d===3&&min>=1145){current=null;next=null}
 return {current,next}
}
function fBoard(d,min,preview=false){
 const {current:a,next:b}=fLive(d,min),target=b||a;const f=currentCast(d),key=target&&visitKeys[d][target.i];
 const label=preview?'模拟时间':'首尔时间',title=a?a.name:b?'准备出发':d===3?'旅途结束':'今天安排已完成';
 let hint='',act='';
 if(target){
  const i=target.i,j=days[d].events[i][5].route,travel=j!=null?j:(a&&days[d].events[a.i][5].route);
  const homebound=(d===0&&i===9)||(d===2&&i===6)||(d===1&&i===11);
  act+=btn('node:'+d+':'+i,'查看'+(b?'下一站':'安排'),'btn accent');
  if(homebound)act+=btn('myhome','回民宿','btn mapbtn');
  else if(key&&!(d===0&&i===1))act+=btn('atlas:'+key,'地图导航','btn mapbtn');
  if(travel!=null){const [,,lo,hi,,tax]=journeys[travel],r=journeys[travel];
   hint='<small>两人乘车估算</small><div class="frate">地铁或巴士 '+r[1]+' 分 '+range(lo,hi)+'</div><div class="frate">出租车 '+r[4]+' 分 '+range(tax,r[6])+'</div>';
  }
 }
 if(d===0&&min>=635&&min<fPlan(0)[3].t&&!fState(0).done?.[3])act=btn('air5:in','落地分步指引','btn accent')+btn('arrival','重算到达时间');
 if(d===0&&min>=fPlan(0)[3].t&&fPlan(0)[4].skip)act=btn('din:bean','盐仓附近吃什么','btn accent')+btn('myhome','回民宿');
 if(d===3&&min<895)act=btn('air5:out','返程分步指引','btn accent')+btn('flight','航班详情');
 if(d===2&&a?.i===4&&!fState(2).end)act=btn('flow:2','输入结束时间','btn accent')+btn('node:2:5','晚饭选项');
 return '<div class="live5"><div class="fliveTop"><span>12.'+(d+28)+' · '+label+' '+fClock(min)+'</span>'+btn('weather:'+d,skyIcon(f.type)+f.lo+'° ~ '+f.hi+'°','fSky')+'</div><strong class="fhero">'+title+'</strong>'+
 (b?'<div class="fnext"><span>下一站　'+b.name+'</span><b>'+fClock(b.at)+'</b></div>':'')+
 (d===0&&min<635?'<small>深圳时间 '+fClock((min+1380)%1440)+' · 航班 09:35 从深圳起飞</small>':'')+
 (d===3&&min>=895?'<small>计划 18:05 抵达深圳，按深圳当地时间。</small>':'')+
 (d===2&&min>=800&&min<880?'<p>14:20 离开餐厅，预留 20 分钟到诊所。</p>':'')+
 (d===1&&min>=900&&min<1020?'<p>16:40 开始结账，17:00 出发去 RR。</p>':'')+
 (a&&d===1&&a.i===9?'<p>18:50 离店，步行约 15–25 分钟。</p>':'')+
 hint+'<div class="fopts">'+act+btn('flow:'+d,'调整节奏','btn')+'</div></div>'
}
function fToday(){
 let {day:d,min}=fReal();
 if(d<0||d>3)return '';
 return fBoard(d,min)+'<small class="footnote fcaption">根据计划时间推算，未跟踪你的位置。</small>'
}
function fTry(d,min){
 if(!Number.isInteger(min))min=[841,977,806,602][d];
 modal('试走当天行程','<small>选首尔时间，看当时的提示。试走不影响手机时间，调整行程会保留。</small><div class="fopts fdates">'+days.map((_,i)=>btn('demo:'+i,'12.'+(i+28),'fopt '+(d===i?'active':''))).join('')+'</div><label class="ftimelabel">模拟首尔时间 <input type="time" id="ftest" data-d="'+d+'" value="'+fClock(min)+'"></label><div id="fresult">'+fBoard(d,min,true)+'</div>'+actions(btn('day:'+d,'当天行程')+btn('myhome','回民宿')+btn('air5:help','紧急求助')))
}
document.addEventListener('input',e=>{if(e.target.id==='ftest'&&e.target.value)$('#fresult').innerHTML=fBoard(+e.target.dataset.d,fMinutes(e.target.value),true)});
function fLaunch(){
 const d=fReal().day;
 return '<div id="ftoday">'+fToday()+'</div>'+
 '<div class="gate5">'+[['air5:in','plane','落地到民宿','取箱 · 购卡 · 换乘'],['air5:out','trip','退房到登机','退税 · 托运 · 安检']].map(([cmd,icon,h,l],i)=>btn(cmd,'<span>'+ic(icon,21)+'</span><b>'+h+'</b><small>'+l+'</small>','gateway g'+i)).join('')+'</div>'+
 '<div class="small5">'+btn('demo:'+(d>=0&&d<=3?d:0),ic('clock',16)+' 试走行程','')+btn('duo:bill',ic('money',16)+' 两人分账','')+btn('air5:help',ic('phone',16)+' 求助','')+'</div>'
}
function fQuick(d){
 return actions((d===0?btn('air5:in','落地七步','btn accent'):d===3?btn('air5:out','返程六步','btn accent'):btn('myhome','回民宿'))+btn('demo:'+d,'试走当天')+btn('travel:'+(d+28),ic('invite',16)+' 分享当天')+btn('air5:help','求助'))
}
function fExtra(d,i){
 let a='';
 if(d===0&&i===2)a=btn('air5:in','落地七步','btn accent');
 if(d===3&&(i===1||i===2))a=btn('air5:out','返程六步','btn accent');
 if((d===0&&[3,9].includes(i))||(d===2&&i===6)||(d===1&&i===11))a=btn('myhome','回民宿','btn mapbtn');
 return a+mealOptions(d,i)
}
function stayTime5(){
 const s=fState(0),r=fPlan(0);
 if(!s.exit)return '预计 15:50–16:55 到。先安顿行李，再去弘大。';
 return (s.byTaxi?'打车':'乘铁路')+'预计 '+fClock(s.exit+(s.byTaxi?50:70))+'–'+fClock(s.exit+(s.byTaxi?80:90))+' 到。'+(r[4].skip?'晚到留在盐仓休息。':'放好行李，'+fClock(r[4].t)+' 出发去弘大。')
}
function saveTime5(v){
 if(!/^\d\d:\d\d$/.test(v))return '';
 let m=fMinutes(v),start=Math.max(1030,Math.max(900,m+70)+30),end=Math.max(1030,Math.max(900,m+90)+30);
 return '<div class="etarow"><span>到弘大 · 铁路后转巴士</span><b>'+fClock(start+25)+'–'+fClock(end+40)+'</b></div><small>先入住，休息半小时再出门。'+(end+40>=1170?'晚到就留在盐仓用餐。':end+40>1075?'如果时间紧，优先两家美妆店，大创可跳过。':'先逛弘益路。')+' 应用到行程时按较晚时间预留车程。</small>'+actions(btn('fexit:rail','按铁路调整','btn accent')+btn('fexit:taxi','按出租车调整'))
}
function fTick(){
 let live=$('#ftoday');
 if(live&&tab==='home'&&!sheet.open&&!live.matches?.(':focus-within'))live.innerHTML=fToday();
}
setInterval(fTick,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fTick()})
function detail5(d,i,text,p=fPlan(d)){
 if(d===0&&i===2&&fState(0).byTaxi)return '从仁川到达层按指示前往普通出租车候车区。请用房东给的地址，车程按 50–80 分钟估计。';
 if(d===0&&i===3)return '预计 '+fClock(p[3].t)+' 入住，先安顿行李和休息，'+(p[4].skip?'今晚留在盐仓。':fClock(p[4].t)+' 再出门。');
 if(d===0&&i===4)return '在 16002 站搭 602 路到弘大入口站。先去弘益路 20 号，按体力决定逛几家。';
 if(d===0&&i===2&&fState(0).exit)return '按你填的出关时间预留 90 分钟，机场铁路普通列车转九号线急行，先放行李。';
 if(d===1&&i===5&&p[7].skip)return '先试最想买的衣服，鞋子有余力再看。16:40 前开始结账，保留汉南洞 RR。';
 return text
}
