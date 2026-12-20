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
// Only exact, current in-store vs delivered pairs may be promoted. No qualifying pair in this snapshot.
const matched9 = new Map();
function observed9(x){
 if(!x||x.archive)return;
 return checked9[x.sku]||checked9[x.id]
}
function net9(x){
 const p=x&&!x.archive&&matched9.get(x.id);
 if(!p?.sameSku||!p.storeURL||!p.taobaoURL||!(p.krw>0&&p.cny>0&&rate>0))return null;
 const diff=(Math.round(p.cny*100)-Math.round(p.krw*100/rate))/100;
 return {diff,key:diff>0?'worth':diff<0?'tao':'equal',label:diff>0?'韩国省 ¥'+fmt(diff):diff<0?'国内省 ¥'+fmt(-diff):'同价',...p}
}
function worth9(x){return net9(x)?.key==='worth'}
function skip9(x){
 const q=net9(x);
 if(q)return q.diff<=0;
 // A cheaper observed CN offer only suppresses a listing. It cannot establish a verified saving.
 return !!observed9(x)?.cn?.some(([cn])=>x.p[1]>0&&cn*rate<=x.p[1])
}
function facts9(x,withKR,dir){
 const doc=observed9(x),pr=x.p[1],offers=doc?.cn||[],daiso=['da','puff'].includes(x.g.id);
 const q=net9(x);
 if(q)return '<p>门店 '+pair(q.krw)+'<br>淘宝 '+yuan(q.cny)+'<br>'+q.label+'</p>';
 const kr=doc?.alt??pr;
 let body=withKR&&kr>0?'<p>'+(daiso?'大创标价参考':'韩国网价')+' '+pair(kr)+'</p>':'';
 if(!withKR&&kr&&kr!==pr)body+='<p>韩国官网促销 '+pair(kr)+'</p>';
 if(offers.length){
  for(const [p,d,s,u] of offers){
   const channel=daiso?'淘宝':'天猫';
   body+='<p>'+channel+'价 '+yuan(p)+'<br>'+link(u,esc(d+' · '+s+'（转载）')+' ↗','jump8')+'</p>'
  }
 }else body+='<p>淘宝同款暂无可靠报价</p>';
 if(doc?.offline)body+='<p>淘宝原价 '+yuan(28.5)+'</p><p>'+link(doc.offline,'2025/08/30 大创同价购入记录 ↗','jump8')+'</p>';
 if(doc?.note)body+='<p>'+rich(doc.note)+'</p>';
 if(dir&&/^https:\/\//.test(x.p[3]))body+='<div>'+link(x.p[3],daiso?'韩国标价记录 ↗':'韩国官网 ↗','jump8')+'</div>';
 return body
}
function quote9(x,withKR=false){
 if(!x||x.archive)return '';
 return '<section class="quote9 cmp5">'+facts9(x,withKR,false)+'</section>'
}
function audit9(list){
 const rows=[...new Map(list.filter(x=>observed9(x)?.cn?.length).map(x=>[x.id,x])).values()];
 if(!rows.length)return '';
 return '<details class="ticket8 audit9"><summary>'+ic('money',19)+'<span>比价记录 · '+rows.length+' 款</span><b>＋</b></summary>'+
  '<section><small>2026/12/20　参考报价，缺少弘大店同期收银价</small></section>'+
  rows.map(x=>'<section><h3>'+esc(x.p[0])+'</h3>'+koLine7(x.ko)+facts9(x,true,true)+'</section>').join('')+'</details>'
}
const cmpSeoul={
 status:id=>net9(shelf6.items.get(id))||{key:'pending',label:'参考价',diff:null},
 worthCount:()=>[...shelf6.items.values()].filter(worth9).length
};
function compareBtn(){return ''}
function compareAction(){return false}
function compareNet(id){return net9(shelf6.items.get(id))?.krw??null}
