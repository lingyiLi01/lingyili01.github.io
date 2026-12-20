"use strict";
/* Local two-person ledger. Settlement happens outside this page. */
const duoAction=(()=>{
 const defaults=['旅伴 A','旅伴 B'], D=()=>state.duo??={names:[...defaults],rows:[]};
 const button=(op,label,cl='btn')=>btn('duo:'+op,label,cl);
 const show=(title,body)=>modal(title,'<div class="duo5">'+body+'<div id="d5Error" role="alert"></div></div>');
 const buttonRow=s=>'<div class="d5bar">'+s+'</div>';
 const valid=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b;
 const cash=n=>'₩'+fmt(n,0)+' ≈ ¥'+fmt(n/rate);
 const person=i=>esc(D().names[i]);
 const fresh=()=> 'd'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
 const warn=msg=>{let err=$('#d5Error');if(err){err.textContent=msg;err.scrollIntoView?.({block:'nearest'})}else toast(msg)};
 function commit(fn){fn();save();render(true)}
 function items(){
   return [...state.personal.map(({id,name,unit,qty,shop,note})=>({id,name,unit,qty,shop,note,b:!!state.bought[id]})),...picklist().map(({id,p,g})=>({id,name:p[0],unit:(typeof compareNet==='function'?compareNet(id):null)??p[1],qty:1,shop:g.name,note:'',b:!!state.bought[id]}))]
 }
 function sums(){
   let total=0,paid=[0,0],owed=[0,0],trans=0;
   for(let r of D().rows){
     if(r.send){trans+=r.payer?-r.amount:r.amount;continue}
     total+=r.amount;paid[r.payer]+=r.amount;owed[0]+=r.part;owed[1]+=r.amount-r.part
   }
   const diff=paid[0]-owed[0]+trans,from=diff>0?1:0;
   return {total,paid,owed,diff:Math.abs(diff),from,to:1-from}
 }
 const settlement=t=>t.diff?D().names[t.from]+' 转给 '+D().names[t.to]+' '+cash(t.diff):'两人无需补差';
 const dayLabel=d=>d?'12 月 '+d+' 日':'行前';
 function rowText(r,names){
   const who=names[r.payer];
   return r.send?who+' 已还给 '+names[1-r.payer]:who+' 付款 · '+(r.pct===50?'平分':r.pct===0?names[1]+' 自用':r.pct===100?names[0]+' 自用':names[0]+' 分担 '+r.pct+'%')
 }
 function bill(){
   let d=D(),t=sums();
   let totals='<section class="d5total"><div class="d5top"><b>共 '+d.rows.filter(r=>!r.send).length+' 笔消费</b>'+button('names','改昵称','plain')+'</div><div class="d5big">'+pair(t.total)+'</div>'+
    '<div class="d5people">'+d.names.map((n,i)=>'<div><strong>'+esc(n)+'</strong><small>已付 '+pair(t.paid[i])+'</small><small>应摊 '+pair(t.owed[i])+'</small></div>').join('')+'</div>'+
    '<div class="d5due">'+(t.diff?'<b>'+person(t.from)+' 转给 '+person(t.to)+'</b>'+pair(t.diff):'两人无需补差')+'</div>'+
    (t.diff?button('repay','记录已还款','plain'):'')+'</section>';
   show('两人分账',totals+buttonRow(button('add','＋ 记一笔','btn accent')+button('pick',ic('bag',16)+' 购物记账'))+
     buttonRow(button('share','和旅伴交换清单')+button('summary',ic('copy',15)+' 复制对账单'))+
     '<small>仅记录实际花费，不影响行程预算。以韩元结算，人民币随手册汇率换算。还款单列，不计入消费。'+(!saved?'当前浏览器无法保存，离开前请导出。':'')+'</small>'+
     (d.rows.length?'<h3>全部记录</h3>'+d.rows.map(r=>'<article class="d5entry"><small>'+dayLabel(r.day)+' · '+esc(rowText(r,d.names))+'</small><div class="d5top"><b>'+esc(r.name)+'</b>'+pair(r.amount)+'</div><div class="d5ops">'+(r.send?'':button('edit:'+r.id,'编辑','plain'))+button('del:'+r.id,'删除','plain')+'</div></article>').join(''):
      '<div class="d5empty">两个人吃饭可以平分，替朋友买的东西选对方自用。记完就能看到谁要补多少钱。</div>'))
 }
 function names(){show('旅伴昵称','<small>改昵称会同步到已有记录。两个人要用不同的名字，方便交换账单。</small>'+
    D().names.map((n,i)=>'<label>旅伴 '+(i+1)+'<input id="d5Name'+i+'" maxlength="12" value="'+esc(n)+'"></label>').join('')+
    buttonRow(button('bill','返回')+button('rename','保存昵称','btn accent')))}
 function rename(){
   const n=[0,1].map(i=>$('#d5Name'+i).value.trim());
   if(!n[0]||!n[1]||n[0]===n[1])return warn('请填两个不同的昵称。');
   commit(()=>{D().names=n});bill()
 }
 function pick(){
   let w=items(),d=D();
   show('购物记账',buttonRow(button('bill','两人分账')+btn('wish','我的心愿单'))+
   '<p>选一件商品，核对实际付款总额和归属。记账后同步勾选已买。重复点同件会打开原账单。</p>'+
   (w.length?w.map(x=>{
      let r=d.rows.find(v=>v.item===x.id);
      return '<div class="d5entry"><div class="d5top"><b>'+esc(x.name)+' × '+x.qty+'</b>'+(x.unit===null?'待定':pair(x.unit*x.qty))+'</div><small>'+esc(x.shop)+' '+esc(x.note)+'</small>'+
      buttonRow(button('bought:'+x.id,x.b?'✓ 已买到':'标为已买',x.b?'btn mapbtn':'btn')+button('expense:'+x.id,r?'已记 · 编辑':'核价记账','btn accent'))+'</div>'
   }).join(''):'<div class="d5empty">心愿单里打了爱心的款式和手动添加的物品会出现在这里。</div>'))
 }
 const dayNow=()=>{const k=new Date(Date.now()+32400000).toISOString().slice(0,10);return /^2026-12-(28|29|30|31)$/.test(k)?Number(k.slice(-2)):0};
 let draft=null;
 function editor(record=null,product=null){
   draft={record,product};
   const r=record||{name:product?.name||'',amount:product?.unit!=null?product.unit*product.qty:'',pct:product?100:50,payer:0,day:dayNow()};
   const option=(v,label,selected)=>'<option value="'+v+'"'+(selected?' selected':'')+'>'+label+'</option>';
   let val=[0,50,100].includes(r.pct)?r.pct:-1;
   show(record?'编辑消费':product?'核对实付金额':'记一笔消费',
    (product?'<small>共 '+product.qty+' 件，已填参考总价，请按小票核对。默认由 '+person(0)+' 自用。</small>':'')+
    '<label>消费名称<input id="d5Title" maxlength="70" value="'+esc(r.name)+'" placeholder="例如　弘大猪骨汤"></label>'+
    '<div class="d5inputs"><label>实付总额 · 韩元<input type="number" inputmode="numeric" min="1" max="10000000000000" id="d5Amount" placeholder="例 53000" value="'+r.amount+'"></label>'+
    '<label>日期<select id="d5Day">'+[0,28,29,30,31].map(d=>option(d,dayLabel(d),d===r.day)).join('')+'</select></label></div>'+
    '<label>谁付的钱<select id="d5Payer">'+[0,1].map(i=>option(i,person(i),r.payer===i)).join('')+'</select></label>'+
    '<label>谁来分摊<select id="d5Rule">'+[[50,'两人平分'],[100,person(0)+' 自用'],[0,person(1)+' 自用'],[-1,'自定比例']].map(([v,k])=>option(v,k,v===val)).join('')+'</select></label>'+
    '<label id="d5Custom"'+(val===-1?'':' hidden')+'>'+person(0)+' 分担百分比（0–100）<input type="number" id="d5Pct" min="0" max="100" inputmode="numeric" value="'+r.pct+'"></label>'+
    '<div id="d5Preview" aria-live="polite"></div>'+buttonRow(button(product?'pick':'bill','取消')+button('save','保存这笔','btn accent')));
   previewSum()
 }
 function values(){
   const amount=Number($('#d5Amount').value),payer=+$('#d5Payer').value,rule=+$('#d5Rule').value;
   const pct=rule===-1?($('#d5Pct').value===''?NaN:+$('#d5Pct').value):rule;
   let part=payer===0?Math.round(amount*pct/100):amount-Math.round(amount*(100-pct)/100);
   return {amount,payer,pct,part,day:+$('#d5Day').value,name:$('#d5Title').value.trim(),ok:valid(amount,1,1e13)&&valid(pct,0,100)}
 }
 function previewSum(){
   if(!$('#d5Amount'))return;
   let v=values();
   $('#d5Custom').hidden=+$('#d5Rule').value!==-1;
   $('#d5Preview').innerHTML=v.ok?'<div class="d5top">消费合计 '+pair(v.amount)+'</div>'+[v.part,v.amount-v.part].map((n,i)=>'<div class="d5top">'+person(i)+' '+pair(n)+'</div>').join(''):'请填写正整数韩元和有效分摊比例。'
 }
 for(let action of ['input','change'])document.addEventListener(action,e=>{if(/^d5(Amount|Payer|Pct|Rule)$/.test(e.target?.id))previewSum()});
 function saveRow(){
   if(!draft)return;
   let {record,product}=draft,d=D(),{ok,...v}=values();
   if(!v.name)return warn('请先填消费名称。');
   if(!ok)return warn('金额请用正整数韩元，占比填写 0–100 的整数。');
   if(!record&&d.rows.length>=500)return warn('账本已达 500 笔，请先导出整理。');
   const r={...v,id:record?.id||fresh(),item:record?.item||product?.id||'',send:false};
   commit(()=>{if(record)d.rows=d.rows.map(x=>x.id===r.id?r:x);else d.rows.unshift(r);if(product)state.bought[product.id]=true});
   draft=null;bill()
 }
 function repay(confirm){
   let t=sums();if(!t.diff)return bill();
   if(!confirm)return show('已完成还款？','<b>'+esc(settlement(t))+'</b><p>仅在你们已经实际还清这笔差额后记录。这里只记账，不会发起转账。</p>'+buttonRow(button('bill','取消')+button('paid','已足额还款','btn accent')));
   if(D().rows.length>=500)return warn('账本已满，请导出整理。');
   commit(()=>D().rows.unshift({id:fresh(),day:dayNow(),payer:t.from,send:true,name:'旅伴还款',amount:t.diff,pct:0,part:0,item:''}));bill()
 }
 function summary(){
   let d=D(),t=sums();
   return copy(['首尔 · 两人对账单',...d.rows.map(r=>dayLabel(r.day)+' '+r.name+'　'+cash(r.amount)+' · '+rowText(r,d.names)),
    '消费共 '+cash(t.total),...d.names.map((n,i)=>n+' 已付 '+cash(t.paid[i])+'，应摊 '+cash(t.owed[i])),settlement(t),'人民币按 ¥1 ≈ ₩'+fmt(rate)+' 估算'].join('\n'))
 }
 /* Only names, expenses and the text of the selected shopping list can leave
    this device. Import validates the format before showing a merge preview. */
 let pending=null,outText='';
 function share(){
   pending=null;
   show('与旅伴交换清单','<section class="d5total"><b>心愿单 '+wishSize()+' 款　·　账本 '+D().rows.length+' 笔</b><p>旅伴没有手册也能读文字版。双方都在用手册时，发送快照，再由对方预览合并。</p>'+
    buttonRow(button('list','复制购物清单')+button('summary','复制对账单'))+'</section>'+
    '<h3>发送快照</h3><small>选好内容后可核对文字，再复制或下载。不会自动发送。</small>'+
    buttonRow(button('out:w','只发心愿单')+button('out:b','只发账本')+button('out:a','两项都发'))+
    '<h3>收到快照</h3><small>在下方粘贴完整快照，或选择对方发来的文件。导入前会显示明细。</small>'+
    '<label class="d5file">选择快照文件<input type="file" id="d5Import" accept=".json,application/json,.txt,text/plain"></label>'+
    '<textarea id="d5Paste" placeholder="粘贴旅伴发来的快照文本" aria-label="快照文本" maxlength="2000000" rows="3"></textarea>'+
    button('read','预览合并','primary')+'<small>仅在当前浏览器保存。交换需双方手动操作，名单不含照片。请只发送给可信任的旅伴。</small>'+
    buttonRow(btn('wish','我的心愿单')+button('bill','两人分账')))
 }
 function describe(w,r,names){
   return (w.length?'<h3>心愿单 · '+w.length+' 款</h3>'+w.map(x=>'<p>'+(x.b?'☑ ':'☐ ')+esc(x.name)+' × '+x.qty+'　'+(x.unit===null?'待定':pair(x.unit*x.qty))+'<small>'+esc(x.shop)+' '+esc(x.note)+'</small></p>').join(''):'')+
    (r.length?'<h3>账本 · '+r.length+' 笔</h3>'+r.map(x=>'<p>'+esc(x.name)+'　'+pair(x.amount)+'<small>'+dayLabel(x.day)+' · '+esc(rowText(x,names))+'</small></p>').join(''):'')
 }
 function outgoing(mode){
   let w=mode==='b'?[]:items(),r=mode==='w'?[]:D().rows,n=r.length?D().names:[];
   if(!w.length&&!r.length)return warn('还没有这一类记录，可以先添加再分享。');
   outText=JSON.stringify({format:'seoul-26-v1',n,w,r});
   if(w.length>1000||outText.length>1800000)return warn('内容太多，请减少项目或分开发送。');
   show('核对要发送的内容','<small>快照含下列文字、价格和状态。请检查是否有私密备注。对方可在同行版或离线手册的「交换清单」中导入。</small>'+
    describe(w,r,n)+buttonRow(button('clip',ic('copy',15)+' 复制快照','btn accent')+button('download','下载文件'))+
    '<details><summary>查看可复制的快照文本</summary><textarea readonly aria-label="快照原文" rows="5">'+esc(outText)+'</textarea></details>'+button('share','返回交换清单','plain'))
 }
 function download(){
   const url=URL.createObjectURL(new Blob([outText],{type:'application/json;charset=utf-8'}));
   const a=document.createElement('a');a.href=url;a.download='首尔同行-'+Date.now()+'.json';
   $('#d5Error').append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
 }
 function snapshot(text){
   const check=x=>{if(!x)throw Error('format')};
   const str=(x,l,min=0)=>{check(typeof x==='string'&&x.length<=l&&x.trim().length>=min&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u202a-\u202e\u2066-\u2069]/.test(x));return x};
   check(text.length<2000000);
   const x=JSON.parse(text.trim());
   check(x.format==='seoul-26-v1'&&Array.isArray(x.w)&&Array.isArray(x.r)&&Array.isArray(x.n)&&x.w.length<=1000&&x.r.length<=500&&x.w.length+x.r.length>0);
   let ids=new Set(),goods=new Set(shops.flatMap(g=>g.items.map((_,i)=>g.id+'-'+i)));
   const goodId=id=>typeof id==='string'&&(goods.has(id)||/^my[a-z0-9]{4,50}$/.test(id));
   let n=[];
   if(x.r.length){check(x.n.length===2);n=x.n.map(a=>str(a,12,1));check(n[0]!==n[1])}
   const w=x.w.map(({id,name,shop,note,qty,unit,b})=>{
     check(goodId(id)&&!ids.has(id)&&valid(qty,1,999)&&(unit===null||valid(unit,0,1e10))&&typeof b==='boolean');ids.add(id);
     if(goods.has(id)){
       let [s,i]=id.split('-'),g=shops.find(x=>x.id===s);
       return {id,name:g.items[i][0],unit:(typeof compareNet==='function'?compareNet(id):null)??g.items[i][1],shop:g.name,note:'',qty:1,b}
     }
     return {id,name:str(name,70,1),shop:str(shop,60),note:str(note,300),qty,unit,b}
   });
   const r=x.r.map(({id,name,amount,payer,pct,part,day,item,send})=>{
     check(typeof id==='string'&&/^d[a-z0-9]{5,44}$/.test(id)&&!ids.has(id)&&typeof send==='boolean'&&valid(amount,1,send?5e15:1e13)&&valid(payer,0,1)&&valid(pct,0,100)&&valid(part,0,amount)&&[0,28,29,30,31].includes(day)&&(item===''||goodId(item)));
     check(send?(part===0&&pct===0&&item===''):part===(payer===0?Math.round(amount*pct/100):amount-Math.round(amount*(100-pct)/100)));
     ids.add(id);return {id,name:send?'旅伴还款':str(name,70,1),amount,payer,pct,part,day,item,send}
   });
   return {n,w,r}
 }
 function parse(text){
   try{
     let x=snapshot(text),d=D();
     const adopt=!d.rows.length&&d.names.every((n,i)=>n===defaults[i]);
     pending={...x,adopt,swap:!adopt&&x.n[1]===d.names[0]&&x.n[0]===d.names[1]};
     preview()
   }catch{pending=null;warn('快照无法识别。请复制整段快照，或选用导出的文件。')}
 }
 document.addEventListener('change',async e=>{
   if(e.target?.id!=='d5Import')return;let f=e.target.files?.[0];if(!f)return;
   if(f.size>6000000)return warn('文件太大，请选择导出的快照。');
   try{const s=await f.text();if(e.target.isConnected)parse(s)}catch{warn('文件读取失败，请复制快照文本。')}
 });
 function preview(){
   if(!pending)return;
   let q=pending,d=D(),names=q.adopt&&q.r.length?q.n:d.names;
   let local=items(),known=new Map(local.map(i=>[i.id,i])),w=[],r=[],updates=[],kept=0;
   for(let v of q.w){
     const old=known.get(v.id);
     if(!old){w.push(v);continue}
     if(!old.b&&v.b)updates.push(old);else kept++
   }
   let source=q.r.map(x=>!q.swap?x:{...x,payer:1-x.payer,pct:x.send?0:100-x.pct,part:x.send?0:x.amount-x.part});
   for(let v of source){
     if(d.rows.some(x=>x.id===v.id||(x.item&&x.item===v.item)||(x.day===v.day&&x.send===v.send&&x.name===v.name&&x.amount===v.amount&&x.payer===v.payer&&x.part===v.part)))kept++;
     else r.push(v)
   }
   q.final={w,r,updates,names};
   let count=w.length+r.length+updates.length;
   let map=q.r.length?'<div class="d5map"><b>核对两人身份</b>'+q.n.map((x,i)=>'<div>'+esc(x)+' → '+esc(names[q.swap?1-i:i])+'</div>').join('')+(q.adopt?'<small>空白账本将沿用对方的昵称。</small>':button('swap','互换对应关系','plain'))+'</div>':'';
   show('预览合并','<section class="d5total">新增 '+w.length+' 款、'+r.length+' 笔，补勾已买 '+updates.length+' 款。<small>跳过 '+kept+' 项重合记录。不会删除本机数据。同编号的原有价格、备注和账单保留本机版本。推荐款采用本地参考价。</small></section>'+map+
    describe(w,r,names)+(updates.length?'<h3>将补勾已买</h3><p>'+updates.map(x=>esc(x.name)).join('、')+'</p>':'')+
    buttonRow(button('share','返回')+(count?button('merge','确认合并','btn accent'):'')))
 }
 function merge(){
   if(!pending?.final)return;
   let {w,r,updates,names}=pending.final,d=D();
   if(d.rows.length+r.length>500||items().length+w.length>1000)return warn('合并后记录过多，已保留本机原数据。');
   if(d.rows.concat(r).reduce((a,x)=>a+(x.send?x.amount:0),0)>4e15)return warn('金额超出范围，请核对还款。');
   const incoming=w.filter(x=>x.id.startsWith('my')).map(({id,name,unit,qty,shop,note})=>({id,name,unit,qty,shop,note,img:''}));
   const personal=incoming.concat(state.personal),hearts={...state.hearts},bought={...state.bought},duo={names,rows:r.concat(d.rows)};
   for(let v of w){if(!v.id.startsWith('my'))hearts[v.id]=true;bought[v.id]=v.b}
   for(let x of updates)bought[x.id]=true;
   const next={...state,personal,hearts,bought,duo};
   let blob=JSON.stringify(next);
   if(blob.length>4500000)return warn('本机存储空间不足，请先导出备份。');
   if(saved){try{localStorage.setItem('winter-trip-26',blob)}catch{return warn('本机存储不足，未作更改。')}}
   Object.assign(state,next);pending=null;save();render(true);
   show('已合并','<p>新加 '+w.length+' 款心愿和 '+r.length+' 笔账单，补勾 '+updates.length+' 款已买。</p>'+buttonRow(btn('wish','查看心愿单')+button('bill','两人分账')))
 }
 return cmd=>{
   if(!cmd.startsWith('duo:'))return false;
   const [,op,id]=cmd.split(':'),d=D(),r=d.rows.find(x=>x.id===id);
   if(op==='bill')bill();
   else if(op==='share')share();
   else if(op==='add')editor();
   else if(op==='edit'&&r&&!r.send)editor(r);
   else if(op==='pick')pick();
   else if(op==='expense'){let p=items().find(x=>x.id===id);if(p)editor(d.rows.find(x=>x.item===id),p);else pick()}
   else if(op==='bought'){commit(()=>state.bought[id]=!state.bought[id]);pick()}
   else if(op==='del'&&r)show('删除这笔记录？','<p>'+esc(r.name)+'　'+pair(r.amount)+'</p><small>删除后会重算差额，心愿单状态保持不变。</small>'+buttonRow(button('bill','保留')+button('delete:'+id,'确认删除','btn accent')));
   else if(op==='delete'&&r){commit(()=>d.rows=d.rows.filter(x=>x.id!==id));bill()}
   else if(op==='names')names();
   else if(op==='rename')rename();
   else if(op==='save')saveRow();
   else if(op==='repay'||op==='paid')repay(op==='paid');
   else if(op==='summary')summary();
   else if(op==='list')copyWish();
   else if(op==='out')outgoing(id);
   else if(op==='clip'&&outText)copy(outText);
   else if(op==='download'&&outText)download();
   else if(op==='read')parse($('#d5Paste').value);
   else if(op==='swap'&&pending){pending.swap=!pending.swap;preview()}
   else if(op==='merge')merge();
   return true
 }
})();
