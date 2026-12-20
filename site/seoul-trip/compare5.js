'use strict';
// 2026-12-20. SKU-linked, read-only price observations. Never rely on user-entered comparison data.
// CN observations: [CNY, source date, seller, public price record].
const checked9 = {
  "A000001005457":{"note":"国内为象牙色 28 克，韩版另含迷你柔焦、BB 霜及两块粉扑。","cn":[[185,"12/07","郑瑄茉官方海外旗舰店","https://www.guideofshopping.com/deal/HLkhi2kwQv5Pq97sUh8Aog"]]},
  "A000000202777":{"note":"国内为一壳二芯，单芯克重和各色到手价不明。","cn":[[256,"12/19","HERA赫妍官方旗舰店","https://www.guideofshopping.com/deal/4lyhz6Ijb79tbJ-xUzdHMQ"]]},
  "A000000238766":{"note":"部分活动至 12/25。未能确认色号及刷具组合。","cn":[[69,"12/20","toocoolforschool旗舰店","https://www.taouq.com/id-9J3x7oFBtODergwzvi23wuQt6-RWRNNzu2Oe7bj4Ncv/"]]},
  "A000001005046":{"note":"国内为 20 克单品，韩版含小熊挂件和迷你唇品。会员活动部分至 12/25。","cn":[[59,"12/20","天猫国际自营全球超级店","https://www.taouq.com/id-bXr0W07whgtoRGknY5NFyy8iQt6-rkOPPMubNKJV8goHy/"]]},
  "A000000177984":{"note":"国内标注 462、401 色，补贴至 2027/01/31。分色报价不明。","cn":[[169,"12/20","百亿补贴品牌优选","https://www.taouq.com/id-7nMNovVvu4t53JWdJbRFnZVfMtV-63XvvVc6DBkmpMrhq/"]]},
  "A000001005256":{"note":"国内链接标注临期，活动部分至 12/25。色号和保质期未核齐。","cn":[[63.6,"12/20","romand海外旗舰店","https://www.taouq.com/id-xxzjvD7tktqaG6mG8WiQQVHAt9-5Bmqq9UX9v539YmcN/"]]},
  "A000000158991":{"note":"国内限 05、18、21 色，含会员折扣与淘金币，部分活动至 12/25。","cn":[[153.43,"12/20","天猫国际自营全球超级店","https://tao.hooos.com/goods_AaZQWGWFzt4XopQRKYhmXBfvtn-OpRwwaFZ3r0Qq3piz.html"]]},
  "A000000190668":{"note":"国内券已于 12/19 到期，同色未确认。韩网另有 {63000} 报价。","cn":[[224,"12/20","HERA海外旗舰店","https://www.taouq.com/id-OqpgKmgdfzt6nqk7JoNuNqqsMtJ-A7AqqefD2ymk9KzUDQ/"]]},
  "A000001005245":{"note":"国内含会员折扣与淘金币，券至 12/31。韩版 11 毫升另送润色款 3 毫升。","cn":[[43.7,"12/20","天猫超市","https://tao.hooos.com/goods_zkd3m3WtetaVMGebkoCvvMfdt4-mOZQQNujam0yj9jcB.html"]]},
  "A000000238763":{"note":"部分补贴至 12/25。韩版另赠腮红，色号未核齐。","cn":[[69,"12/20","thesaem官方海外旗舰店","https://www.taouq.com/id-GVkg2QKF8tYkmM0aKGuYvgTQtJ-KaykkBHnN8rGVnrh6/"]]},
  "A000000162672":{"note":"券至 12/31。多种笔型共用一页，分色价格不明。","cn":[[39.3,"12/20","BbiA旗舰店","https://www.taouq.com/id-GwzoDN6f8tYkq5KX9YHYP0TQtJ-KaykkBHn8ePeRnms5/"]]},
  "A000000148591":{"note":"国内 4.6 克历史价与补贴价来自不同页面，色号未核齐。","cn":[[36.85,"12/15","3CE官方旗舰店","https://www.guideofshopping.com/deal/IFX_qkheRpMqu2IhnYNbvQ"],[89,"12/20","3CE官方旗舰店","https://www.taouq.com/id-Aob8WmKizt4XRDk5bgumXMTvtn-YA3ppxSBdP9qWqxhZ/"]]},
  "A000000155982":{"note":"部分活动至 12/25。国内未明确色号及是否同为 9.5 克。","cn":[[67.1,"12/20","thesaem官方海外旗舰店","https://www.taouq.com/id-pO8JanAcxt6pDVV5qmueeQsptm-RWRNNzuXdXO6BNXc6/"]]},
  "1061379":{"note":"淘宝活动至 12/25，未标明 5.5 克或货号。","cn":[[25,"12/20","Robinson家的猫","https://tao.hooos.com/goods_DpjAooxUDt5QJZqgNxuQq5Fjtn-mOZQQNujBnKZ4oyu0.html"]],"offline":"https://unpa.me/community/beautytip/115148418"},
  "1072801":{"note":"混合气垫、粉底液、妆前乳和喷雾链接，不能确认 50 ml 喷雾所对应价格。"},
  "1073406":{"note":"检索到 30 ml 安瓶，不是 40 ml 妆前乳。"},
  "1045431":{"note":"未找到 02 灰棕同款淘宝或天猫订单。"},
  "1035214":{"note":"没有对应淘宝或天猫无香 4.8 g 条目，台湾商品页面不适用。"},
  "1066897":{"note":"PUFFEE 仅笼统写气垫粉扑，不清楚具体是哪款。"},
  "1066900":{"note":"PUFFEE 仅笼统写气垫粉扑，不能确认水光湿用版本。"},
  "1039628":{"note":"淘宝只写贴合气垫粉扑，未能确认两只装。"},
  "1066898":{"note":"PUFFEE 仅笼统写气垫粉扑，不能确认雾面款。"},
  "69036":{"note":"未找到 69036 迷你散粉扑两只装淘宝成交。"},
  "rr-0":{"note":"汉南店同款同价未核实。"},
  "rr-1":{"note":"汉南店同款同价未核实。"},
  "rr-2":{"note":"汉南店同款同价未核实。"},
  "rr-3":{"note":"汉南店同款同价未核实。"},
  "rr-4":{"note":"汉南店同款同价未核实。"},
  "mu-0":{"note":"国内双支 160 毫升装未核实。"},
  "mu-1":{"note":"同款 80 毫升三支装未核实。"},
  "mu-3":{"note":"同款 80 毫升双支装未核实。"},
  "mu-4":{"note":"同一香型 40 毫升未核实。"},
  "clothes-0":{"note":"短款灰色未核实。"},
  "clothes-1":{"note":"韩方链接与款式未核齐。"},
  "clothes-2":{"note":"韩网标价对应藏蓝色。"},
  "clothes-3":{"note":"白色同款未核实。"},
  "clothes-4":{"note":"花灰同款未核实。"},
  "shoes-0":{"note":"同款卡其色未核实。"},
  "shoes-1":{"note":"同款棕色未核实。"},
  "shoes-2":{"note":"配色后缀 BGS 未核实。"},
  "shoes-3":{"note":"未查到相同 4E 宽楦。"},
  "shoes-4":{"note":"门店自提价未核实。","alt":84100},
  "extra-0":{"note":"女版白色同款未核实。"},
  "extra-1":{"note":"黑色短款未核实。"},
  "extra-2":{"note":"黑色同款未核实。"},
  "extra-3":{"note":"黑色宽版未核实。"},
  "extra-4":{"note":"黑色同款未核实。"},
};
// A dated online comparison, never a promise of a store checkout price.
function observed9(x){
 if(!x||x.archive)return;
 return other10[x.sku]||other10[x.id]||checked9[x.sku]||checked9[x.id]
}
function grade10(krw,cny,fx){
 const cents=Math.round(cny*100);
 if(!(krw>0&&cents>0&&fx>0)||![krw,cny,fx].every(Number.isFinite))return null;
 // Compare the unrounded amounts. Floor the buying ceiling to an integer won.
 const base=cents*fx,price=krw*100,cap=Math.floor(base*9/1000+1e-8);
 const priority=krw<=Math.floor(base*8/1000+1e-8);
 const key=krw<=cap?'worth':price>base?'tao':Math.abs(price-base)<1e-8?'equal':'narrow';
 const label=key==='worth'?(priority?'优先购买':'值得考虑'):key==='tao'?'国内更低':key==='equal'?'两地同价':'未省到 10%';
 const diff=Math.round((cents-price/fx)+1e-8)/100;
 const rounded=Math.round((base-price)*1000/base)/10;
 const pct=!priority&&rounded===20?19.9:key==='narrow'&&rounded===10?9.9:rounded;
 return {key,label,diff,pct,cap,priority,krw,cny}
}
function net9(x){
 if(!x||x.archive||!x.sku)return null;
 const p=quotes10[x.g.id+':'+x.sku];
 if(!p||!p.variant||!p.cnShop||!p.krURL?.startsWith('https://')||!p.cnURL?.startsWith('https://')||(p.ref&&p.ref!==x.model))return null;
 const s=grade10(p.kr,p.cn,rate);if(!s)return null;
 const channel=p.cnShop.startsWith('天猫')?'天猫':'淘宝';
 const result={...p,...s,channel};
 // A Korean discount expiring before arrival belongs only in the audit.
 if(p.krUntil&&p.krUntil<'2026-12-28'){result.key='ended';result.label='出发前结束'}
 return result
}
function worth9(x){return net9(x)?.key==='worth'}
function skip9(x){
 const q=net9(x);
 if(q)return q.key!=='worth';
 return x.sku==='4656181'||!!observed9(x)?.cn?.length
}
const basis10='12/20 线上比价';
function asOf10(){
 return new Date(Date.now()+9*3600000).toISOString().slice(0,10)
}
function tag10(r){
 const until=r.until;
 if(!until)return '';
 if(until<asOf10())return '国内优惠已结束 · 仅供历史比价';
 if(until<'2026-12-28')return '国内优惠 '+r.end+' 截止（出发前）';
 return '国内优惠至 '+(r.end||until.replaceAll('-','/'))
}
function priceTag10(r){
 return r.channel+(r.ordinary?' 88VIP':'')
}
function figures10(r){
 return '<span class="duo10"><span>'+esc(r.krType==='官网起价'?'韩国官网':r.krType)+'</span><b>₩'+fmt(r.krw,0)+(r.krType==='官网起价'?' 起':'')+' <i>≈ ¥'+fmt(r.krw/rate)+'</i></b><span>'+priceTag10(r)+'</span><b>¥'+fmt(r.cny)+'</b></span>'
}
function saveTag10(r){
 return '<span class="save10'+(r.priority?'':' soft10')+'">'+r.label+'<b>省 ¥'+fmt(r.diff)+' · '+fmt(r.pct)+'%</b></span>'
}
function paired10(r){
 const good=r.key==='worth';
 const dates=[r.krUntil&&'韩方特价至 '+r.krUntil.slice(5).replace('-','/'),tag10(r)].filter(Boolean);
 const record=r.cnURL.includes('taouq.com')?'淘优券':'虎窝淘';
 return '<section class="proof10">'+
  '<div class="by10">'+basis10+' · '+esc(r.basis)+'</div>'+
  '<h4>'+esc(r.variant)+'</h4>'+figures10(r)+
  (r.ordinary?'<p>非会员 '+yuan(r.ordinary)+'</p>':'')+
  (good?saveTag10(r)+'<p class="cap10">到店买入上限 <b>₩'+fmt(r.cap,0)+'</b> ≈ ¥'+fmt(r.cap/rate)+'<br>在此价以内，按本次国内报价至少省 10%。</p>':'<p><b>'+r.label+'</b>'+(r.key==='ended'?' · 该折扣不计入旅行推荐。':'')+'</p>')+
  (dates.length?'<p class="warn10">'+dates.join(' · ')+'</p>':'')+
  (r.fit?'<p>'+esc(r.fit)+'</p>':'')+
  '<p><b>韩国</b>　'+(r.old?'原价 '+pair(r.old)+'。':'')+esc(r.krExtra||'')+'首尔门店价与库存未核实。</p>'+
  '<p><b>国内</b>　'+esc(r.cnShop)+'。'+esc(r.promo)+'</p>'+
  '<div class="refs10">'+link(r.krURL,'韩国官网 ↗','jump8')+link(r.cnURL,r.channel+'报价 · '+record+'转载 ↗','jump8')+(r.specURL?link(r.specURL,'品牌规格 ↗','jump8'):'')+'</div></section>'
}
function facts9(x,withKR,dir){
 const q=net9(x);
 if(q)return paired10(q);
 const doc=observed9(x),pr=x.p[1],offers=doc?.cn||[],da=['da','puff'].includes(x.g.id),kr=doc?.alt??pr;
 let body=withKR&&kr>0?'<p>'+(da?'大创标价参考':'韩国网价')+' '+pair(kr)+'</p>':'';
 if(!withKR&&kr&&kr!==pr)body+='<p>韩国官网促销 '+pair(kr)+'</p>';
 for(const [p,d,s,u] of offers){
  body+='<p>国内报价 '+yuan(p)+'<br>'+link(u,esc(d+' · '+s+'（转载）')+' ↗','jump8')+'</p>'
 }
 if(doc?.note)body+='<p>'+rich(doc.note)+'</p>';
 if(dir&&/^https:\/\//.test(x.p[3]))body+='<div>'+link(x.p[3],da?'韩国标价记录 ↗':'韩国官网 ↗','jump8')+'</div>';
 return body
}
function quote9(x,withKR=false){
 if(!x||x.archive)return '';
 const r=net9(x);if(r)return paired10(r);
 const body=facts9(x,withKR,false);
 return body?'<section class="quote9 cmp5">'+body+'</section>':''
}
function audit9(list){
 const seen=new Set();
 const rows=list.filter(x=>{
  const q=net9(x),k=q?.series||x.id;
  if(seen.has(k)||!(q?q.key!=='worth':observed9(x)?.cn?.length))return false;
  seen.add(k);return true
 });
 if(!rows.length)return '';
 return '<details class="ticket8 audit9"><summary>'+ic('money',19)+'<span>未入选 · '+rows.length+' 款</span><b>＋</b></summary>'+
  rows.map(x=>'<section><h3>'+esc(x.p[0])+'</h3>'+koLine7(x.ko)+facts9(x,true,true)+'</section>').join('')+'</details>'
}
const cmpSeoul={
 status:id=>net9(shelf6.items.get(id))||{key:'pending',label:'参考价',diff:null},
 worthCount:()=>new Set([...shelf6.items.values()].filter(worth9).map(x=>net9(x).series||x.id)).size
};
function compareBtn(){return ''}
function compareAction(){return false}
function compareNet(id){return net9(shelf6.items.get(id))?.krw??null}
