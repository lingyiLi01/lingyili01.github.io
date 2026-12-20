'use strict';
const focus8=[0,0,0,0];
const routeTabs8=[['全程','弘大三店','去吃晚饭'],['全程','汝矣岛','汉南洞'],['全程','遁村洞'],['全程','盐仓早餐']];
function chart8(d,u){
 const r=fPlan(d),at=i=>r[i].t==null?days[d].events[i][0]:fClock(r[i].t);
 const leg=(cmd,time,way,span)=>[cmd,time,way,span],mins=i=>journeys[i][1]+' 分';
 const m=(k,x,y,icon,zh,ko,cmd)=>({k,x,y,icon,zh,ko,cmd:cmd||'atlas:'+k});
 const salt=(x,y)=>m('y',x,y,1,'盐仓站','염창역','stay'),icn=(x,y)=>m('incheon',x,y,0,'仁川 T1','인천공항',d===0?'spot:0:0':'node:3:2'),gim=(x,y)=>m('gimpo',x,y,13,'金浦机场','김포공항역');
 const oy=(x,y)=>m('oy',x,y,2,'欧利芙洋','올리브영','node:0:5'),da=(x,y)=>m('da',x,y,2,'大创','다이소','node:0:7'),rr=(x,y)=>m('rr',x,y,6,'RR 汉南店','한남 플래그십','rrpage');
 const hy=(x,y)=>m('hy',x,y,5,'现代百货','더현대 서울','spot:1:1');
 const west=['incheon','arex','机场货运站','云西','永宗','永宗大桥','青罗','黔岩','桂阳','gimpo'],nine=['gimpo','麻谷渡口','加阳','y'];
 const train=(arr,t=0)=>({arr,t}),foot=(...arr)=>train(arr,3);
 const taxi=!!fState(0).byTaxi;
 let places=[],routes=[],legs=[],bounds=[],district='',note='';
 if(d===0&&u===0){
  places=[icn(97,202),...(!taxi?[gim(212,40)]:[]),salt(246,151),r[5].skip?r[6].skip?da(307,39):m('mu',307,39,2,'MUSINSA','무신사 뷰티','node:0:6'):m('oy',305,39,2,'弘大彩妆店','올리브영','node:0:5')];
  bounds=['incheon','oy','gimpo','桂阳'];
  routes=taxi?[train(['incheon','y'],3)]:[train(west),train(nine,1)];
  legs=[leg('flight','09:35','深圳宝安 → 仁川 T1','13:55 抵达'),leg('route:0',at(2),taxi?'打车至盐仓':'机场铁路 → 金浦换 9 号线',taxi?journeys[0][4]+' 分':mins(0))];
  if(r[4].skip){places.pop();legs.push(leg('stay',at(3),'入住盐仓，今晚休息','看住宿'))}
  else{routes.push(foot('y','yout'),train(['yout',[37.546,126.889],[37.544,126.903],[37.549,126.912],'hin'],2),foot('hin',places[places.length-1].k));
   legs.push(leg('route:1',at(4),'盐仓 → 弘大入口 · 602 路',mins(1)),leg('route:1:back',at(9),'弘大 → 盐仓 · 602 路',mins(1)))}
  note='放下行李再出门。弘大三家店可切到街区图查看。';
 }else if(d===0&&u===1){
  district='弘益路 · 홍익로';bounds=['oy','mu','da'];
  places=[oy(270,52),m('mu',211,197,2,'MUSINSA','무신사 뷰티','node:0:6'),da(65,130)].filter((v,j)=>!r[5+j].skip);
  const order=['oy','mu','da'].filter((v,j)=>!r[5+j].skip);routes=[foot(...order)];
  legs=order.map(k=>{const i=k==='oy'?5:k==='mu'?6:7;return leg('node:0:'+i,at(i),({oy:'欧利芙洋 · 20 号',mu:'MUSINSA · 18 号',da:'大创 · 25 号'})[k],k==='oy'?'弘益路':k==='mu'?'步行约 1 分':'步行约 3 分')});
  note='按店面所在建筑定位。'+(order.includes('da')&&order.length>1?'大创在马路另一侧，请走人行横道。':'');
 }else if(d===0){
  district='弘大 · 홍대';const start=r[7].skip?r[6].skip?'oy':'mu':'da';
  places=[start==='da'?da(263,35):start==='oy'?oy(263,35):m('mu',263,35,2,'MUSINSA','무신사 뷰티','node:0:6'),m('wcR3',83,97,null,'洗手间 R3','화장실','wc7'),m('pork',247,190,3,'猪骨汤','감자탕','node:0:8')];
  routes=[foot(start,'wcR3','pork')];legs=[leg('wc7','途中','红路 R3 · 洗手间','查位置'),leg('node:0:8',at(8),'逛完去吃土豆猪骨汤','留 10–15 分'),leg('route:1:back',at(9),'弘大入口站 → 盐仓 · 602 路',mins(1))];
 }else if(d===1&&u===0){
  places=[salt(75,39),hy(115,196),m('gong',194,36,null,'孔德换乘','공덕역'),rr(302,57),m('beef',275,182,7,'梨泰院','이태원 곱창','node:1:10')];
  routes=[train(['y','堂山','国会议事堂','yw'],1),foot('yw','hair','hy','yw'),train(['yw','麻浦','gong'],4),train(['gong','孝昌公园前','三角地','绿莎坪','it','han'],5),foot('han','rr','beef')];
  legs=[leg('route:2',at(1),'盐仓 → 汝矣岛 · 9 号线急行',mins(2)),leg('route:3',at(8),'百货 → RR · 5 转 6 号线',mins(3)),leg('route:4',at(11),'梨泰院 → 盐仓 · 6 转 5 转 9',mins(4))];
 }else if(d===1&&u===1){
  district='汝矣岛 · 여의도';places=[m('yw',67,123,13,'汝矣岛站','여의도역'),m('hair',256,181,4,'洗剪发廊','아뜰리에므아','node:1:2'),hy(147,42)];
  routes=[foot('yw','hair','hy')];
  legs=[leg('cut',at(2),'洗发剪发 · 待确认','留 30–60 分'),leg('node:1:3',at(3),'地下通道 → 百货 B1 午餐','留 15–20 分'),leg('shop:clothes',at(5),'试衣与试鞋 · 4F / B2','查看选品')];
 }else if(d===1){
  district='汉南洞 · 한남동';places=[m('han',155,32,13,'汉江镇站','한강진역'),rr(299,145),m('beef',60,113,7,'烤牛小肠','한우곱창','node:1:10')];
  routes=[foot('han','rr','beef','it')];legs=[leg('rrpage',at(9),'RR 汉南旗舰店','预留 1 小时'),leg('node:1:10','18:50','沿梨泰院路去吃晚饭','步行 15–25 分'),leg('route:4',at(11),'梨泰院站回盐仓',mins(4))];
 }else if(d===2&&u===0){
  places=[salt(75,39),m('park',245,201,null,'奥林匹克公园','올림픽공원역'),m('dun',301,53,10,'遁村洞站','둔촌동역')];
  routes=[train(['y','堂山','国会议事堂','yw','鹭梁津','黑石','铜雀','高速客运站','新论岘','宣靖陵','奉恩寺','综合运动场','石村','汉城百济','park'],1),train(['park','dun'],4)];
  bounds=['y','park','dun','铜雀'];
  legs=[leg('route:5',at(1),'9 号线急行 → 换 5 号线一站',mins(5)),leg('clinic',at(4),'遁村洞站 2 号口 · 预约待确认','三楼'),leg('route:5:back',at(6),'回盐仓 · 5 转 9 号线',mins(5))];
 }else if(d===2){
  district='遁村洞 · 둔촌동';places=[m('dun',118,39,13,'遁村洞站','둔촌동역'),m('chicken',59,123,9,'鲸鱼参鸡汤','고래삼계탕','node:2:2'),m('care',286,136,10,'Cellody','셀로디피부과','node:2:4')];
  routes=[foot('dun','chicken','dun','care')];legs=[leg('node:2:2',at(2),'3 号口方向 · 参鸡汤','午餐'),leg('node:2:3','14:20','回车站走 2 号口，三楼登记','留 20 分')];
  if(!r[5].skip)legs.push(leg('node:2:5',at(5),'同楼下到 B1 · 本粥','留 5–10 分'));
 }else if(d===3&&u===0){
  places=[salt(290,151),gim(216,40),icn(97,201)];
  routes=[train(nine.slice().reverse(),1),train(west.slice().reverse())];bounds=['y','incheon','桂阳'];
  legs=[leg('route:0:back',at(1),'9 号线 → 金浦转机场铁路',mins(0)),leg('air5:out',at(2),'仁川 T1 · 退税与托运','出境'),leg('flight','14:55','仁川 T1 → 深圳宝安','18:05 抵达')];
 }else{
  district='盐仓 · 염창';places=[m('rice',226,44,12,'宝承会馆','보승회관','node:3:0'),m('y',78,100,13,'盐仓站','염창역')];routes=[foot('rice','y')];legs=[leg('node:3:0',at(0),'宝承会馆早餐','预留取行李时间'),leg('route:0:back',at(1),'从盐仓站出发','9 号线急行')];note='只标餐厅与车站。先回民宿拿行李，门牌以房东消息为准。';
 }
 return {places,routes,legs,bounds:bounds.length?bounds:places.map(x=>x.k),district,note}
}


