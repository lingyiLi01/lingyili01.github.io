"use strict";
const places={
seoul:['冬日首尔','南山的塔尖是首尔天际线的标记。从暖粉色落日到雪后街景，这组城市照片是四天的开场，不额外安排景点。'],
stay:['盐仓 · 九号线民宿','这三晚都住在盐仓。两人各住一间卧室，有餐桌和独立厨房，晚归可以把打包的粥带回来。房源列有暖气，地暖和温控还要向房东确认。'],
y:['盐仓站周边','机场大路沿线有汤饭店、饭卷店和便利店。九号线急行停靠这里，坐地铁到汝矣岛很方便。实拍中的出口只用于认站，回家看房东给的路线。'],
hong:['弘大商圈','弘益路的彩妆店、饰品摊和服装店挨得很近，天黑后招牌会陆续亮起。三家美妆店都在这条路上，走一小段就能比价。'],
oy:['欧利芙洋 · 弘大彩妆店','粉色入口后是按品类分区的彩妆专门店。一楼从迷你装和底妆看起，二楼试唇色、眼影和腮红，三楼找小众品牌和刷具。'],
mu:['MUSINSA 美妆 · 弘大','这家在弘益路转角，粉色长廊串起不同品牌的体验台。适合先在手背试色，等逛完一圈再比较唇颊产品和香气。'],
da:['大创 · 弘大入口店','红白招牌下是通往地下卖场的入口。粉扑、收纳和旅行分装用品值得顺路看，先用购物清单里的货号找货，少走回头路。'],
yw:['汝矣岛','沿汉江展开的写字楼街区，玻璃高楼和红色框架是这里醒目的地标。从车站到百货有地下连通道，冬天可以少在室外吹风。'],
hair:['阿特利耶慕雅 · 汝矣岛','办公区里的发廊，店内有独立镜台，照片里也收了几张店家公开的发型作品。剪前可以指给发型师看，先确认刘海、脸周层次和保留长度。'],
hy:['汝矣岛 · 现代百货','挑高中庭里有弧形瀑布和室内花园。最想看的潮牌集中在地下二层，地下一层吃饭，逛累了就上五楼休息。圣诞照片记录往年布置，当天以现场为准。'],
fashion:['现代百货 · 衣服和鞋','这里收录女装、牛仔单品、球鞋和快闪店的过往陈列。按你的预算，先试基础长袖、牛仔裤和薄底鞋，再决定把钱留给哪一件。陈列和库存会变。'],
han:['汉江镇 · 汉南洞','从汉江镇站出来，缓坡和小巷里藏着独立设计师店、买手店和咖啡馆。往梨泰院走时，挑两三扇喜欢的橱窗就够了。'],
rr:['RR · 汉南旗舰店','纯白陈列空间里能一起比较短上衣、帽子和针织配饰。先试最常穿的两种尺码，抬手看衣长，再和自己的外套搭配。'],
it:['梨泰院','主街两侧分出许多有坡度的小巷，入夜后餐吧和商铺亮起灯来。晚饭前后走一小段就很有气氛，回程沿大路去地铁站。'],
dun:['遁村洞站周边','江东区的住宅和商业街区，参鸡汤店和诊所都在这一带。相册能帮你认周围路口，去诊所请按二号口和商场内的楼层指引走。'],
care:['Cellody · 江东遁村店','这家诊所在商场三楼。相册选了前台标志、等候区、咨询室和走廊，方便到店核对环境。预约是否成功以诊所回复为准。'],
sz:['深圳宝安机场','蜂巢状天花板和大片玻璃是候机楼的特色。出发和回程都按深圳当地时间看表，值机柜台及登机口请看当天航班屏。'],
incheon:['仁川国际机场','弧形屋顶下是宽阔的值机大厅，下方交通中心连接机场铁路。这组照片供辨认建筑和分区，具体航站楼和柜台以航司通知为准。'],
arex:['仁川机场铁路','从仁川到盐仓要在金浦机场换九号线。普通列车停靠金浦机场，认准站台的停站表，别坐直达首尔站的列车。'],
gimpo:['金浦机场站','连接机场铁路与地铁九号线的换乘站。两次经过都只换车，拖着行李看电梯和线路编号，不用走去航空值机大厅。'],
gong:['孔德站','从汝矣岛去汉南洞会经过这个换乘站。站内交汇的线路较多，去汉江镇跟六号线，回程往汝矣岛跟五号线。'],
park:['奥林匹克公园站','从盐仓坐九号线急行到这里换五号线，再坐一站到遁村洞。周边照片用来辨认街区，这次只在站内换乘。'],
szbreak:['肠粉和豆浆','薄薄的米浆蒸熟后卷起，淋一勺豉油，夹蛋更香。出发早，吃一碟热肠粉再配豆浆就好。'],
snack:['紫菜包饭和饮料','紫菜裹着米饭和黄萝卜，切段后两人很方便分着吃。照片是落地后的备选午餐，机上餐以航班实际供应为准。'],
pork:['弘大 · 土豆猪骨汤','这道韩式热锅以带骨猪肉为主，土豆和蔬菜吸满汤汁。先分大块骨肉，喜欢锅底焦香的话再留一点汤炒饭。'],
bean:['盐仓 · 豆芽汤饭','清汤里是口感爽脆的黄豆芽，常配米饭、鸡蛋和海苔。两人各选原味和泡菜口味，就能尝出清鲜和酸辣的差别。'],
celery:['现代百货 · 水芹牛肉汤','水芹的香味清亮，切碎后铺在牛肉汤上。再配一份紫苏油荞麦面，海苔碎和芝麻拌开，一冷一热分着吃。'],
coffee:['骆驼咖啡与黄油可颂','小杯咖啡上有一层厚奶油，第一口先不搅。另一家面包柜台的黄油可颂掰开就能分，两人吃一个也能留出晚餐的胃口。'],
beef:['梨泰院 · 烤牛小肠','带着油脂的牛小肠在铁盘上烤到外皮焦香，配洋葱和蘸料解腻。最后用剩下的油香炒饭，两人分一份。'],
roll:['盐仓 · 金家紫菜包饭','韩式饭卷切开就能看见米饭、鸡蛋和黄萝卜的层次。原味清爽，金枪鱼馅更浓，带走吃也方便。'],
chicken:['城内洞 · 鲸鱼参鸡汤','原味以带人参香气的鸡汤为主，紫苏籽版更稠、更有坚果香。想比较两种汤底，可以先尝原味，再尝紫苏籽。'],
porridge:['遁村洞 · 本粥','鲍鱼粥是咸鲜口，南瓜粥带自然甜味，有些会配小糯米圆子。按诊所给的进食建议选，时间晚了也可以打包。'],
rice:['盐仓 · 宝承会馆','白切猪肉和米肠是这里两种不同的汤饭搭配。清淡口可以先尝原汤，再少量加韭菜或虾酱，方便控制咸度。'],
airportFood:['仁川 · 石锅拌饭和豆腐汤','石锅底下的米饭会变脆，蔬菜、煎蛋和辣酱拌在一起很香。同行的人可以选海鲜嫩豆腐汤和烤牛肉，按登机时间决定是否堂食。'],
wonton:['深圳 · 鲜虾云吞面','从首尔回来，用一碗清汤细面收尾。薄皮云吞里是弹牙的虾肉，落地后按回家路线选店即可。']
};
const shotRoute=[['szbreak','snack','arex','stay','y','oy','mu','da','pork','hong'],['bean','yw','hair','celery','hy','fashion','coffee','fashion','han','rr','beef','it'],['roll','dun','chicken','care','care','porridge','y'],['rice','arex','incheon','airportFood','wonton']];
const mealNames={szbreak:'早餐',snack:'午餐备选',pork:'晚餐',bean:'早餐',celery:'午餐',coffee:'下午茶',beef:'晚餐',roll:'早餐',chicken:'午餐',porridge:'晚餐',rice:'早餐',airportFood:'午餐',wonton:'落地晚餐'};
const groupKeys=[['seoul','stay','y','hong','oy','mu','da','yw','hair','hy','fashion','han','rr','it','dun','care'],Object.keys(mealNames),['sz','incheon','arex','gimpo','gong','park']];
const albumTags=['全部','逛街与住宿','每餐实拍','机场与换乘','28 日','29 日','30 日','31 日'];
let albumFilter=0,shownGallery=null;
const photoCount=Object.values(pictures).flat().length;
function imageRef(p){return typeof embeddedPhotos==='undefined'?'photos/'+p.id+'.webp':embeddedPhotos[p.id]}
function shot(k,i=0,cl='',fast=false){
 let a=pictures[k],p=a[(i+a.length)%a.length];
 return '<img class="shot '+cl+'" alt="'+esc(p.title)+'" decoding="async" '+(fast?'fetchpriority="high"':'loading="lazy"')+' src="'+imageRef(p)+'">';
}
function strip(k,offset=0,tight=false){
 if(!pictures[k])return '';
 let a=pictures[k],steps=({celery:[0,1,3],pork:[0,1,3],coffee:[0,1,3],szbreak:[0,4,1],airportFood:[0,1,3]})[k]||[offset,offset+1,offset+2].map(j=>j%a.length);
 return '<div class="strip'+(tight?' tight':'')+'">'+steps.map((j,num)=>btn('gallery:'+k+':'+(num===2?offset:j),shot(k,j)+(num===0?'<span class="kind">'+esc(a[j].kind)+'</span>':num===2?'<span class="tally">'+ic('camera',16)+' '+a.length+' 张</span>':''),'tile','打开'+places[k][0]+'相册'+(num===2?'，共'+a.length+'张':'，第'+(j+1)+'张，共'+a.length+'张'))).join('')+'</div>';
}
function story(k,i=0,opts={}){
 if(!pictures[k])return '';
 return '<section class="story">'+(opts.label?'<h3>'+opts.label+'</h3>':'')+strip(k,i,opts.tight)+(!opts.skip?'<p class="placecopy">'+places[k][1]+'</p>':'')+'</section>';
}
function mapStory(k){
 let key=({yout:'y',yback:'y',hin:'hong',hout:'hong'})[k]||k;
 return story(key,0,{label:places[key]?.[0]+' · 实拍',tight:true})
}
function visitStory(d,i){
 const k=shotRoute[d][i],offset=({'1-4':6,'1-7':1,'2-3':1,'2-6':3,'3-1':2,'3-2':1})[d+'-'+i]||0;
 const skip=(d===3&&i===1)||(d===2&&i===3)||(d===1&&i===7),label=({wonton:'18:05 抵达深圳 · 鲜虾云吞面',snack:'落地备选 · 紫菜包饭和饮料',szbreak:'肠粉和豆浆',porridge:'晚餐 · 鲍鱼粥和南瓜粥',rice:'猪肉汤饭和米肠汤饭'})[k]||'';
 return story(k,offset,{skip,label,tight:skip||['arex','y','hong','yw','han','it','dun','incheon'].includes(k)})
}
function shopStory(k){return story(({clothes:'fashion',shoes:'fashion',extra:'hy',puff:'da'})[k]||k,k==='shoes'?1:0,{tight:true})}
function albumFood(k,d){
 if(!mealNames[k])return '';
 const j=shotRoute[d].indexOf(k),o=days[d].events[j][5];
 return '<div class="mealvalue">'+(k==='snack'?'落地备选 · 两人 ':'两人约 ')+pair(k==='snack'?16000:o.meal)+'</div>'
}
function galleryCard(k){
 const meal=mealNames[k],d=shotRoute.findIndex(row=>row.includes(k)),n=pictures[k].length;
 return '<article class="photocard">'+btn('gallery:'+k+':0',shot(k)+'<span class="tagline">'+ic('camera',16)+n+' 张</span><span class="kind">'+esc(pictures[k][0].kind)+'</span>','cardshot','查看'+places[k][0]+'的'+n+'张实拍')+'<div class="phtext">'+(meal?'<small>12 月 '+(d+28)+' 日　·　'+meal+'</small>':'')+'<h3>'+btn('gallery:'+k+':0',places[k][0]+' '+ic('arrow',16),'')+'</h3><p>'+places[k][1]+'</p>'+albumFood(k,d)+'<div class="phbuttons">'+mealOptionsForPhoto(k)+btn('gallery:'+k+':0','看相册','btn accent')+(d>=0?btn('day:'+d,'当天行程'):'')+(k==='rr'?btn('rrpage','RR 必逛'):'')+(k==='stay'?btn('stay','民宿资料'):stops[k]?map(k):'')+'</div></div></article>'
}
function albumPage(){
 let keys=albumFilter===0?groupKeys.flat():albumFilter<4?groupKeys[albumFilter-1]:Array.from(new Set(shotRoute[albumFilter-4].concat([['sz','incheon','gimpo'],['gong'],['park'],['gimpo','sz']][albumFilter-4])));
 keys=keys.filter(k=>pictures[k]);
 return head('旅行相册',keys.length+' 组 · '+keys.reduce((n,k)=>n+pictures[k].length,0)+' 张实拍',btn('home',ic('home',16)+' 首页'))+'<div class="filters"><div class="filterscroll">'+albumTags.map((a,i)=>btn('albums:'+i,a,'chip '+(albumFilter===i?'active':''))).join('')+'</div></div><p class="photohelp">点照片放大，左右滑动翻页。其他分店标“品牌参考”，其他店的相同菜式标“同款菜品”。</p><div class="photoindex">'+keys.map(galleryCard).join('')+'</div>'
}
function openPhoto(k,start=0){
 const a=pictures[k],box=$('#viewer');if(!a||!box)return;
 const i=(Number(start)+a.length)%a.length,p=a[i],isNew=!box.open||shownGallery?.k!==k;
 shownGallery={k,i};
 if(isNew){
 box.innerHTML='<div class="viewtop"><h2 id="viewtitle">'+places[k][0]+'</h2>'+btn('dismissphoto',ic('close',22),'round','关闭相册')+'</div><div class="viewbody"><div id="photoCanvas"></div><div class="flipper">'+btn('flip:-1',ic('arrow',18)+'上一张','btn back')+'<b aria-live="polite" id="num"></b>'+btn('flip:1','下一张'+ic('arrow',18))+'</div><div id="thumbrack">'+a.map((p,j)=>btn('gallery:'+k+':'+j,shot(k,j),'mini','第'+(j+1)+'张 · '+p.title)).join('')+'</div><div id="viewnote"></div><p class="aboutplace">'+places[k][1]+'</p></div>';
 if(!box.open){box.showModal();document.body.classList.add('locked')}
 }
 const stage=$('#photoCanvas');
 stage.innerHTML=shot(k,i,'',true);
 $('#num').textContent=(i+1)+' / '+a.length;
 $('#viewnote').innerHTML='<b><span>'+esc(p.kind)+'</span>'+esc(p.title)+'</b><small>'+link(p.source,'图片来源 · '+esc(p.credit)+' ↗','creditlink')+'</small>';
 const rack=$('#thumbrack');
 if(rack?.children){
 for(let [n,t] of Array.from(rack.children).entries())t.setAttribute('aria-pressed',String(n===i));
 let cur=rack.children[i];if(cur)rack.scrollLeft=cur.offsetLeft+(cur.offsetWidth-rack.clientWidth)/2;
 }
 if(isNew)box.scrollTop=0;
}
function flipPhoto(by){if(shownGallery)openPhoto(shownGallery.k,shownGallery.i+by)}
function wireViewer(){
 const v=$('#viewer');let swipe;
 v.addEventListener('close',()=>{shownGallery=null;if(!sheet.open)document.body.classList.remove('locked')});
 v.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();flipPhoto(e.key==='ArrowLeft'?-1:1)}});
 v.addEventListener('touchstart',e=>{swipe=e.touches.length===1&&e.target.closest('#photoCanvas')?e.touches[0]:null},{passive:true});
 v.addEventListener('touchend',e=>{if(!swipe)return;let dx=e.changedTouches[0].clientX-swipe.clientX,dy=e.changedTouches[0].clientY-swipe.clientY;swipe=null;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.3)flipPhoto(dx>0?-1:1)},{passive:true});
 v.addEventListener('touchcancel',()=>swipe=null);
 v.addEventListener('click',e=>{if(e.target!==v)return;let r=v.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)v.close()})
}
function littleFlower(){
 return '<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true">'+Array.from({length:8},(_,i)=>'<ellipse cx="20" cy="10" rx="4.9" ry="9" fill="currentColor" transform="rotate('+(i*45)+' 20 20)"/>').join('')+'<circle r="5" cx="20" cy="20" fill="#ffe398"/></svg>'
}
function deck(){
 return days.map((d,i)=>btn('day:'+i,pic(d.photo)+'<span class="datepill">12.'+d.day+' · '+d.week+'</span><span class="dayname"><b>'+['初遇弘大','汝矣岛逛街','遁村洞午后','启程回家'][i]+'</b><small>'+['入住盐仓 · 彩妆三店','洗剪 · RR · 梨泰院','参鸡汤 · 下午预约','早餐 · 退税 · 深圳'][i]+'</small></span><span class="dart">'+ic('arrow',16)+'</span>','daytile','12 月 '+d.day+' 日 '+d.title+'，查看当天行程')).join('')
}
function home(){
 const tunes=[['stay','民宿'],['oy','彩妆'],['hy','百货'],['rr','RR'],['hair','剪发'],['care','诊所'],['hong','弘大'],['it','梨泰院'],['incheon','机场']];
 return '<header class="mast"><span class="brandstamp">'+littleFlower()+'随身行程</span><div>'+btn('myhome',ic('home',17)+' 回民宿','mastlink')+btn('budget',ic('money',16)+' 换算','mastlink')+btn('mapall',ic('map',18)+' 地图','mastlink')+'</div></header><div class="front"><div class="lead">'+fLaunch()+'<section class="postcard">'+shot('hong',4,'coverimg',true)+'<div class="postcaption" style="text-shadow:0 1px 4px #24120db0,0 2px 12px #24120d66"><small style="width:fit-content;background:#30231fb3;padding:2px 8px;border-radius:5px;font-weight:600;font-size:13px">2026　/　12.28 — 12.31</small><h1>冬日首尔<svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48"><path d="M19 41C12 31 -2 16 5 10Q12 5 20 21C26 2 43 0 41 13C40 22 26 31 19 41Z" stroke="#ffe3c7" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></h1><span>两人同行　·　四天三晚　·　住在盐仓</span></div>'+btn('travel:all',ic('invite',16)+' 分享给旅伴','coverbutton sharecover')+btn('gallery:hong:4',ic('camera',17)+' 弘大','coverbutton','打开弘大街区相册')+'</section><div class="shortcutline">'+[['albums:0','camera','实拍相册'],['albums:2','food','每天吃啥'],['deals','ticket','领券攻略'],['prep','list','行前清单']].map(([a,b,c])=>btn(a,ic(b,23)+'<span>'+c+'</span>','short')).join('')+'</div><div id="next">'+cue()+'</div>'+actions(btn('flight',ic('plane',16)+' 往返航班')+btn('arrival',ic('clock',16)+' 落地后放行李'))+priorityStops()+weatherStrip()+'<div class="sectiontitle"><h2>想去的地方</h2>'+btn('albums:1','全部地点 '+ic('arrow',16),'plain')+'</div><div class="rings">'+tunes.map(([k,t])=>btn('gallery:'+k+':'+(k==='hy'?7:k==='rr'?1:0),'<span>'+shot(k,k==='hy'?7:k==='rr'?1:0)+'</span>'+t,'storyring','打开'+places[k][0]+'相册')).join('')+'</div></div><div class="rightside"><div class="sectiontitle"><h2>四天行程</h2>'+btn('transit',ic('trip',16)+' 交通比价','plain')+'</div><div class="postgrid" id="deck">'+deck()+'</div><div class="sectiontitle"><h2>两个人的餐桌</h2>'+btn('albums:2','三餐和下午茶 '+ic('arrow',16),'plain')+'</div><div class="mealrow">'+[['pork','土豆猪骨汤'],['beef','烤牛小肠'],['chicken','参鸡汤']].map(([k,t])=>btn('gallery:'+k+':0',shot(k)+'<span>'+t+'</span>','mealchip')).join('')+'</div><div class="sectiontitle"><h2>出发前</h2>'+btn('stay',ic('home',17)+' 民宿资料','plain')+'</div>'+btn('prep','<div class="line"><span>证件、预约与行李</span><small>已准备 '+count('checks')+' / '+allPack+'</small></div><progress value="'+count('checks')+'" max="'+allPack+'"></progress>','progresscard')+'<div class="sectiontitle"><h2>逛街口袋单</h2>'+btn('wish',ic('heart',17)+' 心愿单 '+wishSize(),'plain')+'</div><div class="feature">'+[['shop:oy','mu','弘大三店','彩妆与美妆工具'],['shop:clothes','fashion','汝矣岛','衣服、鞋与潮牌']].map(([a,b,c,f])=>btn(a,'<span class="pic">'+shot(b)+'</span><strong>'+c+'</strong><small>'+f+'</small>','scene')).join('')+'</div></div></div>'
}
