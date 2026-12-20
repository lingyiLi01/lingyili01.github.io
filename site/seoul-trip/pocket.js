"use strict";
function goodsImage(id,cl=''){
 const p=goodsPhotos[id],src=typeof packedProducts==='undefined'?'buy/'+id+'.webp':packedProducts[id];
 return '<img class="goodsimg '+cl+'" loading="lazy" decoding="async" src="'+src+'" alt="'+esc(p.title)+'">'
}
function productRail(s){return '<div class="prodrail">'+s.items.map(([name],i)=>btn('product:'+s.id+'-'+i,goodsImage(s.id+'-'+i),'','看商品图 '+name)).join('')+'</div>'}
function showProduct(id){
 const [name,n]=id.split('-'),i=Number(n),g=shops.find(o=>o.id===name);if(!g||!goodsPhotos[id])return;
 let p=goodsPhotos[id],a=g.items[i],liked=!!state.hearts[id];
 modal(g.name+' · '+(i+1)+' / '+g.items.length,'<div class="productview">'+goodsImage(id)+'<div class="fliprow">'+btn('product:'+name+'-'+(i+4)%5,'上一款')+btn('want:'+id,ic('heart',17)+(liked?' 已在心愿单':' 加入心愿单'),'btn accent')+btn('product:'+name+'-'+(i+1)%5,'下一款')+'</div><h3>'+esc(a[0])+'</h3>'+price5(id,a[1])+actions(compareBtn(id))+'<p>'+esc(a[2])+'</p><small>'+esc(p.title)+' · '+esc(p.kind)+'<br>包装、颜色、赠品与门店库存请以现场为准。</small>'+actions(link(p.source,'图片来源')+link(a[3],'商品详情')+btn('wish','我的心愿单'))+'</div>')
}
function configureWish(){
 if(!Array.isArray(state.personal))state.personal=[];
 state.bought??={};
}
function wishSize(){return picklist().length+state.personal.length}
function extraTotal(){return state.personal.reduce((v,x)=>v+(x.unit||0)*x.qty,0)}
let draftImage='',draftItem=null,draftSeq=0;
function ownImage(src,cl=''){
 return typeof src==='string'&&/^data:image\/(jpeg|webp|png);base64,[a-z0-9+/=]+$/i.test(src)?'<img class="userpic '+cl+'" src="'+src+'" alt="心愿商品参考照片">':ic('bag',26)
}
function draftWarning(msg){let el=$('#wishError');if(el)el.textContent=msg}
function imgDraft(){
 return '<div class="uploadbox"><label class="filepick">'+(draftImage?ownImage(draftImage):ic('camera',25))+'<span>'+(draftImage?'换一张照片':'添加照片或截图')+'</span><input accept="image/*" type="file" id="wishphoto"></label>'+(draftImage?btn('dropimg','移除照片','plain'):'')+'</div>'
}
async function userPicture(file){
 const seq=++draftSeq;
 const apply=$('#savewish');if(!file||!apply)return;
 apply.disabled=true;draftWarning('正在准备照片…');
 let object='';
 try{
  object=URL.createObjectURL(file);
  const img=new Image();img.src=object;await img.decode();
  if(seq!==draftSeq)return;
  const canvas=document.createElement('canvas');
  let scale=Math.min(1,560/Math.max(img.width,img.height));canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
  let ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
  draftImage=canvas.toDataURL('image/jpeg',.78);if(draftImage.length>192000)draftImage=canvas.toDataURL('image/jpeg',.6);
  $('#imagefield').innerHTML=imgDraft();draftWarning('')
 }catch{if(seq===draftSeq)draftWarning('这张照片无法读取。请选择 JPG 或 PNG，也可以先不加图片。')}
 finally{if(object)URL.revokeObjectURL(object);apply.disabled=false}
}
function editWish(id){
 const x=state.personal.find(t=>t.id===id)||{name:'',unit:null,qty:1,shop:'',note:'',img:''};
 draftItem=x.id||null;draftImage=x.img||'';draftSeq++;
 modal(draftItem?'编辑心愿物品':'添加心愿物品','<div class="wishform"><label>物品名称（必填）<input id="wishname" maxlength="70" value="'+esc(x.name)+'" placeholder="例如　黑色短款开衫" required></label><div class="wishrow"><label>单价 · 韩元<input type="number" inputmode="numeric" id="wishprice" min="0" step="1" placeholder="可以暂不填" value="'+(x.unit??'')+'"></label><label>数量<input type="number" inputmode="numeric" min="1" max="999" step="1" id="wishqty" value="'+x.qty+'"></label></div><small id="wishsum">'+(x.unit==null?'不填价格的物品不计入合计':'小计 '+pair(x.unit*x.qty))+'</small><label>店铺或区域<input id="wishshop" maxlength="60" value="'+esc(x.shop)+'" placeholder="例如　汉南 RR"></label><label>备注<textarea id="wishmemo" rows="2" maxlength="300" placeholder="尺码、色号、数量或货号">'+esc(x.note)+'</textarea></label><div id="imagefield">'+imgDraft()+'</div><small>图片会压缩后保存在当前浏览器。清理浏览器数据会移除记录。</small><p id="wishError" role="alert"></p><button type="button" class="primary" data-cmd="savewish" id="savewish">'+(draftItem?'保存修改':'添加到心愿单')+'</button></div>')
}
function updateDraftSum(){
 const price=$('#wishprice'),q=Number($('#wishqty').value);
 $('#wishsum').innerHTML=price.value!==''&&Number.isSafeInteger(q)&&q>0&&+price.value>=0?'小计 '+pair(+price.value*q):'不填价格的物品不计入合计'
}
function commitPersonals(a){
 const next={...state,personal:a};
 // Leave room for the rest of the travel checklist and the weather cache.
 try{
  let blob=JSON.stringify(next);
  if(blob.length>4200000&&blob.length>JSON.stringify(state).length)throw Error('too large');
  localStorage.setItem('winter-trip-26',blob);state.personal=a;saved=true;return true
 }catch{
  if(!saved){state.personal=a;return true}
  return false
 }
}
function storeWish(){
 let name=$('#wishname').value.trim(),p=$('#wishprice'),qty=Number($('#wishqty').value),unit=p.value===''?null:Number(p.value);
 if(!name)return draftWarning('请先写上物品名称。');
 if(p.validity?.badInput||(unit!==null&&(!Number.isSafeInteger(unit)||unit<0||unit>1e10)))return draftWarning('单价请用非负整数韩元，或者留空。');
 if(!Number.isInteger(qty)||qty<1||qty>999)return draftWarning('数量请填 1 至 999 的整数。');
 const id=draftItem||('my'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)),x={id,name,unit,qty,shop:$('#wishshop').value.trim(),note:$('#wishmemo').value.trim(),img:draftImage};
 if(!commitPersonals(draftItem?state.personal.map(y=>y.id===id?x:y):[x,...state.personal]))return draftWarning('本机存储空间不足，请移除照片后再保存。');
 group='wish';go('bag');toast(!saved?'当前浏览器无法持久保存，本次打开仍可用':draftItem?'已保存修改':'已添加到心愿单')
}
function boughtBtn(id){
 let done=state.bought[id];
 return btn('bought:'+id,(done?ic('check',16)+' 已买到':'标为已买'),'btn '+(done?'mapbtn':''))
}
function myCard(x){
 return '<article class="prod ownprod"><div class="prodtop">'+(x.img?btn('myphoto:'+x.id,ownImage(x.img),'mythumb','放大参考图'):'<span class="square">'+ic('bag',22)+'</span>')+'<div class="grow"><h3>'+esc(x.name)+'</h3><small>'+esc(x.shop||'自添物品')+' · '+x.qty+' 件</small>'+(x.unit===null?'<small>价格待定</small>':pair(x.qty*x.unit))+'</div></div>'+(x.note?'<p class="ownnote">'+esc(x.note)+'</p>':'')+actions(boughtBtn(x.id)+btn('duo:expense:'+x.id,'记一笔')+btn('editwish:'+x.id,'编辑')+btn('removewish:'+x.id,'删除'))+'</article>'
}
function wantPage(list){
 const n=wishSize(),bought=list.filter(x=>state.bought[x.id]).length+state.personal.filter(x=>state.bought[x.id]).length,unknown=state.personal.filter(x=>x.unit==null).length;
 return '<div class="basket"><div><b>共 '+n+' 款 · 买到 '+bought+' 款</b><small>已知价格合计，含已买物品'+(unknown?' · '+unknown+' 款待定':'')+'</small></div>'+pair(wishes())+'</div><div class="wishhead">'+btn('editwish','＋ 添加物品','btn accent')+(n?btn('duo:pick','采购记账')+btn('copywish',ic('copy',16)+' 复制清单'):'')+'</div><p class="footnote">'+(saved?'只保存在这台设备的当前浏览器。':'浏览器限制了本机保存，请复制清单备份。')+'推荐款按一件计，自添物品按数量计。</p>'+(n?'<div class="grid goods">'+state.personal.map(myCard).join('')+list.map(x=>product(x.g,x.i,true)).join('')+'</div>':panel('还没有心愿物品','<p>可以自己添加店里看到的商品，也能点推荐款的爱心收藏。</p>'+btn('shop:rr','看看 RR 五款')))
}
function copyWish(){
 let cash=x=>'₩'+fmt(x,0)+' ≈ ¥'+fmt(x/rate),prefix=id=>state.bought[id]?'☑ ':'☐ ';
 return copy(['首尔购物心愿单',...state.personal.map(x=>prefix(x.id)+x.name+' × '+x.qty+'　'+(x.unit!=null?cash(x.unit*x.qty):'价格待定')+' '+x.shop+' '+x.note),...picklist().map(x=>prefix(x.id)+x.p[0]+'　'+cash(compareNet(x.id)??x.p[1])+' '+x.g.name),'已定价合计 '+cash(wishes())].join('\n'))
}
function pocketAction(cmd){
 let [k,id]=cmd.split(':'),x=state.personal.find(v=>v.id===id);
 if(k==='product')showProduct(id);
 else if(k==='want'){state.hearts[id]=!state.hearts[id];save();render(true);showProduct(id)}
 else if(k==='editwish')editWish(id);
 else if(k==='savewish')storeWish();
 else if(k==='copywish')copyWish();
 else if(k==='dropimg'){draftSeq++;draftImage='';$('#imagefield').innerHTML=imgDraft();$('#savewish').disabled=false;draftWarning('')}
 else if(k==='bought'){state.bought[id]=!state.bought[id];save();render(true)}
 else if(k==='myphoto'&&x)modal(esc(x.name),ownImage(x.img,'big'));
 else if(k==='removewish'&&x)modal('删除这件物品？','<p>'+esc(x.name)+' 和对应的备注、照片会一起移除。</p>'+actions(btn('close','保留')+btn('removeok:'+id,'确认删除','btn accent')));
 else if(k==='removeok'&&x){if(commitPersonals(state.personal.filter(t=>t.id!==id))){delete state.bought[id];save();closeSheet();render(true)}else toast('未能修改本机清单')}
 else return false;return true
}
document.addEventListener('change',e=>{if(e.target.id==='wishphoto')userPicture(e.target.files[0])});
document.addEventListener('input',e=>{if(['wishprice','wishqty'].includes(e.target.id))updateDraftSum()});