function mapHero8(d,mode=0){
 const pl=fPlan(d),labels=routeTabs8[d],show=!(d===0&&pl[4].skip||d===3&&pl[0].skip);
 const u=show&&labels[mode]?mode:0;
 const {places,routes,legs,bounds,district,note}=chart8(d,u);
 const pos=k=>Array.isArray(k)?k:stops[k]?stops[k].slice(1,3):geo8.stops[k];
 const cos=Math.cos(37.53*Math.PI/180);
 const raw=k=>{let [lat,lon]=pos(k);return [lon*cos,-lat]};
 const xx=bounds.map(k=>raw(k)[0]),yy=bounds.map(k=>raw(k)[1]);
 const lo=Math.min(...xx),hi=Math.max(...xx),top=Math.min(...yy),bottom=Math.max(...yy);
 const s=Math.min((u===1&&d===0?240:276)/(hi-lo),134/(bottom-top));
 const xy=k=>{const [a,b]=raw(k);return [180+(a-(hi+lo)/2)*s,116+(b-(top+bottom)/2)*s]};
 const round=n=>+n.toFixed(2),pt=a=>a.map(round).join(','),coords=keys=>keys.map(k=>pt(xy(k))).join(' ');
 const air=(d===0||d===3)&&!u;
 const water='#b6dfeb',land='#fff7e5',riverW=Math.max(6,Math.min(22,s*.006));
 const island=air?'<polygon fill="'+water+'" points="'+coords([[37.9,125.9],[37.9,126.47],[37.64,126.535],[37.6,126.6],[37.558,126.605],[37.51,126.595],[37.46,126.608],[37.39,126.635],[37.15,126.72],[37.15,125.9]])+'"/><polygon fill="'+land+'" stroke="#86b5b8" points="'+coords(geo8.incheon)+'"/>':'';
 const river=u?'':'<polyline fill="none" stroke="'+water+'" stroke-width="'+riverW+'" stroke-linejoin="round" points="'+coords(geo8.han)+'"/><polygon stroke="'+water+'" stroke-width="2" fill="#d6e6b5" points="'+coords(geo8.yeoui)+'"/>';
 const colors=['#1479b6','#996815','#266bba','#ad4b30','#8147a6','#99521e'];
 const tracks=routes.filter(x=>x.arr.length>1).map(({arr,t})=>{
  const points=coords(arr),w=t===3?2.4:3.5;
  const v=arr.map(xy);let lens=v.slice(1).map(([a,b],i)=>Math.hypot(a-v[i][0],b-v[i][1])),span=lens.reduce((a,b)=>a+b,0),cur=.52*span,j=0;
  while(j<lens.length-1&&cur>lens[j])cur-=lens[j++];
  let [x,y]=v[j],[x1,y1]=v[j+1],ang=Math.atan2(y1-y,x1-x);
  return '<g stroke-linejoin="round" stroke-linecap="round" fill="none"><polyline stroke="white" stroke-width="'+(w+3)+'" points="'+points+'"/><polyline points="'+points+'" stroke="'+colors[t]+'" stroke-width="'+w+'" '+(t===3?'stroke-dasharray="4 5"':'')+'/>'+
   (span>44?'<path d="M-4,-4L2,0 -4,4" transform="translate('+pt([x+cur*Math.cos(ang),y+cur*Math.sin(ang)])+') rotate('+round(ang*180/Math.PI)+')" stroke="'+colors[t]+'" stroke-width="3"/>':'')+'</g>'
 }).join('');
 const sticks=places.map(({k,x,y})=>'<path stroke="#2d3946" stroke-width="1" fill="none" d="M'+pt(xy(k))+' L'+x+' '+y+'"/>').join('');
 const marks=places.map(({k,x,y,icon,zh,ko,cmd},i)=>{
   const [a,b]=xy(k),ix=i+1;
   const art=icon==null?'':'<i style="background-position:'+((icon%4)*100/3)+'% '+(Math.floor(icon/4)*100/3)+'%"></i>';
   return '<button type="button" data-key="'+k+'" data-cmd="'+cmd+'" class="geoPin8" style="left:'+round(a/3.6)+'%;top:'+round(b/2.32)+'%" aria-label="'+esc(zh+' '+ko)+'"><b>'+ix+'</b></button>'+
    '<button type="button" data-cmd="'+cmd+'" class="geoCaption8" style="left:'+x/3.6+'%;top:'+y/2.32+'%">'+art+'<span>'+zh+'<small lang="ko">'+ko+'</small></span></button>'
 }).join('');
 const scale=[.01,.02,.05,.1,.2,.5,1,2,5,10,20].filter(a=>a*s/111.2<55).pop()||.01;
 const map='<div class="geoPlot8"><svg aria-hidden="true" viewBox="0 0 360 232"><defs><pattern id="lattice8" patternUnits="userSpaceOnUse" width="13" height="13" patternTransform="rotate(-12)"><path d="M0 13V0H13" stroke="#867856" opacity=".17" fill="none" stroke-width=".7"/></pattern></defs>'+island+river+'<rect width="360" height="232" fill="url(#lattice8)"/>'+tracks+sticks+
  '<path fill="#263945" d="M14 24L18 10L22 24L18 21Z"/><text x="18" y="36" text-anchor="middle" font-size="10" fill="#243d46">北</text>'+
  '<path stroke="#3e5260" stroke-width="1.3" d="M345 219v4h-'+round(scale*s/111.2)+'v-4" fill="none"/><text text-anchor="end" x="345" y="216" font-size="10" fill="#364754">'+(scale<1?scale*1000+' 米':scale+' 公里')+'</text></svg>'+marks+'</div>';
 return '<section class="geo8" data-sheetday="'+d+'"><div class="geoNav8">'+(show?labels.map((z,i)=>btn('zone8:'+i,z,i===u?'is8':'')).join(''):'<b>全程</b>')+btn('atlas:'+(u?places[0].k:mapStart[d]),ic('map',15)+' 导航','mapOpen8')+'</div>'+map+
 '<div class="geoKey8"><span>'+(district||'北向上 · 交通示意')+'</span><span>点地标查看详情</span></div>'+
 legs.map(([cmd,t,w,dur])=>btn(cmd,'<time>'+t+'</time><span>'+w+'</span><b>'+dur+'</b>'+ic('next6',13),'leg8')).join('')+
 (note&&u?'<p>'+note+'</p>':'')+'</section>'
}
function zoneAction8(cmd){
 if(!cmd.startsWith('zone8:'))return false;
 const box=(sheet.open&&sheet.querySelector?.('.geo8'))||$('.geo8'),day=+(box?.dataset?.sheetday??didx);
 focus8[day]=+cmd.split(':')[1];
 if(box)box.outerHTML=mapHero8(day,focus8[day]);
 return true
}

