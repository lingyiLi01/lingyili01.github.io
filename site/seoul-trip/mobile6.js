const layouts6=[['抵达首尔，','逛弘大'],['从汝矣岛到','汉南洞'],['遁村洞的','慢午后'],['带着回忆','回深圳']];
const short6=[
['值机与早餐','ZH633 · 深圳出发','乘机场铁路去盐仓','入住，放好行李','602 路去弘大','欧利芙洋彩妆店','MUSINSA 美妆','大创弘大入口店','土豆猪骨汤','回盐仓'],
['豆芽汤饭','盐仓到汝矣岛','洗发剪发','水芹牛肉汤','领券和圣诞村','看裤装与针织','咖啡配可颂','试鞋与结账','出发去汉南洞','RR 汉南旗舰店','梨泰院烤牛小肠','回盐仓'],
['韩式紫菜包饭','出发去遁村洞','鲸鱼参鸡汤','到诊所登记','Cellody 遁村店','鲍鱼粥和南瓜粥','回盐仓收行李'],
['宝承会馆汤饭','出发去仁川机场','退税、托运与安检','机场拌饭','ZH634 · 飞回深圳']]
const flags6=[{1:'深圳时间'},{2:'待确认',9:'必逛'},{4:'待确认'},{4:'首尔时间'}]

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
 return '<div class="home6">'+mast6(btn('covers','换封面','change9'))+'<div id="ftoday">'+fToday()+'</div>'+cover8()+
 '<section class="start9">'+page6('出发须知','')+
 quickRow6('weather','sun','天气与穿衣')+quickRow6('prep','list','行前清单',count('checks')+' / '+allPack)+
 quickRow6('cash9','money','交通卡与现金','两人 ₩100,000 ≈ ¥'+fmt(100000/rate))+
 quickRow6('stay','house','盐仓民宿','Line9 Stay')+quickRow6('flight','plane','往返航班','ZH633 / ZH634')+'</section></div>'
}
function wishCount6(){return Object.values(state.hearts).filter(Boolean).length+(state.personal?.length||0)}
function tools6(){
 const groups=[
 ['在路上',[['say','say','常用语','中 · 韩 · 英'],['wc7','pin','弘大洗手间','화장실'],['transit','trip','公共交通与打车'],['air5:help','phone','紧急求助']]],
 ['花费与资料',[['budget','money','韩元换算与预算'],['apple','phone','苹果手机预算'],['about','book','资料来源']]]];
 return '<div class="tools6">'+mast6('随身工具')+groups.map(([t,ops])=>page6(t,'')+ops.map(x=>quickRow6(...x)).join('')).join('')+'</div>'
}
function photo6(id,cls='',fast=false){let [,k,j]=id.match(/^([a-zA-Z]+)(\d*)$/);return shot(k,+j,cls,fast)}
function dateRail6(d){
 return '<nav class="days6" aria-label="选择日期">'+chapters6.map(([zone],j)=>
 '<button data-cmd="day:'+j+'" class="'+color6(j)+(j===d?' active6':'')+'" '+(j===d?'aria-current="date"':'')+' aria-label="12月'+(28+j)+'日 '+days[j].week+' '+zone+'"><b>12.'+(28+j)+'</b><span>'+zone+'</span>'+koLine7(zoneNames7[j])+'</button>').join('')+'</nav>'
}
function node6(d,i){return 'node:'+d+':'+i}
function times6(d,p){
 return days[d].events.map(([time,title,,type,,o],i)=>{
  const r=p[i];if(r.skip)return '';const t=rowTime(d,i,time,p).replace('约 ','约'),m=shotRoute[d][i],flag=r.skip?'已跳过':flags6[d][i]||'';
  const im=r.skip?'':(m==='snack')||o.meal||o.shop||['rr','stay','hair','care','incheon'].includes(m)?shot(m,d===1&&m==='rr'?1:0,'thumb6'):ic(o.route!=null?'trip':type,19);
  return '<div id="event'+i+'" class="event6'+(r.skip?' muted6':'')+'">'+btn(r.skip?'flow:'+d:node6(d,i),
    '<time>'+(r.skip?'—':t)+'</time><span class="ico6">'+im+'</span><span class="item6">'+(d===0&&i===2&&fState(0).byTaxi?'打车去盐仓':short6[d][i])+koLine7(d===0&&i===2&&fState(0).byTaxi?'택시 → 염창역':eventNames7[d][i].ko)+'</span>'+(flag?'<small>'+flag+'</small>':'')+ic('next6',15),'row6')+'</div>'
 }).join('')
}
function trip6(){
 const d=didx,[a,b]=layouts6[d],p=fPlan(d),w=currentCast(d),num='0'+(d+1);
 const head='<div class="heading6"><b>'+num+'</b><div><small>'+days[d].week+' · '+['轻装逛美妆','百货与 RR','参鸡汤与预约','退税与登机'][d]+'</small><h1>'+a+'<mark>'+b+'</mark></h1></div></div>';
 const sky='<span class="sky9">'+skyIcon(w.type)+w.lo+'° ~ '+w.hi+'°C　'+esc(w.desc)+'</span>';
 const rows='<section class="scroll6 schedule6">'+page6('时间表',btn('flow:'+d,ic('clock',16)+' 调整行程','mini6'))+times6(d,p)+'</section>';
 return '<div class="trip6">'+dateRail6(d)+'<article class="paper6">'+mast6(sky,String(28+d))+head+mapHero8(d,focus8[d])+rows+'</article></div>'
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
 let n=fReal().day,j=tab==='trip'?didx:tab==='home'&&n>=0&&n<=3?n:tab==='bag'?(group==='stores'||group==='wish'?-1:['oy','mu','puff','da'].includes(group)?0:1):-1;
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
 if(a==='picture6'){modal('当天路线',mapHero8(+v,0));return true}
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

