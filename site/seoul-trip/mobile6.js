const layouts6=[
['抵达首尔，','逛弘大','弘益路的冬日街景','hong4','轻装出门','落地先到盐仓放好箱子。傍晚沿弘益路逛三家店，饿了就去吃一锅热乎的猪骨汤。',[[1,'仁川机场','13:55','incheon'],[3,'盐仓民宿','约 16:30','stay'],[5,'弘大三店','17:45','mu']],2,'机场去民宿，怎么走？',8,'土豆猪骨汤','两个人点一份原味小锅。','oy','弘大彩妆手帖','腮红、气垫和日常眼影'],
['从汝矣岛到','汉南洞','汝矣岛 · 现代百货的室内花园','hy1','今天必逛 RR','午饭后慢慢试衣，16:40 收好小票，17:00 从现代百货出发。给汉南洞的 RR 留一小时。',[[3,'现代百货','12:00','hy'],[9,'汉南 RR','17:50','rr1'],[10,'梨泰院','19:10','beef']],8,'去 RR，地铁还是打车？',10,'烤牛小肠','两份牛小肠，最后加一份炒饭。','rr','RR 款式目录','按款号查款与核价'],
['遁村洞的','慢午后','江东区 · 遁村洞街区','dun','预约待确认','早晨在盐仓买两卷紫菜包饭，午饭在诊所附近吃。下午留给预约，晚上不用赶场。',[[0,'盐仓早餐','10:35','roll'],[2,'参鸡汤','13:05','chicken'],[4,'诊所待确认','15:00','care']],1,'从盐仓去遁村洞',2,'鲸鱼参鸡汤','一碗原味，一碗紫苏籽口味。',null,'预约前要确认什么','时间、中文沟通和费用'],
['带着回忆','回深圳','仁川 · 一号航站楼','incheon3','留足退税时间','吃完热汤饭，10:00 从盐仓出发。到机场先问清退税查验顺序，再托运行李。',[[0,'盐仓早餐','08:45','rice'],[2,'仁川机场','约 11:20','incheon1'],[4,'飞往深圳','14:55','sz']],1,'去机场，多久能到？',3,'石锅拌饭','搭配海鲜嫩豆腐和烤牛肉。',null,'回程航班 ZH634','14:55 起飞，18:05 到深圳']]
const short6=[
['值机与早餐','ZH633 · 深圳出发','乘机场铁路去盐仓','入住，放好行李','602 路去弘大','欧利芙洋彩妆店','MUSINSA 美妆','大创弘大入口店','土豆猪骨汤','回盐仓'],
['豆芽汤饭','盐仓到汝矣岛','洗发剪发','水芹牛肉汤','领券和圣诞村','看裤装与针织','咖啡配可颂','试鞋与结账','出发去汉南洞','RR 汉南旗舰店','梨泰院烤牛小肠','回盐仓'],
['韩式紫菜包饭','出发去遁村洞','鲸鱼参鸡汤','到诊所登记','Cellody 遁村店','鲍鱼粥和南瓜粥','回盐仓收行李'],
['宝承会馆汤饭','出发去仁川机场','退税、托运与安检','机场拌饭','ZH634 · 飞回深圳']]
const flags6=[{1:'深圳时间',3:'先放行李'},{2:'待确认',9:'必逛'},{4:'待确认'},{4:'首尔时间'}]

