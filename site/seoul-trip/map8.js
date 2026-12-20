'use strict';
const focus8=[0,0,0,0];
const routeTabs8=[['全程','弘大三店','去吃晚饭'],['全程','汝矣岛','汉南洞'],['全程','遁村洞'],['全程','盐仓早餐']];
function chart8(d,u){
 const r=fPlan(d),mins=i=>journeys[i][1];
 const leg=(path,way,span)=>[path,way,span];
 const m=(k,x,y,icon,zh,ko,cmd)=>({k,x,y,icon,zh,ko,cmd:cmd||'atlas:'+k});
 const salt=(x,y)=>m('y',x,y,1,'盐仓站','염창역','stay'),icn=(x,y)=>m('incheon',x,y,0,'仁川 T1','인천공항',d===0?'spot:0:0':'node:3:2'),gim=(x,y)=>m('gimpo',x,y,13,'金浦机场','김포공항역');
 const oy=(x,y)=>m('oy',x,y,2,'欧利芙洋','올리브영','node:0:5'),da=(x,y)=>m('da',x,y,2,'大创','다이소','node:0:7'),rr=(x,y)=>m('rr',x,y,6,'RR 汉南店','한남 플래그십','rrpage');
 const hy=(x,y)=>m('hy',x,y,5,'现代百货','더현대 서울','spot:1:1');
 const west=['incheon','arex','机场货运站','云西','永宗','永宗大桥','青罗','黔岩','桂阳','gimpo'],nine=['gimpo','麻谷渡口','加阳','y'];
 const train=(arr,t=0)=>({arr,t}),foot=(...arr)=>train(arr,3);
 const taxi=!!fState(0).byTaxi;
 let places=[],routes=[],legs=[],bounds=[],district='',note='';
 const mu=(x,y)=>m('mu',x,y,2,'MUSINSA','무신사 뷰티','node:0:6');
 const shops=['oy','mu','da'].filter((v,j)=>!r[5+j]?.skip);
 const draw={oy,mu,da};
 if(d===0&&u===0){
  places=[icn(117,219),...(!taxi?[gim(152,42)]:[]),salt(269,171)];
  bounds=['incheon','oy','gimpo','桂阳'];
  routes=taxi?[train(['incheon','y'],3)]:[train(west),train(nine,1)];
  legs=taxi?[leg('12','出租车',journeys[0][4])]:[leg('12','机场铁路普通车','38'),leg('23','换 9 号线急行','10–15')];
  if(!taxi)note='含候车、换乘和步行，到住处共约 '+mins(0)+' 分钟。';
  if(!r[4].skip&&shops.length){
   places.push(draw[shops[0]](293,44));
   routes.push(foot('y','yout'),train(['yout',[37.546,126.889],[37.544,126.903],[37.549,126.912],'hin'],2),foot('hin',shops[0]));
   legs.push(leg(taxi?'23':'34','公交 602 · 16002 到 14015',mins(1)),leg(taxi?'32':'43','公交 602 · 14016 到 16001',mins(1)));
   note=(taxi?'':'机场到住处含步行约 '+mins(0)+' 分钟。')+'下公交后步行约 5 分钟进商街。'
  }
 }else if(d===0&&u===1){
  district='弘益路 · 홍익로';bounds=['oy','mu','da'];
  places=[oy(270,54),mu(204,216),da(89,145)].filter((v,j)=>!r[5+j].skip);
  routes=[foot(...shops)];
  legs=shops.slice(1).map((k,i)=>leg(''+(i+1)+(i+2),k==='da'?'步行过人行横道':'步行至隔壁',k==='da'?'3–5':'1'));
  if(shops.length===1)legs=[leg('1','从公交站步行','4–6')];
 }else if(d===0){
  district='弘大 · 홍대';const start=shops[shops.length-1]||'oy';
  places=[draw[start](284,52),m('wcR3',79,87,null,'洗手间 R3','화장실','wc7'),m('pork',248,197,3,'猪骨汤','감자탕','node:0:8')];
  routes=[foot(start,'wcR3','pork')];legs=[leg('12','沿弘大步行街','4–6'),leg('23','继续向南步行','6–9'),leg('3','步行到回程 14016 站','12–18')];
 }else if(d===1&&u===0){
  places=[salt(86,59),hy(109,212),m('gong',184,41,null,'孔德换乘','공덕역'),rr(291,63),m('beef',269,200,7,'梨泰院','이태원 곱창','node:1:10')];
  routes=[train(['y','堂山','国会议事堂','yw'],1),foot('yw','hair','hy','yw'),train(['yw','麻浦','gong'],4),train(['gong','孝昌公园前','三角地','绿莎坪','it','han'],5),foot('han','rr','beef')];
  legs=[leg('12','9 号线急行到汝矣岛站',mins(2)),leg('23','步行回站，坐 5 号线','12–18'),leg('34','换 6 号线再步行','23–32'),leg('45','沿梨泰院路步行','15–25'),leg('51','6 号线转 5 号线再转 9 号线',mins(4))];
  note='①→② 不含洗剪和商圈步行。②→④ 共约 '+mins(3)+' 分钟。';
 }else if(d===1&&u===1){
  district='汝矣岛 · 여의도';places=[m('yw',75,134,13,'汝矣岛站','여의도역'),m('hair',261,187,4,'洗剪发廊','아뜰리에므아','node:1:2'),hy(145,54)];
  routes=[foot('yw','hair','hy')];
  legs=[leg('12','步行至白象大厦 B2','5–10'),leg('23','回站，走地下通道至 B1','15–20')];
 }else if(d===1){
  district='汉南洞 · 한남동';places=[m('han',158,48,13,'汉江镇站','한강진역'),rr(290,174),m('beef',82,116,7,'烤牛小肠','한우곱창','node:1:10')];
  routes=[foot('han','rr','beef','it')];legs=[leg('12','步行至梨泰院路 42 街','6–10'),leg('23','沿梨泰院路步行','15–25'),leg('3','步行到梨泰院站 3 号口','3–5')];
 }else if(d===2&&u===0){
  places=[salt(93,60),m('park',240,210,13,'奥林匹克公园','올림픽공원역'),m('dun',286,54,10,'遁村洞站','둔촌동역')];
  routes=[train(['y','堂山','国会议事堂','yw','鹭梁津','黑石','铜雀','高速客运站','新论岘','宣靖陵','奉恩寺','综合运动场','石村','汉城百济','park'],1),train(['park','dun'],4)];
  bounds=['y','park','dun','铜雀'];
  legs=[leg('12','9 号线急行','38–45'),leg('23','换 5 号线往傍花，坐 1 站','6–12'),leg('31','5 号线往马川转 9 号线急行',mins(5))];
  note='单程含进出站、等车与换乘，预留 '+mins(5)+' 分钟。';
 }else if(d===2){
  district='遁村洞 · 둔촌동';places=[m('dun',124,45,13,'遁村洞站','둔촌동역'),m('chicken',77,141,9,'鲸鱼参鸡汤','고래삼계탕','node:2:2'),m('care',279,151,10,'Cellody','셀로디피부과','node:2:4')];
  routes=[foot('dun','chicken','dun','care')];legs=[leg('12','从 3 号口步行','5–8'),leg('23','回站，经 2 号口上 3 楼','10–15')];
  if(!r[5].skip)legs.push(leg('3','乘电梯到 B1 吃本粥','5–10'));
 }else if(d===3&&u===0){
  places=[salt(284,172),gim(213,40),icn(118,220)];
  routes=[train(nine.slice().reverse(),1),train(west.slice().reverse())];bounds=['y','incheon','桂阳'];
  legs=[leg('12','9 号线急行','10–15'),leg('23','换机场铁路普通车','38')];
  note='含步行、等车和换乘，到航站楼约 '+mins(0)+' 分钟。';
 }else{
  district='盐仓 · 염창';places=[m('rice',244,45,12,'宝承会馆','보승회관','node:3:0'),m('y',124,216,13,'盐仓站','염창역')];routes=[foot('rice','y')];legs=[leg('12','沿机场大路向西步行','2–4')];note='图示为直走到站的时间。回民宿取行李、退房另留时间。';
 }
 return {places,routes,legs,bounds:bounds.length?bounds:places.map(x=>x.k),district,note}
}


