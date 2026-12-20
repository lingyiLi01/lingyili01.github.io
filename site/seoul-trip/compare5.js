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
  const cnQuotes={
    'shoes-2':[507.30,'什么值得买 · 京东收录价','https://wiki.smzdm.com/p/gynmd19/','仅对应米黄 38 码（240 毫米）。其他尺码请改填结算价。'],
    'shoes-4':[509,'挖折 · 滔搏旗舰店标价','https://wazhego.com/goods/tb-7WGQA9FOPOKveyjhb?src=brand','同款 IM9291-004，未扣淘金币。尺码、补贴和运费会影响实付。']
  };
  const labels=['优先看','试过再定','建议跳过'];
  let bucket='any';
  const groups=()=>shops.flatMap(g=>g.items.map((p,i)=>({id:g.id+'-'+i,p,g,i,a:advice[g.id][i]})));
  function get(id){return groups().find(x=>x.id===id)}
  function attrs(item){
    const {id,p}=item;
    const stored=state.cmp?.[id],quote=cnQuotes[id];
    const base=p[4]||p[1],z=p[4]?Number((10*p[1]/p[4]).toFixed(2)):10;
    return stored?{...stored}:{listed:base,z,paid:null,cn:quote?.[0]??null};
  }
  const net=x=>x.paid??Math.round(x.listed*x.z/10);
  const money=n=>'¥'+fmt(n);
  function summary(x){
    const k=net(x),cents=Math.round(k/rate*100),dif=x.cn===null?null:Math.round(x.cn*100)-cents;
    return {k,y:cents/100,dif:dif===null?null:dif/100,where:dif>0?'韩国':dif<0?'国内':'',ref:dif===null?'待填国内价':dif===0?'两边同价':(dif>0?'韩国':'国内')+'低约 '+money(Math.abs(dif)/100)};
  }
  function short(item){
    const has=state.cmp?.[item.id];
    let r=summary(attrs(item));
    return r.dif===null?(has?'已记韩价 · ': '')+'中韩比价':(has?'':'参考 · ')+r.ref
  }
  function plus(id){
    const item=get(id);if(!item)return '';
    return btn('cmp:one:'+id,short(item),'btn cmp5go','比较国内外价格 '+item.p[0])
  }
  function groupPage(filter){
    const filters=[['any','全部'],['first','优先看'],['both','可比价'],['mine','心愿单'],['memo','已记录']];
    bucket=filters.some(([code])=>code===filter)?filter:'first';
    const all=groups(),list=all.filter(({a,id})=>({first:a[1]===0,both:attrs(get(id)).cn!=null,mine:!!state.hearts[id],memo:!!state.cmp?.[id],any:true})[bucket]);
    const priced=list.filter(t=>attrs(t).cn!==null);
    const rows=g=>list.filter(t=>t.g===g).map(t=>{
      const sum=summary(attrs(t)),savedHere=!!state.cmp?.[t.id];
      return btn('cmp:one:'+t.id,
        goodsImage(t.id)+'<span class="grow"><strong>'+esc(t.p[0])+'</strong><small>'+pair(sum.k)+'</small><span class="cmp5meta">'+(savedHere?'已记录':cnQuotes[t.id]?'参考价':labels[t.a[1]])+' · '+sum.ref+'</span></span><i>›</i>','cmp5row')
    }).join('');
    modal('中韩比价','<div class="cmp5"><div class="cmp5call"><strong>'+list.length+' 款中有 '+priced.length+' 款可比价</strong><small>两地同规格才比较。优先顺序看试穿、分装和行李负担。官网价与店内实付可能不同。</small></div><div class="cmp5tabs">'+filters.map(([c,t])=>btn('cmp:list:'+c,t,'btn '+(c===bucket?'accent':''))).join('')+'</div>'+
      (list.length?shops.map(g=>{let r=rows(g);return r?'<h3 class="cmp5cat">'+esc(g.name)+'</h3>'+r:''}).join(''):
      '<p>'+(bucket==='mine'?'收藏推荐款后就能在这里对比。自填物品保留在心愿单。':'在商品页填好价格，点保存后就能在这里查看。')+'</p>'+btn('cmp:list:any','浏览全部 40 款','btn accent'))+
      '<small class="cmp5fine">按 ¥1 ≈ ₩'+fmt(rate)+' 估算。国内参考为 12 月 20 日查阅的大陆平台公开报价，实际价格需核对。记录仅保存在当前浏览器。</small>'+actions(btn('budget','调整汇率')+btn('wish','我的心愿单')+btn('apple','手机比价'))+'</div>')
  }
  function result(t,x){
    const r=summary(x),fashion=['rr','shoes','extra','clothes'].includes(t.g.id);
    const unit=t.a[4]||1;
    const diff=r.dif;
    const threshold=diff===null?null:Math.round(x.cn*rate);
    const adviceTxt= t.a[1]===2?'即使打折也先考虑行李重量。':(fashion&&r.y>500?'这件已超过 ¥500，先换一款试试。':
      (diff===null?'国内到手价高于 '+money(r.y)+'，韩国才有价格优势。':
       Math.abs(diff)<=Math.max(1,x.cn*0.05)?'价差很小，按退换方便程度和行李空间选。':
       diff>0?'同款、同量且无额外成本时，韩国更划算。':'同款同量，优先国内买，还省行李空间。'));
    return '<div class="cmp5call '+(diff>0?'cmp5saving':'')+'"><small>'+(x.paid!==null?'按填写的到手价':'按标价和折扣')+' · '+pair(r.k)+'</small>'+
      '<strong>'+(diff===null?'国内价格待核':r.ref)+'</strong><span>'+adviceTxt+'</span>'+
      (unit>1?'<small>每'+(t.g.id==='puff'?'只':t.id==='mu-2'?'瓶':'支')+' '+pair(r.k/unit)+(diff!=null?' · 国内约 '+money(x.cn/unit):'')+'</small>':'')+
      (threshold!==null?'<small>两边同价时，韩国约 ₩'+fmt(threshold,0)+'。</small>':'')+
      (fashion?'<small>单件预算 '+yuan(500)+' · '+(r.y>500?'超出 ':'剩余 ')+money(Math.abs(500-r.y))+'</small>':'')+'</div>'
  }
  function field(k,title,v,step,ph,max){
    return '<label>'+title+'<input id="cmp5'+k+'" type="number" value="'+(v===null?'':esc(v))+'" inputmode="'+(step===1?'numeric':'decimal')+'" min="0" max="'+max+'" step="'+step+'" placeholder="'+ph+'"></label>'
  }
  function detail(t){
    const {g,p,id,a,i}=t, q=cnQuotes[id], x=attrs(t), alt=a[3]?get(a[3]):null,search=encodeURIComponent(a[0]);
    const quoteBlurb=q?'<div class="cmp5quote"><b>国内参考 '+yuan(q[0])+'</b> · 12 月 20 日查阅<br>'+q[3]+' '+link(q[2],q[1]+' ↗','cmp5source')+'</div>':
      '<small>暂未核到可比的大陆同款报价。按同色、同尺码、同规格查价，填券后含运费的总额。</small>';
    const label=state.cmp?.[id]?(saved?'已记录':'仅本次'):q?'平台参考':'待比价';
    const top='<div class="cmp5top">'+btn('product:'+id,goodsImage(id),'cmp5pic','放大商品图')+'<div class="grow"><small>'+esc(g.name)+' · '+labels[a[1]]+'</small><h3>'+esc(p[0])+'</h3><small>韩方参考 '+pair(p[1])+'</small></div></div>';
    const row='<div class="cmp5inputs">'+field('listed','韩国标价 · ₩',x.listed,1,'吊牌价',1000000000)+field('z','几折',x.z,0.01,'原价填 10',10)+field('paid','韩国到手价 · ₩',x.paid,1,'可选，优先用此价',1000000000)+field('cn','国内到手价 · ¥',x.cn,0.01,'同规格整组总价',10000000)+'</div>';
    const unit=a[4]?'按整组 '+a[4]+' 件的总价填。':'';
    const line='<span class="cmp5tag">'+label+'</span>';
    modal('中韩到手价 '+line,'<div class="cmp5" id="cmp5form" data-product="'+id+'">'+top+'<div id="cmp5result" aria-live="polite">'+result(t,x)+'</div>'+row+
      '<small class="cmp5fine">'+unit+'九折填 9。到手价优先。改折扣前先清空到手价。退税、刷卡费用请自行计入。¥1 ≈ ₩'+fmt(rate)+'</small>'+
      '<div class="cmp5save">'+btn('cmp:set:'+id,'保存比价','primary')+btn('cmp:list:'+bucket,'比价清单')+'</div>'+
      '<div class="cmp5block"><b>国内找同款</b><p>'+esc(a[0])+'</p>'+actions(btn('cmp:copy:'+id,ic('copy',15)+' 复制关键词')+link('https://search.jd.com/Search?keyword='+search+'&enc=utf-8','京东搜')+link('https://s.taobao.com/search?q='+search,'淘宝搜'))+quoteBlurb+'</div>'+
      '<div class="cmp5block"><b>'+labels[a[1]]+' · '+esc(g.name)+'</b><p>'+esc(a[2])+'</p><small>'+esc(p[2])+'</small>'+
      (g.id==='rr'?'<small>官网折扣已体现在参考价里。原价 '+pair(p[4])+'，汉南店是否同价需现场询问。</small>':'')+
      (alt?'<div class="cmp5alt">'+btn('cmp:one:'+alt.id,goodsImage(alt.id)+'<span class="grow"><small>也可以看</small><b>'+esc(alt.p[0])+'</b><small>'+pair(net(attrs(alt)))+'</small></span><i>›</i>','cmp5row')+'</div>':'')+
      actions(btn('deal:'+g.deal,'优惠条件')+(g.id==='oy'?btn('deal:up','银联活动'):'')+link(p[3],'韩国商品页')+link(g.url,['da','puff','mu','oy'].includes(g.id)?'榜单依据':g.id==='rr'?'官网折扣':'查楼层')+btn('product:'+id,'商品与收藏'))+
      '</div><small>国内外价差按显示汇率估算，优先看为本次行程建议。价格只保存在当前浏览器。</small>'+
      (state.cmp?.[id]?btn('cmp:ask:'+id,'恢复本款参考价','plain'):'')+'</div>')
  }
  function readForm(t){
    const x={};
    for(const [key,max,precision] of [['listed',1e9,1],['z',10,100],['paid',1e9,1],['cn',1e7,100]]){
      const e=$('#cmp5'+key),n=Number(e.value);
      if(!e.validity?.badInput&&e.value===''&&['cn','paid'].includes(key)){x[key]=null;continue}
      if(e.validity?.badInput||e.value===''||n<=0||n>max||!Number.isFinite(n)||Math.abs(n*precision-Math.round(n*precision))>1e-6)return null;
      x[key]=n;
    }
    return net(x)>0?x:null
  }
  function calculate(t){
    const x=readForm(t);
    $('#cmp5result').innerHTML=x?result(t,x):'<div class="cmp5call" role="alert"><b>请检查金额和折扣</b><small>标价必填，韩元请填正整数，折扣填 0 到 10 之间的正数，人民币保留两位以内小数。</small></div>';
    return x;
  }
  document.addEventListener('input',e=>{
    if(['cmp5listed','cmp5z','cmp5paid','cmp5cn'].includes(e.target.id)){
      const t=get($('#cmp5form')?.dataset.product);
      if(t)calculate(t);
    }
  });
  function run(cmd){
    if(!cmd.startsWith('cmp:'))return false;
    const [,op,id]=cmd.split(':'),t=get(id);
    if(op==='all'||op==='list')groupPage(id||'any');
    else if(!t)return true;
    else if(op==='one')detail(t);
    else if(op==='copy')copy(t.a[0]);
    else if(op==='set'){
      const x=calculate(t);if(!x){$('#cmp5result').scrollIntoView?.({block:'center'});return true}
      state.cmp??={};state.cmp[id]=x;save();render(true);detail(t);
      if(sheet.querySelector('.sheetbody'))toast(saved?'已保存，汇率变化后会重新换算':'当前浏览器限制保存，本次打开仍可查看')
    }else if(op==='ask')modal('恢复参考价？','<p>清除这件商品在本机记录的价格和折扣，保留心愿单中的收藏。</p>'+actions(btn('cmp:one:'+id,'保留记录')+btn('cmp:reset:'+id,'恢复参考价','btn accent')));
    else if(op==='reset'){if(state.cmp)delete state.cmp[id];save();render(true);detail(t)}
    return true
  }
  return {plus,run,amount:id=>state.cmp?.[id]?net(state.cmp[id]):null}
})();
function compareBtn(id){return cmpSeoul.plus(id)}
function compareAction(cmd){return cmpSeoul.run(cmd)}
function compareNet(id){return cmpSeoul.amount(id)}
