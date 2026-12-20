"use strict";
// 机场卡按实际操作顺序编排。进度和行程打卡独立，随时可以回看。
const air5Data=(()=>{
 const href={
  entry:['电子入境申报','https://www.e-arrivalcard.go.kr/portal/guide/eacGuide.do?locale=CH'],
  visa:['韩国签证门户','https://www.visa.go.kr/'],
  arrive:['仁川入境流程','https://www.airport.kr/ap_ch/1634/subview.do'],
  luggage:['托运行李异常','https://www.airport.kr/ap_ch/1646/subview.do'],
  tm:['交通卡公司机场指南','https://blog.tmoney.co.kr/결제를-간편하게/티머니-카드/인천공항-티머니-카드-사는-곳-터미널별-구매·충전/'],
  cash:['韩国旅游发展局支付指南','https://english.visitkorea.or.kr/public/contents/travel/KoreaTransportationGuide_enu.pdf'],
  train:['机场交通中心','https://www.airport.kr/ap_ch/1707/subview.do'],
  rail:['两种机场列车','https://english.visitseoul.net/airport-to-seoul'],
  nine:['九号线急行站序','https://makka.co.kr/subway/line9/express'],
  metro:['换乘指引','https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140875'],
  tax:['仁川机场退税','https://www.airport.kr/ap_ch/1620/subview.do'],
  duty:['韩国购物退税规则','https://english.visitkorea.or.kr/svc/contents/infoBscView.do?vcontsId=140914'],
  depart:['出境与登机','https://www.airport.kr/ap_ch/1608/subview.do'],
  hotline:['韩国旅游发展局求助指南','https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=376&vcontsId=140055'],
  lost:['机场失物中心','https://www.airport.kr/ap_ko/1016/subview.do'],
  protect:['中国驻韩使馆领保','https://kr.china-embassy.gov.cn/chn/lsfw/lsbhyxz/']
 };
 const steps={
  in:[
   {name:'入境审查',loc:'13:55 · 仁川 T1',signKo:'인천공항 제1여객터미널 · 입국심사',pic:['incheon',2],
    label:'跟「入境」标志走',body:'下机看 입국심사（入境审查），走外国人通道。若停靠独立登机楼，按标志乘摆渡列车。两人各备护照、所需入境证件、住宿地址和回程机票。',
    ko:'외국인 입국심사대는 어디예요?',zh:'外国人入境审查往哪里走？',
    sub:'出发前 · 谁要填入境卡',info:'先用官方页面核对是否需要申报。需要的人可在 12 月 26 日或 27 日免费提交，保存邮件编号。电子入境申报和签证是两件事，出发前分别核实。时间按韩国当地计算。',links:['entry','visa','arrive'],quick:[['myhome','民宿地址']]},
   {name:'取行李过海关',loc:'仁川 T1 · 一楼',signKo:'제1여객터미널 1층 · 수하물 찾는 곳',badges:['ZH633','수하물 찾는 곳','세관'],
    label:'用航班号找转盘',body:'过入境审查，看电子屏上 ZH633 对应的转盘号。到一楼取箱，核对行李牌和外观，再按海关要求申报、通关。到达大厅后再算抵达民宿时间。',
    ko:'제 짐이 안 나왔어요. 어디에 신고하면 될까요?',zh:'行李没有出来，在哪里申报？',
    sub:'没拿到箱子，先别离开取件区',info:'找行李领取区后方的遗失行李服务柜台，出示登机牌和行李条。若有破损先拍照并请航司受理，保留记录编号和联系方式。机场公共区域丢失的随身物品另找失物中心（유실물센터）。',links:['luggage','arrive'],quick:[['arrival','按出关时间重算']]},
   {name:'买交通卡',loc:'到达大厅 · 便利店',signKo:'입국장 · 편의점',sign:'card',
    label:'一人一张普通交通卡',body:'到达大厅 B、E 出口附近，或一楼 2、13 号门附近找 CU（씨유）。向店员买两张普通成人 Tmoney 卡，单张约 {3000} 至 {5000}，卡费与充值分开算。',
    ko:'일반 티머니 카드 두 장 주세요. 한 장에 얼마예요?',zh:'请给我两张普通交通卡，每张多少钱？',
    sub:'已带卡、店里缺货或只有银行卡',info:'带了旧卡先查余额，够用可略过购卡。没有现货时，到 T1 机场铁路站闸机前找专用售卡机。若有新世界免税店联名预充卡，每张 {15000}，其中余额 {10000}。按该产品说明首次可用境外信用卡，后续充值仍备韩元现金。购卡时核实机型、库存和卡面余额。',links:['tm','cash']},
   {name:'现场充值',loc:'一人一张 · 韩元现金',signKo:'교통카드 충전 · 현금',sign:'charge',
    label:'普通空卡各充 25,000 韩元',body:'每张先充 {25000}。加上两张普通卡费，两人备 {60000} 现金较方便。已有余额先扣掉，拿回卡后核对两张卡的余额。30 日晚再查一次。',
    ko:'이 두 장에 각각 이만 오천 원씩 충전해 주세요.',zh:'请给这两张卡各充两万五千韩元。',
    sub:'机器怎么充？境外支付能用吗？',info:'优先请便利店店员代充。自助机有中文就选中文，找「交通卡充值 / 교통카드 충전」，按屏幕提示放好卡片，选金额后投入韩元现金，等完成再取卡和找零。金额选项不足可分两次。普通卡充值请备现金，不依赖微信、支付宝或境外卡。乘地铁进出站都刷同一张卡，公交上下车也要刷。',links:['tm','cash','metro']},
   {name:'机场铁路',loc:'交通中心 · 地下一层',signKo:'교통센터 지하 1층 · 공항철도',sign:'train',pic:['arex',0],
    label:'只坐停金浦机场的普通列车',body:'跟 공항철도（机场铁路）到交通中心 B1，乘首尔站（서울역）方向的普通列车（일반열차），刷卡进站，金浦机场站（김포공항역）下车。直达列车 직통열차 会跳过金浦。',
    ko:'김포공항역에 서는 일반열차는 어디서 타요?',zh:'停金浦机场的普通列车在哪里坐？',
    sub:'拖着箱子怎么走？',info:'看 엘리베이터（电梯）和无障碍闸机标识。到达大厅到民宿按 70–90 分钟估算，铁路加地铁两人约 {9000} 至 {11000}。如改坐出租车，先打开民宿韩文地址，走机场正规出租车候车区。',links:['train','rail'],quick:[['atlas:arex','铁路站地图'],['myhome','给司机看地址']]},
   {name:'金浦换乘',loc:'金浦机场站 · 站内换乘',signKo:'김포공항역 · 9호선 갈아타는 곳',pic:['gimpo',0],
    label:'九号线急行，第三站下',body:'跟 9 号线换乘标识，往中央报勋医院（중앙보훈병원）方向。选急行（급행），经过麻谷渡口（마곡나루）、加阳（가양），盐仓（염창）下车。',
    ko:'이 열차가 염창역에 서나요?',zh:'这趟车停盐仓站吗？',
    sub:'站台复核 · 同方向慢车也停',info:'金浦 김포공항 → 麻谷渡口 마곡나루 → 加阳 가양 → 盐仓 염창。只有九号线急行按这个站数算。普通车中间停站更多，认准盐仓站名。跟换乘标识走，不用出站买新票，遇换乘闸机按提示刷原卡。',links:['nine','metro'],quick:[['atlas:gimpo','金浦站地图']]},
   {name:'盐仓到家',loc:'盐仓站 · 910',signKo:'염창역 · 9호선',pic:['y',2],
    label:'先看民宿门牌，再找电梯',body:'盐仓站刷卡出站，按房东给的出口和韩文门牌走。车站到房源约 5 分钟，入口约有 7 级台阶。预计 15:00 后入住，放好行李再出发。',
    ko:'짐이 많아요. 지상으로 나가는 엘리베이터가 어디예요?',zh:'行李比较多，到地面的电梯在哪里？',
    sub:'找不到门，或者早到了',info:'站点地图标到地铁站。请按订单和房东指示核对门牌与楼层。早到先联系房东确认寄存地点和费用，避免把行李放在门外。',links:['nine'],quick:[['myhome','打开民宿地址'],['hostmsg','给房东的韩文']]}
  ],
  out:[
   {name:'退房出门',loc:'12 月 31 日 · 10:00',signKo:'염창역 인근 숙소 · 체크아웃',pic:['stay',0],
    label:'带好护照和待退税商品',body:'按订单退房。待查验商品保留原包装，未开封、未使用，放在箱子最上方。两人分好各自的护照、退税单和小票，再核对 ZH634 当天的实际航站楼。',
    ko:'이 영수증은 이미 세금을 환급받은 건가요?',zh:'这张小票已经办理过退税了吗？',
    sub:'先分清三种单据',info:'结账时已即时退税的无需重复申请。市区提前退税的，按单据完成出境确认。机场办理的，准备退税单与商品。符合条件的商户单笔购物通常从 {15000} 起，单凭普通小票不保证能退。',links:['tax','duty'],quick:[['flight','回程机票']]},
   {name:'盐仓乘车',loc:'10:00 出门 · 盐仓站',signKo:'염창역 · 김포공항행 급행',pic:['y',2],
    label:'往金浦机场，急行三站',body:'从盐仓 염창 坐九号线急行 급행 往金浦机场 김포공항。经过加阳（가양）、麻谷渡口（마곡나루），下车转机场铁路（공항철도）。两人全程约 {9000} 至 {11000}。',
    ko:'김포공항역에 가는 급행 타는 곳이 어디예요?',zh:'去金浦机场的急行车在哪里坐？',
    sub:'坐普通车怎么办？',info:'往开花 개화 方向的普通车也会经过金浦机场，途中停站更多。看车内屏幕，下车找 공항철도（机场铁路）。两人从民宿到仁川机场计划留 70–90 分钟。',links:['nine','metro'],quick:[['atlas:y','盐仓站地图']]},
   {name:'转机场铁路',loc:'金浦机场站 · 不出站',signKo:'김포공항역 · 인천공항 방면',pic:['arex',1],
    label:'看仁川方向与终点站',body:'跟机场铁路（공항철도）标识，换普通列车（일반열차）。看终点为 인천공항2터미널（仁川机场 T2）的车，在 인천공항1터미널（T1）提前下车。以当天航司确认的航站楼为准。',
    ko:'이 열차가 인천공항 1터미널에 가나요?',zh:'这趟车到仁川机场第一航站楼吗？',
    sub:'别跟着金浦机场的出发大厅标识走',info:'金浦只是中转站。换乘时跟铁路标志，保留同一张交通卡。若车次只开往中途车站，等下一趟开往仁川机场的车。',links:['rail','train'],quick:[['atlas:gimpo','金浦站地图']]},
   {name:'值机与查验',loc:'约 11:10–11:30 · T1 三楼',signKo:'제1여객터미널 3층 · 체크인 카운터',pic:['incheon',4],
    label:'托运前，先说箱内有退税品',body:'按大屏找 ZH634 值机柜台（체크인 카운터）。要托运退税品，先请柜员贴好行李条并把箱子交回。带箱子、护照与退税单去出境大厅自助机，按提示完成查验再交运。',
    ko:'부칠 짐에 세금 환급을 받을 물건이 있어요. 세관 확인을 먼저 해야 하나요?',zh:'托运行李里有退税商品，需要先过海关查验吗？',
    sub:'被抽查、只随身携带或无需退税',info:'若机器要求查验，带护照、商品和退税单到海关柜台。确认后按指引把已贴条箱子交到指定传送带。退税物品只随身带时，可先正常托运其他行李，再处理随身商品退税。没有需查验或退税的物品，按正常流程值机托运。',links:['tax','depart'],quick:[['atlas:incheon','仁川 T1 地图']]},
   {name:'出境领款',loc:'安检与出境审查后',signKo:'출국심사 후 · 세금 환급',badges:['T1 · 3층','28번 탑승구','세금 환급'],
    label:'先核登机口，再领退税',body:'完成安检与出境审查。待领款的退税单，在 T1 三楼免税区 28 号登机口附近找退税机或窗口，按提示扫护照。退税完成后再安排午餐。',
    ko:'세금 환급을 받는 곳이 어디예요?',zh:'在哪里可以领取退税款？',
    sub:'登机口在 101–132 号怎么办？',info:'从 T1 乘摆渡列车去独立登机楼后无法原路返回，尽量先在 T1 领款。机场也列有登机楼三楼中央药店旁的自助机。时间紧先赶飞机，按退税单指引咨询其他方式。',links:['tax','depart'],quick:[['node:3:3','机场午餐']]},
   {name:'登机',loc:'14:55 起飞 · 当地时间',signKo:'선전행 · 탑승구',pic:['incheon',3],
    label:'以登机牌上的登机时间为准',body:'认准 ZH634 飞往深圳的登机口，随时看大屏有无变更。建议比登机时间提前 30–40 分钟抵达登机口。18:05 预计落地深圳，按北京时间。',
    ko:'선전행 ZH634편 탑승구가 바뀌었나요?',zh:'飞深圳的 ZH634 登机口变了吗？',
    sub:'找不到登机口',info:'拿登机牌向机场问讯台确认。若为 101–132 号登机口，跟登机楼（탑승동）摆渡列车（셔틀트레인）的指示走，另留乘车时间。',links:['depart'],quick:[['flight','回程机票']]}
  ]
 };
 return {href,steps}
})();
function air5Sources(list){
 return '<div class="a5sources">'+list.map(k=>{const [title,url]=air5Data.href[k];return link(url,title+' ↗','a5src')}).join('')+'</div>'
}
function air5Status(dir){
 const n=air5Data.steps[dir].length;
 if(!state.air5||typeof state.air5!=='object')state.air5={};
 if(!Array.isArray(state.air5[dir])||state.air5[dir].length!==n){
  const last=state.air5[dir];
  state.air5[dir]=Array.from({length:n},(_,i)=>last?.[i]===true)
 }
 return state.air5[dir]
}
function air5Say(zh,ko){
 return '<div class="a5say"><div><span>'+esc(zh)+'</span><div>'+btn('air5:read',ic('play',15),'a5icon','播放这句韩语')+btn('air5:copy',ic('copy',16),'a5icon','复制这句韩语')+'</div></div><strong lang="ko" id="a5phrase">'+esc(ko)+'</strong></div>'
}
function air5Route(dir,id){
 const inbound=dir==='in',title=inbound?'落地到民宿':'退房到登机',data=air5Data.steps[dir],status=air5Status(dir),total=data.length,checked=status.filter(Boolean).length,first=status.indexOf(false),base='air5:'+dir+':';
 const i=id==null?(first<0?'all':first):id==='all'?'all':+id;
 const meter='<div class="a5rail" aria-label="已完成 '+checked+' 步">'+data.map((x,j)=>btn(base+j,(status[j]?ic('check',14):j+1),'a5dot '+(status[j]?'a5done ':'')+(j===i?'a5on':''),'第 '+(j+1)+' 步 '+x.name+(status[j]?' 已完成':''))).join('')+'</div>';
 if(i==='all'||!data[i]){
  const top=inbound?'12 月 28 日 · ZH633 · 13:55 抵达':'12 月 31 日 · ZH634 · 14:55 起飞';
  const end=inbound?'已到盐仓，放下行李再逛。':'准备登机，记得带齐随身物品。';
  modal(title+' · 概览','<section class="a5"><div class="a5bar"><b>'+top+'</b><span>'+checked+' / '+total+'</span></div>'+
   (first<0?'<p class="a5end">'+end+'</p>':'')+
   '<div class="a5index">'+data.map((x,j)=>'<div>'+btn('air5:tick:'+dir+':'+j,status[j]?ic('check',18):String(j+1),'a5dot'+(status[j]?' a5done':''),(status[j]?'取消完成':'完成')+x.name)+btn(base+j,'<span><b>'+x.name+'</b><small>'+x.loc+'</small>'+koLine7(x.signKo)+'</span>'+ic('arrow',17),'a5row')+'</div>').join('')+'</div><small>点圆圈勾选或撤销，点标题看步骤。'+(saved?'记录保存在本机。':'此浏览器暂时无法保存进度。')+'</small>'+
   '<div class="a5endbar">'+btn('air5:help','求助','btn')+btn(first<0?'day:'+(inbound?0:3):base+first,first<0?'返回当天行程':'继续 · '+data[first].name,'btn a5main')+'</div></section>');
  return
 }
 const x=data[i],last=i===total-1,go=base+(last?'all':i+1);
 let visual='';
 if(x.sign&&typeof signImage==='function'){
  const s=signImage(x.sign);
  if(s)visual='<div class="a5sign">'+s+'</div>'
 }
 if(!visual&&x.pic){
  let [key,pos]=x.pic;
  visual=btn('gallery:'+key+':'+pos,shot(key,pos)+'<span>'+ic('camera',14)+' '+esc(pictures[key][pos].title)+'</span>','a5visual','放大查看'+pictures[key][pos].title)
 }
 if(!visual&&x.badges)visual='<div class="a5badges">'+x.badges.map(esc).join('<i>→</i>')+'</div>';
 const jump=x.quick?'<div class="a5quick">'+x.quick.map(([q,t])=>btn(q,t,'btn')).join('')+'</div>':'';
 const head='<div class="a5bar">'+btn(base+'all','全部步骤','a5text')+'<b>'+(i+1)+' / '+total+'　'+x.name+'</b>'+btn('air5:help','求助','a5text')+'</div>'+meter;
 const control='<div class="a5endbar">'+btn(i?base+(i-1):base+'all',i?'上一步':'概览','btn')+btn('air5:next:'+dir+':'+i,last?'完成并查看进度':status[i]?'下一步':'完成并继续','btn a5main')+btn(go,last?'跳过':'略过','btn')+'</div>';
 modal(title,'<section class="a5">'+head+'<div class="a5lead"><small>'+x.loc+'</small>'+koLine7(x.signKo)+'<h3>'+x.label+'</h3></div><p class="a5copy">'+rich(x.body)+'</p>'+visual+jump+air5Say(x.zh,x.ko)+
  '<details><summary>'+x.sub+'</summary><p class="a5copy">'+rich(x.info)+'</p>'+air5Sources(x.links)+'</details>'+control+'</section>')
}
function air5Help(){
 const calls=[['112','报警','遇险或被盗'],['119','救护与消防','急救、火警'],['1330','旅游咨询','中文翻译'],['1577-2600','仁川机场','综合问讯'],['032-741-3110','T1 失物中心','地下一层西侧'],['+86-10-12308','中国公民领保','人在韩国时拨打']];
 modal('紧急求助 · 韩国境内','<section class="a5"><div class="a5phones">'+calls.map(([n,t,s])=>'<a href="tel:'+n.replace(/-/g,'')+'" aria-label="拨打'+t+n+'"><strong>'+t+'</strong><b>'+n+'</b><small>'+s+'</small></a>').join('')+'</div><p class="a5copy">号码需可拨打电话。只有上网卡或无信号时，向站务员、机场问讯台或身边人求助，出示最近的站名、出口编号或门牌。遇险先拨 112 或 119。</p>'+
  '<div class="a5urgent"><b>请帮我报警</b><span lang="ko">112에 신고해 주세요.</span><b>请帮我叫救护车</b><span lang="ko">119에 구급차를 불러 주세요.</span></div>'+
  air5Say('和朋友走散了，请帮我找问讯台。','일행을 잃어버렸어요. 안내데스크로 가는 길을 알려 주세요.')+
  '<details open><summary>手机没网或两人走散</summary><p class="a5copy">出发前两人各自截图民宿门牌、航班与本页。约好在仁川 T1 一楼公共区 2 号门（제1여객터미널 1층 2번 출입구）内侧碰面。尚未通关就找工作人员，别逆行。市内走散就到事先约好的同一出口或同一门店等候。需要联网时请问讯台确认官方网络名称。</p></details>'+
  '<div class="a5quick">'+btn('myhome','给司机看地址')+btn('air5:in:1','行李没到')+'</div>'+air5Sources(['hotline','lost','protect'])+'</section>')
}
function airportAction(cmd){
 if(!cmd.startsWith('air5:'))return false;
 const [,op,p,j]=cmd.split(':');
 if(op==='help')air5Help();
 else if(op==='card')air5Route('in',2);
 else if(op==='in'||op==='out')air5Route(op,p);
 else if(op==='tick'||op==='next'){
  if(!['in','out'].includes(p)||!air5Data.steps[p][+j])return true;
  const list=air5Status(p);
  list[+j]=op==='tick'?!list[+j]:true;save();
  air5Route(p,op==='tick'||+j+1>=list.length?'all':+j+1)
 }else if(op==='copy'||op==='read'){
  const s=$('#a5phrase')?.textContent;
  if(s)op==='copy'?copy(s):speak(s)
 }
 return true
}
