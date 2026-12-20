'use strict';
// The first four IDs also open from route and restroom cards, even if a search is active.
const phraseBook7=(()=>{
 const groups=[
  ['问路',[
   ['请问最近的洗手间怎么走？','실례지만, 가장 가까운 화장실에 어떻게 가요?','Excuse me, how do I get to the nearest restroom?','厕所 洗手間 廁所 卫生间 衛生間 公厕 WC toilet bathroom loo'],
   ['请问洗手间密码是多少？','화장실 비밀번호가 어떻게 돼요?','What’s the code for the restroom, please?','厕所 卫生间 密码 廁所 门禁 密碼 WC toilet bathroom password PIN'],
   ['最近的地铁站怎么走？','가장 가까운 지하철역에 어떻게 가요?','How do I get to the nearest subway station?','地鐵站 车站 metro train'],
   ['最近的公交站怎么走？','가장 가까운 버스 정류장에 어떻게 가요?','How do I get to the nearest bus stop?','巴士站 公车站 公車站 公交车站 公共汽车站'],
   ['哪个出口有直达地面的电梯？','지상으로 올라가는 엘리베이터는 몇 번 출구에 있어요?','Which exit has an elevator to street level?','升降机 直梯 地铁站 无障碍 lift'],
   ['能在地图上指给我看吗？','지도에서 짚어 주실 수 있어요?','Could you point it out on the map?','导航 找路 方向'],
   ['走路过去大约要多久？','걸어서 얼마나 걸려요?','About how long does it take to walk there?','几分钟 步行 多远']
  ]],
  ['乘车',[
   ['交通卡在哪里充值？','교통카드는 어디서 충전해요?','Where can I top up my transit card?','Tmoney T-money 地铁 公交 交通 加值'],
   ['请问在哪里坐去弘大的 602 路公交车？','홍대 가는 602번 버스는 어디서 타요?','Where can I catch bus 602 to Hongdae?','巴士站 公交站 公车站 弘大入口 交通'],
   ['这班急行列车停盐仓站吗？','이 급행열차는 염창역에 서나요?','Does this express train stop at Yeomchang Station?','9号线 地铁 交通'],
   ['去遁村洞站要在哪一站换乘？','둔촌동역에 가려면 어디서 갈아타야 해요?','Where do I transfer to get to Dunchon-dong Station?','地铁 转车 换车 交通'],
   ['去汝矣岛的现代百货，走哪个出口？','여의도 더현대 서울에 가려면 몇 번 출구로 나가야 해요?','Which exit should I take for The Hyundai Seoul in Yeouido?','商场 购物 地铁站'],
   ['请送我们到这个地址。','이 주소로 가 주세요.','Please take us to this address.','出租车 的士 打车 司机 taxi'],
   ['去仁川机场一号航站楼的列车在哪儿坐？','인천공항 제1터미널로 가는 열차는 어디서 타요?','Where can I catch the train to Incheon Airport Terminal 1?','T1 轨道 机场铁路 交通 返程']
  ]],
  ['购物',[
   ['请问这个多少钱？','이거 얼마예요?','How much is this?','价格 询价','伊勾 哦儿玛耶哟'],
   ['有照片里这个款吗？','사진 속 이 제품이 있나요?','Do you have the item in this photo?','同款 库存 找货 货号 有货'],
   ['有这个色号的试用品吗？','이 색상 테스터가 있나요?','Do you have a tester for this shade?','试色 化妆品 美妆 口红 粉底 样品'],
   ['这件可以试穿吗？','이거 입어 봐도 돼요?','Can I try this on?','衣服 试衣间','伊勾 衣波 波阿多 对哟'],
   ['有小一码的吗？','한 사이즈 작은 거 있어요?','Do you have this one size smaller?','尺码 码数 鞋码','韩 撒伊兹 札根 哥 一搜哟'],
   ['门店也能享受官网折扣吗？','매장에서도 공식 온라인몰과 같은 할인을 받을 수 있나요?','Can I get the same discount here as on your website?','价格 比价 优惠 活动 打折 线上 线下'],
   ['这张优惠券在这里能用吗？','여기서 이 쿠폰을 쓸 수 있나요?','Can I use this coupon here?','折扣 活动 优惠码'],
   ['请问可以现场退税吗？','여기서 바로 세금 환급을 받을 수 있나요?','Can I get an immediate tax refund here?','免税 机场 退稅 tax-free'],
   ['请帮我开一张退税单。','택스 리펀드 영수증을 발급해 주세요.','Could I have a tax refund receipt, please?','机场 小票 收据 免税 退稅']
  ]],
  ['点餐',[
   ['我们两个人要等多久？','두 명인데 얼마나 기다려야 해요?','How long is the wait for two?','排队 餐厅 饭店 位子'],
   ['请给我一份这个。','이거 하나 주세요.','Could I have one of these, please?','餐厅 我要点这个 菜单 饭店','伊勾 哈娜 朱塞哟'],
   ['这份够两个人吃吗？','이거 하나면 둘이 먹기에 충분할까요?','Is one order enough for two?','份量 菜单 餐厅'],
   ['可以做成不辣的吗？','맵지 않게 해 주실 수 있나요?','Could you make it non-spicy, please?','少辣 微辣 口味'],
   ['可以刷卡吗？','카드로 결제할 수 있나요?','Can I pay by card?','信用卡 银联 购物 付款 支付'],
   ['麻烦结账。','계산해 주세요.','Could we have the bill, please?','结帐 买单 付款','给散黑 朱塞哟']
  ]],
  ['住宿',[
   ['入住前能先寄存行李吗？','체크인 전에 짐을 맡길 수 있나요?','Could we leave our luggage here before check-in?','民宿 房东 箱子 行李箱 寄放'],
   ['两间卧室都有地暖吗？','방 두 개 모두 바닥 난방이 되나요?','Do both bedrooms have underfloor heating?','民宿 房东 取暖 暖气 暖房'],
   ['可以在我们到达前先打开暖气吗？','저희가 도착하기 전에 미리 난방을 켜 주실 수 있나요?','Could you turn on the heating before we arrive?','民宿 房东 预热 地暖'],
   ['最晚几点要退房？','체크아웃은 몇 시까지 해야 해요?','What’s the latest we can check out?','民宿 房东 退宿 返程']
  ]],
  ['预约',[
   ['我们两人都只洗发和剪发，不染发。','둘 다 샴푸와 커트만 할게요. 염색은 안 할게요.','We’d both just like a wash and a haircut, no coloring.','发廊 理发 洗头 剪头发 洗剪 染发'],
   ['发尾只要稍微修剪一下。','머리끝만 조금 다듬어 주세요.','Just a small trim at the ends, please.','发廊 理发 长度 剪头发 剪发'],
   ['含税总价是多少？','부가세 포함해서 총 얼마예요?','How much is it in total, including tax?','医美 诊所 发廊 购物 费用 价格'],
   ['请把术后的注意事项写下来。','시술 후 주의 사항을 적어 주세요.','Please write down the aftercare instructions.','医美 诊所 皮肤科 护理 禁忌'],
   ['明天要坐飞机，有什么需要注意的吗？','내일 비행기를 타는데 주의할 점이 있나요?','I’m flying tomorrow. Is there anything I should be aware of?','医美 诊所 皮肤科 乘机 返程']
  ]],
  ['日常',[
   ['您好！','안녕하세요!','Hello!','你好 打招呼 礼貌','安宁哈塞哟'],
   ['谢谢！','감사합니다!','Thank you!','感谢 礼貌','康撒哈姆尼达'],
   ['不好意思，打扰一下。','실례합니다.','Excuse me.','问路 礼貌','失礼哈姆尼达'],
   ['请问有会说中文的人吗？','중국어 하시는 분 계세요?','Does anyone here speak Chinese?','翻译 口译 沟通 诊所 发廊'],
   ['请说慢一点。','조금만 천천히 말씀해 주세요.','Could you speak a little more slowly?','听不懂 沟通 慢点'],
   ['方便打字给我看吗？','여기에 입력해서 보여 주실 수 있어요?','Could you type it here so I can read it?','翻译 沟通 写下来 手机']
  ]],
  ['求助',[
   ['我迷路了，可以帮我一下吗？','길을 잃었어요. 좀 도와주실 수 있나요?','I’m lost. Could you help me?','问路 帮忙 方向 找路'],
   ['我的手机丢了，请问失物招领处在哪里？','휴대폰을 잃어버렸어요. 분실물 센터가 어디예요?','I’ve lost my phone. Where is the lost and found?','遗失 机场 丢失'],
   ['我的护照丢了，最近的警察局在哪里？','여권을 잃어버렸어요. 가장 가까운 경찰서가 어디예요?','I’ve lost my passport. Where is the nearest police station?','遗失 报警 派出所 丢失'],
   ['附近有开门的药店吗？','근처에 지금 문을 연 약국이 있나요?','Is there a pharmacy open nearby?','药房 买药 身体不舒服'],
   ['我身体不舒服，请帮我叫救护车。','몸이 안 좋아요. 구급차를 불러 주세요.','I feel unwell. Please call an ambulance.','急救 医院 紧急 生病 119'],
   ['请帮我报警。','경찰에 신고해 주세요.','Please call the police.','紧急 警察 112']
  ]]
 ];
 const phrases=groups.flatMap(([title,rows],cat)=>rows.map(([zh,ko,en,alias='',phon=''])=>({title,cat,zh,ko,en,alias,phon})));
 let section=0,term='';
 function normalize(t){return t.normalize('NFKC').toLowerCase().replace(/[\s?？.,，。’'!！-]/g,'')}
 function visible(){
  const q=normalize(term);
  return phrases.map((x,id)=>({...x,id})).filter(x=>q?
    [x.title,x.zh,x.ko,x.en,x.alias].some(s=>normalize(s).includes(q)):x.cat===section)
 }
 function words(){
  const list=visible(),title=normalize(term)?'搜索结果':groups[section][0];
  return '<div class="p7count"><b>'+title+'</b><span role="status">'+list.length+' 句</span></div>'+
   (list.length?list.map(({zh,ko,en,id})=>
    '<div class="p7line">'+btn('p7ko:'+id,ic('play',16),'p7audio','播放韩语 · '+zh)+
    btn('p7card:'+id,'<strong>'+esc(zh)+'</strong><span lang="ko">'+esc(ko)+'</span><span lang="en">'+esc(en)+'</span>','p7text','出示大字卡 · '+zh+'　'+ko+'　'+en)+'</div>').join(''):
    '<div class="p7empty">没有找到这句话。试试“厕所”“地铁”或“退税”。'+btn('p7clear','清除搜索','plain')+'</div>')
 }
 function page(){
  section=0;term='';
  return '<section class="p7"><header><h1>旅行常用语 <em>50</em></h1>'+btn('air5:help','紧急求助','p7sos')+'</header>'+
   '<p>听韩语，或点句子出示中韩英大字卡。</p>'+
   '<div class="p7top"><input id="p7query" type="search" autocomplete="off" enterkeyhint="search" maxlength="64" aria-label="搜索全部 50 句" placeholder="搜 50 句 · 厕所、地铁、公交、退税"><div class="p7nav" role="group" aria-label="选择场景">'+
   groups.map(([name],i)=>'<button type="button" aria-pressed="'+(i===section)+'" data-cmd="p7group:'+i+'">'+name+'</button>').join('')+'</div></div>'+
   '<div id="p7list">'+words()+'</div><small>发音使用设备语音。没有对应语音时，可直接给对方看大字卡。</small></section>'
 }
 function update(){
  const l=$('#p7list');if(!l)return;
  document.querySelectorAll?.('.p7nav button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===section&&!normalize(term))));
  l.innerHTML=words();
  let top=$('.p7top');if(top?.getBoundingClientRect&&top.getBoundingClientRect().top<=1)top.scrollIntoView({block:'start'})
 }
 function card({title,zh,ko,en,phon},id){
  modal('出示给对方 · '+title,'<div class="p7card"><h3>'+esc(zh)+'</h3><p lang="ko">'+esc(ko)+'</p>'+
    '<div>'+btn('p7ko:'+id,ic('play',15)+' 播放韩语','p7play')+btn('p7copyko:'+id,ic('copy',16)+' 复制韩文','p7copy')+'</div>'+
    (phon?'<small>近似读音 · '+esc(phon)+'</small>':'')+
    '<p lang="en">'+esc(en)+'</p><div>'+btn('p7en:'+id,ic('play',15)+' 播放英语','p7play')+btn('p7copyen:'+id,ic('copy',16)+' 复制英文','p7copy')+'</div></div>')
 }
 function english(en){
  try{
   const synth=window.speechSynthesis,voice=synth.getVoices().find(v=>/^en/i.test(v.lang)),u=new SpeechSynthesisUtterance(en);
   u.lang=voice?.lang||'en-US';if(voice)u.voice=voice;u.rate=.88;
   u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))toast('英语语音不可用，请直接出示英文')};
   synth.cancel();synth.speak(u)
  }catch{toast('请直接出示英文大字卡')}
 }
 document.addEventListener('input',e=>{
  if(e.target.id!=='p7query')return;
  term=e.target.value;update()
 });
 document.addEventListener('keydown',e=>{if(e.target.id==='p7query'&&e.key==='Enter'&&!e.isComposing)e.target.blur()});
 function act(cmd){
  const [op,k]=cmd.split(':'),id=Number(k),x=phrases[id];
  if((op==='p7group'&&groups[id])||op==='p7clear'){
   if(op==='p7group')section=id;
   term='';const field=$('#p7query');if(field)field.value='';update();
   window.scrollTo(0,0)
  }else if(!x)return false;
  else if(op==='p7card')card(x,id);
  else if(op==='p7ko')speak(x.ko);
  else if(op==='p7en')english(x.en);
  else if(op==='p7copyko')copy(x.ko);
  else if(op==='p7copyen')copy(x.en);
  else return false;
  return true
 }
 return {page,act}
})();
function say7(){return phraseBook7.page()}
function phraseAction7(cmd){return phraseBook7.act(cmd)}