const chapters6=[
 ['弘大','抵达，去弘益路','放好行李再逛美妆店','plane','incheon',2,'落地七步','air5:in','从取行李到盐仓站'],
 ['汉南洞','从汝矣岛到汉南洞','现代百货、RR 和梨泰院','bag','rr',1,'RR 汉南旗舰店','rrpage','试穿清单与门店地址'],
 ['遁村洞','在遁村洞慢下来','参鸡汤与下午的预约','sun','chicken',0,'到店前再确认','clinic','时间、沟通和费用'],
 ['仁川','热汤饭，归程','换乘、退税与登机','ticket','incheon',3,'返程六步','air5:out','从退房到登机口']
];
const reduce6=()=>!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function color6(d){return 'theme6 c6-'+d}
function mast6(t,s='all'){
 let on=!!state.sound6;
 return '<header class="mast6"><span><i aria-hidden="true">✳</i> '+t+'</span>'+
 btn('sound6',ic(on?'loud6':'mute6',17)+(on?'音效开':'音效关'),'sound6','翻页音效，当前'+(on?'开启':'关闭'))+
 btn('travel:'+s,ic('invite',18),'share6','分享给旅伴')+'</header>'
}
function page6(x,y){return '<div class="line6"><span>'+x+'</span><b>'+y+'</b></div>'}
function quickRow6(a,b,c,t=''){
 return btn(a,ic(b,18)+'<b>'+c+'</b><small>'+t+'</small>'+ic('next6',16),'toolrow6')
}
function home6(){
 const {day:n}=fReal(),active=n>=0&&n<4,d=active?n:didx;
 const cover=btn('day:'+(active?d:0),shot('hong',4,'',true)+'<span class="coverdate6">2026　12.28 — 12.31</span><span class="covertitle6"><b>冬日首尔</b><small>四天三晚　／　两人同行</small></span><span class="open6">'+(active?'今天的行程':n<0?'翻开行程':'回看行程')+ic('book',17)+'</span>','cover6');
 return '<div class="home6">'+mast6('首尔旅行手帖')+'<div id="ftoday">'+fToday()+'</div>'+cover+
 (!active?'<div id="next">'+cue()+'</div>':'')+
 '<div class="homeactions6">'+[[active?'myhome':'prep',active?'home':'list',active?'回民宿':'行前清单'],['mapall','map','路线地图'],['say','say','常用语']].map(([a,b,c])=>btn(a,ic(b,19)+c,'')).join('')+'</div>'+
 '<div class="contents6">'+page6('四日目录','12 月 · 首尔')+chapters6.map(([zone,title,line,icn,k,x],i)=>btn('day:'+i,
 '<span class="num6">'+(28+i)+'<small>'+days[i].week+'</small></span><span class="tile6">'+shot(i===0?'hong':k,i===0?4:x)+'</span><span class="grow"><b>'+title+'</b>'+koLine7(['홍대 · 홍익로','여의도 · 한남동 · 이태원','둔촌동','인천공항'][i])+'<small>'+line+'</small></span>'+ic('next6',17),'indexday6 '+color6(i))).join('')+'</div>'+
 '<section class="scroll6">'+page6('随身存好','出门前核对')+quickRow6('flight','plane','往返航班','ZH633 / ZH634')+quickRow6('stay','house','盐仓民宿','Line9 Stay')+quickRow6('wish','heart','购物心愿单',wishCount6()+' 款')+'</section></div>'
}
function wishCount6(){return Object.values(state.hearts).filter(Boolean).length+(state.personal?.length||0)}
function tools6(){
 const groups=[
 ['在路上',[['wc7','pin','弘大洗手间','화장실 · 问密码'],['myhome','home','回民宿','我的地址'],['say','say','常用语','发音与大字卡'],['mapall','map','行程地图','找路线与地址'],['air5:help','phone','紧急求助','联络与翻译']]],
 ['出发前',[['prep','list','行前清单',count('checks')+' / '+allPack],['flight','plane','往返航班'],['stay','house','盐仓住宿与地暖'],['weather','sun','四天穿衣建议'],['cut','cut','发廊预约'],['clinic','clinic','诊所资料']]],
 ['机场与交通',[['air5:in','plane','从落地到入住'],['arrival','clock','估算到民宿时间'],['air5:out','ticket','退房到登机'],['air5:card','money','交通卡与支付'],['transit','trip','公共交通和打车']]],
 ['购物与花费',[['deals','ticket','优惠与退税'],['budget','money','韩元换算与预算'],['apple','phone','苹果手机官网预算'],['cmp:all','bag','淘宝与韩国门店比价']]],
 ['照片与手册',[['albums:0','camera','实拍相册',photoCount+' 张'],['travel:all','invite','分享给旅伴'],['about','book','信息来源与使用说明']]]
 ];
 return '<div class="tools6">'+mast6('随身工具')+groups.map(([t,ops],i)=>{const l=ops.map(x=>quickRow6(...x)).join('');return i?'<details><summary>'+t+ic('next6',17)+'</summary>'+l+'</details>':page6(t,'常用')+l}).join('')+'</div>'
}
function photo6(id,cls='',fast=false){let [,k,j]=id.match(/^([a-zA-Z]+)(\d*)$/);return shot(k,+j,cls,fast)}
function dateRail6(d){
 return '<nav class="days6" aria-label="选择日期">'+chapters6.map(([zone],j)=>
 '<button data-cmd="day:'+j+'" class="'+color6(j)+(j===d?' active6':'')+'" '+(j===d?'aria-current="date"':'')+' aria-label="12月'+(28+j)+'日 '+days[j].week+' '+zone+'"><b>12.'+(28+j)+'</b><span>'+zone+'</span>'+koLine7(zoneNames7[j])+'</button>').join('')+'</nav>'
}
function node6(d,i){return 'node:'+d+':'+i}
function ribbon6(d,nodes,p){
 const js=[[0,1,2],[1,2,3],[0,1,2],[0,2,3]][d];
 return '<div class="diagram6"><svg viewBox="0 0 360 110" preserveAspectRatio="none" aria-hidden="true"><path d="M-7 17 Q62 80 144 31 T370 28" stroke="var(--tint6)" fill="none" stroke-width="27"/><g stroke="var(--tone)" stroke-width="1.5" fill="none"><path d="M74 34Q117 58 158 34M200 34Q245 8 283 36" stroke-dasharray="4 4"/><path d="M130 39l6 4-4 7M245 16l5 6-6 5"/></g></svg>'+
 nodes.map(([i,n,t,k],j)=>{
 let target='spot:'+d+':'+js[j],label=sketchTime(d,js[j],t);
 if(d===3&&j===2){label=fClock(p[4].t);target='flight'}
 if(d===0&&j===0)label=t;
 if((d===2||d===3)&&j===0&&p[0].skip){target=node6(d,1);label=fClock(p[1].t);k='y';n='盐仓出发'}
 if(d===0&&j===2&&!p[5].skip&&p.slice(5,8).some(x=>x.skip))n='弘大逛街';
 if(d===0&&j===2&&p[5].skip){const a=p.slice(5,8).find(r=>!r.skip);if(a){target=node6(0,a.i);k=shotRoute[0][a.i];n=a.name}else{n='盐仓休息';target='myhome';k='y';label='回民宿'}}
 return btn(target,'<span class="point6">'+photo6(k)+'<i>0'+(j+1)+'</i></span><b>'+n+'</b><small>'+label+'</small>','stop6')
 }).join('')+'</div>'
}
function times6(d,p){
 return days[d].events.map(([time,title,,type,,o],i)=>{
  const r=p[i],t=rowTime(d,i,time,p).replace('约 ','约'),m=shotRoute[d][i],flag=r.skip?'已跳过':r.done?'已完成':flags6[d][i]||'';
  const im=r.skip?'':(m==='snack')||o.meal||o.shop||['rr','stay','hair','care','incheon'].includes(m)?shot(m,d===1&&m==='rr'?1:0,'thumb6'):ic(o.route!=null?'trip':type,19);
  return '<div id="event'+i+'" class="event6'+(r.done||r.skip?' muted6':'')+'">'+btn(r.skip?'flow:'+d:node6(d,i),
    '<time>'+(r.skip?'—':t)+'</time><span class="ico6">'+im+'</span><span class="item6">'+(d===0&&i===2&&fState(0).byTaxi?'打车去盐仓':short6[d][i])+koLine7(d===0&&i===2&&fState(0).byTaxi?'택시 → 염창역':eventNames7[d][i].ko)+'</span>'+(flag?'<small>'+flag+'</small>':'')+ic('next6',15),'row6')+'</div>'
 }).join('')
}
function trip6(){
 const d=didx, [a,b,cap,id,tag,note,nodes,r,route,m,meal,desc,g,shopname,hint]=layouts6[d], [z,,txt,sym,,,extra,extraCmd,extraInfo]=chapters6[d];
 const p=fPlan(d),day=days[d],o=day.events[r][5],w=currentCast(d),num='0'+(d+1),[key,idx]=[id.replace(/\d/g,''),Number(id.replace(/\D/g,''))];
 const caption=fEdited(d)?fMessage(d):note;
 const weather=btn('weather:'+d,skyIcon(w.type)+'<span><b>'+w.lo+'° 至 '+w.hi+'°C</b>　'+esc(w.desc)+'</span><strong>穿什么 '+ic('next6',14)+'</strong>','weather6');
 const lead='<div class="heading6"><b>'+num+'</b><div><small>12 月 '+(28+d)+' 日 '+day.week+' · '+['轻装逛美妆','百货与 RR','参鸡汤与预约','退税与登机'][d]+'</small><h1>'+a+'<mark>'+b+'</mark></h1></div></div>'+
 mapHero7(d)+(d===0?wcButton7():'')+weather+
 '<p class="blurb6">'+caption+'</p>';
 const stops='<div class="pair6">'+btn('atlas:'+mapStart[d],ic('map',18)+' 导航地图','')+btn(ways5(d,r,o.route),ic('trip',18)+' 交通比价','')+'</div>';
 const rows='<section class="scroll6 schedule6">'+page6('时间表',btn('flow:'+d,ic('clock',16)+' 调整行程','mini6'))+'<small class="local6">当地时间 · 点一站查看详情</small>'+times6(d,p)+btn('runs:'+d,ic('check',16)+' 勾选已完成的行程','mini6 checklist6')+'</section>';
 const food=p[m].skip?'':btn(node6(d,m),shot(shotRoute[d][m])+'<span class="dishlabel6">'+(d<2?'晚餐':'午餐')+'</span><span class="dishtext6"><b>'+meal+'</b>'+koLine7(eventNames7[d][m].dish)+'<span>'+desc+'</span><small>两人约</small>'+pair(day.events[m][5].meal)+'</span>','dish6');
 const feature='<section class="scroll6">'+food+btn(g?'shop:'+g:(d===2?'myhome':'flight'),shot(g||(d===2?'stay':'sz'))+'<span class="grow"><b>'+(g?shopname:(d===2?'回盐仓民宿':shopname))+'</b>'+koLine7(g?photoNames7[g]:d===2?'염창역':'인천공항 → 선전')+'<small>'+(d===2?'门牌与回程指引':hint)+'</small></span>'+ic('next6',17),'feature6')+'</section>';
 return '<div class="trip6">'+dateRail6(d)+'<article class="paper6">'+mast6('街区手帖　'+num+' / 04',String(28+d))+lead+stops+
 '<div class="actions6">'+quickRow6(extraCmd,sym,extra,extraInfo)+'</div>'+rows+feature+
 '<footer class="footer6">'+btn(d?'day:'+(d-1):'home',ic('back6',16)+(d?'前一天':'看目录'),'')+btn('albums:'+(d+4),ic('camera',16)+' 当天相册','')+btn(d<3?'day:'+(d+1):'home',(d<3?'后一天':'回首页')+ic('next6',16),'')+'</footer></article></div>'
}


