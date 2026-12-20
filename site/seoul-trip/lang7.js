'use strict';
const shopKoNames7={oy:'올리브영',mu:'무신사 뷰티',rr:'레스트앤레크레이션',da:'다이소',clothes:'더현대 서울'};
const zoneNames7=['홍대','한남동','둔촌동','인천'];
function koLine7(s){return s?'<small class="ko7" lang="ko">'+esc(s)+'</small>':''}
function priceSource7(x){const q=net9(x);if(q)return '12/20 '+q.krType+' · 门店未核';return x.p[1]==null?'未公布':(['da','puff'].includes(x.g.id)?'大创参考价':'韩国网价 · 门店未核')}
function skuText7(x){
 return '<div class="sku7">'+(x.original?'<small lang="en">'+esc(x.original)+'</small>':'')+
 (x.model?'<b>'+esc(x.model)+'</b>':'')+(x.translated?'<small>韩文检索译名</small>':'')+koLine7(x.ko)+'</div>'
}
function copy7(zh,ko){
 if(!ko)return '';
 return btn('copy:'+ko,'<span>'+esc(zh)+koLine7(ko)+'</span>'+ic('copy',17),'copy7','复制韩文 · '+zh)
}
function namesBlock7(d,i,k){
 let x=eventNames7[d][i];
 if(k==='incheon'&&d===0)x={zhPlace:'仁川国际机场一号航站楼',place:'인천국제공항 제1여객터미널'};
 if(k==='wonton'&&i===4)x={...x,zhPlace:'深圳宝安国际机场',place:'선전 바오안 국제공항'};
 return '<div class="names7">'+copy7(x.zhPlace,x.place)+copy7(x.secondZhPlace,x.secondPlace)+copy7((x.translated?'韩译 · ':'')+x.zhDish,x.dish)+
 (x.note?'<small>'+esc(x.note)+'</small>':'')+'</div>'
}
function signs7(s,omit=[]){
 let hay=String(s||'').replace(/<[^>]*>/g,' '),a=[],seen=new Set(omit);
 for(let key of Object.keys(words7).sort((a,b)=>b.length-a.length)){
   if(!hay.includes(key)||seen.has(words7[key]))continue;
   seen.add(words7[key]);hay=hay.split(key).join(' ');a.push(copy7(key,words7[key]))
 }
 return a.length?'<details class="signs7"><summary>对照韩文路牌与菜单　·　'+a.length+'</summary>'+a.join('')+'</details>':''
}
function routeNames7(i,reverse=false){
 const keys=reverse?backRoutes[i][3]:[['incheon','arex','gimpo','y'],['yout','hin'],['y','yw','hair'],['hy','yw','gong','han','rr'],['it','gong','yw','y'],['y','park','dun','care']][i];
 return '<div class="route7">'+keys.map((id,j)=>{
   const [zh,,,ko]=stops[id];
   return btn('atlas:'+id,'<b>'+(j+1)+'</b><span>'+esc(zh)+koLine7(ko)+'</span>'+ic('pin',17),'via7')
 }).join('')+'</div>'
}
function wcButton7(){
 return btn('wc7','<b>洗手间</b><span lang="ko">화장실</span><strong>弘大 3 处 · 问密码 '+ic('next6',15)+'</strong>','wc7')
}
function wcSheet7(){
 const from=['올리브영 컬러 그라운드 홍대','다이소 홍대입구점','올리브영 컬러 그라운드 홍대'];
 const q=['마포관광정보센터','레드로드예술실험센터','홍대입구역 2번출구'];
 modal('弘大洗手间 · 홍대 화장실','<div class="toilets7"><div class="ask7">'+btn('p7card:0','洗手间怎么走？','btn accent')+btn('p7card:1','问开门密码','btn')+
 '</div><p>未查到可核实的固定密码。步行时间为估算，导航定位到建筑或站口。</p>'+
 toilets7.map((t,i)=>'<article><small>0'+(i+1)+'　'+esc(t.walk)+'</small><h3>'+esc(t.zh)+'</h3>'+koLine7(t.ko)+
 '<p>从'+esc(t.from)+koLine7(from[i])+'</p><p>'+esc(t.detail)+'</p><p>'+esc(t.access)+'</p>'+
 '<p lang="ko">'+esc(t.address)+'</p>'+actions(btn('atlas:'+['wcR2','wcR3','wcLine2'][i],'看位置')+link('https://map.naver.com/p/search/'+encodeURIComponent(q[i]),'Naver 导航','btn mapbtn')+btn('copy:'+(i===2?q[i]:t.address),i===2?'复制站口':'复制地址')+link(t.url,'资料 ↗','plain'))+'</article>').join('')+'</div>')
}
function langAction7(cmd){
 const [op,id]=cmd.split(':');
 if(op==='wc7')wcSheet7();
 else if(op==='ko7sku'){
  const x=shelf6.items.get(id);if(!x)return false;
  modal('给店员看','<div class="show7">'+(x.image?'<img alt="" referrerpolicy="no-referrer" src="'+esc(x.image)+'">':'')+
  '<div lang="ko">이 제품 있나요?</div><p>请问有这款吗？</p><h3>'+esc(x.p[0])+'</h3>'+skuText7(x)+
  (worth9(x)?'<div lang="ko">매장에서도 온라인 가격으로 살 수 있나요?</div><p>门店也能享受官网价吗？</p>'+pair(net9(x).krw):'')+
  (x.sku?'<small>商品编号　'+esc(x.sku)+'</small>':'')+actions((x.ko?btn('copy:'+x.ko,'复制韩文','btn accent'):'')+
  (x.model?btn('copy:'+x.model,'复制款号'):x.sku?btn('s6sku:'+x.id,'复制编号'):''))+'</div>')
 }else return false;
 return true
}
