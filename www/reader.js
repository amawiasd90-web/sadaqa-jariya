(function(){
const R=id=>document.getElementById(id);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const NAT=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const DHP=()=>{try{return NAT?(P().Dhikr||Capacitor.registerPlugin('Dhikr')):null}catch(e){return null}};
const imm=on=>{try{const d=DHP();if(d&&d.immersive)d.immersive({on:on}).catch(()=>{})}catch(e){}};

// ===== المظهر: داكن / فاتح حسب الجهاز =====
document.head.insertAdjacentHTML('beforeend','<style>'+
'html.dark{--bg:#111a16;--tx:#e6efe9;color-scheme:dark}'+
'html.dark header{background:#0c3b2e}html.dark .card{background:#1b2723;box-shadow:0 1px 5px #0008}'+
'html.dark nav{background:#16201c}html.dark nav button{color:#9fb3aa}html.dark nav button.on{background:#223630;color:#7fe0c0}'+
'html.dark h2,html.dark h3,html.dark .zk,html.dark #tf-box h3{color:#7fe0c0}'+
'html.dark input,html.dark select{background:#24332e;color:#e6efe9;border-color:#41524b}'+
'html.dark .item,html.dark .bm-i{border-color:#2d3a35}html.dark .tf{background:#22302a}html.dark .tf b{color:#7fe0c0}'+
'html.dark #pgbox{background:#1b2723}html.dark button.b.alt{background:#a98a3d;color:#111}'+
'#rd{position:fixed;inset:0;z-index:1000;background:var(--bg);display:none;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}'+
'#rd.on{display:block}#rd-stage{position:absolute;inset:0;overflow:hidden}'+
'#rd-img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transition:transform .18s,opacity .15s;pointer-events:none;-webkit-user-drag:none}'+
'html.dark #rd-img{filter:invert(1) hue-rotate(180deg) brightness(.92)}'+
'.rd-bar{position:absolute;left:0;right:0;top:0;display:flex;gap:6px;align-items:center;padding:8px;padding-top:calc(8px + env(safe-area-inset-top,0px));background:rgba(15,92,74,.96);color:#fff;transition:transform .2s;z-index:3}'+
'.rd-bar.hide{transform:translateY(-120%)}.rd-bar button{background:rgba(255,255,255,.2);color:#fff;border:0;border-radius:8px;padding:8px 12px;font:inherit;font-size:16px}'+
'#rd-toast{white-space:pre-line;position:absolute;left:12px;right:12px;bottom:calc(24px + env(safe-area-inset-bottom,0px));background:rgba(0,0,0,.82);color:#fff;padding:10px 14px;border-radius:12px;text-align:center;line-height:1.8;opacity:0;pointer-events:none;transition:opacity .25s;z-index:5}'+
'#rd-toast.on{opacity:1}#rd-chip{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(80px + env(safe-area-inset-bottom,0px));background:#c9a24a;color:#222;padding:10px 16px;border-radius:20px;z-index:4;display:none}'+
'#rd-sheet{position:absolute;left:0;right:0;bottom:0;max-height:68vh;background:var(--bg);color:var(--tx);border-top:3px solid #c9a24a;border-radius:16px 16px 0 0;z-index:6;display:none;flex-direction:column}'+
'#rd-sheet.on{display:flex}.rd-sh{display:flex;align-items:center;gap:8px;padding:10px 14px}.rd-sh b{flex:1}#rd-shc{overflow:auto;padding:0 12px 16px}'+
'.bm-r{display:flex;align-items:center;gap:6px;padding:8px 0;border-bottom:1px solid #8884}.bm-r span{flex:1}'+
'</style>');
const root=document.documentElement;
document.querySelector('header').style.position='relative';
document.querySelector('header').insertAdjacentHTML('beforeend','<button id="th-btn" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);background:none;border:0;font-size:22px;color:#fff"></button>');
let th=ls.get('th','auto');
const mq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
function applyTheme(){const dark=th==='dark'||(th==='auto'&&!!(mq&&mq.matches));root.classList.toggle('dark',dark);R('th-btn').textContent=th==='auto'?'🌓':(th==='dark'?'🌙':'☀️');}
R('th-btn').onclick=()=>{th=th==='auto'?'dark':(th==='dark'?'light':'auto');ls.set('th',th);applyTheme();};
if(mq&&mq.addEventListener)mq.addEventListener('change',applyTheme);
applyTheme();

// ===== القارئ بملء الشاشة =====
document.body.insertAdjacentHTML('beforeend','<div id="rd"><div id="rd-stage"><img id="rd-img" alt=""></div>'+
'<div id="rd-top" class="rd-bar hide"><button id="rd-x">✕</button><span id="rd-t" style="flex:1;text-align:center"></span><button id="rd-b">🔖</button><button id="rd-f">📖</button></div>'+
'<div id="rd-chip"></div><div id="rd-toast"></div>'+
'<div id="rd-sheet"><div class="rd-sh"><b id="rd-sht"></b><button class="b alt" id="rd-shx">✕</button></div><div id="rd-shc"></div></div></div>');
const surOf=p=>{let s=0;for(let i=0;i<114;i++)if(PG[i]<=p)s=i;return N[s]};
const bmGet=()=>ls.get('bm',[]);
let cur=1,barOn=false,sheet='',toastT=null,chipT=null;
function toast(t,ms){const e=R('rd-toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),ms||2600);}
function bar(on){barOn=on;R('rd-top').classList.toggle('hide',!on);}
function chipHide(){R('rd-chip').style.display='none';clearTimeout(chipT);}
async function goPage(p){
 p=Math.min(604,Math.max(1,p));const img=R('rd-img');img.style.opacity='.35';
 await showPage(p);cur=+$('pn').value||p;
 img.onload=()=>{img.style.opacity='1'};img.src=$('pg').src;
 R('rd-t').textContent='سورة '+surOf(cur)+' — صفحة '+cur;
 if(sheet==='tf')renderTf();
}
function chipFor(){const a=bmGet();chipHide();if(!a.length)return;const b=a.reduce((x,y)=>y.t>x.t?y:x);if(b.p===cur)return;
 const c=R('rd-chip');c.textContent='▶ متابعة من علامتك — صفحة '+b.p;c.style.display='block';c.onclick=()=>{chipHide();goPage(b.p);};chipT=setTimeout(chipHide,9000);}
async function openR(){
 R('rd').classList.add('on');try{history.pushState({rd:1},'')}catch(e){}
 imm(true);bar(false);sheetClose();
 await goPage(+ls.get('pg',1)||1);chipFor();
 if(!ls.get('rdh',0)){ls.set('rdh',1);toast('اسحب لليمين للصفحة التالية، ولليسار للسابقة\nاضغط مطولاً لحفظ مكان القراءة • اضغط مرة لإظهار الأدوات',6500);}
}
function closeR(){if(!R('rd').classList.contains('on'))return;R('rd').classList.remove('on');sheetClose();chipHide();imm(false);}
window.addEventListener('popstate',closeR);
R('rd-x').onclick=()=>{if(history.state&&history.state.rd)history.back();else closeR();};
$('m-r').onclick=openR;

// علامة الحفظ
function saveMark(){const p=cur;let a=bmGet().filter(b=>b.p!==p);a.push({p:p,t:Date.now()});if(a.length>30)a=a.slice(-30);ls.set('bm',a);
 try{navigator.vibrate&&navigator.vibrate(70)}catch(e){}toast('🔖 حُفظ مكان القراءة: سورة '+surOf(p)+' — صفحة '+p);chipHide();}

// اللمس: سحب للتنقل، ضغطة مطولة للحفظ، ضغطة للأدوات
const st=R('rd-stage');let sx=0,sy=0,dx=0,dy=0,t0=0,moved=false,longDone=false,lp=null,multi=false;
const lpClear=()=>{if(lp){clearTimeout(lp);lp=null;}};
st.addEventListener('touchstart',e=>{if(e.touches.length>1){multi=true;lpClear();return;}multi=false;const t=e.touches[0];sx=t.clientX;sy=t.clientY;dx=dy=0;t0=Date.now();moved=false;longDone=false;
 lp=setTimeout(()=>{lp=null;if(!moved){longDone=true;saveMark();}},650);},{passive:true});
st.addEventListener('touchmove',e=>{if(multi)return;const t=e.touches[0];dx=t.clientX-sx;dy=t.clientY-sy;
 if(Math.abs(dx)>12||Math.abs(dy)>12){moved=true;lpClear();}
 if(moved&&Math.abs(dx)>Math.abs(dy))R('rd-img').style.transform='translateX('+(dx*.5)+'px)';},{passive:true});
function endTouch(){lpClear();const img=R('rd-img');img.style.transform='';
 if(multi||longDone)return;
 if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.4){goPage(dx>0?cur+1:cur-1);}
 else if(!moved&&Date.now()-t0<400){bar(!barOn);}}
st.addEventListener('touchend',endTouch,{passive:true});
st.addEventListener('touchcancel',()=>{lpClear();R('rd-img').style.transform='';},{passive:true});
st.addEventListener('contextmenu',e=>e.preventDefault());

// اللوحة السفلية: العلامات والتفسير
const TN={muyassar:'التفسير الميسر',saadi:'تفسير السعدي',jalalayn:'تفسير الجلالين'};
const TC={};let PGR=null;
function sheetOpen(kind){sheet=kind;R('rd-sheet').classList.add('on');}
function sheetClose(){sheet='';R('rd-sheet').classList.remove('on');}
R('rd-shx').onclick=sheetClose;
function bmShow(){sheetOpen('bm');R('rd-sht').textContent='🔖 علاماتي';
 const a=bmGet().sort((x,y)=>y.t-x.t);
 R('rd-shc').innerHTML=a.length?a.map(b=>'<div class="bm-r"><span>سورة '+surOf(b.p)+' — صفحة '+b.p+'</span><button class="b" data-g="'+b.p+'">فتح</button><button class="b alt" data-d="'+b.p+'">حذف</button></div>').join(''):'<div style="padding:10px">لا توجد علامات. اضغط مطولاً على الصفحة لحفظ مكان القراءة.</div>';}
R('rd-shc').onclick=e=>{const t=e.target;if(sheet==='bm'){if(t.dataset.g){sheetClose();goPage(+t.dataset.g);}if(t.dataset.d){ls.set('bm',bmGet().filter(b=>b.p!==+t.dataset.d));bmShow();}}};
R('rd-b').onclick=()=>{if(sheet==='bm')sheetClose();else bmShow();};
function tfShow(){sheetOpen('tf');R('rd-sht').textContent='📖 التفسير';
 R('rd-shc').innerHTML='<select id="rd-tsel" style="margin:6px 0">'+Object.keys(TN).map(k=>'<option value="'+k+'">'+TN[k]+'</option>').join('')+'</select><div id="rd-tout"></div>';
 R('rd-tsel').value=ls.get('tk','muyassar');R('rd-tsel').onchange=()=>{ls.set('tk',R('rd-tsel').value);renderTf();};renderTf();}
async function renderTf(){const out=R('rd-tout');if(!out)return;const k=R('rd-tsel').value,p=cur;out.innerHTML='<div style="padding:8px">جاري التحميل...</div>';
 try{
  if(!PGR)PGR=await(await fetch('pages.json')).json();
  if(!TC[k])TC[k]=await(await fetch('tafsir/'+k+'.json')).json();
  if(p!==cur||sheet!=='tf')return;
  const D=TC[k];let h='';
  PGR[p-1].forEach(function(r){const s=r[0],a1=r[1],a2=r[2],L=D[s]||[];
   h+='<h3 style="color:#c9a24a">سورة '+N[s-1]+' — الآيات '+a1+'–'+a2+'</h3>';
   L.forEach(function(e,i){const a=e[0],en=i+1<L.length?L[i+1][0]-1:9999;
    if(a<=a2&&en>=a1)h+='<div class="tf"><b>'+(en>a&&en<9999?'الآيات '+a+'–'+en:'الآية '+a)+'</b><div>'+esc(e[1])+'</div></div>';});});
  out.innerHTML=h;
 }catch(e){out.innerHTML='<div style="padding:8px">تعذر تحميل التفسير</div>';}}
R('rd-f').onclick=()=>{if(sheet==='tf')sheetClose();else tfShow();};
})();
