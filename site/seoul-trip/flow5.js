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
// Retain timing and skip preferences only, including when reading older saved trips.
function paceSettings5(v={}){
 const out={};
 for(const key of ['mode','late','extra','lunch','exit','end','byTaxi','omit','keep']){
  if(v?.[key]!=null)out[key]=v[key]
 }
 return out
}
function fState(d){return paceSettings5(state.flex?.[d])}
function fSave(d,val){
 state.flex??={};
 for(const key of Object.keys(state.flex))state.flex[key]=paceSettings5(state.flex[key]);
 state.flex[d]=paceSettings5(val);save()
}
function fPlan(d,st=fState(d)){
 const rows=days[d].events.map((e,i)=>({i,name:fNames[d][i],tag:fPriority(d,i),base:fMinutes(e[0]),t:fMinutes(e[0]),skip:false,lock:fixedStops[d].includes(i)}));
 const drop=(i,why)=>{if(!rows[i].lock)rows[i].skip=why};
 const shift=(i,n)=>{if(!rows[i].lock&&rows[i].base!=null)rows[i].t=rows[i].base+n};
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
 if(d===2&&st.end!=null&&rows[5].skip)rows[6].t=rows[5].t;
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
 if(d===0)return rows[4].skip?'今天留在盐仓（염창）休息。':'约 '+fClock(rows[3].t)+' 到民宿，'+fClock(rows[4].t)+' 出发去弘大（홍대）。';
 if(d===1)return fClock(rows[1].t)+' 出门，16:40 前结账，17:00 去汉南洞（한남동）。';
 if(d===2){
  if(st.end!=null)return (rows[5].skip?'':fClock(rows[5].t)+' 吃晚饭，')+fClock(rows[6].t)+' 回盐仓（염창）。';
  return fClock(rows[1].t)+' 动身，14:20 离开餐厅，14:40 到诊所登记。'
 }
 return '10:00 带行李出门，预计 11:10–11:30 到仁川机场（인천공항）T1。'
}
function fEdited(d){let s=fState(d);return !!(s.late||s.mode||s.extra||s.lunch||s.exit||s.end||s.omit?.length||s.keep?.length)}
function fToolbar(d){
 return btn('flow:'+d,ic('clock',16)+' 调整行程','mini6')
}
function stopLine7(d,x){
 if(x.ko)return koLine7(x.ko);
 if(d===0&&x.i===2&&fState(0).byTaxi)return koLine7('일반택시 → 염창역 인근 숙소');
 return koLine7(eventNames7[d][x.i].ko)
}
function fPreviewRows(d,rows){
 if(d===0&&rows[4].skip)return '';
 const choices=rows.filter(x=>fCanDrop(d,x.i)).map(x=>{
  const label=x.t==null?days[d].events[x.i][0]:fClock(x.t);
  return '<div class="frow '+(x.skip?'miss':'')+'"><div class="frowmain"><span>'+esc(label)+'</span><span><strong>'+esc(x.name)+'</strong>'+stopLine7(d,x)+'</span></div>'+btn('fo:'+d+':'+x.i,x.skip?'恢复':'跳过','plain',(x.skip?'恢复':'跳过')+x.name)+'</div>'
 });
 return choices.length?'<h3>可选停留</h3><div class="frows">'+choices.join('')+'</div>':''
}
function fCanDrop(d,i){return [[6,7],[0,4,6,7],[0,5],[0,3]][d].includes(i)}
function fShow(d){
 const s=fState(d),rows=fPlan(d);
 let pick=(name,val,n)=>btn('fset:'+d+':'+name+':'+val,n,'fopt '+((s[name]||0)===val?'active':''));
 let series=(name,values)=>'<div class="fopts">'+values.map(v=>pick(name,v,v?'+'+v+' 分钟':'按原计划')).join('')+'</div>';
 const pace='<h3>行程节奏</h3><div class="fopts">'+pick('mode',0,'原路线')+pick('mode','easy','轻松逛')+pick('mode','snow','雨雪少走路')+'</div>'+
 '<h3>'+(d===0?'放好行李再歇会':'起晚了，晚点开始')+'</h3>'+series('late',[0,15,30,60])+
 (d<2?'<h3>'+(d===1?'百货试衣再逛一会':'欧利芙洋（올리브영）多逛一会')+'</h3>'+series('extra',[0,15,30,45,60]):'')+
 (d===1?'<h3>发廊晚结束，推迟午餐</h3>'+series('lunch',[0,15,30,45]):'')+
 (d===0?btn('arrival','按实际出关时间安排','btn accent'):d===2?'<label class="end5">实际离开诊所的时间<input id="clinicEnd" type="time" value="'+(s.end?fClock(s.end):'')+'"></label>'+btn('fend','安排晚饭和回程','btn accent'):'');
 modal('12 月 '+(28+d)+' 日 · 调整行程','<div class="fmodal">'+pace+'<p class="fchange">'+fMessage(d,s,rows)+'</p>'+fPreviewRows(d,rows)+
  actions(btn('close','收起','btn accent')+(fEdited(d)?btn('freset:'+d,'恢复原计划'):''))+'</div>')
}
function fUpdate(d,s){
 const y=sheet.scrollTop||0;fSave(d,s);render(true);fShow(d);sheet.scrollTop=y;
}
function fDo(c){
 const [op,ds,k,v]=c.split(':'),d=Number(ds);
 if(!['flow','fset','fo','freset','fend','fexit'].includes(op))return false;
 if(!['fend','fexit'].includes(op)&&(!Number.isInteger(d)||d<0||d>3))return false;
 const s=fState(d);
 if(op==='flow')fShow(d);
 else if(op==='fset'){if(!['mode','late','extra','lunch'].includes(k))return false;s[k]=isNaN(Number(v))?v:Number(v);if(k==='mode'){s.keep=[];s.omit=[]}fUpdate(d,s)}
 else if(op==='fo'){
  const i=+k;if(!fCanDrop(d,i))return toast('为保留关键行程，建议直接选回民宿。'),true;
  const had=fPlan(d)[i].skip;
  s.omit=(s.omit||[]).filter(x=>x!==i);s.keep=(s.keep||[]).filter(x=>x!==i);
  if(had)s.keep.push(i);else s.omit.push(i);
  fUpdate(d,s)
 }else if(op==='freset')fUpdate(d,{});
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
// Compare on the Seoul clock. Flight departure and arrival labels retain the airport's local time.
function fActions5(d){
 const rows=fPlan(d).filter(x=>!x.skip&&x.t!=null).map(x=>({...x,at:x.t+(d===0&&x.i<2?60:0)}));
 if(d===0)rows.push({i:2,at:835,name:'仁川落地，取行李',ko:'인천공항 · 수하물 찾는 곳'});
 if(d===1)rows.push({i:8,at:1000,name:'现代百货结账',ko:'더현대 서울 · 계산대'});
 if(d===2)rows.push({i:3,at:860,name:'离开餐厅去诊所',ko:'둔촌셀로디피부과의원'});
 if(d===3)rows.push({i:4,at:1145,name:'预计抵达深圳宝安',ko:'선전 바오안 국제공항',local:true});
 return rows.sort((a,b)=>a.at-b.at)
}
function fLive(d,min){
 const ap=fActions5(d);
 return {current:ap.filter(x=>x.at<=min).pop(),next:ap.find(x=>x.at>min)}
}
function fBoard(d,min,preview=false){
 const {current,next}=fLive(d,min);
 let x=current?.at===min?current:next,day=d;
 if(!x&&d===2&&fState(2).end==null){
  const eat=!fPlan(2)[5].skip;
  x={i:eat?5:6,at:null,name:eat?'本粥晚餐':'回盐仓',ko:eat?'본죽 · 둔촌동역':'염창역'}
 }
 if(!x&&d<3)x=fActions5(++day)[0];
 if(!x)return '';
 const local=x.local||(day===0&&x.i<2);
 const when=x.at==null?'面诊结束后':(day===d?'':'明天 ')+(local?'深圳':'首尔')+' '+fClock(x.at-(local?60:0));
 return '<div class="live5"><div class="fliveTop"><span>'+(day===d&&x.at===min?'现在':'下一步')+' · '+when+'</span></div><strong class="fhero">'+esc(x.name)+'</strong>'+stopLine7(day,x)+'</div>'
}
function fToday(){
 const {day:d,min}=fReal();
 return d<0||d>3?'':fBoard(d,min)
}
function fTry(d,min){
 if(!Number.isInteger(min))min=[841,977,806,602][d];
 modal('时间预览','<label class="ftimelabel">首尔时间 <input type="time" id="ftest" data-d="'+d+'" value="'+fClock(min)+'"></label><div id="fresult">'+fBoard(d,min,true)+'</div>')
}
document.addEventListener('input',e=>{if(e.target.id==='ftest'&&e.target.value)$('#fresult').innerHTML=fBoard(+e.target.dataset.d,fMinutes(e.target.value),true)});
function fExtra(d,i){
 // The detail already links the airport guide, address and route where appropriate.
 return mealOptions(d,i)
}
function stayTime5(){
 const s=fState(0),r=fPlan(0);
 if(!s.exit)return '预计 15:50–16:55 到。先安顿行李，再去弘大。';
 return (s.byTaxi?'打车':'乘铁路')+'预计 '+fClock(s.exit+(s.byTaxi?50:70))+'–'+fClock(s.exit+(s.byTaxi?80:90))+' 到。'+(r[4].skip?'晚到留在盐仓休息。':'放好行李，'+fClock(r[4].t)+' 出发去弘大。')
}
function saveTime5(v){
 if(!/^\d\d:\d\d$/.test(v))return '';
 let m=fMinutes(v),start=Math.max(1030,Math.max(900,m+70)+30),end=Math.max(1030,Math.max(900,m+90)+30);
 return '<div class="etarow"><span>到弘大 · 铁路后转巴士</span><b>'+fClock(start+25)+'–'+fClock(end+40)+'</b></div><small>先入住，休息半小时再出门。'+(end+40>=1170?'晚到就留在盐仓用餐。':end+40>1075?'如果时间紧，优先两家美妆店，大创可跳过。':'先逛弘益路。')+'</small>'+actions(btn('fexit:rail','按铁路调整','btn accent')+btn('fexit:taxi','按出租车调整'))
}
function fTick(){
 let live=$('#ftoday');
 if(live&&tab==='home'&&!sheet.open&&!live.matches?.(':focus-within'))live.innerHTML=fToday();
}
setInterval(fTick,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fTick()})
function detail5(d,i,text,p=fPlan(d)){
 if(d===0&&i===2&&fState(0).byTaxi)return '从仁川机场到达层按指示前往普通出租车候车区（일반택시 승강장）。请用房东给的地址，车程按 50–80 分钟估计。';
 if(d===0&&i===3)return '预计 '+fClock(p[3].t)+' 入住，先安顿行李和休息，'+(p[4].skip?'今晚留在盐仓。':fClock(p[4].t)+' 再出门。');
 if(d===0&&i===4)return '在 16002 站搭 602 路到弘大入口站（홍대입구역 14015）。先去弘益路 20 号（홍익로 20），按体力决定逛几家。';
 if(d===0&&i===2&&fState(0).exit)return '按你填的出关时间预留 90 分钟，机场铁路普通列车转九号线急行，先放行李。';
 if(d===1&&i===5&&p[7].skip)return '先试最想买的衣服，鞋子有余力再看。16:40 前开始结账，保留汉南洞 RR。';
 return text
}
