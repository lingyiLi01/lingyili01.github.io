"use strict";
const $=s=>document.querySelector(s),app=$('#app'),bar=$('#bar'),sheet=$('#sheet');
const paths={
invite:'M12 15V2m-5 5 5-5 5 5M7 10H4v11h16V10h-3',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
camera:'M3 7h4l2-3h6l2 3h4q1 0 1 1v11q0 1-1 1H3q-1 0-1-1V8q0-1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
map:'m2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3V6Zm6-3v15m8-12v15',
arrow:'M4 12h16m-6-6 6 6-6 6',
home:'M3 10 12 2.8 21 10V21H15V14H9V21H3Z',
trip:'M6 17h12M7 21l2-4m8 4-2-4M4 11h16M8 14h.2m7.6 0h.2M8 3h8q4 0 4 4v7q0 3-4 3H8q-4 0-4-3V7q0-4 4-4Z',
bag:'M4 7h16l1.2 14H2.8ZM8 10V6a4 4 0 0 1 8 0v4',
say:'M5 3h14q3 0 3 3v9q0 3-3 3h-8l-5 4v-4H5q-3 0-3-3V6q0-3 3-3ZM7 8h10M7 12h7',
more:'M3 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0m7.5 0a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0m7.5 0a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0',
ticket:'M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6ZM14 5v2m0 4v2m0 4v2',
plane:'m2 14 8-3V4q2-5 4 0v7l8 3v2l-8-1v4l3 2v1l-5-1-5 1v-1l3-2v-4l-8 1Z',
pin:'M19.8 10c0 5-7.8 12-7.8 12S4.2 15 4.2 10a7.8 7.8 0 1 1 15.6 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
heart:'M12 21 3 12C-3 4 8 0 12 7 16 0 27 4 21 12Z',
list:'M9 4H5q-2 0-2 2v14q0 2 2 2h14q2 0 2-2V6q0-2-2-2h-4M9 2h6v5H9ZM7 12l1.5 1.5L11 11m3 1h3M7 17l1.5 1.5L11 16m3 1h3',
calendar:'M3 5h18v16H3ZM7 3v4m10-4v4M3 10h18M7 14h1m3 0h1m3 0h1m-9 3h1m3 0h1',
money:'M3 5h18v14H3ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM6 12h.1M18 12h.1',
snow:'M12 1v22M2.5 6.5l19 11M2.5 17.5l19-11M9 3l3 3 3-3m-6 18 3-3 3 3M3 10l4-1-1-4m15 9-4 1 1 4M3 14l4 1-1 4M21 10l-4-1 1-4',
cut:'M4 4l17 16M4 20 21 4M8 6a3 3 0 1 0-6 0 3 3 0 1 0 6 0M8 18a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
food:'M2 11h20a10 10 0 0 1-20 0Zm5 10h10M8 7q-2-2 0-4m4 4q-2-2 0-5m4 5q-2-2 0-4',
cup:'M3 8h14v6a7 7 0 0 1-14 0Zm14 1h2a3 3 0 0 1 0 6h-2M7 2v2m5-2v2M3 21h15',
clinic:'M3 8.5h5.5V3h7v5.5H21v7h-5.5V21h-7v-5.5H3Z',
car:'M3 10l3-6h12l3 6v8H3ZM3 10h18M6 14h2m8 0h2M5 18v2m14-2v2',
check:'M4 12l5 5L20 6',close:'M5 5l14 14M19 5 5 19',
play:'M7 4v16l13-8Z',copy:'M8 8h13v13H8ZM16 5V3H3v13h2',
phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM11 18h2',
book:'M12 6Q8 2 2 4v15q6-2 10 2 4-4 10-2V4q-6-2-10 2v15',
clock:'M22 12A10 10 0 1 0 2 12a10 10 0 1 0 20 0ZM12 6v6l4 2'
};
paths.train=paths.trip;paths.bus=paths.trip;paths.house=paths.home;
function ic(id,size=21){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="'+(id==='play'?'currentColor':'none')+'" aria-hidden="true"><path d="'+(paths[id]||paths.pin)+'"/></svg>'}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state={},saved=true;
try{state=JSON.parse(localStorage.getItem('winter-trip-26')||'{}')||{};}catch{saved=false}
for(let k of ['checks','hearts','done','cost'])state[k]??={};
let rate=Number(state.rate)||200;
configureWish();
const save=()=>{try{localStorage.setItem('winter-trip-26',JSON.stringify(state))}catch{saved=false;toast('浏览器限制了保存，本次打开仍可使用')}};
const fmt=(n,d=2)=>Number(n).toLocaleString('zh-CN',{maximumFractionDigits:d}), pair=n=>'<span class="price">₩'+fmt(n,0)+' <span>≈ ¥'+fmt(n/rate)+'</span></span>', yuan=n=>'<span class="price">¥'+fmt(n)+' <span>≈ ₩'+fmt(n*rate,0)+'</span></span>', rich=s=>esc(s).replace(/\{(\d+)\}/g,(_,n)=>pair(+n));
const pic=i=>'<span class="pic" aria-hidden="true">'+shot(['seoul','hong','hy','chicken','incheon'][i],i===2?7:0)+'</span>';
const btn=(cmd,html,cl='btn',aria='')=>'<button type="button" class="'+cl+'" data-cmd="'+esc(cmd)+'"'+(aria?' aria-label="'+esc(aria)+'"':'')+'>'+html+'</button>';
const link=(u,n,cls='btn')=>'<a class="'+cls+'" href="'+esc(u)+'" rel="noopener noreferrer" target="_blank">'+n+'</a>';
const map=markAt;
const panel=(t,s,c='')=>'<section class="panel '+c+'"><h3>'+t+'</h3>'+s+'</section>';
const head=(name,sub,act='')=>'<header class="pagehead"><div><h1>'+name+'</h1><p>'+sub+'</p></div>'+act+'</header>';
const actions=(a)=>'<div class="actions">'+a+'</div>';
const mark=id=>{let m={oy:'O<span>Y</span>',mu:'M',rr:'RR',da:'<b></b>',h:'H',clinic:'C',stay:'9',up:'银联',nfc:'M',tax:'退',tree:'H',puff:'<b></b>',clothes:'H',shoes:'H',extra:'H',soup:pic(3)};
return '<span aria-hidden="true" class="mark '+(m[id]?'m-'+id:'m-ico')+'">'+(m[id]||ic(id,23))+'</span>'};
const allPack=packs.reduce((a,p)=>a+p[1].length,0),count=k=>Object.values(state[k]).filter(Boolean).length;
let today=new Date(Date.now()+9*3600000).toISOString().slice(0,10),didx=Math.min(3,Math.max(0,Math.floor((Date.parse(today)-Date.parse('2026-12-28'))/86400000))),group='oy',category=0,tab='home',copyText='',timer;
const captions={'air5:card':'购卡与充值',stay:'住宿与地暖',arrival:'放行李与入住',weather:'天气与穿衣',flight:'航班详情',tree:'圣诞村',cut:'预约洗剪',clinic:'联系诊所',transit:'交通比价',deals:'优惠活动',tax:'退税流程'};

function toast(t){let el=$('#toast');if(sheet.open)sheet.querySelector('.sheetbody').append(el);else document.body.append(el);$('#toast').textContent=t;$('#toast').classList.add('on');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('on'),2600)}
function modal(title,body){if($('#toast'))document.body.append($('#toast'));sheet.innerHTML='<div class="sheettop">'+track5()+'<h2>'+title+'</h2>'+btn('close',ic('close'),'round','关闭')+'</div><div class="sheetbody">'+body+'</div>';if(!sheet.open)sheet.showModal();sheet.scrollTop=0;document.body.classList.add('locked')}
function closeSheet(){sheetPath5=[];lastCmd5='';if($('#toast'))document.body.append($('#toast'));if(sheet.open)sheet.close();document.body.classList.remove('locked')}
sheet.addEventListener('close',()=>document.body.classList.remove('locked'));
const nav=[['home','首页'],['trip','行程'],['bag','购物'],['say','常用语'],['more','更多']];
function navBar(){bar.innerHTML=nav.map(([a,b])=>btn(a,ic(a,23)+'<span>'+b+'</span>','nav '+((tab===a||a==='more'&&!nav.some(i=>i[0]===tab))?'chosen':''))).join('')}
function cue(){
let ev=[['2026-12-28T09:35:00+08:00','飞往仁川 · ZH633','28 日 09:35 · 深圳时间','plane','flight'],['2026-12-29T10:30:00+09:00','汝矣岛洗剪 · 待确认','29 日 10:30 · 首尔时间','cut','cut'],['2026-12-30T15:00:00+09:00','遁村洞预约 · 待确认','30 日 15:00 · 首尔时间','clinic','clinic'],['2026-12-31T14:55:00+09:00','飞回深圳 · ZH634','31 日 14:55 · 首尔时间','plane','flight']].find(e=>Date.parse(e[0])>Date.now());
let sec=ev?Math.floor((Date.parse(ev[0])-Date.now())/1000):0,clock=sec>=86400?Math.floor(sec/86400)+' 天 '+Math.floor(sec%86400/3600)+' 小时':[Math.floor(sec/3600),Math.floor(sec%3600/60),sec%60].map(x=>('0'+x).slice(-2)).join(':');
return ev?btn(ev[4],'<span class="square">'+ic(ev[3],22)+'</span><span class="grow"><strong>'+ev[1]+'</strong><small>'+ev[2]+'</small></span><span class="timeleft"><small>距离'+(ev[3]==='plane'?'起飞':'计划时间')+'</small><strong>'+clock+'</strong></span>','cue'):btn('flight',ic('plane')+'回看往返航班与时间','cue')
}
function kForEvent(d,i){return ({'0-0':'gallery:sz:0','0-1':'flight','0-2':'arrival','0-3':'stay','1-9':'rrpage','3-4':'flight'})[d+'-'+i]}
function trip(){let d=days[didx];return head('每日行程','当地时间 · 交通费用按两人估算',btn('atlas:'+mapStart[didx],ic('pin',17)+' 地图','btn mapbtn'))+'<div class="daytabs">'+days.map((a,i)=>btn('day:'+i,'<strong>12.'+a.day+'</strong><small>'+a.week+'</small>',i===didx?'active':'')).join('')+'</div><div class="twocol travelview"><aside>'+fToolbar(didx)+sketch(didx)+fQuick(didx)+dayCast(didx)+(didx===0?aircard(0,true)+btn('arrival','到民宿时间与行李安排','btn accent'):didx===3?aircard(1,true):didx===1?btn('rrpage','必逛 · RR 汉南旗舰店　17:50','btn accent'):'')+'<p class="advice">'+(fEdited(didx)?fMessage(didx):d.note)+'</p>'+actions(btn('mapall','当天地图','btn mapbtn')+btn('transit',ic('trip',17)+' 交通比价')+btn('budget','两人预算'))+'</aside><div class="timeline">'+d.events.map(([t,n,detail,ico,q,o],i)=>{
let rt=journeys[o.route],cmd='place:'+i,plan=fPlan(didx),curr=plan[i];if(curr.skip)return '<div class="skip5" id="event'+i+'"><s>'+n+'</s>'+btn('flow:'+didx,'已跳过 · 调整','plain')+'</div>';t=rowTime(didx,i,t,plan);if(fEdited(didx))detail=detail5(didx,i,detail,plan);return '<article id="event'+i+'" class="event"><div class="when">'+t+step5(didx,i)+(mealNames[shotRoute[didx][i]]&&!['wonton','snack'].includes(shotRoute[didx][i])?'<span class="mealslot">'+mealNames[shotRoute[didx][i]]+'</span>':'')+'</div><div class="eventbody">'+btn(kForEvent(didx,i)|| (visitKeys[didx][i]?'atlas:'+visitKeys[didx][i]:cmd),mark(ico)+'<span>'+n+'</span>','eventname')+(o.flag?'<span class="flag">'+o.flag+'</span>':'') +visitStory(didx,i)+'<p>'+rich(detail)+'</p>'+(o.meal?'<div class="amount">两人约 '+pair(o.meal)+'</div>':'')+(rt?'<div class="amount">公共交通 '+rt[1]+' 分钟 · '+pair(rt[3])+(rt[2]!==rt[3]?' 以内估算':'')+'</div>':'')+actions(fExtra(didx,i)+(/深圳/.test(q)?'':map(q))+(o.say?btn('order:'+i,'出示点餐'):(!/深圳/.test(q)?btn(cmd,'出示地名'):''))+(rt?btn(ways5(didx,i,o.route),'车费对比'):'')+(o.shop==='rr'?btn('rrpage','RR 到店攻略','btn accent'):'')+(o.shop?btn('shop:'+o.shop,'看五款','btn accent'):'')+(o.deal||o.shop?btn('deal:'+(o.deal||shops.find(a=>a.id===o.shop).deal),'看优惠'):'')+(o.act?btn(o.act,captions[o.act],'btn accent'):'')+(o.url?link(o.url,o.link):''))+'</div></article>'}).join('')+btn('day:'+((didx+1)%4),didx===3?'回看第一天':'查看 '+(d.day+1)+' 日行程','primary')+'</div></div>'}
function range(min,max){return pair(min)+(min===max?'':' 至 '+pair(max))}
function route(i){let [n,t,l,h,tt,m,x,r,a]=journeys[i];return '<div class="rt"><div class="trans">'+ic('trip')+'<b>公共交通 · '+t+' 分钟</b></div><div>'+range(l,h)+'</div><div class="trans">'+ic('car')+'<b>打车 · '+tt+' 分钟</b></div><div>'+range(m,x)+'</div><p>'+rich(r)+'</p><p class="advice">'+rich(a)+'</p></div>'}
function transit(){return head('交通怎么选','两人单程 · 含大致步行时间')+'<p class="advice">公共交通按两张交通卡，打车按一辆普通车估算。机场车费、路桥、夜间及拥堵加价以叫车页面为准。带箱子优先找电梯。</p><div class="grid">'+journeys.map((r,i)=>panel(r[0],route(i))).join('')+'</div>'+actions(link(U.airport6018a0,'机场巴士')+link(U.clinicrt2,'盐仓急行时间')+link(U.eat26,'602 路站点'))}
function picklist(){return shops.flatMap(g=>g.items.map((p,i)=>({g,p,i,id:g.id+'-'+i}))).filter(x=>state.hearts[x.id])}
function wishes(){return picklist().reduce((a,b)=>a+(compareNet(b.id)??b.p[1]),0)+extraTotal()}
function product(g,i,w=false){let [name,pr,desc,u,old]=g.items[i],key=g.id+'-'+i,liked=state.hearts[key],no=['da','puff'].includes(g.id)?u.split('/').pop():null;
return '<article class="prod"><div class="prodtop">'+btn('product:'+key,goodsImage(key)+'<span class="rankchip">'+(w?esc(g.name):'0'+(i+1))+'</span>','thumbprod','放大商品图 '+name)+'<div class="grow"><h3>'+name+'</h3>'+price5(key,pr)+'</div>'+btn('like:'+key,ic('heart',21),'like '+(liked?'filled':''),(liked?'移出心愿单 ':'加入心愿单 ')+name)+'</div><div class="pbody">'+(old?'<small>原价 '+pair(old)+'</small>':'')+'<p>'+desc+'</p>'+actions((no?btn('copy:'+no,ic('copy',15)+' 货号 '+no):'')+link(u,'查看商品')+compareBtn(key)+btn('product:'+key,'大图')+(w?btn('duo:expense:'+key,'记一笔')+boughtBtn(key)+btn('shop:'+g.id,'回到该店'):''))+'</div></article>'}
function shopPage(){
let g=shops.find(x=>x.id===group)||shops[0],w=group==='wish',list=picklist(),selected=list.filter(a=>a.g.id===g.id),sum=selected.reduce((s,x)=>s+(compareNet(x.id)??x.p[1]),0);
return head(w?'我的心愿单':'购物清单',w?'记录想买的款式和尺码':'每组五款 · 左右滑动换店',btn('allshops',ic('bag',17)+' 全部 8 组','btn accent'))+
(w?'':'<div class="quickbuys">'+btn('wish',ic('heart',17)+' 心愿单 '+wishSize(),'btn')+btn('editwish','＋ 添加物品','btn accent')+btn('shop:rr','RR 必逛','btn rrquick')+'</div>')+'<div class="filters"><div class="filterscroll">'+(w?btn('wish',ic('heart',17)+' 心愿单 '+wishSize(),'chip active'):'')+[shops.find(x=>x.id==='rr'),...shops.filter(x=>x.id!=='rr')].map(x=>btn('shop:'+x.id,x.name,'chip '+(g.id===x.id&&!w?'active':''))).join('')+'</div></div>'+
'<div class="comparebar5">'+btn('cmp:all',ic('money',17)+' 国内外比价','')+btn('duo:share',ic('heart',17)+' 交换清单','')+btn('duo:bill',ic('list',17)+' 分账','')+'</div>'+(w?wantPage(list):
'<div class="twocol"><aside><div class="storeinfo"><div class="storetitle">'+mark(g.id)+'<div><h2>'+g.brand+'</h2><small>'+(g.label||'按预算精选五件 · 非销量榜')+'</small></div></div>'+(g.id==='rr'?actions(btn('rrpage','汉南店 · 时间和地图','btn accent')):'')+shopStory(g.id)+'<p>'+rich(g.info)+'</p>'+actions(btn('deal:'+g.deal,ic('ticket',17)+' 怎么省钱','btn accent')+link(g.url,g.deal==='h'?'查楼层':g.id==='rr'?'官网精选':'榜单来源')+btn('day:'+(['oy','da','puff','mu'].includes(g.id)?0:1),'当天行程'))+'</div><div class="basket"><div><b>本组已选 '+selected.length+' 件</b><small>点爱心加入心愿单</small></div>'+pair(sum)+'</div>'+((g.id==='oy'||g.id==='da')?'<p class="advice">'+(g.id==='oy'?(sum>=100000?'若均适用，关注券预计省 '+pair(Math.min(20000,sum*.05))+'。人工收银前出示。':'本组五件合计 '+pair(114700)+'。若都适用关注优惠，省 '+pair(5735)+'。按需选，不专门凑单。'):'五件一起买共 '+pair(17000)+'，超过退税门槛。到店先出示护照。')+'</p>':'')+'</aside><div class="goods">'+g.items.map((p,i)=>product(g,i)).join('')+'</div></div>')+
'<p class="footnote">12 月 20 日查阅。排行榜、活动价和库存会变化。网页保留商品原名和货号方便找货，实际结算以门店为准。</p>'}
function dealBody(c){const mk={oy:'oy',up:'oy',stay:'y',h:'hy',tree:'hy',mu:'mu',nfc:'mu',tax:'da',rr:'rr'}[c.id];return '<div class="brandrow">'+mark(c.id)+'<div><b>'+c.brand+'</b><small>'+c.date+'</small></div></div><ol>'+c.steps.map(x=>'<li>'+rich(x)+'</li>').join('')+'</ol><p class="advice">'+rich(c.note)+'</p>'+actions((c.code?btn('copy:'+c.code,ic('copy',16)+' 复制 '+c.code,'btn accent'):'')+(mk?markAt(mk,c.id==='stay'?'盐仓站地图':'行程内门店地图'):'')+c.links.map(([l,u])=>c.id==='up'&&l==='门店地图'?navLink(u,'银联外部地图','btn'):link(u,l)).join(''))+(c.id==='oy'?btn('deal:up','也看看银联九折','plain'):c.id==='mu'?btn('deal:nfc','韩国站签到条件','plain'):'')}
function deals(){return head('领券与退税','按行程查优惠 · 点卡片查看具体步骤')+'<div class="grid">'+['stay','oy','up','mu','nfc','tax','h','tree','rr'].map(id=>{let c=coupons.find(x=>x.id===id);return btn('deal:'+c.id,'<span class="brandrow">'+mark(c.id)+'<span class="grow"><b>'+c.brand+'</b><small>'+c.date+'</small></span></span><strong>'+c.title+'</strong><span class="line"><span class="tag">'+c.tag+'</span><span class="copper">参加步骤</span></span>','panel offer')}).join('')+'</div><p class="footnote">仅汇总可查询的活动，未代为报名或领券。折扣和退税金额以实际付款凭证为准。</p>'}
function prep(){return actions(btn('air5:card','怎么买卡和充值')+btn('myhome','填民宿地址')+btn('air5:help','求助'))+head('行前清单','已准备 '+count('checks')+' / '+allPack+' 项 · '+(saved?'保存在这台设备':'当前浏览器限制了保存'))+'<progress max="'+allPack+'" value="'+count('checks')+'"></progress><div class="grid">'+packs.map(([g,list],i)=>panel(g,list.map(([n,s,a],j)=>{let id=i+'-'+j,yes=state.checks[id];return '<div class="todo">'+btn('check:'+id,'<span class="box">'+(yes?ic('check',16):'')+'</span><span><b>'+n+'</b><small>'+rich(s)+'</small></span>',yes?'checked':'',(yes?'取消完成 ':'标为完成 ')+n)+(a?actions(a.startsWith('https')?link(a,'官网入口'):btn(a,captions[a])):'')+'</div>'}).join(''))).join('')+'</div>'}
function say(){return head('常用语','轻点播放韩语，或把大字卡给对方看',btn('air5:help','紧急求助','btn accent'))+'<div class="filters"><div class="filterscroll">'+['全部',...phrases.map(g=>g[0])].map((x,i)=>btn('cat:'+i,x,'chip '+(i===category?'active':''))).join('')+'</div></div><div class="grid">'+phrases.map(([g,...p],i)=>category&&category!==i+1?'':panel(g,p.map(([zh,ko,ph],j)=>'<div class="phrase">'+btn('play:'+i+'-'+j,ic('play',17),'round listen','播放韩语 '+zh)+btn('saycard:'+i+'-'+j,zh+(ph?'<small>近似读音 · '+ph+'</small>':''),'phtext')+btn('saycard:'+i+'-'+j,'出示','plain')+'</div>').join(''))).join('')+'</div><p class="footnote">发音由手机系统提供，部分设备需要下载韩语语音。读音仅供参考。点“出示”可以离线显示韩文。</p>'}
const menus=[['arrival','house','首日行李安排','按出关时间估算到达时间'],['weather','sun','天气与穿衣','首尔四日预报与穿搭'],['rrpage','bag','RR 汉南旗舰店','29 日一定要逛'],['albums:0','camera','实拍相册','按日期看地点、三餐和交通'],['mapall','pin','行程地图','查看各站位置和韩文地址'],['prep','list','行前清单','证件、预约、入境与返程'],['deals','ticket','优惠活动','领券、签到与游客退税'],['budget','money','双币预算','换算、旅行支出与心愿单'],['transit','train','路上怎么走','地铁、巴士与打车对比'],['flight','plane','往返航班','深圳宝安与仁川机场'],['stay','house','盐仓民宿','供暖、台阶与联系房东'],['cut','cut','发廊预约','两个人同时洗剪'],['clinic','clinic','诊所资料','位置与到店前确认'],['apple','phone','苹果手机比价','两种容量和智能功能'],['about','book','使用说明','信息来源与保存方式']];
function more(){return head('随行工具','按场景查找，价格默认按两人估算',btn('travel:all',ic('invite',17)+' 分享','btn mapbtn'))+tools5()+'<div class="grid menu">'+menus.map(([a,b,c,d])=>btn(a,'<span class="square">'+ic(b,22)+'</span><span><b>'+c+'</b><small>'+d+'</small></span>','panel menubtn')).join('')+'</div>'}
function talk(t,ko,play=false){
copyText=ko;modal(t,'<div class="kocard" lang="ko">'+ko+'</div>'+actions(btn('read',ic('play',17)+' 播放韩语')+btn('copycard',ic('copy',16)+' 复制韩文'))+'<p class="muted">若设备没有韩语语音，直接出示上方文字即可。</p>');if(play) speak(ko)
}
function speak(ko){try{let syn=window.speechSynthesis,voice=syn.getVoices().find(v=>/^ko/i.test(v.lang));let u=new SpeechSynthesisUtterance(ko);u.lang='ko-KR';if(voice)u.voice=voice;u.rate=.85;u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))toast('语音不可用，请直接出示韩文')};syn.cancel();syn.speak(u)}catch{toast('此设备可使用大字卡，请直接出示')}}
async function copy(s){try{await navigator.clipboard.writeText(s);toast('已复制到剪贴板')}catch{let a=document.createElement('textarea');a.value=s;(sheet.open?sheet:document.body).append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();if(ok)toast('已复制到剪贴板');else modal('长按文字复制','<div class="kocard">'+esc(s)+'</div>')}}
function extra(id){
if(id==='flight')return flights();
if(id==='apple')return modal('iPhone 18 Pro 比价','<p>用同一汇率比较两地官网标价，未计汇差、进境税费、换购与平台补贴。</p>'+[[256,1990000,9999],[512,2290000,11999]].map(([cap,k,c])=>panel(cap+' GB','<p>韩国　'+pair(k)+'</p><p>国行　'+yuan(c)+'</p><p>'+(c>=k/rate?'韩国':'国行')+'低约 '+yuan(Math.abs(c-k/rate))+'</p>')).join('')+'<p>如果在意写作工具、实时翻译和照片消除，先在国内试用。首批苹果智能已在中国大陆推出。大陆购机，或境外购机且设备位置和账户地区均在中国大陆时，按中国版支持清单核对。设备和语音助手语言设为一致，留 7 GB 空间，系统更新到 iOS 27.3 或更高。</p><p>比价时拿国内自营或授权店同容量、含发票的最终实付价，和韩国含全部费用的到手价比。别单为智能功能绕路买韩版。</p>'+actions(link('https://www.apple.com/kr/shop/buy-iphone/iphone-18-pro','韩国报价')+link('https://www.apple.com.cn/shop/buy-iphone/iphone-18-pro','中国报价')+link('https://support.apple.com/zh-cn/127035','智能功能条件')));
if(id==='about')return modal('关于这份手册','<p>按 2026 年 12 月 20 日查阅的公开信息及原行程整理。城市交通、餐费和时间均为计划值，价格随活动、库存和汇率变动。</p><p>点行程里的地点可查看当地文字和导航。点实拍图可查看出处。品牌参考、同款菜品、往期陈列已单独标注，门店布置和上菜以现场为准。外部网站会沿用当地语言。</p><p>本机保存清单、汇率和预算，不会和同行人同步。更换浏览器、清理数据或使用无痕模式可能丢失记录。地点方位图和韩文地址可离线使用。街道底图、外部导航和活动网站需要联网。</p><p>地图标记按建筑或车站位置绘制，楼内请看楼层说明。街道底图加载失败时保留可缩放的方位图。商品榜单和优惠的来源在每张卡片里，点评为聚合页历史快照。出行前请再次核对营业和预订信息。</p>'+actions(link(U.room,'民宿')+link(U.shopweb0,'欧利芙洋')+link(U.shopweb3,'美妆店')+link(U.b2ad0,'商场')+link(U.eat10,'弘大猪骨汤')+link(U.eat11,'梨泰院牛小肠')));
let details={stay:['Line9 Stay · 盐仓站','两人住三晚，房源标注两卧两床，距离车站约 5 分钟。进门约 7 级台阶，拖箱需留意。没有确认室内超过 30 平方米，也没有证据证明两间卧室都能独立调地暖。','爱彼迎列有行李寄存，时间、地点和费用要提前问。房源列有供暖，请向房东确认地暖和提前预热。地图先定位盐仓站，详细门牌以订单为准。',link(U.room,'爱彼迎房源')+link('https://www.wehome.me/zh/rooms/2033113','入住时间来源')+btn('deal:stay','同名住宿优惠')+map('염창역','盐仓站')],
cut:['12 月 29 日 · 10:30','建议预约，暂未确认是否强制预约。打开以下入口，选洗发加剪发，核对两人时段。每人约 {40000}，预留 30–60 分钟。含一对一发质与头型沟通，和穿衣色彩诊断是两项服务。','请店家书面确认是否可同时洗剪和中文沟通。不追加染发、护理或个人色卡服务。等收到预约确认再按时到店。',link(U.salon,'旅行通预约页')+link(U.book,'本地预约页')+map('여의도 아뜰리에므아')],
clinic:['12 月 30 日 · 15:00','江东遁村店，地铁 5 号线遁村洞站 2 号口直连商场，三楼 81–83 号。周三常规午休至 14:30，19:30 结束门诊。14:40 到达，具体时段待诊所确认。','准备过往项目、用药、过敏史与问题清单。按正常午餐排，项目如有特殊准备请听诊所指引。次日坐飞机需提前告知。',link(U.dinner,'官方地址与联系')+link('tel:+8224711360','致电诊所')+map('둔촌셀로디피부과의원')+btn('route:5','交通')]}[id];
if(details)modal(notes[id][0],'<h3>'+details[0]+'</h3>'+(id==='stay'?'<div class="inout"><b>12.28　15:00 起入住</b><b>12.31　11:00 前退房</b></div><p>'+stayTime5()+'31 日计划 10:00 带箱出发。时间参考同名房源，最终按你的预订确认单。</p>'+actions(btn('myhome','门牌与回家路线','btn mapbtn')+btn('arrival','落地时间估算')+btn('hostmsg','复制给房东的话','btn accent')):'')+story(({cut:'hair',clinic:'care',stay:'stay'})[id],0,{skip:true})+'<p>'+rich(details[1])+'</p><p class="advice">'+details[2]+'</p>'+actions(details[3])+'<h3 class="spaced">联系对方</h3><p>'+notes[id][1]+'</p>'+actions(btn('note:'+id,'看韩文大字卡','btn accent')+btn('copynote:'+id,ic('copy',16)+' 复制韩文')))}
function budget(){
let meal=days.map(d=>d.events.reduce((s,e)=>s+(e[5].meal||0),0)),base=meal.reduce((a,b)=>a+b,0)+80000,rt=[0,1,1,2,3,4,5,5,0],low=rt.reduce((a,b)=>a+journeys[b][2],0),high=rt.reduce((a,b)=>a+journeys[b][3],0);
let other=['stay','air','care'].reduce((s,k)=>s+(Number(state.cost[k])||0),0),a=base+low+other,b=base+high+other;
let row=(n,k)=>'<div class="line"><span>'+n+'</span>'+pair(k)+'</div>';
return head('双币预算','原计划开销估算，分账单独记录',btn('duo:bill','两人分账','btn accent'))+'<div class="twocol"><aside>'+panel('随手换算','<label>韩元金额<input inputmode="decimal" id="calc" value="10000" type="number" min="0"></label><div id="cnResult">'+pair(10000)+'</div><label>每 1 元人民币折合多少韩元<input id="rate" type="number" inputmode="decimal" value="'+rate+'" min="1" max="10000"></label>'+btn('setrate','更新全程汇率','primary')+'<small>默认用 200 韩元兑 1 元方便心算，不是实时牌价。</small>')+
panel('补录两人实际费用','<p>统一填韩元总额。空白的项目不会被算入预算。</p>'+[['stay','住宿三晚'],['air','往返机票'],['care','诊所费用']].map(([k,n])=>'<label>'+n+'<input id="amt'+k+'" type="number" min="0" inputmode="numeric" value="'+(state.cost[k]||'')+'" placeholder="尚未录入"></label><small id="res'+k+'">'+(state.cost[k]?pair(state.cost[k]):'')+'</small>').join('')+btn('setcost','保存费用','primary'))+'</aside><div>'+panel('两人预算合计','<div class="total">'+pair(a)+' 至<br>'+pair(b)+'</div><p>餐饮、两人洗剪、全程公共交通及已录入项目。未含购物、临时打车与未录入项目。</p>'+row('已录入合计',other)+row('心愿单另计',wishes())+btn('wish','看看心愿单','plain'))+panel('计划开销明细',meal.map((m,i)=>row(days[i].day+' 日用餐',m)).join('')+row('餐饮合计',base-80000)+row('两人洗剪',80000)+'<p>两人交通共 '+range(low,high)+'。</p><small>按 9 段单程计。餐费含首日深圳早餐、下午茶及末日深圳晚餐，机场午餐按高位计。首日若要另买午饭，再预留 '+pair(16000)+'。</small>'+btn('transit','比较打车费用','plain'))+'</div></div>'}
const screens={home,trip,albums:albumPage,bag:shopPage,say,more,deals,transit,prep,budget};
function render(keep=false){let y=scrollY,prev=$('.filterscroll')?.scrollLeft||0;app.innerHTML=screens[tab]();navBar();let sc=$('.filterscroll'),chip=$('.chip.active');if(sc&&chip)sc.scrollLeft=keep?prev:Math.max(0,chip.offsetLeft-(sc.offsetWidth-chip.offsetWidth)/2);window.scrollTo(0,keep?y:0)}
function go(t){closeSheet();tab=t;render()}
function dispatchCore(cmd){
if(essentials(cmd)||guideAction(cmd)||pocketAction(cmd))return;
if(cmd==='dismissphoto')return $('#viewer').close();
if(cmd.startsWith('flip:'))return flipPhoto(Number(cmd.split(':')[1]));
if(cmd.startsWith('gallery:')){let [,k,j]=cmd.split(':');return openPhoto(k,Number(j||0))}
if(cmd.startsWith('albums:')){albumFilter=Number(cmd.split(':')[1]);return go('albums')}
if(cmd==='mapall')return atlasPopup(mapStart[didx],didx,true);
if(/^(atlas|mzoom|mapview|jump|mapcopy):/.test(cmd))return atlasAct(cmd);
if(cmd==='allshops')return modal('按店找商品','<div class="groupgrid">'+shops.map(g=>btn('shop:'+g.id,mark(g.id)+g.name,'')).join('')+'</div>');
let [c,arg]=cmd.split(':'),i=Number(arg);
if(c==='close')return closeSheet();
if(c==='pick'){didx=i;$('#deck').innerHTML=deck();return}
if(c==='day'){didx=i;return go('trip')}
if(c==='bag'){if(group==='wish')group='oy';return go('bag')}
if(Object.hasOwn(screens,c))return go(c);
if(c==='wish'||c==='shop'){group=c==='wish'?'wish':arg;return go('bag')}
if(c==='like'||c==='check'){let k=c==='like'?'hearts':'checks';state[k][arg]=!state[k][arg];save();render(true);if(c==='like')toast(state[k][arg]?'已加入心愿单':'已移出心愿单');return}
if(c==='cat'){category=i;return go('say')}
if(c==='play'||c==='saycard'){let [x,y]=arg.split('-').map(Number),[zh,ko]=phrases[x][y+1];return talk(zh,ko,c==='play')}
if(c==='read')return speak(copyText);
if(c==='copy'||c==='copycard'||c==='copynote')return copy(c==='copy'?arg:c==='copycard'?copyText:notes[arg][2]);
if(c==='order'||c==='place'){let [,n,,k,q,o]=days[didx].events[i];if(c==='order')return talk(n,o.say);if(q==='深圳宝安国际机场')return extra('flight');copyText=q;return modal(n,'<div class="kocard" lang="ko">'+q+'</div>'+actions(map(q,'打开地图')+btn('copycard','复制地名')+btn('read',ic('play',17)+' 朗读'))+(k==='house'?'<p>地图定位至盐仓站。具体门牌以房东发送的路线为准。</p>':''))}
if(c==='note')return talk(notes[arg][0],notes[arg][2]);
if(c==='deal'||c==='tree'||c==='tax'){let x=coupons.find(a=>a.id===(arg||c));return modal(x.title,dealBody(x))}
if(c==='route')return modal(journeys[i][0],route(i)+actions([['incheon','arex','gimpo','y'],['yout','hin','hout','yback'],['y','yw','hair'],['hy','gong','han','rr'],['it','gong','yw','y'],['y','park','dun','care']][i].map(a=>markAt(a,stops[a][0])).join(''))+btn('transit','比较全部路线'));
if(c==='setrate'){let r=Number($('#rate').value);if(!isFinite(r)||r<1||r>10000)return toast('请填写有效的汇率');state.rate=rate=r;let val=$('#calc').value;save();render(true);$('#calc').value=val;$('#cnResult').innerHTML=pair(+val||0);return toast('全程金额已更新')}
if(c==='setcost'){let costs={};for(let k of ['stay','air','care']){let n=Number($('#amt'+k).value);if(!isFinite(n)||n<0||n>1e12)return toast('请检查输入的韩元金额');costs[k]=n}state.cost=costs;save();render(true);return toast('两人预算已更新')}
return extra(c)
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-cmd]');if(b)dispatch(b.dataset.cmd);if(e.target===sheet){let r=sheet.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom)closeSheet()}});
document.addEventListener('input',e=>{let el=e.target;if(el.id==='calc'||el.id.startsWith('amt')){let elem=el.id==='calc'?$('#cnResult'):$('#res'+el.id.slice(3));elem.innerHTML=el.value&&+el.value>=0?pair(+el.value):'请输入韩元金额'}});
setInterval(()=>{if($('#next')&&!$('#next').matches(':focus-within'))$('#next').innerHTML=cue()},1000);
wireViewer();
if(window.location){
 let dest=new URLSearchParams(window.location.search).get('view');
 if(['wish','rr','shopping'].includes(dest)){tab='bag';group=dest==='shopping'?'oy':dest}
 if(['28','29','30','31'].includes(dest)){didx=Number(dest)-28;tab='trip'}
 if(['photos','meals','places','transport'].includes(dest)){albumFilter={photos:0,meals:2,places:1,transport:3}[dest];tab='albums'}
}
render();

if(window.location){const landing=new URLSearchParams(window.location.search).get('map');if(['28','29','30','31'].includes(landing)){didx=Number(landing)-28;go('trip');atlasPopup(mapStart[didx],didx)}}

if(window.location){let action=new URLSearchParams(window.location.search).get('view');if(['stay','weather','arrival','rrpage','flight','myhome','prep','budget','more'].includes(action))dispatch(action);const extra=({airport:'air5:in',departure:'air5:out',help:'air5:help',bill:'duo:bill',share:'duo:share',demo:'demo:1',compare:'cmp:all',adjust:'flow:1',payment:'air5:card',invite:'travel:all'})[action];if(typeof extra==='string')dispatch(extra)}
