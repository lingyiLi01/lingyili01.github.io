'use strict';
const editions9={a:'弘大街头志',b:'汉南画报',c:'雪中的明信片'};
let chosen9='';
function edition9(){
 const link=window.location?new URLSearchParams(window.location.search).get('cover'):'';
 return [chosen9,link,state.cover9].find(k=>Object.hasOwn(editions9,k))||'a'
}
function cover8(k=edition9()){
 const snow='<svg viewBox="0 0 68 68" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round">'+[0,60,120,180,240,300].map(n=>'<path transform="rotate('+n+' 34 34)" d="M34 34V4m-9 6 9 9 9-9"/>').join('')+'</svg>';
 const plane='<svg viewBox="0 0 40 40" aria-hidden="true" fill="currentColor"><path d="M18 7q2-11 5 0l.8 9 14 9v3l-14-5-.6 9 4.5 4v2l-7-1.9-7 1.9v-2l4.4-4-.6-9-14 5v-3l14-9Z"/></svg>';
 const open='<div class="folio9 '+k+'9">';
 if(k==='b')return open+'<div class="hB9"><span>서울　한남동</span><b>冬季刊</b><em>№ 12</em></div>'+
 '<div class="titleB9">冬日首尔</div><div class="frameB9">'+shot('han',0,'',true)+'<div><i>Seoul</i><span>汉 南 洞</span></div></div>'+
 '<div class="endB9"><i>12.28 – 31</i><span>四天三夜<br>两人同行</span></div></div>';
 if(k==='c')return open+'<div class="post9"><span>'+snow+' 首尔冬信</span><b>서울　2026</b></div><div class="stamp9">'+shot('seoul',1,'',true)+'</div>'+
 '<svg class="cancel9" viewBox="0 0 120 50" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">'+[10,20,30].map(n=>'<path d="M1 0Q17 -8 34 0T68 0T102 0" transform="translate(4 '+n+')"/>').join('')+'</svg>'+
 '<div class="seal9">'+plane+'<b>12.28</b><small>仁川 · 인천</small></div>'+
 '<div class="titleC9">冬日首尔</div><div class="endC9">深圳 <i>✳</i> 首尔 <em>12.28 — 12.31</em></div></div>';
 return open+'<div class="editionA9"><span>首尔街区特辑</span><i>서울</i><b>2026.12</b></div>'+
 '<div class="titleA9"><strong>冬日<b>首尔</b></strong><span>'+snow+'</span></div>'+
 '<div class="street9">'+shot('hong',0,'',true)+'<b>弘大<span>홍대</span></b></div>'+
 '<div class="rdate9"><span>4天</span><span>3夜</span></div>'+
 '<div class="endA9"><em>12.28</em><svg viewBox="0 0 72 20" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M0 11h68L54 2"/></svg><em>31</em><span>首尔散步<br>两人同行</span><i>'+plane+'</i></div></div>'
}
function chooseCover9(){
 const current=edition9();
 return '<div class="choose9"><div class="line6"><span>选择封面</span>'+btn('home',ic('close',20),'share6','关闭')+'</div>'+
 Object.entries(editions9).map(([k,n])=>btn('edition9:'+k,cover8(k)+'<span class="select9"><strong>'+k.toUpperCase()+'　'+n+'</strong><span>'+(k===current?'当前封面 ✓':'选这张')+'</span></span>','option9','选择 '+k.toUpperCase()+' '+n)).join('')+'</div>'
}
function editAction9(cmd){
 const [k,id]=cmd.split(':');
 if(k==='edition9'&&Object.hasOwn(editions9,id)){
   chosen9=id;state.cover9=id;save();
   if(window.location&&window.history?.replaceState){
    const u=new URL(window.location.href);
    if(u.searchParams.get('view')==='covers')u.searchParams.delete('view');
    u.searchParams.delete('cover');window.history.replaceState(null,'',u.href)
   }
   go('home');fx6(true);return true
 }
 if(k==='covers'){go('covers');return true}
 if(k==='cash9'){cash9();return true}
 return false
}
function cash9(){
 const bands=[0,1,1,2,3,4,5,5,0],fare=c=>bands.reduce((a,i)=>a+journeys[i][c],0);
 modal('交通卡与现金','<div class="cash9"><div class="wallet9"><small>四天 · 两人备现金</small><strong>'+pair(100000)+'</strong><p>按住宿已付、餐厅和商场主要刷卡估算。</p></div>'+
 '<h3>普通成人交通卡　티머니</h3><p>两人各一张。落地后在仁川机场 T1 一楼到达厅找 CU 便利店（씨유）。有旧卡就先查余额。</p>'+
 '<dl><dt>普通空卡 × 2</dt><dd>'+pair(6000)+' 至 '+pair(10000)+'</dd><dt>每张充到 '+pair(25000)+'</dt><dd>两张共 '+pair(50000)+'</dd><dt>另留零用及应急</dt><dd>'+pair(40000)+'</dd></dl>'+
 '<h3>返程前一晚查余额</h3><p>按九段公共交通估算，两人车费共 '+pair(fare(2))+' 至 '+pair(fare(3))+'，从卡内余额扣。12 月 30 日晚，每张留足 '+pair(6000)+' 回机场，不足就用韩元现金补充。</p>'+
 actions(btn('air5:in:2','买卡与充值韩语','btn accent')+link('https://blog.tmoney.co.kr/en/tmoney-guide/where-to-buy-t-money-card-incheon-airport/','交通卡官网 ↗'))+'</div>')
}
