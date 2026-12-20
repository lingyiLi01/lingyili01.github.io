'use strict';
/* This index leaves the original 40 positions intact for the guide and comparison tool.
   Catalog IDs reflect the actual store SKU. The visible ordering is separate. */
const shelf6=(()=>{
 const index=new Map(), lists={}, sources={}, gBy={};
 const parent=k=>k==='puff'?'da':['shoes','extra'].includes(k)?'clothes':k;
 const gid=()=>gBy[group]?group:'oy';
 const code=url=>String(url||'').match(/(?:[?&](?:goodsNo|product_no)=|\/products\/|\/daiso\/)([a-z0-9]+)/i)?.[1]||String(url||'').match(/\/product\/[^/]+\/(\d+)/)?.[1]||'';
 let last='stores',resume=0,pool=[],otherPool=[],chosen8={},fromTrip=null;
 const m=()=>state.journal6;
 const money=p=>p==null||!Number.isFinite(p)?'<small>价格待确认</small>':pair(p);
 const cost=x=>compareNet(x.id)??x.p[1];
 const imageOK=s=>typeof s==='string'&&/^(?:https:\/\/|[.\w/-]+\.(?:png|jpe?g|webp|avif)(?:\?|$))/i.test(s);
 function install(){
  const data=typeof catalog6==='undefined'?{}:catalog6;
  if(!state.journal6||typeof state.journal6!=='object')state.journal6={};
  if(!state.shelf6||typeof state.shelf6!=='object')state.shelf6={};
  for(const g of shops){
   const k=g.id,aliases=new Map(),matched=new Set(),rows=[];
   gBy[k]=g;
   const original=g.items.map((p,i)=>{
    const id=k+'-'+i,sku=code(p[3]),image='buy/'+id+'.webp',x={id,p,g,i,image,sku,legacy:true};
    if(!['oy','mu','rr'].includes(k))Object.assign(x,productNames7[k]?.[i]||{});
    if(sku)aliases.set(sku,x);
    aliases.set(p[3],x);index.set(id,x);return x
   });
   sources[k]=Array.isArray(data[k])?data[k]:[];
   for(const r of sources[k]){
    const sku=code(r.url)||r.sku||r.goods||'',key=sku||r.url||r.ko||r.name;
    const base=aliases.get(key)||aliases.get(r.url),id=base?.id||k+'-n'+encodeURIComponent(key);
    if(matched.has(id))continue;
    const p=base?.p||[],old=Number(r.old)||0,pr=+r.price>0?+r.price:p[1]??null;
    const x={id,p,g,i:base?.i??(g.items.length+rows.length),sku,legacy:!!base,ko:r.ko||'',rank:r.rank||null,
     image:imageOK(r.local)?r.local:imageOK(r.image)?r.image:base?.image,fallback:imageOK(r.local)?r.image:base?.image,coupon:!!r.coupon,category:r.category||""};
    Object.assign(x,productNames7[k]?.[r.rank-1]||{});
    p[0]=r.name||p[0]||r.ko;p[1]=pr;p[2]=r.note||p[2]||'';p[3]=r.url||p[3]||'';p[4]=old>pr?old:base?.p[4]||0;
    index.set(id,x);rows.push(x);matched.add(id)
   }
   for(const [key,q] of Object.entries(quotes10)){
    const [kind,sku]=key.split(':');
    if(!q.extra||kind!==k)continue;
    const id=k+'-n'+sku;
    if(index.has(id))continue;
    const x={id,g,sku,i:-1,image:q.local,ko:q.ko,category:q.cat,extra10:true,
     p:[q.zh,q.kr,'',q.krURL,q.old||0]};
    if(k==='clothes')x.model=sku;
    index.set(id,x);rows.push(x)
   }
   lists[k]=rows.concat(original.filter(x=>!matched.has(x.id)));
  }
  for(const [id,v] of Object.entries(state.shelf6)){
   if(!index.has(id)&&gBy[v?.k]&&Array.isArray(v.p)&&id.startsWith(v.k+'-n')){
    index.set(id,{...v,id,g:gBy[v.k],archive:true,rank:null,legacy:false})
   }
  }
  // plug in through picklist so the existing totals, copy and personal editors stay consistent
  picklist=()=>Array.from(index.values()).filter(x=>state.hearts[x.id]);
  document.addEventListener('error',e=>{
   const img=e.target;
   if(!img?.matches?.('img.s6photo'))return;
   const backup=img.dataset.back;
   if(backup&&backup!==img.getAttribute('src')){delete img.dataset.back;img.src=backup;return}
   const t=document.createElement('span');t.className='s6missing';t.textContent='图片暂不可用';img.replaceWith(t)
  },true);
 }
 function photo(x,big=false){
  if(!imageOK(x.image))return '<span class="s6missing">暂无商品图</span>';
  return '<img class="s6photo" alt="'+esc(x.p[0])+'" '+(big?'':'loading="lazy" ')+'decoding="async" referrerpolicy="no-referrer" src="'+esc(x.image)+'"'+(imageOK(x.fallback)?' data-back="'+esc(x.fallback)+'"':'')+'>'
 }
 function keep(x){
  if(x.legacy)return;
  if(state.hearts[x.id]||m()[x.id]||state.bought[x.id])state.shelf6[x.id]={k:x.g.id,p:x.p,image:x.image,fallback:x.fallback,ko:x.ko,sku:x.sku,original:x.original,model:x.model,translated:x.translated};
  else delete state.shelf6[x.id]
 }
 const stalls={
  oy:['Olive Young','欧利芙洋 · 弘大彩妆店','oy',0,'#456528','银联九折、关注九五折需核实',['up','oy']],
  mu:['MUSINSA 美妆','弘益路 18 号','mu',3,'#9e3460','一楼护肤快闪 · 指定款最高减 30%',['joodoc','nfc','mu']],
  da:['大创','弘大入口店 · 地下二层','da',2,'#b43a28','退税门槛与所需证件',['tax']],
  clothes:['现代百货','汝矣岛店 · 4F / B2','hy',0,'#12695f','六楼会员礼 · 面膜、饮品和九五折券',['h','tree']],
  rr:['Rest & Recreation','RR 汉南旗舰店','rr',1,'#4e508a','汉南店优惠情况',['rr']]
 };
 const sections={
  oy:[['底妆','气垫|粉底'],['唇妆','唇妆'],['眼眉','眼影|眼线|眉妆|睫毛'],['腮红修容','腮红|高光|多用膏|修容'],['妆前定妆','妆前|定妆|遮瑕'],['护唇','唇部护理']],
  mu:[['清洁护肤',[1,2,4,6,7]],['香氛与工具',[5,8,10]]],
  da:[['彩妆','da'],['粉扑工具','puff']],
  clothes:[['冬日穿搭','clothes'],['鞋履','shoes'],['韩牌上衣','extra']],
  rr:[['上装',0],['裤装与裙装',1],['鞋包配饰',2]]
 };
 const sources8={oy:'韩国官网彩妆销售总榜',rr:'官网款式 · 同款合并',mu:'11 月美妆综合榜',da:'大创商城 · 第三方销量榜',clothes:'百货选衣指南'};
 const note8={oy:'按 12 月 20 日韩国官网彩妆销售总榜前 100 名筛选。保留总榜名次，剔除已知网店限定款。组合与赠品以店内包装为准。',rr:'官网 BEST ITEM 共 111 个款色，按陈列顺序合并同款配色，略过标有官网独家、线下无法确认的款色。没有公开销量，韩文为检索译名，核对以款号和英文为准。',mu:'官方 11 月美妆月榜于 12 月 7 日发布。原榜十项，略过两款整箱饮料和已知售罄款。保留综合排名，不能推断弘大店单品销量。',da:'K-Beauty Digest 收录的韩国大创商城分类销量排序。选单件或零售装，保留原名次。店内请用商品编号核对。',clothes:'参考现代百货品牌楼层和各品牌商品页，按旅行预算选衣服和鞋。商场未公布这些单品的销量，试穿前先确认店内有货。'};
 const ok8=x=>!/^https?:/.test(x.image)&&!skip9(x)&&(!['clothes','rr'].includes(parent(x.g.id))||cost(x)!=null&&cost(x)<=500*rate);
 const base8=x=>x.p[0].split(' · ')[0].replace(/^[一二三四五六七八九十]+月棒球帽/,'月份棒球帽');
 const variants8=x=>lists.rr.filter(v=>base8(v)===base8(x)&&ok8(v)&&!restricted8(v)&&worth9(x)===worth9(v));
 const restricted8=x=>/独家|线上限定|온라인\s*단독|공식\s*스토어\s*단독/.test([x.p[0],x.ko,x.original].join(' '));
 function rrSection8(x){
  const n=base8(x);
  return /鞋|靴|包|帽|耳饰|手套|袜|围脖/.test(n)?2:/裙|裤/.test(n)&&!n.includes('套装')?1:0
 }
 function select8(k,num){
  const rule=sections[k][num][1],seen=new Set();
  const out=lists[typeof rule==='string'&&k!=='oy'?rule:k].filter(x=>{
   if(!ok8(x)||restricted8(x)||worth9(x)||x.extra10)return false;
   if(k==='oy')return !!x.rank&&x.rank!==77&&rule.split('|').includes(x.category);
   if(k==='mu')return rule.includes(x.rank);
   if(k==='rr'){
    if(!x.rank||rrSection8(x)!==rule||seen.has(base8(x)))return false;
    seen.add(base8(x))
   }
   return true
  });
  return out.slice(0,20)
 }
 function rankText(x){
  const k=x.g.id;
  if(x.extra10)return k==='clothes'?'汝矣岛 · B2':'官网单品';
  if(k==='oy'&&x.rank)return '彩妆总榜 '+x.rank;
  if(k==='mu'&&x.rank)return '美妆月榜 '+x.rank;
  if(k==='da'||k==='puff')return (k==='da'?'彩妆':'工具')+'榜 '+(k==='da'?[1,2,4,7,8]:[1,3,5,7,9])[x.i];
  if(k==='rr')return '官网款式';
  return k==='clothes'||k==='shoes'||k==='extra'?'品牌目录':''
 }
 function fav(x,wide=false){
  const on=state.hearts[x.id];
  return btn((wide?'want:':'like:')+x.id,ic('heart',wide?18:20)+(wide?(on?'已收藏':'加入心愿单'):''),(wide?'s6save':'s6like')+(on?' is-on':''),(on?'移出心愿单 ':'加入心愿单 ')+x.p[0])
 }
 function ticket8(k){
  const [,,,,,desc,ids]=stalls[k];
  return '<details class="ticket8"><summary>'+ic('ticket',20)+'<span>'+desc+'</span><b>＋</b></summary>'+ids.map(id=>{
   const c=coupons.find(x=>x.id===id);
   return '<section><small>'+esc(c.date)+'</small><h3>'+esc(c.title)+'</h3><ol>'+c.steps.map(t=>'<li>'+rich(t)+'</li>').join('')+'</ol><p>'+rich(c.note)+'</p><div>'+c.links.map(([n,u])=>link(u,esc(n)+' ↗','jump8')).join('')+'</div></section>'
  }).join('')+'</details>'
 }
 function directory8(){
  const entry=(k,i)=>{
   const [name,loc,key,pic,tone]=stalls[k];
   return btn('shop:'+k,shot(key,pic,'',true)+'<span><b>'+name+'</b>'+koLine7(shopKoNames7[k])+'<small>'+loc+'</small></span>'+ic('next6',17)+'<i style="background:'+tone+'">0'+i+'</i>','store8')
  };
  return '<section class="s6 stores8"><header class="s6head"><h1>逛店手册</h1>'+btn('wish',ic('heart',17)+' 心愿单 '+wishSize(),'s6goto')+'</header>'+
   '<h2>12.28　弘大 <span lang="ko">홍대</span></h2>'+entry('oy',1)+entry('mu',2)+entry('da',3)+
   '<h2>12.29　汝矣岛 → 汉南洞 <span lang="ko">여의도 · 한남동</span></h2>'+entry('clothes',4)+entry('rr',5)+'</section>'
 }
 function tip8(x){
  if(x.g.id!=='rr')return x.p[2]||'';
  const n=base8(x);
  const hints={
   '单肩长袖上衣':'配平常穿的内衣试，活动手臂看领口会不会跑位。',
   '斐乐联名保暖短靴':'穿厚袜试小腿口，再走几步看后跟会不会磨。',
   '斐乐联名低帮保暖鞋':'试着踮脚，确认鞋跟跟脚、前掌不挤。',
   '短款 V 领卫衣':'搭高腰裤试，坐下看前摆会不会太短。',
   '拼色抓绒束脚裤':'看束脚处会不会堆在冬靴口，蹲下试膝部余量。',
   '绗棉单肩包':'穿着羽绒服试背，再放入手机和水瓶试容量。',
   '短款牛仔夹克':'套在针织衫外试，扣上扣子确认肩背余量。',
   '基础长袖上衣':'先看肩线和袖长，浅色款对光检查透不透。',
   '叠穿感长袖上衣':'检查领口叠层是否平整，试着塞进高腰裤。',
   '背部系带背心':'用背面镜确认系带位置，试试内搭后是否合身。',
   '毛边标志棒球帽':'低头试帽深，检查帽檐毛边有没有松线。',
   '拼色上衣':'在窗边看拼色与肤色，尤其留意领口的颜色。',
   '不对称灯芯绒半裙':'从侧面看最低点，跨两步确认裙摆活动量。',
   '标志珍珠耳饰 M':'看耳针材质和耳饰重量，先问贴身配饰能否退换。',
   'V 领针织开衫':'扣好第二颗扣子，检查领口深度与扣眼处的拉扯。',
   '短款插肩卫衣':'插肩款要看腋下余量，试着在外面套一件大衣。',
   '灯芯绒长裙':'配平底鞋看裙摆离地高度，再坐下试腰围。',
   '滚边羊毛长裤':'看滚边线是否笔直，检查内衬与面料成分。',
   '长款针织手套':'试握手机，再把手套塞进大衣袖口看厚度。',
   '棉质工装裤':'口袋放进手机再照镜子，检查侧边是否鼓起。',
   '标志运动上衣':'抬手做个伸展，检查下摆是否容易卷起。',
   '标志中筒袜':'先看尺码范围，确认袜筒高度能露出靴口。',
   '标志连帽围脖':'隔着大衣试戴，拉好拉链看下巴处会不会太紧。'
  };
  if(hints[n])return hints[n];
  return /鞋|靴/.test(n)?'穿厚袜试码，站起来走几步再决定。':/帽/.test(n)?'先试帽深，再挑颜色。':/包/.test(n)?'穿着羽绒服试背，看肩带余量。':/裤|裙/.test(n)?'穿自己的鞋试长度，坐下检查腰围。':/手套/.test(n)?'试着握拳，检查指尖余量。':/袜|耳饰|围脖/.test(n)?'结账前确认贴身配饰的退换条件。':'抬手看衣长，对照肩线和袖口位置。'
 }
 function tile(x,i){
  const r=cmpSeoul.status(x.id),num=String(i+1).padStart(2,'0'),v=x.g.id==='rr'?variants8(x).length:0;
  const deal=r.key==='worth',tag=deal?tag10(r):'';
  return '<article class="s6tile row8'+(deal?' deal10':'')+'">'+btn('product:'+x.id,
    '<span class="s6shot">'+photo(x)+'<b class="count8">'+num+'</b></span>'+
    '<span class="copy8"><span class="rank8">'+rankText(x)+(v>1?' · '+v+' 色':'')+'</span><strong>'+esc(x.p[0])+'</strong>'+koLine7(x.ko)+
    (deal?'<span class="spec10">'+esc(r.variant)+'</span>':'<span class="amt8">'+money(cost(x))+'<small>参考</small></span>')+
    '</span>'+(deal?'<span class="sale10">'+figures10(r)+saveTag10(r)+(tag?'<span class="until10">'+tag+'</span>':'')+'</span>':''),
    'pick8')+fav(x)+'</article>'
 }
 function shortlist10(rows,k){
  const seen=new Set(),out={};
  const labels={mu:'清洁护肤',clothes:'冬日穿搭',rr:'上装',da:'彩妆'};
  const feature=x=>+['2352','668','2337'].includes(x.sku)+2*!!state.hearts[x.id];
  for(const x of (k==='rr'?rows.slice().sort((a,b)=>feature(b)-feature(a)):rows)){
   if(!worth9(x)||!ok8(x)||restricted8(x))continue;
   const r=net9(x),key=r.series||x.id;
   if(seen.has(key))continue;
   seen.add(key);
   const name=r.cat||(k==='oy'?sections.oy.find(([,rule])=>rule.split('|').includes(x.category))?.[0]:labels[k])||x.category||'精选';
   (out[name]??=[]).push(x)
  }
  return Object.entries(out).map(([cat,a])=>[cat,a.sort((a,b)=>net9(b).pct-net9(a).pct||(a.rank||999)-(b.rank||999)).slice(0,20)])
 }
 function page(){
  if(group==='wish')return basket();
  if(group==='stores'){last='stores';pool=[];return directory8()}
  const k=parent(gid()),seq=sections[k],[nm,loc,,,ink]=stalls[k];
  last=gid();
  const ix=chosen8[k]??Math.max(0,seq.findIndex(a=>a[1]===group));
  const all=Object.entries(lists).filter(([id])=>parent(id)===k).flatMap(([,rows])=>rows);
  const categories=shortlist10(all,k),recommended=categories.flatMap(([,a])=>a);
  const rest=select8(k,ix);
  pool=recommended;otherPool=rest;
  const compare='<div class="edition10"><b>'+basis10+'</b><span>¥1 ≈ ₩'+fmt(rate)+'</span></div><div class="source10">国内价来自淘宝、天猫报价转载。门店同价未确认。</div>'+
   (recommended.length?categories.map(([cat,a])=>'<section class="select10"><h2>'+esc(cat)+' <small>'+a.length+' 款</small></h2>'+a.map(tile).join('')+'</section>').join(''):'<p class="norec9">暂无符合价差条件的同款</p>');
  const restUI='<details class="reference9"><summary>'+ic('book',18)+'<span>其他款式</span><small>仅供认款</small></summary><nav class="categories8" style="--cols8:'+Math.min(seq.length,3)+'" aria-label="本店品类">'+seq.map(([n],i)=>'<button type="button" data-cmd="cat8:'+i+'" aria-pressed="'+(ix===i)+'">'+n+'</button>').join('')+'</nav>'+
   '<div class="cap8"><b>'+seq[ix][0]+' · '+rest.length+' 款</b><small>'+sources8[k]+'</small></div>'+
   (rest.length?rest.map(tile).join(''):'<p class="s6empty">本类暂无其他款式。</p>')+'</details>';
  return '<section class="s6 rack8" style="--shop8:'+ink+'"><header>'+btn(fromTrip?'backTrip8':'bag',ic('back6',15)+(fromTrip?' 回行程':' 店铺'),'tail8')+btn('wish',ic('heart',16)+' 心愿单 <span id="s6n">'+wishSize()+'</span>','tail8')+'</header>'+
   '<div class="sname8"><h1>'+nm+'</h1><span>'+loc+'　<span lang="ko">'+shopKoNames7[k]+'</span></span></div>'+
   ticket8(k)+compare+'<div class="method10">'+btn('s6info:'+gid(),'比价口径与来源 '+ic('next6',12),'about8')+'</div>'+audit9(all)+restUI+'</section>'
 }
 function info(g){
  const k=parent(g),s=sections[k][chosen8[k]??0][1],id=k==='da'?s:k;
  modal('比价口径与来源','<p>2026/12/20 · 预算汇率 ¥1 ≈ ₩'+fmt(rate)+'。按韩国官网与国内单件或等量的公开价计算。国内取自淘优券或虎窝淘转载，会员、领券条件列在对应商品内。未计跨店凑单、淘金币、退税或支付优惠。</p>'+
   '<p>省幅按国内价计算。至少 20% 为优先购买，10% 至不足 20% 为值得考虑。以未取整的金额筛选，显示至小数一位。国内更低、韩方折扣在出发前结束或规格有冲突的款式不入选。单色价格、尺码或货号未单列时标明匹配依据。</p>'+
   '<p>每类按省幅排列，最多 20 款。'+(['rr','clothes'].includes(k)?'服饰每件不超过 '+yuan(500)+'。':'')+'韩方价格为查价日官网参考，未核实门店价格和库存。买入上限以国内参考价的九折换算，向下取整至韩元。</p>'+
   '<p>'+esc(note8[k])+' 另列的官网单品不计销量名次。</p>'+actions(link(gBy[id].url,'查看目录来源 ↗')))
 }
 function colors8(x){
  if(x.g.id!=='rr')return '';
  const v=variants8(x);return v.length<2?'':'<div class="colors8">'+v.map(t=>btn('product:'+t.id,esc(t.p[0].replace(base8(x)+' · ','')),t.id===x.id?'btn accent':'btn')).join('')+'</div>'
 }
 function detail(x){
  const [name,pr,desc,url,old]=x.p,k=x.g.id;
  const peers=worth9(x)?pool:otherPool;
  const list=peers.includes(x)?peers:x.g.id==='rr'&&peers.some(v=>base8(x)===base8(v))?peers.map(v=>base8(x)===base8(v)?x:v):[x],i=list.indexOf(x);
  const arrow=n=>i+n>=0&&i+n<list.length&&i>=0?btn('product:'+list[i+n].id,ic('arrow',21),'s6step '+(n<0?'s6prev':''),n<0?'上一款':'下一款'):'<span></span>';
  const label=x.archive?'旧收藏':rankText(x);
  modal(esc(x.g.name)+(label?' · '+esc(label):''),'<div class="s6detail"><div class="s6main">'+photo(x,true)+'</div><div class="s6pager">'+arrow(-1)+fav(x,true)+arrow(1)+'</div>'+
   '<h3>'+esc(name)+'</h3>'+skuText7(x)+colors8(x)+(net9(x)?'':'<div>'+money(cost(x))+' <small>'+priceSource7(x)+'</small></div>')+
   quote9(x)+actions(btn('ko7sku:'+x.id,'给店员看','btn accent'))+
   (desc&&!net9(x)?'<p>'+rich(desc)+'</p>':'')+
   actions((x.sku?btn('s6sku:'+x.id,ic('copy',15)+' '+esc(x.sku),'btn','复制商品编号 '+x.sku):''))+
   '<label>个人备注<textarea maxlength="300" rows="2" id="s6memo" placeholder="尺码、色号或想试的款式">'+esc(m()[x.id]||'')+'</textarea></label>'+
   actions(btn('s6note:'+x.id,'保存备注','btn accent')+btn('wish','查看心愿单'))+
   '<small>'+(k==='rr'?'序号不代表销量。':'')+'</small>'+
   actions((!net9(x)&&/^https?:\/\//i.test(url)?link(url,'商品来源 ↗'):'')+(!net9(x)&&x.legacy&&goodsPhotos[x.id]?.source&&goodsPhotos[x.id].source!==url?link(goodsPhotos[x.id].source,'图片来源 ↗'):''))+'</div>')
 }
 function wishrow(x,own){
  const {id}=x,bought=!!state.bought[id],note=own?x.note:m()[id],total=own?(x.unit==null?null:x.unit*x.qty):cost(x);
  const name=own?x.name:x.p[0],store=own?(x.shop||'自添物品')+' · '+x.qty+' 件':x.g.name;
  const img=own?ownImage(x.img):photo(x);
  return '<article class="s6entry'+(bought?' bought':'')+'"><div class="s6row">'+
   btn(own?(x.img?'myphoto:':'editwish:')+id:'product:'+id,img,'s6thumb',name)+
   btn((own?'editwish:':'product:')+id,'<small>'+esc(store)+'</small><strong>'+esc(name)+'</strong>'+(own?'':koLine7(x.ko))+money(total)+(own?'':'<small>'+priceSource7(x)+'</small>'),'s6label')+'</div>'+
   (note?'<p>'+esc(note)+'</p>':'')+'<div class="s6opts">'+boughtBtn(id)+
   (own?btn('editwish:'+id,'编辑','plain')+btn('removewish:'+id,'删除','plain'):btn('like:'+id,'移除','plain'))+'</div></article>'
 }
 function basket(){
  const all=picklist(),n=wishSize(),got=[...all,...state.personal].filter(x=>state.bought[x.id]).length;
  return '<section class="s6"><header class="s6head"><h1>心愿单</h1>'+btn('s6back','返回逛店 '+ic('arrow',16),'s6goto')+'</header>'+
   '<div class="s6total"><strong>'+n+' 款 · 已买 '+got+' 款</strong>'+money(wishes())+'</div>'+
   '<div class="s6tools">'+btn('editwish','＋ 添加物品','btn accent')+(n?btn('copywish',ic('copy',16)+' 复制清单','btn'):'')+'</div>'+
   '<small>'+(saved?'仅存本机浏览器。':'本机保存受限，请复制清单备份。')+'合计包含已买款，不计待定价格。</small>'+
   (n?state.personal.map(x=>wishrow(x,true)).join('')+all.map(x=>wishrow(x,false)).join(''):'<div class="s6empty">'+ic('heart',32)+'<p>点商品上的爱心，或自己添加想买的物品。</p>'+btn('bag','逛店手册','btn')+'</div>')+'</section>'
 }
 function update(x){
  keep(x);save();
  if(tab!=='bag'||group==='wish')render(true);
  else if(x.g.id==='rr'&&worth9(x)&&!pool.includes(x)){render(true)}
  else{
   const heart=document.querySelector('.s6tile [data-cmd="like:'+x.id+'"]');
   if(heart)heart.outerHTML=fav(x);
   if($('#s6n'))$('#s6n').textContent=wishSize()
  }
 }
 function act(cmd){
  const [c,id]=cmd.split(':'),x=index.get(id);
  if(c==='wish'){if(tab==='bag'&&group!=='wish')resume=window.scrollY;else if(tab!=='bag'){resume=0;last='stores'}return false}
  if(c==='bag'||c==='allshops'||c==='deals'){fromTrip=null;group='stores';resume=0;go('bag');return true}
  if(c==='backTrip8'&&fromTrip){const {d,y}=fromTrip;fromTrip=null;didx=d;go('trip');window.scrollTo(0,y);return true}
  if(c==='shop'&&gBy[id]){fromTrip=tab==='trip'?{d:didx,y:window.scrollY||0}:null;const k=parent(id);chosen8[k]=Math.max(0,sections[k].findIndex(a=>a[1]===id));resume=0;return false}
  if(c==='cat8'){
   const k=parent(gid());if(!sections[k][+id])return true;
   chosen8[k]=+id;const open=$('.ticket8')?.open,audit=$('.audit9')?.open;
   render(true);if($('.reference9'))$('.reference9').open=true;if(audit&&$('.audit9'))$('.audit9').open=true;if(open&&$('.ticket8'))$('.ticket8').open=true;
   const nav=$('.categories8');if(nav?.getBoundingClientRect&&nav.getBoundingClientRect().top<0)nav.scrollIntoView({block:'start'});
   return true
  }
  if(c==='product'&&x)detail(x);
  else if((c==='like'||c==='want')&&x){
   state.hearts[id]=!state.hearts[id];update(x);
   if(c==='want'&&$('.s6save'))$('.s6save').outerHTML=fav(x,true);
   toast(state.hearts[id]?'已加入心愿单':'已移出心愿单')
  }
  else if(c==='s6note'&&x){
   const val=$('#s6memo').value.trim();if(val)m()[id]=val;else delete m()[id];
   update(x);$('#s6memo')?.blur();toast(saved?'已保存备注':'备注仅在本次打开时保留')
  }
  else if(c==='s6sku'&&x)copy(x.sku);
  else if(c==='s6back'){group=last;go('bag');window.scrollTo(0,resume)}
  else if(c==='s6info'&&gBy[id])info(id);
  else if(c==='copywish'){
   const rows=['首尔购物心愿单'],plus=(id,n,v,d)=>rows.push((state.bought[id]?'☑ ':'☐ ')+n+'　'+(v==null?'价格待定':'₩'+fmt(v,0)+' ≈ ¥'+fmt(v/rate))+'　'+d);
   for(const a of state.personal)plus(a.id,a.name+' × '+a.qty,a.unit==null?null:a.unit*a.qty,[a.shop,a.note].filter(Boolean).join(' · '));
   for(const a of picklist())plus(a.id,[a.p[0],a.ko,a.model].filter(Boolean).join(' / '),cost(a),[a.g.name,a.sku,m()[a.id]].filter(Boolean).join(' · '));
   copy([...rows,'已定价合计 ₩'+fmt(wishes(),0)+' ≈ ¥'+fmt(wishes()/rate)].join('\n'))
  }
  else return false;
  return true
 }
 return {install,page,act,items:index}
})();
function installShop6(){shelf6.install()}
function shop6(){return shelf6.page()}
function shopAction6(cmd){return shelf6.act(cmd)}
