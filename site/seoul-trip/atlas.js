/* The marker layer, scale and distance guide are independent of map imagery. */
let atlas=null, mapWatch=null;
const markAt=(q,txt='地图')=>btn('atlas:'+(lookupKey[q]||q),ic('pin',16)+txt,'btn mapbtn');
const toRad=Math.PI/180;
function project(k,z){
 const [,lat,lon]=stops[k],world=256*2**z;
 return [(lon+180)/360*world,(1-Math.asinh(Math.tan(lat*toRad))/Math.PI)/2*world];
}
function separation(a,b){
 let [,x,y]=stops[a],[,t,u]=stops[b];
 return Math.round(12742000*Math.asin(Math.sqrt(Math.sin((t-x)*toRad/2)**2+Math.cos(t*toRad)*Math.cos(x*toRad)*Math.sin((u-y)*toRad/2)**2)));
}
function navURL(k){
 const [label,lat,lon,name,address,,gid]=stops[k],xy=lat+','+lon,word=encodeURIComponent(name),query=encodeURIComponent(address);
 const naver={care:'https://naver.me/G1w2Gehu',hair:'https://map.naver.com/p/entry/place/2009318385',coffee:'https://map.naver.com/p/entry/place/1140019690'};
 const exact=['rr','beef','hair','pork','oy','mu','da','bean','roll','rice','chicken'].includes(k);
 return [
 ['苹果地图','https://maps.apple.com/?ll='+xy+'&q='+word],
 ['谷歌地图','https://www.google.com/maps/search/?api=1&query='+(gid?word+'&query_place_id='+gid:xy)],
 ['Naver 地图',naver[k]||'https://map.naver.com/p/search/'+(exact?query:word)],
 ['Kakao 地图',k==='care'?'https://kko.kakao.com/B9ienYnmrH':'https://map.kakao.com/link/map/'+word+','+xy]
 ];
}
function navLink(url,label,cls='atlas-link'){
 return '<a class="'+cls+'" href="'+esc(url)+'" target="_self" rel="noreferrer">'+esc(label)+'</a>';
}
function adjacent(k){return mapZones.find(a=>a[0]===k)||mapZones.find(a=>a.includes(k))||[k]}
// Short sign names keep both lines legible on the moving map. Full names stay in the address panel.
const pinText7={
 wcR2:'R2 화장실',wcR3:'R3 화장실',wcLine2:'홍대입구역 화장실',
 yout:'염창역',yback:'염창역',hin:'홍대입구역',hout:'홍대입구역',
 bean:'콩부자',roll:'김가네',rice:'보승회관',incheon:'인천공항 T1',airportFood:'나드리회관',arex:'인천공항1터미널역',
 oy:'올리브영',mu:'무신사 뷰티',da:'다이소',pork:'누리마을감자탕',
 celery:'능동미나리',coffee:'카멜커피',rr:'레스트앤레크레이션',chicken:'고래삼계탕',care:'셀로디피부과',porridge:'본죽&비빔밥'
};
function pinKo7(k){return pinText7[k]||stops[k][3]}
function pinPair7(k){
 return esc(stops[k][0])+'<small lang="ko" style="color:inherit;font-size:12px;line-height:1.35;margin:2px 0 0">'+esc(pinKo7(k))+'</small>'
}
function atlasPopup(key,day=didx,overview=false){
 if(!stops[key])return toast('请在行程中选择地点');
 if(!dayKeys[day]?.includes(key))day=dayKeys.findIndex(a=>a.includes(key));
 if(day<0)day=0;
 let [title,lat,lon,name,addr,tip]=stops[key];
 let list=key.startsWith('wc')&&!overview?adjacent(key):dayKeys[day],shown=overview?list:adjacent(key);
 if(mapWatch)mapWatch.disconnect();
 atlas={key,day,overview,z:zoomFor[key]||16,shift:[0,0],keys:shown,layout:null};
 const mapBody='<div class="routeswitch">'+btn('mapview:near','看周边',!overview?'selected':'')+
 btn('mapview:all',(28+day)+' 日全程',overview?'selected':'')+
 '<span id="atlasState">方位图</span></div>'+
 '<div class="atlas" id="atlas" aria-label="地点方位图，可拖动缩放">'+
 '<div class="atlasplot"><div class="raster"></div><div class="pins"></div></div>'+
 '<div class="compass">北</div><div class="mapdials">'+btn('mzoom:1','＋','','放大地图')+btn('mzoom:-1','−','','缩小地图')+btn('mapview:reset',ic('pin',18),'','地图复位')+'</div>'+
 '<span id="barScale"></span><a class="attrib" href="https://www.openstreetmap.org/copyright" target="_self">© OpenStreetMap 贡献者</a></div>'+
 '<div class="pinstrip">'+list.map(a=>btn('jump:'+a,pinPair7(a),a===key?'here':'')).join('')+'</div>';
 copyText=name+'\n'+addr;
 modal(title,'<div class="mapsheet">'+mapBody+
 '<div class="placeinfo">'+navChoices(key,true)+'<span id="distance5">'+btn('distance5:'+key,'定位一次，估算直线距离','plain')+'</span>'+(key==='y'?btn('myhome','民宿门牌与司机卡','btn accent'):'')+'<p>'+esc(tip)+'</p><div class="addr" lang="ko"><b>'+esc(name)+'</b><br>'+esc(addr)+'</div>'+
 '<div class="copyrow">'+btn('mapcopy:name',ic('copy',15)+' 复制店名或站名')+btn('mapcopy:address',ic('copy',15)+' 复制地址')+'</div>'+
 '<div class="navlabel">用其他地图打开</div><div class="navlist">'+navURL(key).map(([l,u])=>navLink(u,l)).join('')+'</div>'+
 '<small>若外部地图打不开，请复制上方韩文到手机地图搜索。方位图显示地点的相对位置，不代表实际步行路线。</small>'+
 mapStory(key)+'<details><summary>经纬度及同区地点</summary><div class="coord">'+lat+', '+lon+btn('mapcopy:coord','复制坐标','plain')+'</div>'+adjacent(key).filter(k=>k!==key).map(k=>{let m=separation(key,k);return btn('jump:'+k,'<div style="text-align:left;padding:7px 0">'+pinPair7(k)+'</div><span>'+(m>1000?'直线 '+(m/1000).toFixed(1)+' 公里':m>0?'直线约 '+m+' 米':'同一建筑')+'</span>','otherPlace')}).join('')+'</details>'+
 '</div></div>');
 let box=$('#atlas'),row=sheet.querySelector('.pinstrip');
 if(!box||!row)return;
 let here=row.querySelector('.here');if(here)row.scrollLeft=here.offsetLeft-(row.clientWidth-here.offsetWidth)/2;
 if(overview)fitMap(box);
 drawAtlas();wireDrag(box);
 if(typeof ResizeObserver==='function'){mapWatch=new ResizeObserver(()=>{if(box.isConnected&&box.clientWidth&&atlas?.layout!==box.clientWidth+'x'+box.clientHeight){if(atlas.overview)fitMap(box);drawAtlas()}});mapWatch.observe(box)}
}
function fitMap(box){
 let a=atlas,w=box.clientWidth,h=box.clientHeight;
 for(let z=17;z>=6;z--){
  let coords=a.keys.map(k=>project(k,z)),x=coords.map(t=>t[0]),y=coords.map(t=>t[1]),left=Math.min(...x),top=Math.min(...y),right=Math.max(...x),bottom=Math.max(...y);
  if(right-left<=w-83&&bottom-top<=h-85||z===6){let [x0,y0]=project(a.key,z);a.z=z;a.shift=[x0-(left+right)/2-13,y0-(top+bottom)/2];return}
 }
}
function drawAtlas(){
 let box=$('#atlas');if(!box||!sheet.open||!atlas||!box.clientWidth)return;
 let a=atlas,w=box.clientWidth,h=box.clientHeight,z=a.z,k=a.key;
 a.layout=w+'x'+h;
 let [px,py]=project(k,z),cx=w/2+a.shift[0],cy=h/2+a.shift[1],ox=px-cx,oy=py-cy;
 let ratio=156543.033928*Math.cos(stops[k][1]*toRad)/(2**z),unit=[1,2,5,10,20,50,100,200,500,1000,2000,5000,10000,20000,50000].filter(v=>v/ratio<84).pop()||1;
 let scale=$('#barScale');scale.style.width=Math.round(unit/ratio)+'px';scale.textContent=unit>=1000?(unit/1000)+' 公里':unit+' 米';
 let points=[],slots=[],tags=[],seen=new Set();
 for(let key of [k,...a.keys.filter(v=>v!==k)]){
  let [x,y]=project(key,z);x=Math.round(x-ox);y=Math.round(y-oy);
  if(seen.has(x+','+y)||x<8||x>w-8||y<12||y>h-12)continue;
  if(points.some(p=>Math.hypot(x-p.x,y-p.y)<(p.key===k?26:18)))continue;
  seen.add(x+','+y);points.push({key,x,y});
 }
 let bounded=(x,y,width,height)=>x>2&&x+width<w-2&&y>2&&y+height<h-20&&!(x+width>w-48&&y<144)&&!(x<45&&y<43)&&!slots.some(([l,t,r,b])=>x<r&&x+width>l&&y<b&&y+height>t);
 for(let p of points)slots.push([p.x-9,p.y-(p.key===k?31:9),p.x+9,p.y+10]);
 for(let {key,x,y} of points){
  let active=key===k,label=stops[key][0],ko=pinKo7(key),height=37;
  let width=Math.max(47,...[label,ko].map(t=>[...t].reduce((sum,c)=>sum+(c.charCodeAt(0)>127?13:8),14)));
  let options=[[x-width/2,y+13],[x-width/2,y-height-(active?35:14)],[x+14,y-12],[x-width-14,y-12],[x-width-12,y+10],[x+12,y+10]];
  let loc=options.find(([l,t])=>bounded(l,t,width,height));
  tags.push('<button class="pinpoint '+(active?'focus':'')+'" aria-label="'+esc(label+' · '+ko)+'" style="left:'+x+'px;top:'+y+'px" data-cmd="jump:'+key+'">'+(active?ic('pin',31):'')+'</button>');
  if(loc){let [l,t]=loc;slots.push([l-3,t-2,l+width+3,t+height+2]);tags.push('<button class="pinlabel '+(active?'thispin':'')+'" data-cmd="jump:'+key+'" style="left:'+l+'px;top:'+t+'px;width:'+width+'px;height:'+height+'px;line-height:1.15;padding:2px 0">'+esc(label)+'<span lang="ko" style="font-size:11px">'+esc(ko)+'</span></button>')}
 }
 const ring=Math.max(28,unit/ratio);
 let circles='<svg class="localrings" aria-hidden="true" width="100%" height="100%">'+[1,2,3,4,5,6].map((d,i)=>'<circle fill="none" stroke="#6da3ab" stroke-opacity="'+(i===0?'.48':'.23')+'" stroke-dasharray="4 4" cx="'+cx+'" cy="'+cy+'" r="'+(d*ring)+'"/>').join('')+
 '<path stroke="#90b7b9" opacity=".25" d="M0 '+cy+'h'+w+'M'+cx+' 0v'+h+'"/></svg>';
 box.querySelector('.pins').innerHTML=circles+tags.join('');
 let raster=box.querySelector('.raster'),status=$('#atlasState');
 raster.replaceChildren();box.classList.remove('carto');status.textContent='地点方位图';
 // Only fetch tiles visible in an online, hosted map. The standalone file
 // always uses the local geographic layer and never downloads a tile cache.
 if(location.protocol!=='https:'&&location.protocol!=='http:'||!navigator.onLine)return;
 let layer=document.createElement('div'),count=0,loaded=0,failed=false;
 raster.append(layer);
 const display=()=>{if(!failed&&loaded===count&&layer.isConnected){status.textContent='街道地图';box.classList.add('carto')}};
 for(let tx=Math.floor(ox/256);tx<=Math.floor((ox+w-1)/256);tx++)for(let ty=Math.floor(oy/256);ty<=Math.floor((oy+h-1)/256);ty++){
  let image=new Image();count++;image.alt='';image.width=256;image.height=256;image.draggable=false;
  image.style.left=Math.round(tx*256-ox)+'px';image.style.top=Math.round(ty*256-oy)+'px';
  image.onload=()=>{loaded++;display()};image.onerror=()=>{failed=true};
  image.referrerPolicy='strict-origin-when-cross-origin';image.src='https://tile.openstreetmap.org/'+z+'/'+tx+'/'+ty+'.png';layer.append(image);
 }
}
function zoomAtlas(by){
 let a=atlas,target=Math.min(19,Math.max(6,a.z+by));
 if(a.z===target)return;
 a.shift=a.shift.map(s=>s*2**(target-a.z));a.z=target;drawAtlas()
}
function wireDrag(box){
 const plot=box.querySelector('.atlasplot'),touch=new Map();let anchor=null,pinch=0,moved=false,block=false;
 const gap=()=>{let [a,b]=[...touch.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])};
 box.addEventListener('pointerdown',e=>{
  if(e.target.closest('.mapdials, .attrib')||e.button>0)return;
  touch.set(e.pointerId,[e.clientX,e.clientY]);
  if(touch.size===1){anchor=[e.clientX,e.clientY];moved=false;block=false}
  if(touch.size===2){pinch=gap();moved=true;plot.style.transform=''}
 });
 box.addEventListener('pointermove',e=>{
  if(!touch.has(e.pointerId))return;
  touch.set(e.pointerId,[e.clientX,e.clientY]);
  if(touch.size!==1||pinch||!anchor)return;
  let x=e.clientX-anchor[0],y=e.clientY-anchor[1];
  if(Math.hypot(x,y)>6||moved){if(!moved)box.setPointerCapture(e.pointerId);moved=true;plot.style.transform='translate('+x+'px,'+y+'px)'}
 });
 const finish=e=>{
  if(!touch.has(e.pointerId))return;
  if(pinch&&touch.size===2){let r=gap()/pinch;if(r>1.22||r<.82)zoomAtlas(r>1?1:-1);touch.clear();anchor=null;pinch=0;block=true;return}
  touch.delete(e.pointerId);if(moved&&anchor){
   let x=e.clientX-anchor[0],y=e.clientY-anchor[1];atlas.shift[0]+=x;atlas.shift[1]+=y;plot.style.transform='';block=true;drawAtlas()
  } anchor=null;
 };
 box.addEventListener('pointerup',finish);box.addEventListener('pointercancel',finish);
 box.addEventListener('pointerleave',e=>{if(!moved)touch.delete(e.pointerId)});
 box.addEventListener('click',e=>{if(block&&!e.target.closest('.mapdials, .attrib')){e.preventDefault();e.stopPropagation();block=false}},true)
}
function atlasAct(cmd){
 let [c,arg]=cmd.split(':');
 if(c==='atlas')return atlasPopup(arg);
 if(c==='jump')return atlasPopup(arg,atlas.day);
 if(c==='mapview')return atlasPopup(atlas.key,atlas.day,arg==='all'||(arg==='reset'&&atlas.overview));
 if(c==='mzoom')return zoomAtlas(Number(arg));
 if(c==='mapcopy'){
  let [,lat,lon,name,address]=stops[atlas.key];
  return copy(arg==='coord'?lat+','+lon:arg==='address'?address:name)
 }
}
