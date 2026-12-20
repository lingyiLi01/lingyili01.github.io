"use strict";
// Each stop points into the same scheduled event as the timeline and the street map.
const routeArt=[
 {title:'抵达首尔，轻装逛弘大',sub:'仁川 · 盐仓站 · 弘益路',legs:['铁路 70–90 分','602 路 25–40 分','弘大步行'],nodes:[
  ['仁川机场','T1 · 取行李',1,'incheon','13:55'],
  ['盐仓民宿','先入住放箱',3,'stay','约 16:30'],
  ['弘大三店','弘益路 18–25 号',5,'oy','17:45'],
  ['土豆猪骨汤','弘大商圈',8,'pork','20:10']],
  more:[['早餐',0],['落地午餐',1],['机场铁路',2],['美妆店',6],['大创',7],['回盐仓',9]]},
 {title:'汝矣岛到梨泰院',sub:'国际金融路 · 汝矣大路 · 梨泰院路',legs:['车站通道步行','地铁 35–50 分','步行 15–25 分'],nodes:[
  ['洗发剪发','国际金融路 6 街',2,'hair','10:30'],
  ['现代百货','汝矣大路 108 号',4,'hy','12:00'],
  ['RR 必逛','梨泰院路 42 街',9,'rr','17:50'],
  ['烤牛小肠','梨泰院 · 普光路',10,'beef','19:10']],
  more:[['豆芽汤饭',0],['水芹牛肉汤',3],['试衣',5],['可颂咖啡',6],['试鞋',7],['回盐仓',11]]},
 {title:'盐仓慢早晨，遁村洞午后',sub:'机场大路 · 良才大路 · 遁村洞站',legs:['换乘 60–80 分','步行预留 20 分','按结束时间'],nodes:[
  ['紫菜包饭','盐仓站附近',0,'roll','10:35'],
  ['参鸡汤','良才大路 87 街',2,'chicken','13:05'],
  ['Cellody','遁村洞站 2 号口',4,'care','15:00 拟约'],
  ['本粥','遁村洞站商圈',5,'porridge','结束后']],
  more:[['换乘路线',1],['提前登记',3],['回盐仓',6]]},
 {title:'吃过汤饭，带着行李回家',sub:'盐仓 · 金浦机场站 · 仁川 T1 · 深圳',legs:['取箱退房','铁路 70–90 分','飞行 4时10分'],nodes:[
  ['宝承会馆','机场大路 641 号',0,'rice','08:45'],
  ['机场铁路','盐仓出发 · 金浦换',1,'arex','10:00'],
  ['仁川机场','T1 · 退税托运',2,'incheon','约 11:20'],
  ['鲜虾云吞面','深圳 · 落地后',4,'wonton','18:05 到达']],
  more:[['机场午餐',3],['14:55 返程航班','flight'],['深圳机场','gallery:sz:0']]}
];
function treeCluster(x,y,id,s){
 return '<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="1" cy="10" rx="10" ry="2.7" fill="#b6bf7d" opacity=".32"/><path d="M0 9V-2m0 8-5-5m5 2 5-5" stroke="#966944" stroke-width="1.8"/><path d="M-7 3Q-12 -2 -6 -6Q-7 -11 -2 -10Q2 -15 6 -8Q11 -8 9 -2Q11 2 6 3Q0 1 -7 3" fill="'+(id%2?'#b5c675':'#96b09a')+'" stroke="#92a672" stroke-width=".6"/><path d="m-6-5 4-3m2 0 1-1" stroke="#f8f0aa" stroke-width="2" stroke-linecap="round"/></g>'
}
function sketchLines(d){
 const v=routeArt[d];
 return '<svg class="waterpaths" aria-hidden="true" viewBox="0 0 360 332" preserveAspectRatio="none"><defs><pattern id="blocks" width="79" height="41" patternUnits="userSpaceOnUse" patternTransform="rotate(-19)"><path d="M0 0H79V41H0Z" fill="none" stroke="#f1dba7" stroke-width=".75" opacity=".52"/><path d="M24 0V41M47 0V15H79M47 15V41M0 18H24" stroke="#e5c894" opacity=".34" stroke-width=".65" fill="none"/></pattern><marker id="nib" viewBox="0 0 12 12" markerWidth="6.4" markerHeight="6.4" refX="9" refY="6" orient="auto-start-reverse"><path d="M2 2L10 6L2 10" stroke="#d87436" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></marker></defs><rect width="360" height="332" fill="url(#blocks)"/><path d="M-27 164C72 205 150 127 247 160S363 213 417 162" stroke="#a0cfdf" stroke-width="24" opacity=".55" fill="none"/><path d="M-27 159C72 200 150 122 247 155S363 208 417 157" stroke="#ecfafc" stroke-width="1.3" fill="none"/><g transform="rotate(9 264 168)" stroke="#b78952"><rect x="255" y="142" width="18" height="56" fill="#fff7d0" stroke-width="1"/><path d="M258 142v56m12-56v56m-14-45h16m-16 6h16m-16 6h16m-16 6h16m-16 6h16m-16 6h16" opacity=".58" stroke-width=".9"/></g>'+[[14,54],[23,59],[149,103],[204,106],[340,46],[334,53],[336,219],[346,217],[178,219],[159,230],[145,286],[211,299],[26,268],[14,263],[30,152],[175,25],[199,19]].map(([x,y],j)=>treeCluster(x,y,j,[.62,.8,.47][j%3])).join('')+'<g stroke="#d87436" fill="none" stroke-width="2.7" stroke-dasharray="5 6" stroke-linecap="round" marker-end="url(#nib)"><path d="M122 67Q180 34 235 65"/><path d="M310 119C340 139 348 174 303 202"/><path d="M237 248Q178 214 123 247"/></g></svg>'+v.legs.map((t,i)=>'<span class="leg leg'+i+'">'+t+'</span>').join('')
}
function sketch(d){
 const v=routeArt[d];
 return '<section class="sketch"><div class="sketchheading"><span>12.'+(28+d)+'　·　'+days[d].week+'</span><h2>'+v.title+'</h2><small>'+v.sub+'</small></div><div class="painted">'+sketchLines(d)+v.nodes.map(([title,sub,i,k,time],j)=>btn('spot:'+d+':'+j,'<span class="drawn drawn'+(4*d+j)+'" style="background-position:'+((j%4)*100/3)+'% '+(d*100/3)+'%"></span><span class="spotname"><em>'+(j+1)+'</em>'+title+'</span><span class="spottime">'+sketchTime(d,j,time)+'</span><span class="spotstreet">'+sub+'</span>','spot spot'+j,'查看'+title+' · '+sketchTime(d,j,time))).join('')+'</div><footer>点插画看实拍和详情 · 路线示意，不按比例</footer><div class="ministops">'+v.more.map(([n,i])=>btn(typeof i==='number'?'node:'+d+':'+i:i,n,'tinyaction')).join('')+'</div></section>'
}
function showStop(d,j,other=false){
 const node=other?null:routeArt[d].nodes[j],i=node?node[2]:j,k=node?node[3]:shotRoute[d][i];
 const e=days[d].events[i],o=e[5],eventTitle=node?node[0]:e[1],t=node?sketchTime(d,j,node[4]):rowTime(d,i,e[0]),target=visitKeys[d][i],price=o.meal||0;
 if(k==='rr')return rrPage();
 if(k==='stay')return extra('stay');
 let lead='',act='',des=rich(detail5(d,i,e[2])),reserve='';
 if(!other&&k==='incheon'&&d===0){lead=aircard(0,true);des='到 T1 后先过入境检查，提取行李并通过海关。乘机场铁路普通列车，在金浦机场换九号线急行，先去盐仓民宿。';act+=btn('arrival','算到达时间','btn accent')+btn('route:0','机场交通')}
 if(k==='incheon'&&d===3){lead=aircard(1,true);act+=btn('node:3:3','机场午餐')}
 if(k==='hy'&&fEdited(d)){des=fMessage(d);act+=btn('runs:1','按调整后清单走')+btn('node:1:3','午餐')+btn('shop:clothes','看衣服')+btn('shop:shoes','看鞋子')}else if(k==='hy'){des='12:00 地下一层水芹牛肉汤，12:45 领券，13:20 试衣，15:15 下午茶，15:50 试鞋。16:40 停止试衣，17:00 出发去 RR。';act+=btn('node:1:3','午餐')+btn('node:1:6','下午茶')+btn('shop:clothes','看衣服')+btn('shop:shoes','看鞋子')}
 if(k==='oy'&&fEdited(d)){des=fMessage(d);act+=btn('runs:0','调整后清单')}else if(k==='oy'){des='弘益路 20 号试彩妆，18:40 走到 18 号逛 MUSINSA 美妆，19:25 去 25 号大创。晚到优先前两家。';act+=btn('node:0:6','MUSINSA 美妆')+btn('node:0:7','大创')}
 if(k==='wonton'){des='18:05 为深圳当地计划落地时间，取完行李再沿回家路线选面店，不限定餐厅。'}
 if(o.route!=null)act+=btn(ways5(d,i,o.route),'交通与费用');
 if(o.act)act+=btn(o.act,captions[o.act]);
 if(d===0&&i===1)act+=btn('air5:in','落地七步');if(o.shop)act+=btn('shop:'+o.shop,'浏览店内清单','btn accent');
 if(o.say)act+=btn('mealcard:'+d+':'+i,'韩语点餐');
 if(o.deal)act+=btn('deal:'+o.deal,'看优惠');
 if(o.url)act+=link(o.url,o.link);
 if(price)reserve='<p class="amount">两人约 '+pair(price)+'</p>';
 let nav=target&&k!=='wonton'&&k!=='szbreak'?btn('atlas:'+target,ic('pin',15)+' 地图','btn mapbtn'):'';
 if(k==='arex'&&d===3)nav=btn('atlas:gimpo','金浦换乘地图','btn mapbtn');
 modal(eventTitle,'<strong class="copper">12 月 '+(28+d)+' 日　'+t+'</strong>'+lead+namesBlock7(d,i,k)+story(k,0,{tight:true,skip:d===3&&i===1})+'<p>'+des+'</p>'+reserve+signs7(des)+actions(fExtra(d,i)+nav+act)+(tab==='trip'?'':btn('jumpday:'+d+':'+i,'回到这段行程','plain')))
}
function guideAction(cmd){
 const [op,x,y]=cmd.split(':'),d=+x,j=+y;
 if(op==='spot'||op==='node')showStop(d,j,op==='node');
 else if(op==='jumpday'){didx=d;go('trip');const dest=$('#event'+j);if(dest?.scrollIntoView)dest.scrollIntoView({block:'start'})}
 else if(op==='mealcard'){let e=days[d].events[j];talk(e[1],e[5].say)}
 else return false;
 return true
}
