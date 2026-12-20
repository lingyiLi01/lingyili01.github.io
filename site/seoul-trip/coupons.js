const coupons = [
  {
    id:'oy', brand:'欧利芙洋', title:'关注官方账号，人工结账享九五折', tag:'弘大彩妆店', date:'12 月 28 日使用前复核名单',
    steps:[
      '打开活动页，在首尔名单中找到弘大彩妆店。英文店名为 OLIVE YOUNG Color Ground Hongdae。',
      '通过活动页关注任一指定官方账号，例如 Instagram 的 @oliveyoung_global。',
      '单笔满{100000}，付款前在人工收银台出示已关注画面。打九五折，最高减{20000}。'
    ],
    note:'每人限一次，多账号不能重复领。自助机不适用，不能叠加其他优惠券。与银联立减能否同用需先问收银员。',
    links:[['官方规则与门店','https://global.oliveyoung.com/event/detail?eventNo=EV250400330'],['官方账号','https://www.instagram.com/oliveyoung_global/']]
  },
  {
    id:'up', brand:'银联 × 欧利芙洋', title:'先报名，指定门店九折', tag:'限额立减', date:'2026年11月20日 至 2027年1月5日',
    steps:[
      '用韩国境外发行、卡号以62开头的银联卡，在银联官方页报名，确认已开通境外支付。',
      '先查137家参与门店，按弘益路20号核对分店。彩妆店是否参加尚未确认，别只看“弘大”二字。',
      '向收银员确认参与品牌后，用报名卡刷卡或手机闪付，走银联通道。立减10%，最高减{5000}。',
      '小票可能显示原价，查看发卡行实际扣款。中国大陆发行的卡也可在云闪付的卡管理里查交易记录。'
    ],
    note:'活动期每人每卡限一次，名额用完即止。部分品牌除外，不能叠加其他银联活动。消费{50000}就达到减免上限。',
    links:[['银联报名','https://marketing.unionpayintl.com/offer-promote/?language=zh&insCode=299990156#/offer?offerNo=261105113117'],['门店表格','https://www.kdocs.cn/l/crSwxKiK6jQX'],['门店地图','https://naver.me/x8kTfG3A'],['银联规则','https://m.unionpayintl.com/cardholderServ/serviceCenter/merchant/1243516533129?type=1']]
  },
  {
    id:'stay', brand:'盐仓民宿 · Wehome', title:'订房前比价，住宿费九折', tag:'仅限Wehome', date:'预订优惠至2026年12月31日',
    steps:[
      '在 Wehome 打开盐仓同名房源，核对照片、房东、12月28日至31日两人三晚的房态和取消政策。',
      '登录官方活动页领券，或在 Wehome 付款页直接输入 VK2026。',
      '核对含费总价。每人限用一次，每单最高省{50000}。如住宿费为{360000}，九折可省{36000}。'
    ],
    note:'房源需房东确认，示例不是实时房价。与平日连住优惠取较高者。爱彼迎订单不能补用这张券，已订好无需先取消。',
    links:[['领取住宿券','https://www.wehome.me/zh/vk'],['核对同名房源','https://www.wehome.me/zh/rooms/2033113'],['旅游发展局说明','https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=607&vcontsId=1589640']],
    code:'VK2026'
  },
  {
    id:'h', brand:'汝矣岛现代百货', title:'六楼领取双会员礼包', tag:'购物前先领', date:'领取至2026年12月31日',
    steps:[
      '两人各自注册韩国旅游发展局会员和现代百货国际会员。用邮箱验证，护照资料只在官方网站按提示提交。',
      '到六楼外国顾客服务台，出示两个已登录的会员页面，说明要领旅游发展局联名礼遇。',
      '每人活动期可领一包四片面膜，每月另有两张饮品券、三张九五折券。请柜员指出饮品兑换点。',
      '购物券门槛约{100000}。先确认本店、品牌、特价商品是否适用及能否叠加，付款前出示券。'
    ],
    note:'这里是官方领取点。部分常规会员券排除汝矣岛店，联名券以当日券面为准。别为凑单多买，也别默认饮品券能换指定咖啡。',
    links:[['旅游发展局注册','https://chinese.visitkorea.or.kr/svc/login/signin.do'],['现代百货注册','https://www.h-point.co.kr/cu/join/startGlob.nhd?globLang=CN'],['官方活动页','https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=1590106']]
  },
  {
    id:'tree', brand:'汝矣岛现代百货', title:'圣诞村候位与贵宾厅礼遇', tag:'量力参加', date:'两项均至2026年12月31日',
    steps:[
      '五楼圣诞村每天10时30分至19时30分每小时一场。可在现代百货官方应用 THE HYUNDAI Hi 查余位，或在二至四楼扫码候位。',
      '外国游客也可找专用登记处。排队久就看外景，不耽误试衣。',
      '另有贵宾厅礼遇。当天本店消费自然满{1000000}后，可合并不同品牌小票，在六楼服务台出示小票、旅游发展局会员页及下方活动专栏。',
      '每人可领一张贵宾厅入场券，含领券人最多三人，入场限20至45岁。周二最后点单19时30分。'
    ],
    note:'贵宾厅消费门槛与圣诞村分开计算。圣诞村不用凑购物金额，贵宾厅也不值得为它追加消费。',
    links:[['出示官方活动专栏','https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=219&vcontsId=1595994'],['旅游发展局登录','https://chinese.visitkorea.or.kr/svc/login/signin.do']]
  },
  {
    id:'mu', brand:'MUSINSA 美妆', title:'先亮会员码，积分留给网购', tag:'线上积分', date:'国际版会员规则 · 到店复核',
    steps:[
      '打开品牌国际版应用，登录后在“我的账户”找到会员条形码。',
      '结账前先问弘大美妆店是否支持国际会员积分。确认后出示条形码，付款后不能补登。',
      '适用消费按20%计入积分，上限为一万积分。在“我的积分”查看线下购买记录。'
    ],
    note:'积分有效期三个月，仅限国际版线上购物，退货会撤销对应积分。不能从这次到店预算里直接减掉20%。',
    links:[['官方积分说明','https://help-global.musinsa.com/hc/en-us/articles/50628768585369-What-is-the-barcode-in-My-Account'],['国际版商城','https://global.musinsa.com/']]
  },
  {
    id:'rr', brand:'汉南洞 RR 旗舰店', title:'试穿前，先比官网与店内价格', tag:'网价参考', date:'12月20日查价 · 门店折扣未确认',
    steps:[
      '黑色基础长袖原价{68000}，官网查到活动价{51000}。',
      '黑色短款标志长袖原价{72000}，官网查到活动价{61200}。',
      '打开下方对应商品图，核对款号、颜色与尺码，试穿后询问汉南旗舰店当日售价和能否退税。'
    ],
    note:'官网折扣可能提前结束，尚未查到汉南旗舰店同价承诺。按原价做预算，现场核价后再决定。',
    links:[['基础长袖','https://www.restandrecreation.com/product/detail.html?cate_no=147&display_group=1&product_no=2350'],['短款长袖','https://restandrecreation.com/product/detail.html?cate_no=176&display_group=1&product_no=2346'],['官方店址','https://restandrecreation.com/shopinfo/store.html?cate_no=167&page=1']]
  },
  {
    id:'tax', brand:'大创弘大入口店', title:'购物满门槛，结账时问退税', tag:'游客退税', date:'符合条件的短期访韩游客',
    steps:[
      '弘益路25号的大创列入退税店名录。单张合资格小票满{15000}，结账前出示护照原件。',
      '先问能否即时退税。适用门店单笔须低于{1000000}，每人本次旅行即时退税购物累计不超{5000000}。',
      '无法即时退就索取退税单，保留小票和未拆封、未使用商品。离境时先办理查验手续，再托运相关行李。',
      '在机场按自助机或柜台提示领取退税款。市区预退仍需出境核验，已经即时退税的商品无需重复申请。'
    ],
    note:'普通外国游客通常须在韩停留不足六个月，购买后三个月内带货离境。实际退回金额以退税单为准，不必为退税多买。',
    links:[['中文退税指南','https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=489&vcontsId=140914'],['门店退税名录','https://japanese.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=1575378']]
  }
];
coupons.splice(6,0,{id:'nfc',brand:'MUSINSA 美妆',title:'韩国站碰一碰签到积分',tag:'需韩国实名认证',date:'11 月 3 日至 12 月 31 日',steps:['先确认韩国站实名会员资格，按页开启营销与广告通知。普通短期游客可以跳过。','在参加活动的门店找签到台，用装好韩国版应用的手机开启近场通信，碰一碰签到。','每店每天一次，最多五店，首次起七天内参加。到账后立即看有效期，最晚发放后第三天用完。'],note:'国际版条形码与韩国站活动分开。此行不计入省钱预算，12 月 24 日到期的年末美妆券也不再安排。',links:[['韩国站签到说明','https://www.musinsa.com/content/1570321294445568558']]});
