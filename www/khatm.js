(function(){
const K=id=>document.getElementById(id);
const NAT=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const LNP=()=>{try{return NAT?(P().LocalNotifications||Capacitor.registerPlugin('LocalNotifications')):null}catch(e){return null}};
const DWELL=window.__KH_DWELL||6000;
const openReader=$('m-r').onclick,backListen=$('m-l').onclick;
const pad=n=>String(n).padStart(2,'0');
const dstr=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>dstr(new Date());
const dOf=s=>{const a=s.split('-');return new Date(+a[0],+a[1]-1,+a[2]);};
const dnum=s=>{const a=s.split('-');return Date.UTC(+a[0],+a[1]-1,+a[2])/86400000;};
const addDays=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const fmtDate=d=>d.toLocaleDateString('ar-JO',{day:'numeric',month:'long',year:'numeric'});
const surOf=p=>{let s=0;for(let i=0;i<114;i++)if(PG[i]<=p)s=i;return N[s]};
let plan=ls.get('kh',null),ed=false,ui={mode:'ppd'};
const save=()=>{ls.set('kh',plan);window.dispatchEvent(new Event('kh-progress'));};

// ===== الحسابات =====
const rc=()=>Object.keys(plan.read).length;
const unread=()=>604-rc();
const tRead=()=>{const t=today();let n=0;for(const k in plan.read)if(plan.read[k]===t)n++;return n;};
const dayIdx=()=>Math.max(1,dnum(today())-dnum(plan.start)+1);
function nextPage(){for(let i=0;i<604;i++){const p=((plan.startPage-1+i)%604)+1;if(!plan.read[p])return p;}return 0;}
function target(){const u=unread()+tRead();
 if(plan.mode==='days'){const rem=Math.max(1,plan.days-dayIdx()+1);return Math.min(u,Math.ceil(u/rem));}
 return Math.min(u,plan.ppd);}
const goalMet=()=>unread()===0||tRead()>=target();
function finishDate(){
 if(plan.mode==='days')return addDays(dOf(plan.start),plan.days-1);
 const need=Math.max(0,target()-tRead()),r2=Math.max(0,unread()-need);
 return addDays(new Date(),Math.ceil(r2/plan.ppd));}
function behind(){const base=plan.mode==='days'?plan.ppd0:plan.ppd;const exp=Math.min(604,(dayIdx()-1)*base);return Math.max(0,exp-(rc()-tRead()));}

// ===== خريطة الصفحات والتقصير =====
const base=()=>plan.mode==='days'?plan.ppd0:plan.ppd;
const pageAt=i=>((plan.startPage-1+i)%604)+1;
const posOf=p=>(((p-1-(plan.startPage-1))%604)+604)%604;
const sched=()=>Math.min(604,dayIdx()*base());
function stats(){const E=sched();let m=0,g=0,ahead=0;
 for(let i=0;i<604;i++){const p=pageAt(i);if(plan.read[p]){if(i>=E)ahead++;}else if(i<E)m++;else g++;}
 return {E:E,m:m,g:g,ahead:ahead};}
function pgw(n){return n===1?'صفحة واحدة':(n===2?'صفحتان':(n<=10?n+' صفحات':n+' صفحة'));}
let mapMsg='';
document.head.insertAdjacentHTML('beforeend','<style>'+
'.kh-w{display:flex;gap:10px;align-items:stretch;padding:0;background:transparent!important;box-shadow:none!important}'+
'.kh-cal{width:84px;flex:none;border-radius:14px;background:#f6f1e4;text-align:center;overflow:hidden;box-shadow:0 1px 5px #0002}'+
'.kh-calt{height:26px;background:#735747;position:relative}.kh-calt:before,.kh-calt:after{content:"";position:absolute;top:-6px;width:8px;height:18px;border-radius:4px;background:#1b1b1b}.kh-calt:before{left:20px}.kh-calt:after{right:20px}'+
'.kh-caln{font-size:34px;font-weight:bold;line-height:62px;direction:ltr}'+
'.kh-ban{flex:1;border-radius:18px;overflow:hidden;box-shadow:0 1px 5px #0002}'+
'.kh-v{background:#735747;color:#fff;text-align:center;padding:14px 8px;font-size:21px;line-height:1.8}'+
'.kh-m{background:#f6f1e4;color:#4a4036;text-align:center;padding:12px 8px;font-size:17px}'+
'.kh-leg{display:flex;gap:12px;flex-wrap:wrap;margin:6px 0}.kh-leg span{display:flex;align-items:center;gap:6px;font-size:14px}'+
'.kh-sw{width:16px;height:16px;border-radius:4px;border:1px solid #8886;display:inline-block}'+
'.kh-j{margin:10px 0 4px;font-weight:bold;color:var(--g)}.kh-g{display:flex;flex-wrap:wrap;gap:4px}'+
'.kh-c{width:calc(10% - 4px);min-width:28px;height:34px;border-radius:6px;border:1px solid #8886;font:inherit;font-size:11px;padding:0;color:#333;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}'+
'.kh-c.r,.kh-sw.r{background:#ffe3d7}.kh-c.m,.kh-sw.m{background:#fefbec}.kh-c.g,.kh-sw.g{background:#e7fbe2}'+
'.kh-c.r{border-color:#d9534f}.kh-c.m{border-color:#c9a24a}.kh-c.g{border-color:#43a047}'+
'html.dark .kh-c{color:#eee}html.dark .kh-c.r,html.dark .kh-sw.r{background:#6b3029}html.dark .kh-c.m,html.dark .kh-sw.m{background:#4a4636}html.dark .kh-c.g,html.dark .kh-sw.g{background:#294a31}'+
'html.dark .kh-cal,html.dark .kh-m{background:#24302b;color:#e6efe9}html.dark .kh-j{color:#7fe0c0}'+
'</style>');
function widgetHTML(){
 const s=stats();let n,col,txt;
 if(s.m>0){n='-'+s.m;col='#d32f2f';txt='لديك تقصير '+pgw(s.m);}
 else if(s.ahead>0){n='+'+s.ahead;col='#2e7d32';txt='أنت متقدّم بـ '+pgw(s.ahead);}
 else{n='0';col='#2e7d32';txt='أنت على الجدول، بارك الله فيك';}
 return '<div class="card kh-w"><div class="kh-cal"><div class="kh-calt"></div><div class="kh-caln" style="color:'+col+'">'+n+'</div></div>'+
  '<div class="kh-ban"><div class="kh-v">فَاقْرَءُوا مَا تَيَسَّرَ مِنَ الْقُرْآنِ</div><div class="kh-m">'+txt+'</div></div></div>';
}
function mapHTML(){
 const s=stats();
 let h='<div class="card"><h2>🗺 خريطة الصفحات</h2>'+
  '<p style="font-size:15px">لتحديد ما قرأت: اضغط ضغطة <b>طويلة</b> على آخر صفحة قرأتها. والضغطة القصيرة تفتح الصفحة للقراءة.</p>'+
  '<div class="kh-leg"><span><i class="kh-sw r"></i>تمت قراءتها ('+rc()+')</span><span><i class="kh-sw m"></i>يجب قراءتها ('+s.m+')</span><span><i class="kh-sw g"></i>غير مطلوبة اليوم ('+s.g+')</span></div>'+
  '<div id="kh-mm" style="min-height:22px;font-size:14px">'+mapMsg+'</div>';
 for(let j=1;j<=30;j++){
  const a=j===1?1:20*j-18,b=j===30?604:20*j+1;
  h+='<div class="kh-j">الجزء '+j+'</div><div class="kh-g">';
  for(let p=a;p<=b;p++){const cls=plan.read[p]?'r':(posOf(p)<s.E?'m':'g');h+='<button class="kh-c '+cls+'" data-p="'+p+'">'+p+'</button>';}
  h+='</div>';
 }
 return h+'</div>';
}
function setLast(p){
 const pos=posOf(p);let add=0,del=0;
 for(let i=0;i<604;i++){const q=pageAt(i);if(i<=pos){if(!plan.read[q])add++;}else if(plan.read[q])del++;}
 if(del>0&&!confirm('سيُلغى تحديد '+pgw(del)+' بعد الصفحة '+p+' (كانت مقروءة). متابعة؟'))return;
 const t=today();
 for(let i=0;i<604;i++){const q=pageAt(i);if(i<=pos){if(!plan.read[q])plan.read[q]=t;}else delete plan.read[q];}
 if(plan.finished&&unread()>0){delete plan.finished;plan.count=Math.max(0,(plan.count||1)-1);}
 try{navigator.vibrate&&navigator.vibrate(60);}catch(e){}
 mapMsg='✓ حُدّدت الصفحات حتى الصفحة '+p+(add?' (أُضيفت '+pgw(add)+')':'')+(del?' (أُلغيت '+pgw(del)+')':'');
 afterProgress(false);
}

// ===== التذكير اليومي =====
async function schedule(){
 const LN=LNP();if(!LN||!plan)return;
 try{const ids=[];for(let i=0;i<30;i++)ids.push({id:9100+i});await LN.cancel({notifications:ids});}catch(e){}
 if(!plan.rem||!plan.rem.on||plan.finished)return;
 try{
  const pm=await LN.checkPermissions();if(pm.display!=='granted')return;
  const now=new Date(),list=[],t=target();
  for(let i=0;i<14;i++){
   const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i,plan.rem.h,plan.rem.m,0);
   if(d<=now)continue;if(i===0&&goalMet())continue;
   list.push({id:9100+i,title:'ختمة القرآن',body:'حان موعد وردك اليوم من القرآن ('+t+' صفحات). لا تدعه يفوتك.',schedule:{at:d,allowWhileIdle:true}});
  }
  if(list.length)await LN.schedule({notifications:list});
 }catch(e){}
}
async function askPerm(){const LN=LNP();if(!LN)return true;try{const r=await LN.requestPermissions();return r.display==='granted';}catch(e){return false;}}

// ===== تسجيل القراءة =====
function mark(p){if(!plan||plan.finished||plan.read[p])return false;plan.read[p]=today();return true;}
function afterProgress(announce){
 if(!plan)return;
 if(unread()===0&&!plan.finished){plan.finished=today();plan.count=(plan.count||0)+1;}
 save();schedule();
 if(announce){const T=K('rd-toast');if(T){T.textContent=plan.finished?'🎉 ما شاء الله! أتممت ختمة القرآن، تقبّل الله منك':(goalMet()?'✓ أتممت ورد اليوم، بارك الله فيك':'✓ سُجّلت الصفحة — '+tRead()+' من '+target());T.classList.add('on');clearTimeout(T._k);T._k=setTimeout(()=>T.classList.remove('on'),3200);}}
 if(K('kh').style.display!=='none')render();
}
let tmr=null;
new MutationObserver(()=>{
 const m=K('rd-t').textContent.match(/صفحة\s+(\d+)/);if(!m||!plan||plan.finished)return;
 const p=+m[1];clearTimeout(tmr);
 tmr=setTimeout(()=>{if(K('rd').classList.contains('on')&&K('rd-t').textContent.indexOf('صفحة '+p)>-1){if(mark(p))afterProgress(true);}},DWELL);
}).observe(K('rd-t'),{childList:true,characterData:true,subtree:true});

// ===== الواجهة =====
$('q-l').insertAdjacentHTML('beforebegin','<div id="kh" style="display:none"></div>');
const kh=K('kh'),sc=$('s3').querySelector('.card');
$('m-r').textContent='🕋 ختمة القرآن';
$('m-r').onclick=()=>{$('q-l').style.display='none';$('q-r').style.display='none';sc.style.display='none';kh.style.display='block';render();};
$('m-l').onclick=()=>{backListen();kh.style.display='none';sc.style.display='';};

const bar=p=>'<div style="background:#8883;border-radius:10px;height:16px;overflow:hidden"><div style="width:'+p+'%;height:100%;background:var(--gold)"></div></div>';
function setupHTML(){
 const u=ed&&plan?unread():604,m=ui.mode;
 const ppd=ed&&plan?plan.ppd:10,days=ed&&plan&&plan.days?plan.days:30;
 const rem=ed&&plan&&plan.rem?plan.rem:{on:true,h:20,m:0},tm=pad(rem.h)+':'+pad(rem.m);
 return '<div class="card"><h2>🕋 خطة ختم القرآن</h2>'+
 (ed?'<p>بقي '+u+' صفحة من 604.</p>':'<p>القرآن 604 صفحة (30 جزءاً). اختر طريقتك:</p>')+
 '<div class="row sub"><button class="b'+(m==='ppd'?'':' alt')+'" data-a="m1">📄 عدد الصفحات يومياً</button><button class="b'+(m==='days'?'':' alt')+'" data-a="m2">⏳ مدة الختم</button></div>'+
 '<div id="kh-in1" style="display:'+(m==='ppd'?'block':'none')+'"><label>كم صفحة تقرأ كل يوم؟</label><input id="kh-ppd" type="number" min="1" max="604" value="'+ppd+'">'+
 '<div>'+[1,2,5,10,20].map(n=>'<button class="b alt" data-q="ppd:'+n+'">'+n+(n===20?' (جزء)':'')+'</button>').join('')+'</div></div>'+
 '<div id="kh-in2" style="display:'+(m==='days'?'block':'none')+'"><label>خلال كم يوماً تريد الختم؟</label><input id="kh-days" type="number" min="1" max="3650" value="'+days+'">'+
 '<div>'+[7,30,60,90,180,365].map(n=>'<button class="b alt" data-q="days:'+n+'">'+n+' يوماً</button>').join('')+'</div></div>'+
 '<div id="kh-sum" class="tf" style="margin:10px 0"></div>'+
 (ed?'':'<label>تبدأ من صفحة</label><input id="kh-sp" type="number" min="1" max="604" value="1">')+
 '<label><input type="checkbox" id="kh-rem" style="width:auto"'+(rem.on?' checked':'')+'> 🔔 ذكّرني يومياً إن لم أقرأ وردي</label>'+
 '<label>وقت التذكير</label><input id="kh-time" type="time" value="'+tm+'">'+
 '<div id="kh-msg" style="min-height:22px"></div>'+
 '<button class="b" data-a="go">'+(ed?'حفظ التعديل':'ابدأ الختمة')+'</button>'+(ed?'<button class="b alt" data-a="cancel">إلغاء</button>':'')+'</div>';
}
function calcSum(){
 const u=ed&&plan?unread():604;let ppd,days;
 if(ui.mode==='ppd'){ppd=Math.min(604,Math.max(1,+K('kh-ppd').value||1));days=Math.ceil(u/ppd);}
 else{days=Math.min(3650,Math.max(1,+K('kh-days').value||1));ppd=Math.ceil(u/days);}
 const end=addDays(new Date(),days-1),mo=days>=45?' (≈ '+(days/30).toFixed(1)+' شهراً)':'';
 K('kh-sum').innerHTML=ui.mode==='ppd'
  ?'ستختم القرآن خلال <b>'+days+'</b> يوماً'+mo+'، وتنتهي بتاريخ <b>'+fmtDate(end)+'</b>.'
  :'تحتاج أن تقرأ <b>'+ppd+'</b> صفحة يومياً (≈ '+(ppd/20).toFixed(1)+' جزء) لتختم بتاريخ <b>'+fmtDate(end)+'</b>.';
 return {ppd:ppd,days:days};
}
function dashHTML(){
 const p=Math.round(rc()/604*1000)/10,np=nextPage(),t=target(),tr=tRead(),met=goalMet(),bh=behind();
 const fd=finishDate(),rem=plan.rem||{on:false,h:20,m:0};
 return widgetHTML()+'<div class="card"><h2>🕋 ختمتك</h2>'+bar(p)+'<p>قرأت <b>'+rc()+'</b> من 604 صفحة ('+p+'%) — المتبقي '+unread()+' صفحة</p></div>'+
 '<div class="card"><h2>ورد اليوم</h2><p>المطلوب اليوم: <b>'+t+'</b> صفحة — قرأت: <b>'+tr+'</b></p>'+
 '<p style="font-size:18px">'+(met?'✅ أتممت ورد اليوم، بارك الله فيك':'⏳ بقي عليك <b>'+Math.max(0,t-tr)+'</b> صفحة')+'</p>'+
 '<p>الصفحة التالية: <b>'+np+'</b> — سورة '+surOf(np)+'</p>'+
 '<button class="b" data-a="read">▶ '+(tr?'تابع القراءة':'ابدأ ورد اليوم')+' من صفحة '+np+'</button>'+
 '<button class="b alt" data-a="man">✓ سجّل ورد اليوم يدوياً</button></div>'+
 mapHTML()+
 '<div class="card"><h2>الجدول</h2><p>'+(plan.mode==='days'?'مدة الختمة: '+plan.days+' يوماً — اليوم رقم '+dayIdx():'وردك: '+plan.ppd+' صفحة يومياً — اليوم رقم '+dayIdx())+'</p>'+
 '<p>'+(plan.mode==='days'?'تاريخ الختم المحدد: ':'تاريخ الختم المتوقع: ')+'<b>'+fmtDate(fd)+'</b></p>'+
 '<p>'+(bh>0?'⚠️ متأخر عن الجدول بـ <b>'+bh+'</b> صفحة'+(plan.mode==='days'?' (وُزّعت على الأيام المتبقية)':''):'👍 أنت على الجدول')+'</p></div>'+
 '<div class="card"><h2>🔔 التذكير اليومي</h2><label><input type="checkbox" id="kh-rem" style="width:auto"'+(rem.on?' checked':'')+'> ذكّرني إن لم أقرأ وردي</label>'+
 '<label>الوقت</label><input id="kh-time" type="time" value="'+pad(rem.h)+':'+pad(rem.m)+'"><div id="kh-msg" style="min-height:22px"></div>'+
 '<button class="b" data-a="rem">حفظ التذكير</button></div>'+
 '<div class="card"><button class="b alt" data-a="free">📖 قراءة حرة</button><button class="b alt" data-a="edit">✏️ تعديل الخطة</button><button class="b alt" data-a="del">🗑 إلغاء الخطة</button></div>';
}
function doneHTML(){return '<div class="card" style="text-align:center"><h2>🎉 ما شاء الله!</h2><p style="font-size:20px">أتممت ختمة القرآن بتاريخ '+fmtDate(dOf(plan.finished))+'</p><p>عدد ختماتك: <b>'+(plan.count||1)+'</b>. تقبّل الله منك وبارك فيك.</p><button class="b" data-a="new">ختمة جديدة</button></div>';}
function render(){
 if(!plan||ed){kh.innerHTML=setupHTML();calcSum();}
 else if(plan.finished)kh.innerHTML=doneHTML();
 else kh.innerHTML=dashHTML();
}
function parseTime(){const t=(K('kh-time')&&K('kh-time').value)||'20:00';const a=t.split(':').map(Number);return {h:a[0]||0,m:a[1]||0};}
function msg(t){const e=K('kh-msg');if(e)e.textContent=t;}
async function saveRem(){
 const on=K('kh-rem').checked,tm=parseTime();
 if(on){const ok=await askPerm();if(!ok){msg('فعّل الإشعارات للتطبيق من إعدادات الهاتف ليصلك التذكير');}}
 return {on:on,h:tm.h,m:tm.m};
}
kh.oninput=e=>{if(e.target.id==='kh-ppd'||e.target.id==='kh-days')calcSum();};
let lpT=null,lpDone=false,lpP=0,lpX=0,lpY=0;
kh.addEventListener('pointerdown',e=>{const c=e.target.closest('.kh-c');if(!c)return;lpP=+c.dataset.p;lpDone=false;lpX=e.clientX;lpY=e.clientY;clearTimeout(lpT);
 lpT=setTimeout(()=>{lpT=null;lpDone=true;setLast(lpP);},650);});
kh.addEventListener('pointermove',e=>{if(lpT&&(Math.abs(e.clientX-lpX)>10||Math.abs(e.clientY-lpY)>10)){clearTimeout(lpT);lpT=null;}});
['pointerup','pointercancel'].forEach(n=>kh.addEventListener(n,()=>{if(lpT){clearTimeout(lpT);lpT=null;}}));
kh.addEventListener('contextmenu',e=>{if(e.target.closest('.kh-c'))e.preventDefault();});
kh.onclick=async e=>{
 const cell=e.target.closest('.kh-c');
 if(cell){if(lpDone){lpDone=false;return;}ls.set('pg',+cell.dataset.p);openReader();return;}
 const q=e.target.closest('[data-q]');
 if(q){const a=q.dataset.q.split(':');K(a[0]==='ppd'?'kh-ppd':'kh-days').value=a[1];calcSum();return;}
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 if(a==='m1'||a==='m2'){ui.mode=a==='m1'?'ppd':'days';
  const keep={sp:K('kh-sp')&&K('kh-sp').value,rem:K('kh-rem').checked,tm:K('kh-time').value};render();
  if(keep.sp&&K('kh-sp'))K('kh-sp').value=keep.sp;K('kh-rem').checked=keep.rem;K('kh-time').value=keep.tm;return;}
 if(a==='go'){
  const c=calcSum(),rem=await saveRem(),old=ed&&plan?plan:null;
  const sp=old?old.startPage:Math.min(604,Math.max(1,+(K('kh-sp')&&K('kh-sp').value)||1));
  plan={mode:ui.mode,ppd:c.ppd,days:ui.mode==='days'?c.days:null,ppd0:c.ppd,start:today(),startPage:sp,read:old?old.read:{},rem:rem,count:old?old.count:0};
  ed=false;save();schedule();render();return;}
 if(a==='cancel'){ed=false;render();return;}
 if(a==='read'){ls.set('pg',nextPage());openReader();return;}
 if(a==='free'){openReader();return;}
 if(a==='man'){
  let need=Math.max(0,target()-tRead());if(!need){msg('');return;}
  if(!confirm('سيتم تسجيل '+need+' صفحة من الصفحة '+nextPage()+' كمقروءة. متابعة؟'))return;
  while(need-->0){const p=nextPage();if(!p)break;mark(p);}afterProgress(false);return;}
 if(a==='rem'){const rem=await saveRem();plan.rem=rem;save();await schedule();msg(rem.on?'✓ حُفظ التذكير اليومي':'أُوقف التذكير');return;}
 if(a==='edit'){ed=true;ui.mode=plan.mode;render();return;}
 if(a==='del'){if(!confirm('سيتم حذف الخطة وتقدّمك فيها. متابعة؟'))return;const LN=LNP();if(LN){const ids=[];for(let i=0;i<30;i++)ids.push({id:9100+i});try{await LN.cancel({notifications:ids});}catch(x){}}plan=null;ls.set('kh',null);window.dispatchEvent(new Event('kh-progress'));render();return;}
 if(a==='new'){plan=null;ls.set('kh',null);window.dispatchEvent(new Event('kh-progress'));ed=false;render();return;}
};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&plan){schedule();if(kh.style.display!=='none')render();}});
if(plan)schedule();
})();
