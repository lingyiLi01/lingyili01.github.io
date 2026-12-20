// Keep a short route back to a store, dish or trip sheet, even when popping open a map.
let sheetPath5=[],currentCmd5='',lastCmd5='',backing5=false;
const family5=x=>{let s=x.split(':')[0];return /^(product|want)$/.test(s)?'product': /^(flow|fset|freset|fo|fdone|fend|runs)$/.test(s)?'plan':/^(atlas|mapview|jump|mzoom|mapall)$/.test(s)?'map':s}
function track5(){
 if(!currentCmd5)return '';
 if(!sheet.open){sheetPath5=[];lastCmd5=''}
 let old=family5(lastCmd5),cur=family5(currentCmd5);
 if(!backing5&&sheet.open&&lastCmd5&&cur!==old&&/^(node|spot|rrpage|stay|flight|product|arrival|cut|clinic|demo|map|route|myhome|around|air5|din\w*|cmp|deal|plan|sign)$/.test(old)&&!/^(hsave|hreset|hclear|hedit|fexit)$/.test(cur)){
  sheetPath5.push({cmd:lastCmd5,scroll:sheet.scrollTop||0});if(sheetPath5.length>8)sheetPath5.shift()
 }
 if(cur==='product'){lastCmd5='product:'+currentCmd5.split(':')[1]}
 else if(cur==='cmp'&&/^cmp:(set|ask|reset):/.test(currentCmd5))lastCmd5='cmp:one:'+currentCmd5.split(':')[2];
 else if(cur==='fexit')lastCmd5='flow:0';
 else if(cur==='plan')lastCmd5=(/^runs|^fdone/.test(currentCmd5)?'runs:':'flow:')+(currentCmd5==='fend'?2:currentCmd5.split(':')[1]);
 else if(cur==='map'&&atlas)lastCmd5='atlas:'+atlas.key;
 else if(cur==='air5'&&/^air5:(next|tick):/.test(currentCmd5)){
  let [,op,dir,s]=currentCmd5.split(':');lastCmd5='air5:'+dir+':'+(op==='tick'||+s+1>=air5Data.steps[dir].length?'all':+s+1)
 }
 else if(cur==='air5'&&!/^air5:(in|out|card|help)(:|$)/.test(currentCmd5)){if(!lastCmd5.startsWith('air5:'))lastCmd5=''}
 else if(cur==='demo')lastCmd5=currentCmd5.split(':').slice(0,2).join(':')+':'+(fMinutes($('#ftest')?.value)??currentCmd5.split(':')[2]??'');
 else if(cur==='hsave'||cur==='hreset')lastCmd5='myhome';
 else lastCmd5=currentCmd5;
 return sheetPath5.length?btn('prev5','返回','plain back5'):''
}
function dispatch(cmd){
 if(cmd==='prev5'){
  let h=sheetPath5.pop();
  if(h){backing5=true;try{dispatch(h.cmd);sheet.scrollTop=h.scroll}finally{backing5=false}}else closeSheet();
  return
 }
 let old=currentCmd5;currentCmd5=cmd;
 if(sheet.open&&lastCmd5.startsWith('demo:')&&$('#ftest')?.value)lastCmd5=lastCmd5.split(':').slice(0,2).join(':')+':'+fMinutes($('#ftest').value);
 try{
  if(cmd.startsWith('demo:')){let [,n,t]=cmd.split(':');return fTry(Number(n),t?+t:undefined)}
  if(cmd.endsWith(':back')&&cmd.startsWith('route:'))return reverseSheet(+cmd.split(':')[1]);
  if(handleTripShare(cmd)||fDo(cmd)||areaDo(cmd)||airportAction(cmd)||diningAction(cmd)||compareAction(cmd)||duoAction(cmd))return;
  return dispatchCore(cmd)
 }finally{currentCmd5=old}
}
function tools5(){
 return '<div class="kit5">'+[['air5:in','plane','落地到民宿'],['air5:out','trip','退房到登机'],['air5:card','money','购卡与支付'],['air5:help','phone','紧急求助'],['myhome','home','回民宿'],['demo:0','clock','试走行程'],['cmp:all','bag','国内外比价'],['duo:bill','money','两人分账'],['duo:share','heart','交换清单']].map(([a,b,c])=>btn(a,ic(b,21)+c,'')).join('')+'</div>'
}
function step5(d,i){
 let x=fPlan(d)[i];return '<span class="priority5 '+(x.lock?'lock':'')+'">'+(x.done?'完成':x.tag)+'</span>'
}
function price5(id,pr){let n=compareNet(id);return n==null?pair(pr):'<small>已录实付</small>'+pair(n)}