let observer6,gesture6,quiet6=0,soundAt6=0,turning6;
function fx6(isPaper,force=false){
 if(!state.sound6||(!force&&Date.now()-soundAt6<190))return;
 const a=$(isPaper?'#leaf6':'#heart6');
 if(!a?.play)return;
 soundAt6=Date.now();a.currentTime=0;a.volume=isPaper ? .62 : .45;
 a.play()?.catch(e=>{if(e.name!=='AbortError'&&force&&state.sound6){state.sound6=false;save();syncSound6();toast('音效暂时无法播放，轻点重试')}})
}
function syncSound6(){
 const sw=$('.sound6'),on=state.sound6;
 if(!sw?.setAttribute)return;
 sw.innerHTML=ic(on?'loud6':'mute6',17)+(on?'音效开':'音效关');
 sw.setAttribute('aria-pressed',String(!!on));sw.setAttribute('aria-label','翻页音效，当前'+(on?'开启':'关闭'))
}
function setSkin6(){
 let n=fReal().day,j=tab==='trip'?didx:tab==='home'&&n>=0&&n<=3?n:tab==='bag'?1:-1;
 document.body.setAttribute?.('data-chapter',j);
 document.body.setAttribute?.('data-screen',tab);
 document.querySelector('meta[name=theme-color]')?.setAttribute?.('content',['#edf6ff','#fff0f3','#e8f7ef','#fff2db'][j]||'#fffdf7')
}
function finish6(){
 syncSound6();observer6?.disconnect();
 if(reduce6()||!window.IntersectionObserver)return;
 observer6=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return;
  observer6.unobserve(e.target);
  e.target.animate?.([{opacity:.62,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:310,easing:'ease-out'})
 }));
 app.querySelectorAll('.scroll6,.indexday6').forEach(e=>{if(e.getBoundingClientRect().top>=window.innerHeight-12)observer6.observe(e)})
}
function turn6(d){
 if(!Number.isInteger(d)||d<0||d>3)return;
 const inBook=tab==='trip',prev=didx,sign=d<prev?-1:1;
 if(inBook&&prev===d){closeSheet();window.scrollTo(0,0);return}
 turning6?.cancel();const paper=inBook?$('.paper6'):null;
 let ghost;
 if(paper?.cloneNode&&paper.animate&&!reduce6()&&scrollY<window.innerHeight){
  const rect=paper.getBoundingClientRect();
  ghost=paper.cloneNode(true);
  ghost.inert=true;ghost.setAttribute('aria-hidden','true');ghost.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
  ghost.classList.add('ghost6','theme6','c6-'+prev);
  Object.assign(ghost.style,{top:rect.top+'px',left:rect.left+'px',width:rect.width+'px',transformOrigin:sign>0?'left center':'right center'});
  document.body.append(ghost)
 }
 didx=d;fx6(true);go('trip');
 const el=$('.paper6');
 if(reduce6()||!el?.animate)return;
 el.animate([{opacity:.75,transform:'translateX('+sign*17+'px)'},{opacity:1,transform:'none'}],{duration:310,easing:'ease-out'});
 if(ghost){
  turning6=ghost.animate([{transform:'perspective(1300px) rotateY(0)',opacity:1},{offset:.53,transform:'perspective(1300px) translateX('+(-sign*10)+'%) rotateY('+(-sign*38)+'deg)',opacity:.94},{transform:'perspective(1300px) translateX('+(-sign*25)+'%) rotateY('+(-sign*86)+'deg)',opacity:0}],{duration:365,easing:'cubic-bezier(.22,.6,.42,1)'});
  turning6.oncancel=turning6.onfinish=()=>ghost.remove()
 }
}
function mobileAction6(cmd){
 const [a,v]=cmd.split(':');
 if(a==='sound6'){
  state.sound6=!state.sound6;save();syncSound6();
  if(state.sound6)fx6(true,true);else ['#leaf6','#heart6'].forEach(k=>$(k)?.pause?.());
  return true
 }
 if(cmd==='trip'&&tab==='home'){const x=fReal().day;if(x>=0&&x<4)didx=x}
 if(a==='day'||cmd==='trip'&&tab==='home'){turn6(a==='day'?+v:didx);return true}
 if(a==='picture6'){modal('当天插画路线',sketch(+v)+actions(btn('atlas:'+mapStart[+v],'查看街区地图','btn accent')));return true}
 if((a==='like'||a==='want')&&!state.hearts[v])fx6(false);
 return false
}
function bind6(){
 paths.copy='M9 9H21V21H9ZM15 5V3H3V15H5';
 paths.loud6='M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14';
 paths.mute6='M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5';
 paths.next6='M9 5l7 7-7 7';paths.back6='M15 5l-7 7 7 7';
 app.addEventListener('pointerdown',e=>{
  gesture6=null;
  if(!e.isPrimary||e.button||tab!=='trip'||e.clientX<24||e.clientX>window.innerWidth-24||!e.target.closest('.trip6'))return;
  gesture6=[e.clientX,e.clientY,e.pointerId]
 });
 app.addEventListener('pointercancel',()=>gesture6=null);
 document.addEventListener('pointerup',e=>{
  if(!gesture6||e.pointerId!==gesture6[2])return;
  const x=e.clientX-gesture6[0],y=e.clientY-gesture6[1];gesture6=null;
  if(tab==='trip'&&Math.abs(x)>55&&Math.abs(x)>1.75*Math.abs(y)){quiet6=Date.now()+300;turn6(didx+(x<0?1:-1))}
 });
 app.addEventListener('click',e=>{if(e.detail&&Date.now()<quiet6){e.preventDefault();e.stopPropagation()}},true);
 app.addEventListener('dragstart',e=>{if(tab==='trip')e.preventDefault()})
}

