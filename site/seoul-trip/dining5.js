"use strict";
// Each alternative has its own location, sources and order. Only use matching photos.
const diningInfo=(()=>{
 const src={
 "szdir": "https://www.szairport.com/szairport/msmk/Dining.shtml",
 "szstart": "https://www.szairport.com/szairport/kftp/202408/57148e9980ca4e4587d2b314b28c7d10.shtml",
 "szend": "https://www.szairport.com/szairport/zcys/202409/e3552a10554b441ba10e7655c1a59974.shtml",
 "sznoodle": "https://www.szairport.com/szairport/zcys/202407/2036ad56db574445b19a83693116f3f5.shtml",
 "szgtc": "https://www.szairport.com/szairport/zcys/202507/838e40a747d344c69c0465b2e75a2458.shtml",
 "icu": "https://www.airport.kr/ap_ko/1004/subview.do?srchTerminalId=P01",
 "icfood": "https://www.airport.kr/ap_ko/1006/subview.do?enc=Zm5jdDF8QEB8JTJGZmFjaWxpdHlJbmZvJTJGYXBfa28lMkYyMyUyRmxpc3QuZG8lM0ZzcmNoVGVybWluYWxJZCUzRFAwMSUyNnNyY2hDb2x1bW4lM0R1c2VyJTI2c3JjaExjbGFzJTNEMyUyNnNyY2hNbHNmYyUzRDMyJTI2c3JjaFNjbGFzJTNEJTI2c3JjaFdyZCUzRCUyNg%3D%3D",
 "icmeal": "https://business.airport.kr/ap_ch/1729/subview.do",
 "iclate": "https://www.airport.kr/ap_ko/1006/subview.do?enc=Zm5jdDF8QEB8JTJGZmFjaWxpdHlJbmZvJTJGYXBfa28lMkYyMyUyRmxpc3QuZG8lM0ZzcmNoVGVybWluYWxJZCUzRFAwMSUyNnNyY2hDb2x1bW4lM0R1c2VyJTI2c3JjaExjbGFzJTNEMyUyNnNyY2hNbHNmYyUzRCUyNnNyY2hTY2xhcyUzRCUyNnNyY2hOdGNkMjRBdCUzRFklMjZzcmNoV3JkJTNEJTI2",
 "icprice": "https://eatrank.co.kr/%EB%A7%A4%EC%9E%A5/%ED%99%A9%EC%83%9D%EA%B0%80%EC%B9%BC%EA%B5%AD%EC%88%98-%EC%9D%B8%EC%B2%9C%EA%B3%B5%ED%95%AD%EC%A0%9C1%ED%84%B0%EB%AF%B8%EB%84%90%EC%A0%90",
 "ickmenu": "https://www.siksinhot.com/P/2009232",
 "pork": "https://eatrank.co.kr/%EB%A7%A4%EC%9E%A5/%EB%88%84%EB%A6%AC%EB%A7%88%EC%9D%84%EA%B0%90%EC%9E%90%ED%83%95-%ED%99%8D%EB%8C%80%EC%A7%81%EC%98%81%EC%A0%90",
 "gb": "https://eatrank.co.kr/%EB%A7%A4%EC%9E%A5/%EA%B5%AD%EB%B3%B4%EA%B0%90-%ED%99%8D%EB%8C%80%EB%B3%B8%EC%A0%90",
 "il": "https://www.diningcode.com/profile.php?rid=LdPCh54duQ9K",
 "bean": "https://www.diningcode.com/profile.php?rid=dvA4pNUcudQE",
 "rice": "https://www.diningcode.com/profile.php?rid=NbE7tUbdBYcC",
 "roll": "https://www.diningcode.com/profile.php?rid=nM4kBDR3nROf",
 "rbrand": "https://gimgane.co.kr/m/board/index.php?board=map_01&idx=282&page=28&search=&select=&type=view",
 "cel": "https://bizw.kr/new-open/333040",
 "hy": "https://www.ehyundai.com/newPortal/DP/FG/FG000000_V.do?branchCd=B00140000&floorIdx=B1",
 "hymeal": "https://ehyundai.com/newPortal/DP/DN/DN000000_V.do?branchCd=B00140000",
 "hyfood": "https://thehyundaiseoul.ehyundai.com/store/restaurants",
 "hycoffee": "https://www.ehyundai.com/newPortal/DP/DN/DN000000_V.do?branchCd=B00140000&diningGubn=null&n=2",
 "hycake": "https://ehyundai.com/newPortal/DP/DN/DN000000_V.do?branchCd=B00140000&diningGubn=B0670100",
 "blue": "https://ehyundai.com/newPortal/DP/DN/DN000000_V.do?branchCd=B00140000",
 "beef": "https://eatrank.co.kr/%EB%A7%A4%EC%9E%A5/%ED%95%9C%EC%9A%B0%EA%B3%B1%EC%B0%BD-%EC%9D%B4%ED%83%9C%EC%9B%90%EB%8F%99",
 "bbq": "https://www.diningcode.com/profile.php?rid=0vWvMcf9JJT8",
 "duo": "https://eatrank.co.kr/%EB%A7%A4%EC%9E%A5/%EB%8B%A8%EA%B3%A8%EC%A7%91",
 "ch": "https://www.tabling.co.kr/place/677cc51e66de5f0698727012",
 "por": "https://www.daangn.com/kr/local-profile/%EB%B3%B8%EC%A3%BD-%EB%B9%84%EB%B9%94%EB%B0%A5-%EB%91%94%EC%B4%8C%EB%8F%99%EC%97%AD%ED%8F%AC%EB%A0%88%EC%98%A8%EC%A0%90-rpaptgnqtwd9/",
 "gd": "https://www.diningcode.com/profile.php?rid=dMNexEuoqLet",
 "hd": "https://www.diningcode.com/profile.php?rid=9lwf9zBG1U4K"
};
 const venue={
 // Title, Korean name, wayfinding, hours, total (KRW; negative = RMB), order, Korean order, source, additional info.
 szbreak:['肠粉和豆浆','', '深圳宝安 T3 · 先值机托运','在国际出发沿途按现场餐牌选店',-40,'两份肠粉配豆浆。找不到就换下方备选，先确认国际出发安检和登机时间。','','szdir',{est:1}],
 szN:['三两粉','', '深圳宝安 T3 五楼餐饮区西侧','05:30–22:00',-70,'还没过安检、时间足够才去。两碗湖南米粉，先问最早能出餐的口味。','','sznoodle',{est:1}],
 szS:['星巴克 · 国际出发','', 'T3 三楼国际出发西翼廊 · 3L-02-01A','06:30–22:30',-80,'进入国际候机区后若恰好经过，挑两件现成烘焙和两杯饮料，不跨候机区找店。','','szstart',{est:1}],
 snack:['机上餐或落地买饭卷','인천공항 제1터미널 CU','仁川 T1 一楼 · B 或 E 到达厅附近','便利店全天 · 机上供餐待确认',16000,'如果机上已经吃过就跳过。出海关后可在 CU 买两卷饭卷、两瓶饮料，在上车前吃完。','김밥은 어디에 있나요?','icu',{est:1,ask:'饭卷在哪里？',key:'incheon'}],
 icK:['韩食美馆','한식미관 인천공항T1점','仁川 T1 一楼 · 公共区中央','全天营业，03:00–04:00 休息',34000,'想吃热饭可选石锅拌饭、嫩豆腐汤各一份。请同行人看行李，再去点餐。','돌솥비빔밥 하나랑 순두부찌개 하나 주세요.','icfood',{est:1,extra:'ickmenu',key:'incheon'}],
 icF:['机场美食广场','푸드가든 인천공항 제1터미널','仁川 T1 一楼 · 公共区 12 号门附近','全天开放 · 档口营业各异',34000,'在这一侧出关就近找韩餐档，问哪种饭出餐最快，两人各点一份。','지금 가장 빨리 나오는 식사 메뉴가 뭐예요?','icfood',{est:1,ask:'现在什么餐出得最快？',key:'incheon'}],
 pork:['原味土豆猪骨汤锅','누리마을감자탕 홍대직영점','弘大 · 一楼，有候位区','每日 24 小时 · 可预约',34000,'小锅两人分，炒饭另付。聚合页 10 月记录 4.81 分、1,159 条访客评价，排队长度仍要到店问。','누리감자탕 작은 걸로 하나 주세요.','pork',{key:'pork',tel:'0507-1486-4568'}],
 gb:['国宝甘 · 猪骨解酒汤','국보감 홍대본점','弘大 · 卧牛山路 21 街 21 号一楼','周一 11:00–次日 01:00',24000,'各点一碗带骨猪肉汤，省去煮整锅的时间。聚合页 10 月记录 4.84 分、615 条访客评价。','뼈다귀해장국 두 그릇 주세요.','gb',{addr:'서울 마포구 와우산로21길 21 1층',tel:'0507-1307-5351'}],
 il:['一味家 · 清汤猪骨锅','원조감자탕일미집 홍대점','东桥路 19 街 4 号一楼 · 另走一段','10:30–22:00 · 末单请先问',23000,'想继续吃锅就点小份。口味偏清，点评样本少。若已接近关门，直接选国宝甘。','감자탕 소 자 하나 주세요.','il',{addr:'서울 마포구 동교로19길 4 1층',tel:'0507-1367-3429'}],
 bean:['豆芽汤饭 · 盐仓站','콩부자 염창역점','盐仓站 4 号口附近 · 机场大路 616 号','资料标注 24 小时',14000,'原味配泡菜各一碗，行程另留少量余量。偏日常的平价早餐，公开评价样本较少。','콩나물국밥 하나랑 김치콩나물국밥 하나 주세요.','bean',{key:'bean'}],
 roll:['金家 · 紫菜包饭','김가네 염창점','盐仓站 2 号口附近 · 机场大路 635 号','周二至周四通常 07:30–21:00，15:00–16:00 休息，20:40 末单',10000,'原味、金枪鱼各一卷。品牌页列明可打包、可刷卡。赶时间就带走，早到先看门牌。','김가네김밥 하나랑 참치김밥 하나 주세요.','roll',{key:'roll',extra:'rbrand',est:1,tel:'02-2658-6339'}],
 rice:['宝承会馆 · 猪肉汤饭','보승회관 염창역점','机场大路 641 号一楼','周二至周四通常全天',22000,'白切肉汤饭、米肠汤饭各一碗，原味即可。公开评分样本少，更适合就近早饭或晚归。','수육국밥 하나랑 순대국밥 하나 주세요.','rice',{key:'rice',tel:'02-6956-0080'}],
 celery:['水芹牛肉汤','능동미나리 더현대서울점','汝矣岛现代百货 · 地下一层','周二 10:30–20:00，随百货休店',33000,'一碗水芹牛肉汤配一份紫苏油面，两人分享。楼层表可查到店名，末单及等候时间到店看。','미나리곰탕 하나랑 들기름순면 하나 주세요.','hy',{key:'celery',extra:'cel',tel:'02-3277-0704',est:1}],
 gongSoup:['公汤 · 猪肉清汤','공탕 더현대서울점','汝矣岛现代百货 · 同层','10:30–20:00 · 工作日 19:20 末单',26000,'每人点一碗基础款猪肉汤，汤底清亮。若偏好不辣口味可先看这家。','기본 돼지공탕 두 그릇 주세요.','hymeal',{addr:'서울 영등포구 여의대로 108 지하1층',tel:'02-3277-0764'}],
 daedo:['大都 · 萝卜泡菜炒饭','대도깍밥 더현대서울점','汝矣岛现代百货 · 同层','10:30–20:00 · 19:30 末单',25800,'招牌萝卜泡菜炒饭和加肉版各点一份。喜欢锅底微焦、酸辣口感时选这家。','깍밥 하나랑 고깍밥 하나 주세요.','hymeal',{addr:'서울 영등포구 여의대로 108 지하1층',tel:'02-3277-0707'}],
 coffee:['骆驼咖啡和黄油可颂','카멜커피 더현대서울점','汝矣岛现代百货 · 地下一层两家店','两家常规营业 10:30–20:00',17900,'骆驼咖啡买两杯奶油咖啡。泰迪黄油屋另买一个原味可颂分着吃。','카멜커피 두 잔 주세요.','hycoffee',{key:'coffee',tel:'02-3277-0758',second:['泰迪黄油屋 · 点可颂','버터 크루아상 하나 주세요.','테디뵈르하우스 더현대서울점']}],
 pie:['里士满 · 栗子派','리치몬드 과자점 더현대서울점','汝矣岛现代百货 · 地下一层','10:30–20:00',7800,'两只栗子派，酥皮包裹整颗栗子和杏仁馅。只买甜点，不想排咖啡时选。','밤파이 두 개 주세요.','hycake',{addr:'서울 영등포구 여의대로 108 지하1층',tel:'02-3277-0798'}],
 blue:['蓝瓶咖啡','블루보틀 여의도 카페','汝矣岛现代百货 · 五楼','工作日 10:30–21:00',12800,'还在五楼时点两杯拿铁。确认有座位再下单，逛到地下后不必特意上楼。','따뜻한 라떼 두 잔 주세요.','blue',{addr:'서울 영등포구 여의대로 108 5층'}],
 beef:['梨泰院 · 韩牛牛小肠','한우곱창','梨泰院站 3 号口方向 · 普光路 60 街 14 号','周二 16:00–次日 01:00 · 可预约',53000,'牛小肠两份，最后加一份炒饭。聚合页 10 月记录 4.52 分、108 条访客评价，可请店员代烤。','곱창 이 인분 주세요. 나중에 볶음밥 하나도 부탁드려요.','beef',{key:'beef',tel:'02-6084-7962'}],
 bbq:['普光亭 · 烤五花肉','보광정 이태원점','梨泰院站 3 号口附近 · 普光路 118 号一楼','工作日 16:00–24:00 · 23:00 末单',49000,'五花肉两份，另加一份铁板炒饭。评论提到桌上平板可点单，平台评分人数少。','좋은 삼겹살 이 인분이랑 숯불철판볶음밥 하나 주세요.','bbq',{addr:'서울 용산구 보광로 118 1층',tel:'0507-1466-9272'}],
 duo:['常客家 · 烤牛胸肉','단골집','梨泰院站 4 号口方向 · 普光路 59 街 14-1 号二楼','周二 17:00–24:00 · 可预约',46000,'烤牛胸肉加一盘炒年糕。聚合页 10 月收录逾三千条访客评价。店在二楼，怕爬楼先问电梯。','차돌구이 하나랑 쟁반떡볶이 하나 주세요.','duo',{addr:'서울 용산구 보광로59길 14-1 2층',tel:'0507-1445-3413'}],
 chicken:['鲸鱼 · 参鸡汤','고래삼계탕전문 성내본점','遁村洞站 3 号口方向 · 良才大路 87 街 12 号','10:00–22:00 · 可预约',39000,'原味和紫苏籽各一份。评论提到汤浓、蒜香明显。若吃不完，可以先问有没有半只。','삼계탕 하나랑 들깨삼계탕 하나 주세요.','ch',{key:'chicken'}],
 porridge:['本粥 · 鲍鱼粥与南瓜粥','본죽&비빔밥 둔촌동역포레온점','遁村洞站 2 号口连通商场 · 找 B165 号','参考 09:00–20:30 · 14:30–15:00 休息',23600,'先问能否下单，晚归建议询问打包。点评数量有限，结束时间不确定时不用特意等候。','전복죽 하나랑 단호박죽 하나 주세요.','por',{key:'porridge',est:1}],
 gd:['东南家 · 清炖牛肉汤','동남집 올림픽파크포레온점','诊所同栋 · 地下一层 B170 号','10:00–21:00 · 15:00–16:00 休息',22000,'两碗牛胸肉清汤，可配饭和面。午餐和晚餐都适合，晚于 20:30 先问末单。','양지곰탕 두 그릇 주세요.','gd',{addr:'서울 강동구 양재대로 1360 지하1층 B170호',tel:'070-4348-5386'}],
 hd:['海多佐 · 猪肉盖饭','하이도조 둔촌포레온점','诊所同栋 · 地下一层 B133 号','11:00–22:00 · 21:30 末单',13800,'自助机选两份基础猪肉盖饭。优点是价低、关得晚，米饭口感评价不一。','기본 부타동 두 개 주세요.','hd',{addr:'서울 강동구 양재대로 1360 지하1층 B133호'}],
 airportFood:['仁川 · 韩餐馆','나드리회관 인천공항 제1터미널','仁川 T1 过安检后 · 30 号登机口附近四楼','06:00–22:00 · 21:30 末单',33000,'石锅拌饭、嫩豆腐汤配烤牛肉各一份。先确认登机口位置，若距离远就换同方向档口。','돌솥비빔밥 하나랑 순두부찌개와 불고기 세트 하나 주세요.','icmeal',{key:'airportFood',tel:'032-743-8551',est:1}],
 icN:['黄生家 · 牛骨刀切面','황생가칼국수 인천공항제1터미널점','仁川 T1 过安检后 · 31 号登机口附近三楼','06:00–22:30 · 22:00 末单',24000,'每人一碗牛骨汤刀切面，只在登机口顺路时选。','전통사골칼국수 두 그릇 주세요.','icfood',{key:'incheon',extra:'icprice',tel:'0507-1462-1385'}],
 icB:['多乐之日 · 面包带走','뚜레쥬르 인천공항 제1터미널 30번 게이트','仁川 T1 过安检后 · 30 号登机口附近三楼','全天营业',18000,'拿现成面包和饮料，在登机口附近吃完。若要乘接驳列车，先确认赶得上。','포장해 주세요.','iclate',{key:'incheon',tel:'032-743-8024',ask:'请帮我打包。',est:1}],
 wonton:['鲜虾云吞面','', '深圳 · 按回家路线选店','落地取完行李后再吃',-60,'两碗鲜虾云吞面，沿途选店。机场内想快吃，按下方位置看哪家顺路。','','szdir',{est:1}],
 szZ:['卓翼小厨','', '深圳宝安 T3 一楼国际到达 · 1H-02-01','06:00–22:00',-80,'出国际到达口后顺路看当日餐牌，挑两份热食，不用为找指定面馆绕路。','','szend',{est:1}],
 szG:['吉利粿铺','', '机场交通运营中心二层 · GTC-213B','06:00–次日 02:00',-80,'经交通中心离开时可吃潮汕番薯粥、卤味，先按两人份问清价格。','','szgtc',{est:1}]
 };
 const plans={
 szbreak:['先值机，过关优先。若国际出发要排长队，直接在候机区解决。','szN','安检前热食','szS','国际候机区'],
 snack:['先看机上供餐。若在抵达大厅坐下用餐，算到民宿的时间时请填吃完准备离开的时刻。','icK','想吃热饭','icF','靠近 12 号门'],
 pork:['大创到餐厅另留步行时间。等位超过 20 分钟，想快吃选国宝甘，还想吃锅看一味家。','gb','一人一碗','il','换家吃锅'],
 bean:['09:40 计划乘车去汝矣岛，若 09:10 仍未入座，建议改买可带走的饭卷。','roll','赶时间','rice','想吃肉'],
 celery:['百货午间人多，等位超过 20 分钟就看看同层空位。下午留出时间逛 RR。','gongSoup','不想吃辣','daedo','想吃炒饭'],
 coffee:['15:50 还要试鞋。咖啡和面包分开排队，等得久只买一样就好。','pie','打包甜点','blue','正好在五楼'],
 beef:['从 RR 步行约 15–25 分钟。想吃牛小肠先问能否预约，等位太久可就近换烤肉。','bbq','同侧烤肉','duo','换站口'],
 roll:['简单吃一点，午餐留给参鸡汤。11:40 准备出发去遁村洞。','bean','热汤早餐','rice','想吃米肠'],
 chicken:['计划 14:40 到诊所登记，建议 14:20 前离店。若等位超过 15 分钟，回诊所楼下吃。','gd','诊所楼下','porridge','想吃粥'],
 porridge:['先按诊所提示安排进食。接近闭店先问还能否点单，太晚可回盐仓看宝承会馆。','gd','同层牛肉汤','hd','晚点结束'],
 rice:['10:00 计划带箱出发。若 09:00 还没坐下，换成饭卷打包，先回去取行李。','roll','方便打包','bean','热汤早餐'],
 airportFood:['先查验、托运、安检并确认登机口。若登机口不在 30 号附近，不必折返找这几家。','icN','31 号口','icB','30 号口'],
 wonton:['18:05 是计划落地时间，按实际提取行李时间再决定去哪里吃。','szZ','到达口','szG','交通中心']
 };
 const phrases=[['两人等多久？','두 명인데 얼마나 기다려야 하나요?'],['还能点单吗？','지금 주문할 수 있나요?'],['请打包','포장해 주세요.'],['能刷卡吗？','카드로 결제할 수 있나요?'],['洗手间在哪？','화장실이 어디예요?'],['有电梯吗？','엘리베이터가 있나요?']];
 return {venue,plans,src,phrases}
})();
function mealOptions(d,i){return mealOptionsForPhoto(shotRoute[d]?.[i])}
function mealOptionsForPhoto(k){return diningInfo.plans[k]?btn('din:'+k,'两家备选','btn din-more'):''}
function diningAction(cmd){
 const [op,k,n]=cmd.split(':');
 if(op==='dinask'&&diningInfo.phrases[k]){talk(...diningInfo.phrases[k]);return true}
 if(op==='dinorder'&&diningInfo.venue[k]){
 const x=diningInfo.venue[k],a=x[8];if(n==='2'&&a.second)talk(a.second[0],a.second[1]);else talk(a.ask||x[0],x[6]);return true
 }
 if(op!=='din'||!diningInfo.plans[k])return false;
 const [tip,v1,t1,v2,t2]=diningInfo.plans[k],all=[k,v1,v2],sel=Number(n)||0,id=all[sel]||k,
 [title,ko,loc,when,total,order,say,sKey,o]=diningInfo.venue[id], code=o.key,addr=o.addr||stops[code]?.[4]||'',cn=total<0,
 photo=mealNames[id]?id:null,airport=code==='incheon'||code==='airportFood';
 const dish=dishNames7[id], menu=(title.endsWith(dish.zh)?'':esc(dish.zh));
 const menuPair='<div class="din-words">'+(menu?'<span>'+menu+'</span>':'')+'<b>'+(dish.translated?'韩译 · ':'')+'<span lang="ko">'+esc(dish.ko)+'</span></b></div>';
 const srcBtn=(name,text)=>link(diningInfo.src[name],text,'din-src');
 const addrBtns=ko?actions((code?markAt(code,airport?'机场地图':'店铺地图'):link('https://map.naver.com/p/search/'+encodeURIComponent(ko+(id==='duo'?' 이태원':'')),'门店地图','btn mapbtn'))+btn('copy:'+ko,'复制店名')+(addr?btn('copy:'+addr,'复制地址'):'')+(o.tel?'<a class="btn" href="tel:'+o.tel.replace(/[^0-9]/g,'')+'">致电门店</a>':'')):'';
 modal(places[k][0]+' · 怎么选','<div class="din-root"><p class="din-hint">'+esc(tip)+'</p><div class="din-selector">'+all.map((p,i)=>btn('din:'+k+':'+i,'<small>'+['原计划',t1,t2][i]+'</small><b>'+esc(diningInfo.venue[p][0].split(' · ')[0])+'</b>','din-pick'+(id===p?' din-chosen':''),['原计划','备选一','备选二'][i]+' '+diningInfo.venue[p][0])).join('')+'</div>'+
 '<article class="din-card"><h3>'+esc(title)+'</h3>'+(ko?koLine7(ko):'')+'<p>'+esc(loc)+'</p><div class="din-clock">'+ic('clock',16)+'<span>'+esc(when)+'</span></div><div class="din-bill"><small>两人'+(o.est?'预算':'参考')+'</small>'+(cn?yuan(-total):pair(total))+'</div><p>'+esc(order)+'</p>'+menuPair+
 (ko?actions(btn('dinorder:'+id,o.ask?'韩语询问':'韩语点餐','btn accent')+btn('copy:'+dish.ko,'复制菜名')+btn('dinask:0','问等位')+btn('dinask:1','问末单')):'')+
 (o.second?'<div class="din-words"><span>另到泰迪黄油屋买可颂</span><b lang="ko">'+esc(o.second[2])+'</b>'+actions(btn('dinorder:'+id+':2','点可颂')+btn('copy:'+o.second[2],'复制第二家店名'))+'</div>':'')+
 (ko?(addr?'<small lang="ko">'+esc(addr)+'</small>':'')+addrBtns:'')+
 (photo?'<div class="din-photo">'+strip(photo,0,true)+'</div>':'')+
 '<div class="din-links">'+srcBtn(sKey,cn?'机场官方指引':id==='celery'?'百货楼层表':'查门店资料')+(o.extra?srcBtn(o.extra,'补充资料'):'')+'</div></article>'+
 (ko?'<div class="din-more-words">'+actions(diningInfo.phrases.map(([a],j)=>j<2?'':btn('dinask:'+j,a)).join(''))+'</div>':'')+
 '<small>点上方选项可切换，对比不改原行程。参考常规营业时间，年末临休、末单、席位及价格以当天门店为准。预算是预留金额。'+(airport?'机场地图仅定位到航站楼，楼层请按指示牌走。':'')+'</small></div>');
 return true
}

