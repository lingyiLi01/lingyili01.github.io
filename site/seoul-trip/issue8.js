'use strict';
function cover8(d,active,before){
 const snow='<svg aria-hidden="true" viewBox="0 0 80 80" stroke="currentColor" fill="none" stroke-linecap="round" stroke-width="4">'+[0,60,120,180,240,300].map(n=>'<path transform="rotate('+n+' 40 40)" d="M40 40V6M29 13l11 10 11-10"/>').join('')+'</svg>';
 return btn('day:'+(active?d:0),
 '<span class="jTop8"><b>首尔散步地图</b><i></i>十二月号　2026</span>'+
 '<span class="jTitle8"><strong>冬日首尔</strong><span class="jSeal8"><em>4</em>天<em>3</em>夜</span></span>'+
 '<span class="jMeta8"><b lang="ko">겨울 서울</b><i>✳</i>两个人的年末假期<span>12.28 — 31</span></span>'+
 '<span class="jPhoto8">'+shot('hong',4,'',true)+'<span class="jSnow8">'+snow+'</span>'+
 '<span class="jIndex8"><span>街区特辑</span><b>弘大・汉南洞</b></span>'+
 '<span class="jStamp8"><b>서울</b>弘益路 · 홍익로</span></span>'+
 '<span class="jBottom8"><span class="jFoot8">逛小店，吃热汤<br>在首尔慢慢过冬</span><span class="jGo8">'+(active?'今天的行程':before?'翻开行程':'回看行程')+ic('arrow',18)+'</span></span>',
 'jCover8','冬日首尔，'+(active?'打开今天的行程':'查看 12 月 28 日行程'))
}
