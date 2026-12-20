'use strict';
/* This index leaves the original 40 positions intact for the guide and comparison tool.
   Catalog IDs reflect the actual store SKU. The visible ordering is separate. */
const shelf6=(()=>{
 const index=new Map(), lists={}, sources={}, gBy={}, first=['oy','rr','mu','da','clothes'];
 const navNames=['欧利芙洋','RR','MUSINSA','大创','现代百货'];
 const titles={oy:'彩妆销售榜',rr:'官网陈列',mu:'11 月综合榜',da:'彩妆',puff:'工具',clothes:'衣服',shoes:'鞋子',extra:'街头款'};
 const sub={da:['da','puff'],clothes:['clothes','shoes','extra']};
 const parent=k=>k==='puff'?'da':['shoes','extra'].includes(k)?'clothes':k;
 const gid=()=>gBy[group]?group:'oy';
 const code=url=>String(url||'').match(/(?:[?&](?:goodsNo|product_no)=|\/products\/|\/daiso\/)([a-z0-9]+)/i)?.[1]||String(url||'').match(/\/product\/[^/]+\/(\d+)/)?.[1]||'';
 let filter='',q='',openSearch=false,last='oy',resume=0,pool=[],limit=24,observer,delay;
 const m=()=>state.journal6;
 const money=p=>p==null||!Number.isFinite(p)?'<small>价格待确认</small>':pair(p);
 const cost=x=>compareNet(x.id)??x.p[1];
 const discount=x=>x.p[4]>x.p[1]&&x.p[1]>0;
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
   lists[k]=rows.concat(original.filter(x=>!matched.has(x.id)));
  }
  for(const [id,v] of Object.entries(state.shelf6)){
   if(!index.has(id)&&gBy[v?.k]&&Array.isArray(v.p)&&id.startsWith(v.k+'-n')){
    index.set(id,{...v,id,g:gBy[v.k],archive:true,rank:null,legacy:false})
   }
  }
  // plug in through picklist so the existing totals, copy and personal editors stay consistent
  picklist=()=>Array.from(index.values()).filter(x=>state.hearts[x.id]);
  document.addEventListener('input',e=>{
   if(e.target.id!=='s6query')return;
   q=e.target.value;clearTimeout(delay);delay=setTimeout(()=>{if($('#s6results'))resetGrid()},130)
  });
  document.addEventListener('keydown',e=>{if(e.target.id==='s6query'&&e.key==='Enter'){e.preventDefault();e.target.blur()}});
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
 function source(k){
  if(k==='rr')return '按官网陈列顺序，含不同配色。韩文为检索译名，请用英文原名和款号核对。序号仅用于查找，不能推断销量。官网与汉南店的折扣、库存可能不同。';
  if(k==='mu')return 'MUSINSA 美妆 11 月综合榜全 10 款。价格取自官网商品或分类页面，弘大门店库存和套装内容请现场确认。';
  if(k==='oy')return '韩国线上彩妆销售榜。价格可能含活动折扣或优惠券，弘大店的库存和到手价以现场为准。';
  return gBy[k].info
 }
 function rankText(x){
  if(!x.rank)return '';
  return x.g.id==='rr'?'展品 '+x.rank:'第 '+x.rank+' 名'
 }
 function pick(k){
  const x=lists[k],key=q.trim().toLowerCase().split(/\s+/);
  return x.filter(v=>(q.trim()||filter==='heart'||!['tao','equal'].includes(cmpSeoul.status(v.id).key))&&(filter==='sale'?discount(v):filter==='cap'?cost(v)!=null&&cost(v)<=500*rate:filter==='heart'?state.hearts[v.id]:true)
   &&(!q.trim()||key.every(t=>[v.p[0],v.p[2],v.ko,v.original,v.model,v.sku,v.g.name,v.category].join(' ').toLowerCase().includes(t))))
 }
 function fav(x,wide=false){
  const on=state.hearts[x.id];
  return btn((wide?'want:':'like:')+x.id,ic('heart',wide?18:20)+(wide?(on?'已收藏':'加入心愿单'):''),(wide?'s6save':'s6like')+(on?' is-on':''),(on?'移出心愿单 ':'加入心愿单 ')+x.p[0])
 }
 function tile(x){
  const r=cmpSeoul.status(x.id),flag=x.rank?String(x.rank).padStart(2,'0')+(x.g.id==='rr'?' 号':''):'';
  return '<article class="s6tile">'+btn('product:'+x.id,'<span class="s6shot">'+photo(x)+(flag?'<b class="s6number">'+esc(flag)+'</b>':'')+(r.key==='worth'?'<span class="s6off">韩国省 '+r.pct+'%</span>':'')+'</span><strong>'+esc(x.p[0])+'</strong>'+koLine7(x.ko)+money(cost(x))+'<small>'+priceSource7(x)+'</small>','s6open')+fav(x)+btn('cmp:one:'+x.id,r.label==='待核价'?'比价　↗':r.label,'inlineprice7 '+r.key)+'</article>'
 }
 function heading(k){
  const subkey=parent(k);
  const title=(sub[subkey]?'店内查款':titles[k])+ ' · '+(filter||q.trim()||pool.length!==lists[k].length?pool.length+' / ':'')+lists[k].length+(k==='rr'?' 个款色':' 款');
  return '<div class="brand7">'+koLine7(shopKoNames7[subkey])+(subkey==='rr'?'含韩文检索译名':'')+'</div><div class="s6caption">'+btn('s6info:'+k,esc(title)+' <span>ⓘ</span>','s6how','查看选品与价格说明，'+title)+btn('deal:'+gBy[k].deal,ic('ticket',16)+' 优惠','s6promo')+'</div>'
 }
 function appendButton(){
  return pool.length>limit?btn('s6more','继续浏览 · 还有 '+(pool.length-limit)+' 款','s6more'):''
 }
 function results(){
  pool=pick(gid());
  return heading(gid())+(pool.length?'<div id="s6grid">'+pool.slice(0,limit).map(tile).join('')+'</div>'+appendButton():'<div class="s6empty"><p>没有匹配的商品</p>'+btn('s6clear','清除筛选','btn')+'</div>')
 }
 function observe(){
  observer?.disconnect();
  if(typeof IntersectionObserver==='undefined'||!$('.s6more'))return;
  observer=new IntersectionObserver(a=>{if(a.some(z=>z.isIntersecting&&z.target.isConnected))more()},{rootMargin:'500px 0px'});
  observer.observe($('.s6more'))
 }
 function more(){
  const grid=$('#s6grid');if(!grid||limit>=pool.length)return;
  $('.s6more')?.remove();grid.insertAdjacentHTML('beforeend',pool.slice(limit,limit+24).map(tile).join(''));limit+=24;
  grid.insertAdjacentHTML('afterend',appendButton());observe()
 }
 function resetGrid(){
  limit=24;$('#s6results').innerHTML=results();observe()
 }
 function page(){
  const k=gid(),p=parent(k);observer?.disconnect();
  if(group==='wish')return basket();
  last=k;
  const shortcuts=first.map((a,i)=>btn('shop:'+a,navNames[i],'s6tab'+(p===a?' current':''))).join('');
  const subtitle=sub[p]?'<div class="s6subs">'+sub[p].map(a=>btn('shop:'+a,titles[a],'s6sub'+(k===a?' current':''))).join('')+'</div>':'';
  const filters=[['','全部'],['cap','¥500 内'],['sale','网页折扣'],['heart','已收藏']].filter(([a])=>a!=='sale'||lists[k].some(discount));
  const search='<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/></svg>';
  const suggestions=k==='oy'?Array.from(new Set(lists[k].map(x=>x.category).filter(Boolean))):k==='rr'?['羽绒','长袖','开衫','鞋','短靴','夹克','帽','裤','包','手套']:[];
  const hints=suggestions.length?'<div class="s6hints" aria-label="常搜品类">'+suggestions.map(t=>btn('s6hint:'+t,esc(t),'s6sub')).join('')+'</div>':'';
  if(typeof requestAnimationFrame!=='undefined')requestAnimationFrame(observe);
  return '<section class="s6 s6-'+k+'"><header class="s6head"><h1>逛店手册</h1>'+btn('wish',ic('heart',18)+' 心愿单 <b id="s6n">'+wishSize()+'</b>','s6goto')+'</header>'+btn('cmp:all','<b>韩国值得买　'+cmpSeoul.worthCount()+' 款</b><span>淘宝与门店比价 '+ic('next6',14)+'</span>','worth7')+'<nav aria-label="选择店铺" class="s6nav">'+shortcuts+'</nav>'+subtitle+
   '<div class="s6filters">'+filters.map(([a,n])=>btn('s6filter:'+a,n,'s6filter'+(filter===a?' current':''))).join('')+btn('s6find',openSearch?ic('close',20):search,'s6find',openSearch?'关闭搜索':'搜索本店商品')+'</div>'+
   (openSearch?'<input type="search" placeholder="搜本店名称、货号或颜色" id="s6query" aria-label="搜索本店" maxlength="90" enterkeyhint="search" value="'+esc(q)+'">'+hints:'')+
   '<div id="s6results">'+results()+'</div><footer>'+btn('cmp:all','淘宝与门店比价','plain')+btn('s6top','回到顶部 ↑','plain')+'</footer></section>'
 }
 function info(k){
  const g=gBy[k],num=sources[k].length;
  modal(esc(g.name),'<div class="s6detail"><h3>'+esc(g.brand)+'</h3><p>'+rich(source(k))+'</p>'+
   (num?'<small>收录官网 '+num+' 条'+(lists[k].length>num?'，另附原精选 '+(lists[k].length-num)+' 款':'')+'。榜单和标价会变化。</small>':'')+
   '<small>12 月 20 日整理，参考汇率 ¥1 ≈ ₩'+fmt(rate)+'。预算筛选按单件 '+yuan(500)+' 计算，已记录的到手价优先。</small>'+
   actions(btn('deal:'+g.deal,'查看优惠')+btn('cmp:all','淘宝与门店比价')+btn('budget','调整汇率')+link(g.url,'查看来源 ↗'))+'</div>')
 }
 function detail(x){
  const [name,pr,desc,url,old]=x.p,k=x.g.id;
  const list=pool.includes(x)?pool:lists[k],i=list.indexOf(x);
  const arrow=n=>i+n>=0&&i+n<list.length&&i>=0?btn('product:'+list[i+n].id,ic('arrow',21),'s6step '+(n<0?'s6prev':''),n<0?'上一款':'下一款'):'<span></span>';
  const label=x.archive?'旧收藏':rankText(x);
  modal(esc(x.g.name)+(label?' · '+esc(label):''),'<div class="s6detail"><div class="s6main">'+photo(x,true)+'</div><div class="s6pager">'+arrow(-1)+fav(x,true)+arrow(1)+'</div>'+
   '<h3>'+esc(name)+'</h3>'+skuText7(x)+'<div>'+money(cost(x))+' <small>'+priceSource7(x)+'</small></div>'+
   actions(btn('ko7sku:'+x.id,'给店员看','btn accent')+compareBtn(x.id))+
   (desc?'<p>'+rich(desc)+'</p>':'')+
   actions((x.sku?btn('s6sku:'+x.id,ic('copy',15)+' '+esc(x.sku),'btn','复制商品编号 '+x.sku):'')+btn('deal:'+x.g.deal,'优惠条件'))+
   '<label>个人备注<textarea maxlength="300" rows="2" id="s6memo" placeholder="尺码、色号或想试的款式">'+esc(m()[x.id]||'')+'</textarea></label>'+
   actions(btn('s6note:'+x.id,'保存备注','btn accent')+btn('wish','查看心愿单'))+
   '<small>'+(k==='rr'?'按官网陈列顺序，序号不代表销量。':'')+'网页标价可能含券。价格、赠品和库存请在门店确认。</small>'+
   actions((/^https?:\/\//i.test(url)?link(url,'商品来源 ↗'):'')+(x.legacy&&goodsPhotos[x.id]?.source&&goodsPhotos[x.id].source!==url?link(goodsPhotos[x.id].source,'图片来源 ↗'):'')+btn('s6info:'+k,'选品说明'))+'</div>')
 }
 function wishrow(x,own){
  const {id}=x,bought=!!state.bought[id],note=own?x.note:m()[id],total=own?(x.unit==null?null:x.unit*x.qty):cost(x);
  const name=own?x.name:x.p[0],store=own?(x.shop||'自添物品')+' · '+x.qty+' 件':x.g.name;
  const img=own?ownImage(x.img):photo(x);
  return '<article class="s6entry'+(bought?' bought':'')+'"><div class="s6row">'+
   btn(own?(x.img?'myphoto:':'editwish:')+id:'product:'+id,img,'s6thumb',name)+
   btn((own?'editwish:':'product:')+id,'<small>'+esc(store)+'</small><strong>'+esc(name)+'</strong>'+(own?'':koLine7(x.ko))+money(total)+(own?'':'<small>'+priceSource7(x)+'</small>'),'s6label')+'</div>'+
   (note?'<p>'+esc(note)+'</p>':'')+'<div class="s6opts">'+boughtBtn(id)+
   (own?btn('editwish:'+id,'编辑','plain')+btn('removewish:'+id,'删除','plain'):btn('cmp:one:'+id,cmpSeoul.status(id).label==='待核价'?'比价':cmpSeoul.status(id).label,'plain')+btn('product:'+id,'备注','plain')+btn('like:'+id,'移除','plain'))+'</div></article>'
 }
 function basket(){
  const all=picklist(),n=wishSize(),got=[...all,...state.personal].filter(x=>state.bought[x.id]).length;
  return '<section class="s6"><header class="s6head"><h1>心愿单</h1>'+btn('s6back','返回逛店 '+ic('arrow',16),'s6goto')+'</header>'+
   '<div class="s6total"><strong>'+n+' 款 · 已买 '+got+' 款</strong>'+money(wishes())+'</div>'+
   '<div class="s6tools">'+btn('editwish','＋ 添加物品','btn accent')+(n?btn('copywish',ic('copy',16)+' 复制清单','btn'):'')+btn('cmp:all','中韩比价','plain')+'</div>'+
   '<small>'+(saved?'仅存本机浏览器。':'本机保存受限，请复制清单备份。')+'合计包含已买款，不计待定价格。</small>'+
   (n?state.personal.map(x=>wishrow(x,true)).join('')+all.map(x=>wishrow(x,false)).join(''):'<div class="s6empty">'+ic('heart',32)+'<p>点商品上的爱心，或自己添加想买的物品。</p>'+btn('shop:rr','逛逛 RR','btn')+'</div>')+'</section>'
 }
 function update(x){
  keep(x);save();
  if(tab!=='bag'||group==='wish'||filter==='heart')render(true);
  else{
   const heart=document.querySelector('.s6tile [data-cmd="like:'+x.id+'"]');
   if(heart)heart.outerHTML=fav(x);
   if($('#s6n'))$('#s6n').textContent=wishSize()
  }
 }
 function act(cmd){
  const [c,id]=cmd.split(':'),x=index.get(id);
  if(c==='wish'){if(tab==='bag'&&group!=='wish')resume=window.scrollY;else if(tab!=='bag')resume=0;return false}
  if(c==='shop'||c==='bag'){if(c==='shop'||group==='wish'){filter=q='';openSearch=false;limit=24;resume=0}return false}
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
  else if(c==='s6hint'&&$('#s6query')){
   q=q===id?'':id;$('#s6query').value=q;clearTimeout(delay);resetGrid()
  }
  else if(c==='s6more')more();
  else if(c==='s6top')window.scrollTo(0,0);
  else if(c==='s6find'||c==='s6filter'||c==='s6clear'){
   if(c==='s6find'){openSearch=!openSearch;if(!openSearch)q=''}
   if(c==='s6filter')filter=filter===id?'':id;
   if(c==='s6clear'){filter=q='';openSearch=false}
   limit=24;render(true);if(c==='s6find'&&openSearch)$('#s6query')?.focus()
  }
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