function mapHero8(d,mode=0){
 const pl=fPlan(d),labels=routeTabs8[d],show=!(d===0&&(pl[4].skip||pl.slice(5,8).every(e=>e.skip))||d===3&&pl[0].skip);
 const u=show&&labels[mode]?mode:0;
 const {places,routes,legs,bounds,district,note}=chart8(d,u);
 const pos=k=>Array.isArray(k)?k:stops[k]?stops[k].slice(1,3):geo8.stops[k];
 const cos=Math.cos(37.53*Math.PI/180);
 const raw=k=>{let [lat,lon]=pos(k);return [lon*cos,-lat]};
 const xx=bounds.map(k=>raw(k)[0]),yy=bounds.map(k=>raw(k)[1]);
 const lo=Math.min(...xx),hi=Math.max(...xx),top=Math.min(...yy),bottom=Math.max(...yy);
 const s=Math.min((u===1&&d===0?240:276)/(hi-lo),134/(bottom-top));
 const xy=k=>{const [a,b]=raw(k);return [180+(a-(hi+lo)/2)*s,131+(b-(top+bottom)/2)*s]};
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
   // Preserve the geographic anchor, separating badges when two stations are close.
   const nudge=!u&&d===1?({rr:[3,-9],beef:[-4,9]}[k]):!u&&d===2?({park:[-4,10],dun:[4,-10]}[k]):null;
   const [dx,dy]=nudge||[0,0];
   const art=['mu','da','oy'].includes(k)?'<i class="store9">'+shot(k,k==='mu'?3:k==='da'?2:0,'',true)+'</i>':icon==null?'':'<i style="background-position:'+((icon%4)*100/3)+'% '+(Math.floor(icon/4)*100/3)+'%"></i>';
   return (nudge?'<span class="pinAnchor8" style="left:'+a/3.6+'%;top:'+b/2.62+'%"></span>':'')+'<span aria-hidden="true" data-key="'+k+'" data-cmd="'+cmd+'" class="geoPin8" style="left:'+round((a+dx)/3.6)+'%;top:'+round((b+dy)/2.62)+'%" aria-label="'+esc(zh+' '+ko)+'"><b>'+ix+'</b></span>'+
    '<button type="button" data-cmd="'+cmd+'" class="geoCaption8" style="left:'+x/3.6+'%;top:'+y/2.62+'%">'+art+'<span>'+zh+'<small lang="ko">'+ko+'</small></span></button>'
 }).join('');
 const scale=[.01,.02,.05,.1,.2,.5,1,2,5,10,20].filter(a=>a*s/111.2<55).pop()||.01;
 const map='<div class="geoPlot8"><svg aria-hidden="true" viewBox="0 0 360 262"><defs><pattern id="lattice8" patternUnits="userSpaceOnUse" width="13" height="13" patternTransform="rotate(-12)"><path d="M0 13V0H13" stroke="#867856" opacity=".17" fill="none" stroke-width=".7"/></pattern></defs>'+island+river+'<rect width="360" height="262" fill="url(#lattice8)"/>'+tracks+sticks+
  '<path fill="#263945" d="M14 24L18 10L22 24L18 21Z"/><text x="18" y="36" text-anchor="middle" font-size="10" fill="#243d46">北</text>'+
  '<path stroke="#3e5260" stroke-width="1.3" d="M345 249v4h-'+round(scale*s/111.2)+'v-4" fill="none"/><text text-anchor="end" x="345" y="246" font-size="10" fill="#364754">'+(scale<1?scale*1000+' 米':scale+' 公里')+'</text></svg>'+marks+'</div>';
 return '<section class="geo8" data-sheetday="'+d+'"><div class="geoNav8">'+(show?labels.map((z,i)=>btn('zone8:'+i,z,i===u?'is8':'')).join(''):'<b>全程</b>')+btn('atlas:'+(u?places[0].k:mapStart[d]),ic('map',15)+' 导航','mapOpen8')+'</div>'+map+
 '<div class="geoKey8"><span>'+(district||'交通路线')+'</span><span>预计用时 · 分钟</span></div>'+
 legs.map(([path,w,dur])=>'<div class="leg8"><span class="points8">'+path.split('').map(n=>'<i>'+n+'</i>').join('→')+'</span><span>'+w+'</span><b>'+dur+'</b></div>').join('')+
 (note?'<p>'+note+'</p>':'')+'</section>'
}
function zoneAction8(cmd){
 if(!cmd.startsWith('zone8:'))return false;
 const box=(sheet.open&&sheet.querySelector?.('.geo8'))||$('.geo8'),day=+(box?.dataset?.sheetday??didx);
 focus8[day]=+cmd.split(':')[1];
 if(box)box.outerHTML=mapHero8(day,focus8[day]);
 return true
}

