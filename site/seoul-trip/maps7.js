'use strict';
// The route and the timetable share the same plan. Clicking a stop opens the existing stop sheet.
function mapHero7(d) {
 const rows=fPlan(d), stateOfDay=fState(d);
 const at=i=>rows[i].t==null ? days[d].events[i][0] : fClock(rows[i].t);
 const minutes=i=>journeys[i][1]+' 分';
 const ko=t=>'<span lang="ko">'+t+'</span>';
 const m=(cmd,art,zh,kr,when)=>({cmd,art,zh,kr,when});
 const leg=(cmd,way,when,hint='')=>({cmd,way,when,hint});
 const strip=(cmd,symbol,time,dest,way)=>btn(cmd,ic(symbol,15)+'<time>'+time+'</time><span>'+dest+'</span><b>'+way+'</b>','mp7-end');
 const rail=(n)=>'<span class="mp7-ln mp7-l'+n+'" aria-label="'+n+'号线">'+n+'</span>';
 const walk='<svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="2.5" r="1.25"/><path d="m4 9 1-2 4-2 2 3 3 1M9 5l-1 5 3 2 1 4m-4-6-1 3-3 3"/></svg> ';
 let head='',tail='',a,b,c,e,ab,bc,ce;
 const home='盐仓站 '+ko('염창역');
 if(d===0){
  head=strip('flight','plane','09:35','深圳宝安 '+ko('선전바오안'),'ZH633 · 3 时 20 分');
  a=m('spot:0:0',0,'仁川 T1','인천공항 T1','13:55');
  b=m('stay',1,'盐仓站民宿','염창역','约 '+at(3));
  ab=stateOfDay.byTaxi
   ?leg('route:0','出租车',journeys[0][4]+' 分',at(2)+' 出发')
   :leg('route:0','机场铁路换 '+rail(9),minutes(0),'金浦机场站<br>'+ko('김포공항역'));
  if(rows[4].skip){
   tail=strip('flow:0','home',at(3),'留在盐仓 '+ko('염창'),'调整行程');
  }else{
   c=m('spot:0:2',2,'弘大 · 弘益路','홍대 홍익로',at(5));
   e=m('node:0:8',3,'土豆猪骨汤','감자탕',at(8));
   bc=leg('route:1',at(4)+'　602 路巴士',minutes(1),'弘大入口站 '+ko('홍대입구역')+' · 14015 下车');
   ce=leg('atlas:pork',walk+'步行','留 10–15 分','逛完去吃饭');
   tail=strip('route:1:back','bus',at(9),'回'+home,'602 路 · '+minutes(1));
  }
 }else if(d===1){
  head=strip('route:2','trip',at(1),home+' 出发',rail(9)+' 急行 · '+minutes(2));
  a=m('node:1:2',4,'汝矣岛洗剪','아뜰리에므아',at(2)+' 拟约');
  b=m('spot:1:1',5,'现代百货','더현대 서울',at(3));
  c=m('rrpage',6,'RR 汉南店','레스트앤레크레이션 한남',at(9));
  e=m('node:1:10',7,'梨泰院牛小肠','이태원 한우곱창',at(10));
  ab=leg('atlas:yw',walk+'地下通道','留 15–20 分','汝矣岛站<br>'+ko('여의도역'));
  bc=leg('route:3',at(8)+'　地铁 '+rail(5)+' 换 '+rail(6),minutes(3),'孔德站 '+ko('공덕역')+' 换乘 · 汉江镇站 '+ko('한강진역')+' 下车');
  ce=leg('atlas:beef',walk+'步行','15–25 分','18:50 出门');
  tail=strip('route:4','trip',at(11),'回'+home,rail(6)+' '+rail(5)+' '+rail(9)+' · '+minutes(4));
 }else if(d===2){
  const late=!!rows[0].skip,away=!!rows[5].skip;
  head=strip('route:5','trip',at(1),home+' 出发',rail(9)+' 急行换 '+rail(5)+' · '+minutes(5));
  a=late?m('node:2:1',13,'盐仓站','염창역',at(1)):m('node:2:0',8,'盐仓饭卷','염창역 김밥',at(0));
  b=m('node:2:2',9,'鲸鱼参鸡汤','고래삼계탕전문',at(2));
  c=m('node:2:4',10,'Cellody 诊所','둔촌셀로디피부과',at(4)+' 拟约');
  e=away?m('myhome',1,'盐仓民宿','염창역','回房休息'):m('node:2:5',11,'本粥','본죽&비빔밥',at(5));
  ab=leg('atlas:park',at(1)+'　'+rail(9)+' 换 '+rail(5),'再坐 1 站','奥林匹克公园站<br>'+ko('올림픽공원역'));
  bc=leg('atlas:care','14:20　步行登记','预留 20 分','遁村洞站 '+ko('둔촌동역')+' · 2 号口上三楼');
  ce=away?leg('route:5:back',rail(5)+' 换 '+rail(9),minutes(5),'结束后回家'):leg('atlas:porridge','同楼下 B1','留 5–10 分','电梯到 B165');
  if(!away)tail=strip('route:5:back','trip',at(6),'回'+home,rail(5)+' 换 '+rail(9)+' · '+minutes(5));
 }else{
  const skip=!!rows[0].skip;
  a=skip?m('myhome',1,'盐仓民宿','염창',at(1)):m('node:3:0',12,'宝承会馆','보승회관',at(0));
  b=m('atlas:y',13,'盐仓站','염창역','乘 9 号线');
  c=m('node:3:2',14,'仁川 T1','인천공항 T1','约 '+at(2));
  e=m('node:3:4',0,'深圳宝安','선전바오안','18:05');
  ab=leg('air5:out',walk+'步行','约 5 分',skip?'去车站':'退房取行李');
  bc=leg('route:0:back',rail(9)+' 急行换机场铁路',minutes(0),'金浦机场站 '+ko('김포공항역')+' · 换普通列车');
  ce=leg('flight','ZH634','4 时 10 分',at(4)+' 起飞');
  head=strip('air5:out','ticket',at(1),'盐仓 '+ko('염창')+' 出发','先退税查验，再托运');
 }
 const stop=(x,i)=>{
  const pos=(x.art%4*100/3)+'% '+(Math.floor(x.art/4)*100/3)+'%';
  return btn(x.cmd,'<span class="mp7-drawing" aria-hidden="true"><span style="background-position:'+pos+'"></span><i>'+i+'</i></span>'+
   '<time>'+x.when+'</time><strong>'+x.zh+'</strong>'+ko(x.kr),'mp7-stop','查看'+x.zh+' '+x.kr+' '+x.when);
 };
 const path='<svg class="mp7-path" aria-hidden="true" viewBox="0 0 120 25" preserveAspectRatio="none"><path d="M4 17Q56 -4 113 14" fill="none" stroke="currentColor" stroke-dasharray="4 6" stroke-width="2.5" stroke-linecap="round"/><path d="M106 7l10 8-12 3" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
 const link=x=>btn(x.cmd,'<strong>'+x.way+'</strong>'+path+'<span>'+x.hint+'</span><b>'+x.when+'</b>','mp7-link');
 const cross=x=>btn(x.cmd,'<span><strong>'+x.way+'</strong><b>'+x.when+'</b></span><small>'+x.hint+'</small>','mp7-cross');
 const row=(x,y,l,i)=>'<div class="mp7-row">'+stop(x,i)+link(l)+stop(y,i+1)+'</div>';
 return '<section class="mp7 theme6 c6-'+d+'" aria-label="当天路线示意，交通时间为预估，点地标或线路查看详情">'+head+
  '<div class="mp7-field">'+row(a,b,ab,1)+(c?'<div class="mp7-river">'+mapRiver7()+cross(bc)+'</div>'+row(c,e,ce,3):'')+'</div>'+tail+
  '<small class="mp7-key">点插画或路线看详情 · 当地时间 · 耗时为估算</small></section>'
}
function mapRiver7(){
 const fir=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cy="17" rx="9" ry="2" fill="#8aa794" opacity=".28"/><path d="M0 16V2" stroke="#826742" stroke-width="2"/><path d="M0 -6L-4 2H-2L-6 7H-4L-8 13Q0 15 8 13L4 7H6L2 2H4Z" stroke="#659381" stroke-width=".7" fill="#8fbca3"/><path d="M-4 3l3 -1 4 1m-9 5 3-1 4 1 3-1" stroke="#fff" stroke-linecap="round" stroke-width="1.6" fill="none"/></g>';
 return '<svg class="mp7-water" aria-hidden="true" viewBox="0 0 360 72" preserveAspectRatio="none">'+
 '<path d="M-4 19Q55 42 114 36T208 17Q278 5 364 26V58Q270 37 211 50T100 68Q57 67 -4 50Z" fill="#addce7" opacity=".82"/>'+
 '<g fill="none" stroke="#f8ffff" stroke-width="1.5" stroke-linecap="round"><path d="M-4 29l19 6m0 7 13 4M9 39l4 1m13 11 7 1m311-17 21 4m-32 5 9 1m5-2 7 1m2 6 7 2"/></g>'+
 '<g transform="translate(17 36) rotate(14)" stroke="#b29350" fill="#fff6d8" stroke-width="1"><path d="M-6-24H6V22H-6Z"/><path d="M-3-24v46m6-46v46m-8-37H6m-11 6H6M-5-3H6M-5 3H6M-5 9H6M-5 15H6" opacity=".62"/></g>'+
 '<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M304 0Q345 -1 343 18T287 39H77Q37 39 39 54T62 71" stroke-dasharray="4 6"/><path d="M53 64l9 7-12 1"/></g>'+
 fir(11,59,.6)+fir(27,60,.48)+fir(346,59,.72)+fir(355,55,.38)+fir(35,4,.65)+fir(352,4,.68)+'</svg>'
}
