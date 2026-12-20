const signAssets={
  "card": {
    "file": "card.webp",
    "url": "https://blog.spun.global/blog/panduan-t-money-dan-climate-card",
    "title": "T-money 交通卡（티머니）有多款卡面，认准卡上的 T-money 标志。"
  },
  "charge": {
    "file": "charge.webp",
    "url": "https://kojects.com/general-information/",
    "title": "首尔地铁充值机示例。图中下方可选中文，右侧蓝色图标为交通卡充值（교통카드 충전）。不同机型布局有差异。"
  },
  "train": {
    "file": "train.webp",
    "url": "https://creatrip.com/en/blog/12607",
    "title": "仁川机场 T1 交通中心（교통센터），找蓝底「일반열차」普通列车标识。"
  }
}
;
function signImage(k){
 const s=signAssets[k];if(!s)return '';
 return '<figure class="recognise">'+btn('sign:'+k,'<img src="'+(s.data||'signs/'+s.file)+'" alt="'+esc(s.title)+'">','', '放大图片')+'<figcaption>'+esc(s.title)+' '+link(s.url,'图源','plain')+'</figcaption></figure>'
}
function direction5(dest,mode='transit'){
 return 'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(dest)+'&travelmode='+mode
}
function search5(addr){return 'https://map.naver.com/p/search/'+encodeURIComponent(addr)}
function navChoices(k,small=false){
 if(!stops[k])return '';
 let [,lat,lon,name,addr]=stops[k],pos=lat+','+lon;
 return '<div class="direct5">'+link(direction5(pos),'从当前位置出发','btn mapbtn')+btn('around:'+k,ic('pin',16)+' 附近设施')+(mapZones[1].includes(k)?btn('wc7','弘大洗手间'):'')+(small?'':btn('myhome',ic('home',16)+' 回民宿'))+'</div>'
}
function nearby5(k){
 let [label,lat,lon,name]=stops[k]||stops.y;
 const region=mapZones.findIndex(a=>a.includes(k));
 let center=({0:'염창역',1:'홍대입구역',2:'여의도역',3:k==='rr'||k==='han'?'한강진역':'이태원역',4:'둔촌동역',5:'인천공항1터미널',6:'김포공항역',7:'공덕역',8:'올림픽공원역'})[region]||name;
 modal('附近设施','<small>在'+esc(label)+'附近查找，点名称查看地图。</small>'+koLine7(center)+(region===1?actions(btn('wc7','弘大洗手间','btn accent')):'')+'<div class="frows">'+[['洗手间','공중화장실','화장실이 어디예요?'],['便利店','편의점','이 근처에 편의점이 있나요?'],['药店','약국','근처에 문 연 약국이 있나요?'],['电梯','엘리베이터','엘리베이터가 어디예요?'],['行李柜','물품보관함','캐리어를 넣을 수 있는 보관함이 어디예요?'],['取款机','ATM','현금인출기가 어디예요?']].map(([cn,kr,s],i)=>'<div class="frow">'+link(search5(center+' '+kr),'<strong>'+cn+'</strong><small>'+center+' · '+kr+'</small>','faddr')+btn('asks:'+i,'韩语问路','btn')+'</div>').join('')+'</div>'+actions(btn('myhome','回民宿')+btn('air5:help','紧急求助')))
}
function dist5(k){
 let p=$('#distance5');if(!p||!stops[k])return;
 const fail=()=>{p.textContent='暂时无法定位。可用地图查路线，或复制下方地址。'};
 if(!navigator.geolocation)return fail();
 p.textContent='正在获取一次位置…';
 navigator.geolocation.getCurrentPosition(pos=>{
 let [,lat,lng]=stops[k],x=pos.coords.latitude,y=pos.coords.longitude;
 let n=Math.round(12742000*Math.asin(Math.min(1,Math.sqrt(Math.sin(toRad(x-lat)/2)**2+Math.cos(toRad(x))*Math.cos(toRad(lat))*Math.sin(toRad(y-lng)/2)**2))));
 p.textContent='直线约 '+(n>=1000?fmt(n/1000,1)+' 公里':n+' 米')+' · 定位误差约 '+Math.round(pos.coords.accuracy)+' 米。步行路线请看地图。'
 },fail,{maximumAge:30000,timeout:8500})
}
function home5(edit=false){
 const addr=String(state.home5?.addr||''),note=String(state.home5?.note||'');
 if(edit){
 modal('保存民宿位置','<div class="address5"><label>房东发来的韩文地址<input id="ha5" maxlength="140" autocomplete="off" value="'+esc(addr)+'" placeholder="请粘贴路名和门牌号"></label><label>从车站到门口的走法（选填）<textarea id="hn5" maxlength="400" rows="3" placeholder="电梯出口、门口标志、上楼方式">'+esc(note)+'</textarea></label><small>只存在当前浏览器，不会放进双人清单。别填密码或门锁码。点地图时会将地址交给所选地图服务。</small>'+btn('hsave','保存在本机','primary')+(addr?btn('hclear','移除保存的地址','plain'):'')+'</div>');return}
 const to=addr||'염창역',dst=addr||stops.y[1]+','+stops.y[2];
 modal('回盐仓民宿','<div class="home5">'+shot('stay',1)+'<div><strong>Line9 Stay</strong><small>'+(addr?'你保存的门牌地址':'目前只能定位到盐仓站')+'</small></div></div>'+
 (!addr?'<p>先到盐仓站，再按房东发的路线走约 5 分钟。拖箱优先找电梯，进门约有 7 级台阶。</p>'+btn('hedit','我有地址，补到门口','primary'):'')+
 '<div class="hko" lang="ko">'+esc(to)+'<small>'+(addr?'이 주소로 가 주세요.':'염창역까지 가 주세요.')+'</small></div>'+
 (note?'<p class="hNote">'+esc(note)+'</p>':'')+
 actions(btn('hcopy',ic('copy',15)+' 复制'+(addr?'门牌地址':'盐仓站名'))+btn('hdriver','给司机看','btn accent'))+
 '<div class="direct5">'+link(direction5(dst),'当前位置出发','btn mapbtn')+link(search5(to),'Naver 查地点','btn')+btn('atlas:y','盐仓站周边')+btn('around:y','找附近设施')+'</div><p class="footnote">可在外部地图中确认起点和路线。'+(addr?'请核对搜索结果的楼号和实际入口。':'上方韩文是车站名，尚未填入门牌。')+'</p>'+
 (addr?btn('hedit','修改门牌或出口','plain'):btn('hostmsg','询问房东 · 韩语','plain'))+
 '<h3 class="spaced">从哪里回去？</h3>'+actions([['route:1:back','弘大 · 602 路','홍대입구역'],['route:4','梨泰院','이태원역'],['route:5:back','遁村洞','둔촌동역'],['air5:in','仁川机场','인천공항']].map(([a,c,k])=>btn(a,'<span>'+c+koLine7(k)+'</span>')).join(''))+btn('air5:help','需要紧急帮助','plain'))
}
function areaDo(cmd){
 let [op,k]=cmd.split(':');
 if(op==='myhome')home5();
 else if(op==='hedit')home5(true);
 else if(op==='sign')modal('现场辨认',signImage(k));
 else if(op==='hcopy')copy(state.home5?.addr||'염창역');
 else if(op==='hdriver')talk(state.home5?.addr?'请送我去这个地址':'请送我到盐仓站',state.home5?.addr?esc(state.home5.addr)+'\n이 주소로 가 주세요.':'염창역까지 가 주세요.');
 else if(op==='hsave'){
  let addr=$('#ha5').value.trim(),note=$('#hn5').value.trim();
  if(!addr)toast('请填入房东发来的地址');else{state.home5={addr,note};save();home5();toast(saved?'已保存到本机':'浏览器限制保存，请另存好地址')}
 }else if(op==='hclear')modal('移除地址？','<p>本机保存的门牌和路线将一起清除。</p>'+actions(btn('myhome','保留')+btn('hreset','确认移除')));
 else if(op==='hreset'){delete state.home5;save();home5()}
 else if(op==='around')nearby5(k);
 else if(op==='distance5')dist5(k);
 else if(op==='asks')talk(['洗手间在哪里？','附近有便利店吗？','附近有营业的药店吗？','电梯在哪里？','哪里有放行李箱的柜子？','取款机在哪里？'][+k],['화장실이 어디예요?','이 근처에 편의점이 있나요?','근처에 문 연 약국이 있나요?','엘리베이터가 어디예요?','캐리어를 넣을 수 있는 보관함이 어디예요?','현금인출기가 어디예요?'][+k]);
 else return false;
 return true
}
const backRoutes={
 0:['盐仓 · 前往仁川 T1','盐仓乘 9 号线急行往金浦机场（김포공항）方向，到金浦机场站跟「공항철도」标识，转往仁川国际机场方向的机场铁路普通列车。按机票确认 T1 或 T2，留出找电梯的时间。','10:00 从民宿出发，预计 11:10–11:30 到 T1。先核对托运行李的退税查验要求。',['y','gimpo','arex','incheon']],
 1:['弘大入口 · 回盐仓','在弘大入口站 14016 搭 602 路，盐仓站 16001 下车。核对站号和车头方向，来时下车点在对面。','拎了大包时，用民宿卡上的韩文地址给司机看。',['hout','yback','y']],
 5:['遁村洞 · 回盐仓','5 号线往马川（마천）方向坐一站到奥林匹克公园，在站内换 9 号线急行往金浦机场（김포공항）方向，盐仓下车。','先看列车终点站，乘坐开往马川方向的支线。感觉累就用民宿卡打车。',['dun','park','y']]
};
function homeward(d,i){return (d===3&&i===1)||(d===0&&i===9)||(d===2&&i===6)}
function ways5(d,i,n){return 'route:'+n+(homeward(d,i)?':back':'')}
function reverseSheet(i){
 const [title,desc,hint]=backRoutes[i],[,t,l,h,tt,m,x]=journeys[i];
 modal(title,'<p>'+desc+'</p>'+actions(btn(i===0?'air5:out':'myhome',i===0?'返程分步指引':'回民宿 · 给司机看','btn accent'))+'<div class="rt"><div class="trans">公共交通 · '+t+' 分钟</div>'+range(l,h)+'<div class="trans">打车 · '+tt+' 分钟</div>'+range(m,x)+'<p class="advice">'+hint+'</p></div>'+routeNames7(i,true))
}
