"use strict";
// sku: [domestic search phrase, try order 0–2, comparison cue, optional alternative, units]
const cmpSeoul = (() => {
  const advice = {
    oy:[
      ['AMUSE 水光精华液体腮红 7ml',0,'腮红色号差异大，先把两色薄拍在手背上，走到自然光下选。'],
      ['郑瑄茉 裸肤气垫 获奖套装 替换芯',1,'对比同色同克重的正装和替换芯，试用装不按正装计价。'],
      ['Holika Holika 惑丽客 挚爱单色眼影',0,'日常只用一两种颜色时，先选单色，省下眼影盘的预算。','oy-3'],
      ['Holika Holika 惑丽客 氛围九色眼影盘 限定',1,'只有盘里至少五格常用才值得带，限定赠品是否一起卖要看包装。','oy-2'],
      ['BRING GREEN 竹萃玻尿酸护唇精华 套装',1,'核对每支容量和总支数。只求基础润唇可以看大创。','da-4']
    ],
    mu:[
      ['Beplain 绿豆洁面 160ml 双支',0,'两人平分最方便。国内常见的其他容量不能直接和这组比总价。','',2],
      ['AESTURA 瑷丝特兰 365 屏障修护霜 80ml 三支',1,'三支装平摊略低，先想好第三支谁用。两人各一支可看双支装。','mu-3',3],
      ['Take Fit Max 蛋白饮 巧克力草莓 250ml 30瓶',2,'整箱有 7.5 升。即使差价大，也建议留出行李额度，想尝只买单瓶。','',30],
      ['AESTURA 瑷丝特兰 365 屏障修护霜 80ml 双支',0,'适合两人分。核对是面霜而非乳液，并确认每支都是 80 毫升。','mu-1',2],
      ['韩国 912 浓香精 40ml',1,'核对香型编号与容量，试香后等半小时，看自己喜不喜欢尾调。']
    ],
    da:[
      ['韩国大创 IPKN 薰衣草柔焦粉饼 5.5g 1061379',1,'先在常用底妆上试一层，若显白过度，换透明色或跳过。'],
      ['韩国大创 郑瑄茉 ZOOM 定妆喷雾 50ml 1072801',1,'适合先买小规格试妆，核对 ZOOM 系列和喷头，别拿原品牌大瓶比总价。'],
      ['韩国大创 THE LAB 玻尿酸水光妆前乳 40ml 1073406',1,'想要光泽妆面再试。先搭自己常用的底妆看是否搓泥。'],
      ['韩国大创 TAG 极细眉笔 02 灰棕 1045431',0,'染发后对着新发色挑眉笔，如果偏暖就别硬选灰棕。'],
      ['韩国大创 ORIOX 无香润唇膏 4.8g 1035214',0,'想随身放一支基础润唇膏，可以先看这一款。','oy-4']
    ],
    puff:[
      ['韩国大创 水润厚粉扑 1066897',1,'想保留光泽先选水润款。若更喜欢雾面，和雾面款二选一。','puff-3'],
      ['韩国大创 水光湿用粉扑 1066900',1,'适合习惯湿拍的人。旅行时不便晾干，可以换干用粉扑。','puff-0'],
      ['韩国大创 服帖气垫粉扑 两只装 1039628',0,'两人分一包，先量气垫盒直径，确认合适再买。','puff-4',2],
      ['韩国大创 雾面厚粉扑 1066898',1,'常用柔雾底妆才选。水润、雾面各囤一包不一定划算。','puff-0'],
      ['韩国大创 迷你散粉扑 两只装 69036',1,'适合只在鼻翼、小范围补妆的人。买前看手指绑带是否合适。','puff-2',2]
    ],
    clothes:[
      ['andar AOFPT-22DGY 加绒工装裤 灰 短款',0,'试短版时穿自己的鞋，确认裤脚不拖地。国内比价要对上裤长。','rr-4'],
      ['rolarola 灰条纹 圆领针织开衫',0,'开衫方便商场进出和试衣。先套薄打底，看肩背是否紧。','clothes-2'],
      ['OIC OIOI 刺绣V领针织衫 奶油色',1,'价格接近上限，领口和袖长都合适再留。','clothes-1'],
      ['LOW CLASSIC LC267TS06WH 白色长袖',0,'作为叠穿内搭，逆光检查透度，给衣柜已有的白色打底留位置。','clothes-4'],
      ['SATUR W Slim Fit Long Sleeve 花灰色',1,'修身版适合叠穿。试穿时坐下、抬手，确认衣摆够长。','clothes-3']
    ],
    shoes:[
      ['Rockfish Bella Quilted 玛丽珍 卡其',1,'搭厚袜扣好绑带，看看脚背压痕。湿滑路面优先穿自己的防滑鞋。','shoes-1'],
      ['Rockfish Bella Corduroy 玛丽珍 棕色',1,'灯芯绒比较有秋冬感。走两圈再看后跟是否磨脚。','shoes-0'],
      ['MLB 3ASHC104N-50BGS 米黄色 纽约洋基',1,'厚底鞋配长裤试更直观。核对配色后缀和脚长，尺码不同价格会变。','shoes-4'],
      ['New Balance W480KB5 4E 黑色',0,'前掌宽可先看 4E，后跟需要贴合。国内同款须同时标注楦宽。','shoes-4'],
      ['耐克 Nike Quest 7 IM9291-004 女',1,'价差小就优先选方便换码的一边。试鞋时留出脚趾活动空间。','shoes-3']
    ],
    extra:[
      ['MARITHE W Classic Logo Tee 白 女款',1,'白色经典款先试女版。普通版肩宽和衣长不同，别只看标志。','extra-1'],
      ['COYSEIO 038 Cap Sleeve T-Shirt 黑色',1,'适合高腰下装。抬手看腰线和袖口，冬天只作为内搭。','extra-2'],
      ['TREEMINGBIRD Metal Cut Point Long Sleeve 黑色',0,'金属装饰是亮点，套上外套看看是否硌到袖口。','clothes-4'],
      ['Matin Kim 黑色宽版字母短袖',1,'喜欢宽松街头款再买。试最小码时留意衣摆会不会压身高。','extra-4'],
      ['NOMANUAL 黑色小标短袖',1,'偏好低调标志可以先看这件。两款黑 T 比过肩线后留一件。','extra-3']
    ],
    rr:[
      ['Rest Recreation RR233TP005WHF 白色单肩长袖',0,'先试单肩领口，抬手确认不会滑。原价也较容易控制预算。','clothes-3'],
      ['FILA RR FS254BT03X010001 黑色保暖短靴',0,'穿厚袜走几步。短靴占行李空间，先确认结账价和鞋底抓地力。','rr-2'],
      ['FILA RR FS254BT03X011031 灰色低帮保暖鞋',1,'比短靴容易收进箱子。要在雪地穿，先确认鞋底和防水说明。','rr-1'],
      ['Rest Recreation RR243TP009BKF 黑色短款卫衣',0,'官网降幅大，汉南店同价才值得优先试。坐下看看衣摆位置。','clothes-1'],
      ['Rest Recreation RR243PT004KH 卡其色抓绒束脚裤',1,'先试裤脚松紧和堆积程度，再和现代百货的工装裤二选一。','clothes-0']
    ]
  };

  // Older records mix online prices, manual quotes and outlets. Do not use them
  // for the new verdict. Only a matched pair of checkout totals is comparable.
  const entries=()=>Array.from(shelf6.items.values()).filter(x=>!x.archive);
  const get=id=>shelf6.items.get(id);
  const attrs=id=>state.receipts7?.[id]||{cash:null,tao:null};
  const summary=x=>{
    const c=x.cash>0?Math.round(x.cash/rate*100):null, cn=x.tao>0?Math.round(x.tao*100):null;
    const diff=cn===null||c===null?null:(cn-c)/100;
    return {diff,key:diff===null?'pending':diff>0?'worth':diff===0?'equal':'tao',c,cn,
      pct:diff==null?null:Number((Math.abs(diff)*10000/cn).toFixed(1)),
      label:diff===null?(c===null&&cn===null?'待核价':c===null?'待核韩国门店价':'待核淘宝价'):diff===0?'同价':(diff>0?'韩国省 ':'淘宝省 ')+'¥'+fmt(Math.abs(diff))}
  };
  const status=id=>summary(attrs(id));
  const img=t=>t.image?'<img src="'+esc(t.image)+'" loading="lazy" alt="">':'';
  const keyphrase=t=>((t.legacy&&advice[t.g.id]?.[t.i]?.[0])||[t.g.id==='rr'?'Rest & Recreation':'',t.p[0]].join(' ').trim())+(t.model?' '+t.model:'');
  const plus=id=>btn('cmp:one:'+id,ic('money',16)+' '+(attrs(id).stamp?status(id).label+' · 修改':'淘宝与韩国门店比价'),'btn cmp5go');
  function moneyline(x){
    return '<small class="both7">'+(x.tao?'淘宝 '+yuan(x.tao):'淘宝待核')+'<br>'+(x.cash?'韩国门店 '+pair(x.cash):'门店待核')+'</small>'
  }
  function groupPage(filter='worth'){
    const all=entries(), records=all.filter(x=>attrs(x.id).stamp);
    const worth=records.filter(x=>status(x.id).key==='worth').sort((a,b)=>status(b.id).diff-status(a.id).diff);
    const fav=all.filter(x=>state.hearts[x.id]);
    const list=filter==='memo'?records:filter==='mine'?fav:worth;
    const tabs=[['worth','值得买',worth.length],['memo','记录',records.length],['mine','心愿单',fav.length]];
    const rows=list.map(t=>{
      const v=attrs(t.id),r=summary(v);
      return btn('cmp:one:'+t.id,img(t)+'<span class="grow"><strong>'+esc(t.p[0])+'</strong>'+koLine7(t.ko)+
       '<span class="cmp5meta '+(r.key==='worth'?'benefit7':'')+'">'+r.label+(r.key==='worth'?' · '+r.pct+'%':'')+'</span>'+moneyline(v)+'</span>'+ic('next6',14),'cmp5row')
    }).join('');
    modal('淘宝与韩国门店比价','<div class="cmp5"><div class="cmp5tabs">'+tabs.map(([v,n,c])=>btn('cmp:list:'+v,n+' '+c,'btn '+(v===filter?'accent':''))).join('')+'</div>'+
     (rows||'<div class="zero7"><b>'+(filter==='worth'?'暂无确认在韩国更便宜的商品':filter==='mine'?'还没有收藏商品':'还没有核价记录')+'</b><p>在商品下点「比价」，填淘宝券后含运价和韩国门店实付价。两边同款、同量且韩国更便宜，才会出现在「值得买」。</p></div>')+
     '<small>按 ¥1 ≈ ₩'+fmt(rate)+' 估算。网页标价不能代替柜台价，商品价格仅保存在你的设备。</small>'+actions(btn('shop:oy','查找同款','btn accent')+btn('budget','调整汇率'))+'</div>')
  }
  function result(x){
    const r=summary(x);
    const amount=r.key==='worth'?'<strong>韩国值得买 · 省 ¥'+fmt(r.diff)+'</strong><span>约省 ₩'+fmt(r.diff*rate,0)+'，比淘宝低 '+r.pct+'%</span>':
     r.key==='tao'?'<strong>淘宝更便宜 · 省 ¥'+fmt(-r.diff)+'</strong><span>约省 ₩'+fmt(-r.diff*rate,0)+'，从韩国推荐中排除。</span>':
     r.key==='equal'?'<strong>两边同价</strong><span>不列入韩国值得买。</span>':
     '<strong>'+r.label+'</strong><span>'+(r.cn!==null?'韩国门店总价低于 ₩'+fmt(x.tao*rate,2)+' 才省钱。':r.c!==null?'淘宝总价高于 ¥'+fmt(r.c/100)+' 才值得在韩国买。':'填入两边的到手价，即可看到差额。')+'</span>';
    return '<div class="cmp5call'+(r.key==='worth'?' cmp5saving':'')+'">'+amount+((x.tao||x.cash)?moneyline(x):'')+'</div>'
  }
  function field(k,title,v,step,ph,max){
    return '<label>'+title+'<input id="cmp5'+k+'" type="number" value="'+(v==null?'':esc(v))+'" inputmode="'+(step===1?'numeric':'decimal')+'" min="'+step+'" max="'+max+'" step="'+step+'" placeholder="'+ph+'"></label>'
  }
  function detail(t){
    const {g,p,id}=t,x=attrs(id),q=keyphrase(t);
    const top='<div class="cmp5top">'+btn('product:'+id,img(t),'cmp5pic','商品详情')+'<div class="grow"><small>'+esc(g.name)+'</small><h3>'+esc(p[0])+'</h3>'+koLine7(t.ko)+(t.model?'<small>'+esc(t.model)+'</small>':'')+'</div></div>';
    const digits='<div class="cmp5inputs">'+field('tao','淘宝到手 · ¥',x.tao,0.01,'券后含运费',1e7)+field('cash','韩国门店 · ₩',x.cash,1,'收银实付',1e9)+'</div>';
    modal('同款到手价','<div class="cmp5" id="cmp5form" data-product="'+esc(id)+'">'+top+
     '<div class="cmp5save">'+link('https://s.taobao.com/search?q='+encodeURIComponent(q),'淘宝搜同款','btn mapbtn')+btn('cmp:copy:'+id,'复制搜索词')+btn('ko7sku:'+id,'出示韩文')+'</div>'+
     digits+'<small class="cmp5fine">对齐款号、色号、尺码和件数。门店价含手续费，只减已确认的退税。¥1 ≈ ₩'+fmt(rate)+'。</small>'+
     '<div id="cmp5result" aria-live="polite">'+result(x)+'</div>'+actions(btn('cmp:set:'+id,'确认规格并保存','btn accent')+btn('cmp:all','韩国值得买'))+
     '<small class="cmp5fine">可以先存一边，另一边到店补。'+(x.stamp?'本机记录于 '+esc(x.stamp)+'。':'')+(p[1]==null?'暂无参考标价。':'网页参考 '+pair(p[1])+'，不参与计算。')+'</small>'+
     (x.stamp?btn('cmp:ask:'+id,'清除此款比价','plain'):'')+
     (state.cmp?.[id]?'<small>旧版记录没有明确渠道，已从比价中排除。</small>':'')+'</div>')
  }
  function read(){
    const x={};
    for(const [key,max,precision] of [['tao',1e7,100],['cash',1e9,1]]){
      const e=$('#cmp5'+key),n=Number(e.value);
      if(e.value===''&&!e.validity?.badInput){x[key]=null;continue}
      if(e.validity?.badInput||n<=0||n>max||!Number.isFinite(n)||Math.abs(n*precision-Math.round(n*precision))>1e-6)return null;
      x[key]=n
    }
    return x
  }
  function recalc(){
    const x=read();
    $('#cmp5result').innerHTML=x?result(x):'<div class="cmp5call" role="alert"><b>请检查金额</b><small>韩元填正整数，人民币最多两位小数。</small></div>';
    return x
  }
  document.addEventListener('input',e=>{if(/^cmp5(tao|cash)$/.test(e.target.id))recalc()});
  function run(cmd){
    if(!cmd.startsWith('cmp:'))return false;
    const [,op,id]=cmd.split(':'),t=get(id);
    if(op==='all'||op==='list')groupPage(id);
    else if(!t)return true;
    else if(op==='one')detail(t);
    else if(op==='copy')copy(keyphrase(t));
    else if(op==='set'){
      const x=recalc();if(!x)return true;
      if(!x.tao&&!x.cash){toast('请至少填写一个到手价');return true}
      state.receipts7??={};state.receipts7[id]={...x,stamp:new Date(Date.now()+32400000).toISOString().slice(0,10)};
      save();render(true);detail(t);
      toast(saved?'已保存 · '+status(id).label:'浏览器限制保存，仅本次有效')
    }else if(op==='ask')modal('删除这组价格？','<p>只清除此商品的比价记录，保留收藏。</p>'+actions(btn('cmp:one:'+id,'取消')+btn('cmp:reset:'+id,'删除记录','btn accent')));
    else if(op==='reset'){if(state.receipts7)delete state.receipts7[id];save();render(true);detail(t)}
    return true
  }
  return {plus,run,amount:id=>attrs(id).cash??null,status,summary,worthCount:()=>entries().filter(x=>status(x.id).key==='worth').length}
})();
function compareBtn(id){return cmpSeoul.plus(id)}
function compareAction(cmd){return cmpSeoul.run(cmd)}
function compareNet(id){return cmpSeoul.amount(id)}
