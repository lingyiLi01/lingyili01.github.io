'use strict';
const tripOrigin='https://lingyili01.github.io/seoul-trip/';
const tripEntries=['all','28','29','30','31'];
const tripLabel=k=>k==='all'?'四天三晚 · 12 月 28 至 31 日':'12 月 '+k+' 日 · '+days[Number(k)-28].title;
const tripLink=k=>tripOrigin+(k==='all'?'':'?view='+k);
function inviteTrip(k){
 const target=tripLink(k), label=tripLabel(k);
 const picker=tripEntries.map(x=>btn('travel:'+x,x==='all'?'四天':x+'日','duotab'+(k===x?' sel':''),x==='all'?'完整行程':'12月'+x+'日')).join('');
 const canShare=typeof navigator!=='undefined'&&typeof navigator.share==='function';
 modal('分享给旅伴','<div class="tripsend"><div class="duoswitch">'+picker+'</div>'+
 '<div class="duoticket"><div class="duotitle">'+littleFlower()+'冬日首尔</div><p>'+label+'</p><img class="duoqr" src="duo-'+k+'.png" width="200" height="200" alt="扫一扫，打开'+label+'"><small>扫码打开 · 可长按或截图保存</small></div>'+
 '<div class="duosendrow">'+btn('travelcopy:'+k,ic('copy',17)+' 复制链接','btn accent')+(canShare?btn('travelsend:'+k,ic('invite',17)+' 手机分享','btn mapbtn'):'')+'</div>'+
 '<p class="duofine">复制链接发到微信即可。收到链接的人可查看完整行程，含航班、住宿和预约安排。请选择信任的旅伴。</p>'+
 '<details><summary>怎样添加到手机桌面？</summary><p>苹果手机用 Safari 打开，从分享菜单选「添加到主屏幕」。安卓手机可在浏览器菜单中找「添加到主屏幕」。微信中看不到选项时，先用系统浏览器打开。</p></details>'+
 '<details><summary>我们能看见彼此的记录吗？</summary><p>链接只打开原行程。临时调整、门牌和勾选进度各自保存在当前浏览器。换手机或浏览器不会自动同步。账本和心愿单可另行交换。</p>'+btn('duo:share','交换账本和心愿单','btn mapbtn')+'</details></div>')
}
async function sendTrip(k){
 try{await navigator.share({title:'冬日首尔 · 两人同行',text:tripLabel(k),url:tripLink(k)})}
 catch(e){if(e.name!=='AbortError')await copy(tripLink(k))}
}
function handleTripShare(cmd){
 const [op,k]=cmd.split(':');
 if(!tripEntries.includes(k))return false;
 if(op==='travel')inviteTrip(k);
 else if(op==='travelcopy')copy(tripLink(k));
 else if(op==='travelsend')sendTrip(k);
 else return false;
 return true;
}
