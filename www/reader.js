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
'#rd-book{position:absolute}#rd-book.fl{perspective:1600px}'+
'.rd-im{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none;-webkit-user-drag:none;background:#fff}'+
'#rd.pgd .rd-im{filter:invert(1) hue-rotate(180deg) brightness(.9)}#rd.pgd #rd-back{background:#1d2622}'+
'#rd-under{visibility:hidden}#rd-shade{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}'+
'#rd-flip{position:absolute;inset:0;transform-origin:100% 50%}#rd-flip.fl{transform-style:preserve-3d;will-change:transform}'+
'#rd-front{backface-visibility:hidden;-webkit-backface-visibility:hidden}'+
'#rd-back{position:absolute;inset:0;background:#e9dfc4;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:rotateY(180deg)}'+
'#rd-fs{position:absolute;inset:0;background:linear-gradient(to left,rgba(0,0,0,.5),rgba(0,0,0,0));opacity:0;pointer-events:none;backface-visibility:hidden;-webkit-backface-visibility:hidden}'+
'.rd-bar{position:absolute;left:0;right:0;top:0;display:flex;flex-direction:column;gap:6px;align-items:stretch;padding:8px;padding-top:calc(8px + env(safe-area-inset-top,0px));background:rgba(15,92,74,.96);color:#fff;transition:transform .2s;z-index:3}'+
'.rd-bar.hide{transform:translateY(-120%)}.rd-bar button{background:rgba(255,255,255,.2);color:#fff;border:0;border-radius:8px;padding:8px 12px;font:inherit;font-size:16px}'+
'#rd-toast{white-space:pre-line;position:absolute;left:12px;right:12px;bottom:calc(24px + env(safe-area-inset-bottom,0px));background:rgba(0,0,0,.82);color:#fff;padding:10px 14px;border-radius:12px;text-align:center;line-height:1.8;opacity:0;pointer-events:none;transition:opacity .25s;z-index:5}'+
'#rd-toast.on{opacity:1}#rd-chip{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(80px + env(safe-area-inset-bottom,0px));background:#c9a24a;color:#222;padding:10px 16px;border-radius:20px;z-index:4;display:none}'+
'#rd-sheet{position:absolute;left:0;right:0;bottom:0;max-height:68vh;background:var(--bg);color:var(--tx);border-top:3px solid #c9a24a;border-radius:16px 16px 0 0;z-index:6;display:none;flex-direction:column}'+
'#rd-sheet.on{display:flex}.rd-sh{display:flex;align-items:center;gap:8px;padding:10px 14px}.rd-sh b{flex:1}#rd-shc{overflow:auto;padding:0 12px 16px}'+
'.rd-r1{display:flex;align-items:center;gap:8px}.rd-r2{display:flex;gap:6px}.rd-r2 button{flex:1;padding:8px 2px}.rd-r2 button.on{background:rgba(255,255,255,.45)}'+
'#rd-s{display:inline-block;margin-top:2px;padding:1px 12px;border-radius:12px;background:#fff;color:#222;border:3px solid transparent;font-size:13px}'+
'.rd-im.sr{filter:url(#rdf-r)}.rd-im.sm{filter:url(#rdf-m)}.rd-im.sg{filter:url(#rdf-g)}'+
'#rd.pgd .rd-im.sr{filter:url(#rdd-r)}#rd.pgd .rd-im.sm{filter:url(#rdd-m)}#rd.pgd .rd-im.sg{filter:url(#rdd-g)}'+
'#rd-book.fr-r{box-shadow:0 0 0 5px #d9534f,0 0 18px 6px #d9534f99}#rd-book.fr-m{box-shadow:0 0 0 5px #c9a24a,0 0 18px 6px #c9a24a99}#rd-book.fr-g{box-shadow:0 0 0 5px #43a047,0 0 18px 6px #43a04799}'+
'.rd-tabs{display:flex;gap:6px;margin:6px 0}.rd-tabs button{flex:1;padding:8px 2px}.rd-li{display:flex;justify-content:space-between;gap:8px;padding:9px 6px;border-bottom:1px solid #8884}'+
'.rd-jg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}#rd-shc mark{background:#c9a24a88;color:inherit;border-radius:3px;padding:0 2px}'+
'.bm-r{display:flex;align-items:center;gap:6px;padding:8px 0;border-bottom:1px solid #8884}.bm-r span{flex:1}'+
'</style>');
document.head.insertAdjacentHTML('beforeend','<meta name="color-scheme" content="light dark">');
const root=document.documentElement;
document.querySelector('header').style.position='relative';
document.querySelector('header').insertAdjacentHTML('beforeend','<button id="th-btn" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);background:none;border:0;font-size:22px;color:#fff"></button>');
let th=ls.get('th','auto');
const mq=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
function applyTheme(){const dark=th==='dark'||(th==='auto'&&!!(mq&&mq.matches));root.classList.toggle('dark',dark);R('th-btn').textContent=th==='auto'?'🌓':(th==='dark'?'🌙':'☀️');applyPm();}
R('th-btn').onclick=()=>{th=th==='auto'?'dark':(th==='dark'?'light':'auto');ls.set('th',th);applyTheme();};
if(mq&&mq.addEventListener)mq.addEventListener('change',applyTheme);
applyTheme();

// ===== القارئ بملء الشاشة =====
document.body.insertAdjacentHTML('beforeend','<div id="rd"><div id="rd-stage"><div id="rd-book"><img id="rd-under" class="rd-im" alt=""><div id="rd-shade"></div><div id="rd-flip"><img id="rd-front" class="rd-im" alt=""><div id="rd-fs"></div><div id="rd-back"></div></div></div></div>'+
'<div id="rd-top" class="rd-bar hide"><div class="rd-r1"><button id="rd-x">✕</button><div style="flex:1;text-align:center"><div id="rd-t"></div><div id="rd-s"></div></div></div><div class="rd-r2"><button id="rd-g">🧭</button><button id="rd-c">🎨</button><button id="rd-m">🌓</button><button id="rd-p">📌</button><button id="rd-b">🔖</button><button id="rd-f">📖</button></div></div>'+
'<div id="rd-chip"></div><div id="rd-toast"></div>'+
'<div id="rd-sheet"><div class="rd-sh"><b id="rd-sht"></b><button class="b alt" id="rd-shx">✕</button></div><div id="rd-shc"></div></div></div>');
let pm=ls.get('pm','auto');
function applyPm(){const rd=R('rd');if(!rd)return;const d=pm==='dark'||(pm==='auto'&&root.classList.contains('dark'));rd.classList.toggle('pgd',d);R('rd-m').textContent=pm==='auto'?'🌓':(pm==='dark'?'🌙':'☀️');}
R('rd-m').onclick=()=>{pm=pm==='auto'?'light':(pm==='light'?'dark':'auto');ls.set('pm',pm);applyPm();toast(pm==='auto'?'الصفحة: تتبع مظهر التطبيق':(pm==='dark'?'الصفحة: ليلية (خلفية داكنة)':'الصفحة: عادية (خلفية فاتحة)'));};
applyPm();
const surOf=p=>{let s=0;for(let i=0;i<114;i++)if(PG[i]<=p)s=i;return N[s]};
const bmGet=()=>ls.get('bm',[]);
let cur=1,barOn=false,sheet='',toastT=null,chipT=null,ar=2600/4206,bw=0,busy=false;
const under=R('rd-under'),front=R('rd-front'),flip=R('rd-flip'),shade=R('rd-shade'),fsh=R('rd-fs'),book=R('rd-book');
const SRC={};
let pin=ls.get('rdpin',true)!==false,col=ls.get('rdcol',true)!==false,frameOn=false;
// ألوان الصفحات حسب حالة الختمة (نفس ألوان صورة تطبيق الختمة)
const HEX={r:'#ffe3d7',m:'#fefbec',g:'#e7fbe2'},HEXD={r:'#6b3029',m:'#4a4636',g:'#294a31'};
const FR={r:'#d9534f',m:'#c9a24a',g:'#43a047'},LB={r:'تمت قراءتها',m:'يجب قراءتها',g:'غير مطلوبة اليوم'};
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)].map(x=>+(x/255).toFixed(4));
function filt(id,c,dark){
 const r=c[0],g=c[1],b=c[2];
 const m=dark
  ?'<feColorMatrix type="matrix" values="-1 0 0 0 1 0 -1 0 0 1 0 0 -1 0 1 0 0 0 1 0" result="a"/><feColorMatrix in="a" type="hueRotate" values="180" result="b"/><feColorMatrix in="b" type="matrix" values="'+(1-r)+' 0 0 0 '+r+' 0 '+(1-g)+' 0 0 '+g+' 0 0 '+(1-b)+' 0 '+b+' 0 0 0 1 0"/>'
  :'<feColorMatrix type="matrix" values="'+r+' 0 0 0 0 0 '+g+' 0 0 0 0 0 '+b+' 0 0 0 0 0 1 0"/>';
 return '<filter id="'+id+'" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%">'+m+'</filter>';
}
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+['r','m','g'].map(k=>filt('rdf-'+k,rgb(HEX[k]),false)+filt('rdd-'+k,rgb(HEXD[k]),true)).join('')+'</defs></svg>');
const p2=n=>String(n).padStart(2,'0');
const tdy=()=>{const d=new Date();return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());};
const dn=s=>{const a=s.split('-');return Date.UTC(+a[0],+a[1]-1,+a[2])/86400000;};
function pstat(p){
 if(!col)return null;
 const pl=ls.get('kh',null);if(!pl||pl.finished||!pl.read)return null;
 if(pl.read[p])return 'r';
 const b=pl.mode==='days'?pl.ppd0:pl.ppd,di=Math.max(1,dn(tdy())-dn(pl.start)+1),E=Math.min(604,di*b);
 const pos=(((p-1-(pl.startPage-1))%604)+604)%604;
 return pos<E?'m':'g';
}
function tint(img,p){img.classList.remove('sr','sm','sg');const s=pstat(p);if(s)img.classList.add('s'+s);return s;}
function applyFrame(){
 const s=pstat(cur);
 book.classList.remove('fr-r','fr-m','fr-g');if(s)book.classList.add('fr-'+s);
 const e=R('rd-s');e.textContent=s?'● '+LB[s]:'';e.style.display=s?'inline-block':'none';e.style.borderColor=s?FR[s]:'transparent';
 const was=frameOn;frameOn=!!s;if(was!==frameOn)layout();
}
function refreshAll(){tint(front,cur);if(cur<604)tint(under,cur+1);applyFrame();}
window.addEventListener('kh-progress',()=>{if(R('rd').classList.contains('on')&&!mode&&!busy)refreshAll();});
const remote=p=>'https://quran.ksu.edu.sa/png_big/'+p3(p)+'.png';
async function srcFor(p){
 const dl=ls.get('dl',{pages:{}});
 if(NAT&&dl.pages&&dl.pages[p]){try{const d=DHP();const r=await d.local({path:'quran/pages/'+p3(p)+'.png'});if(r.exists)return Capacitor.convertFileSrc('file://'+r.path);}catch(e){}}
 return remote(p);
}
const srcNow=p=>SRC[p]||remote(p);
const dec=im=>im.decode?im.decode().catch(()=>{}):Promise.resolve();
function layout(){
 const st=R('rd-stage');
 st.style.top=(pin?R('rd-top').offsetHeight:0)+'px';
 const FM=frameOn?8:0,W=(st.clientWidth||360)-2*FM,H=(st.clientHeight||700)-2*FM;
 let w=W,h=W/ar;if(h>H){h=H;w=H*ar;}
 book.style.width=w+'px';book.style.height=h+'px';book.style.left=(FM+(W-w)/2)+'px';book.style.top=(FM+(H-h)/2)+'px';bw=w;}
window.addEventListener('resize',layout);
front.onload=()=>{if(front.naturalWidth&&front.naturalHeight){const a=front.naturalWidth/front.naturalHeight;if(Math.abs(a-ar)>.003){ar=a;layout();}}};
function toast(t,ms){const e=R('rd-toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),ms||2600);}
function bar(on){if(pin)on=true;barOn=on;R('rd-top').classList.toggle('hide',!on);}
function chipHide(){R('rd-chip').style.display='none';clearTimeout(chipT);}
function setAngle(a){flip.style.transform='rotateY('+a+'deg)';const s=Math.sin(a*Math.PI/180);shade.style.opacity=(.38*s).toFixed(3);fsh.style.opacity=(.6*s).toFixed(3);}
function flipOn(on){noAnim();if(on){flip.classList.add('fl');book.classList.add('fl');}else{flip.style.transform='none';shade.style.opacity=0;fsh.style.opacity=0;flip.classList.remove('fl');book.classList.remove('fl');}}
function noAnim(){flip.style.transition='none';shade.style.transition='none';fsh.style.transition='none';}
function anim(){flip.style.transition='transform .34s cubic-bezier(.25,.7,.3,1)';shade.style.transition='opacity .34s';fsh.style.transition='opacity .34s';}
function setCur(p){cur=p;$('pn').value=p;ls.set('pg',p);R('rd-t').textContent='سورة '+surOf(p)+' — صفحة '+p;applyFrame();if(sheet==='tf')renderTf();}
function preload(){const n=cur+1;if(n>604){under.removeAttribute('src');return;}srcFor(n).then(s=>{SRC[n]=s;if(!mode&&!busy){under.src=s;tint(under,n);}});}
async function goPage(p){
 p=Math.min(604,Math.max(1,p));setCur(p);flipOn(false);under.style.visibility='hidden';
 const s=await srcFor(p);SRC[p]=s;front.src=s;tint(front,p);await dec(front);preload();
}
// ---- التقليب
let mode=null;
function setup(m){
 mode=m;under.style.visibility='visible';flipOn(true);
 if(m==='next'){under.src=srcNow(cur+1);tint(under,cur+1);setAngle(0);}
 else{under.src=front.src||srcNow(cur);tint(under,cur);front.src=srcNow(cur-1);tint(front,cur-1);setAngle(180);}
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function settle(target){anim();setAngle(target);await wait(360);}
async function finish(commit){
 busy=true;const m=mode;
 if(m==='next'){
  if(commit){await settle(180);const n=cur+1;setCur(n);noAnim();front.src=srcNow(n);tint(front,n);await dec(front);flipOn(false);under.style.visibility='hidden';}
  else{await settle(0);flipOn(false);under.style.visibility='hidden';}
 }else if(m==='prev'){
  if(commit){await settle(0);setCur(cur-1);flipOn(false);under.style.visibility='hidden';}
  else{await settle(180);noAnim();front.src=under.src;tint(front,cur);await dec(front);flipOn(false);under.style.visibility='hidden';}
 }
 mode=null;busy=false;preload();
 srcFor(cur-1>0?cur-1:1).then(s=>{SRC[cur-1]=s;});
}
async function flipAuto(m){
 if(busy||mode)return;if(m==='next'&&cur>=604)return;if(m==='prev'&&cur<=1)return;
 bar(false);setup(m);await wait(30);await finish(true);
}
function chipFor(){const a=bmGet();chipHide();if(!a.length)return;const b=a.reduce((x,y)=>y.t>x.t?y:x);if(b.p===cur)return;
 const c=R('rd-chip');c.textContent='▶ متابعة من علامتك — صفحة '+b.p;c.style.display='block';c.onclick=()=>{chipHide();goPage(b.p);};chipT=setTimeout(chipHide,9000);}
async function openR(){
 R('rd').classList.add('on');try{history.pushState({rd:1},'')}catch(e){}
 imm(true);sheetClose();applyPin();
 await goPage(+ls.get('pg',1)||1);chipFor();
 if(!ls.get('rdh',0)){ls.set('rdh',1);toast('اسحب الصفحة من اليسار لليمين لتقليبها كالكتاب\nاضغط مطولاً لحفظ مكان القراءة • اضغط مرة لإظهار الأدوات',6500);}
}
function closeR(){if(!R('rd').classList.contains('on'))return;R('rd').classList.remove('on');sheetClose();chipHide();imm(false);}
window.addEventListener('popstate',closeR);
R('rd-x').onclick=()=>{if(history.state&&history.state.rd)history.back();else closeR();};
$('m-r').onclick=openR;

// علامة الحفظ
function saveMark(){const p=cur;let a=bmGet().filter(b=>b.p!==p);a.push({p:p,t:Date.now()});if(a.length>30)a=a.slice(-30);ls.set('bm',a);
 try{navigator.vibrate&&navigator.vibrate(70)}catch(e){}toast('🔖 حُفظ مكان القراءة: سورة '+surOf(p)+' — صفحة '+p);chipHide();}

// اللمس: تقليب كالكتاب، ضغطة مطولة للحفظ، ضغطة للأدوات
const st=R('rd-stage');let sx=0,sy=0,dx=0,dy=0,t0=0,moved=false,longDone=false,lp=null,multi=false,pr=0;
const lpClear=()=>{if(lp){clearTimeout(lp);lp=null;}};
const BW=()=>(bw||300)*.85;
st.addEventListener('touchstart',e=>{if(busy)return;if(e.touches.length>1){multi=true;lpClear();return;}multi=false;const t=e.touches[0];sx=t.clientX;sy=t.clientY;dx=dy=0;pr=0;t0=Date.now();moved=false;longDone=false;
 lp=setTimeout(()=>{lp=null;if(!moved&&!mode){longDone=true;saveMark();}},650);},{passive:true});
st.addEventListener('touchmove',e=>{if(busy||multi)return;const t=e.touches[0];dx=t.clientX-sx;dy=t.clientY-sy;
 if(Math.abs(dx)>12||Math.abs(dy)>12){moved=true;lpClear();}
 if(!mode&&moved&&Math.abs(dx)>Math.abs(dy)){
  if(dx>0&&cur<604){bar(false);setup('next');}
  else if(dx<0&&cur>1){bar(false);setup('prev');}
 }
 if(mode==='next'){pr=Math.min(1,Math.max(0,dx/BW()));setAngle(180*pr);}
 else if(mode==='prev'){pr=Math.min(1,Math.max(0,-dx/BW()));setAngle(180*(1-pr));}
},{passive:true});
function endTouch(){lpClear();
 if(busy)return;
 if(mode){const v=Math.abs(dx)/Math.max(1,Date.now()-t0);finish(pr>.28||(v>.45&&pr>.06));return;}
 if(multi||longDone)return;
 if(!moved&&Date.now()-t0<400){
  const W=st.clientWidth||360,x=sx;
  if(x<W*.2)flipAuto('next');else if(x>W*.8)flipAuto('prev');else bar(!barOn);
 }}
st.addEventListener('touchend',endTouch,{passive:true});
st.addEventListener('touchcancel',()=>{lpClear();if(mode&&!busy)finish(false);},{passive:true});
st.addEventListener('contextmenu',e=>e.preventDefault());

// إعدادات القراءة المثبّتة
function applyPin(){R('rd').classList.toggle('pin',pin);R('rd-p').classList.toggle('on',pin);bar(pin?true:barOn);layout();}
R('rd-p').onclick=()=>{pin=!pin;ls.set('rdpin',pin);applyPin();toast(pin?'📌 تم تثبيت شريط الإعدادات':'أُلغي التثبيت: اضغط على الصفحة لإظهار الشريط');};
R('rd-c').onclick=()=>{col=!col;ls.set('rdcol',col);R('rd-c').classList.toggle('on',col);refreshAll();toast(col?'🎨 تلوين الصفحات: مفعّل':'🎨 تلوين الصفحات: متوقف');};
R('rd-c').classList.toggle('on',col);R('rd-p').classList.toggle('on',pin);

// اللوحة السفلية: العلامات والانتقال والتفسير
const TN={muyassar:'التفسير الميسر',saadi:'تفسير السعدي',jalalayn:'تفسير الجلالين'};
const TC={};let PGR=null;
function sheetOpen(kind){sheet=kind;R('rd-sheet').classList.add('on');}
function sheetClose(){sheet='';R('rd-sheet').classList.remove('on');}
R('rd-shx').onclick=sheetClose;
function bmShow(){sheetOpen('bm');R('rd-sht').textContent='🔖 علاماتي';
 const a=bmGet().sort((x,y)=>y.t-x.t);
 R('rd-shc').innerHTML=a.length?a.map(b=>'<div class="bm-r"><span>سورة '+surOf(b.p)+' — صفحة '+b.p+'</span><button class="b" data-g="'+b.p+'">فتح</button><button class="b alt" data-d="'+b.p+'">حذف</button></div>').join(''):'<div style="padding:10px">لا توجد علامات. اضغط مطولاً على الصفحة لحفظ مكان القراءة.</div>';}
R('rd-shc').onclick=e=>{
 const t=e.target;
 if(sheet==='bm'){if(t.dataset.g){sheetClose();goPage(+t.dataset.g);}if(t.dataset.d){ls.set('bm',bmGet().filter(b=>b.p!==+t.dataset.d));bmShow();}return;}
 if(sheet==='go'){
  const tb=t.closest('[data-t]');if(tb){GT=tb.dataset.t;goTab();return;}
  const g=t.closest('[data-go]');if(g){const p=Math.floor(+R('rd-gp').value);if(p>=1&&p<=604){sheetClose();goPage(p);}return;}
  const s=t.closest('[data-gs]');if(s){sheetClose();goPage(PG[+s.dataset.gs]);return;}
  const j=t.closest('[data-gj]');if(j){sheetClose();goPage(JST(+j.dataset.gj));return;}
  const q=t.closest('[data-gq]');if(q){sheetClose();goPage(+q.dataset.gq);return;}
 }
};
R('rd-shc').oninput=e=>{
 if(e.target.id==='rd-gs')surList(e.target.value);
 if(e.target.id==='rd-gq'){clearTimeout(qT);qT=setTimeout(doSearch,300);}
};
R('rd-b').onclick=()=>{if(sheet==='bm')sheetClose();else bmShow();};

// ===== الانتقال: صفحة / سورة / جزء / بحث في الآيات =====
let GT='p',QT=null,QN=null,QS=null,QA=null,qT=null;
const JST=j=>j===1?1:20*j-18;
const nzq=s=>String(s).replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g,'').replace(/[إأآٱ]/g,'ا').replace(/[ىی]/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ء/g,'').replace(/\s+/g,' ').trim();
function goShow(){
 sheetOpen('go');R('rd-sht').textContent='🧭 انتقال';
 R('rd-shc').innerHTML='<div class="rd-tabs">'+[['p','صفحة'],['s','سورة'],['j','جزء'],['q','بحث']].map(x=>'<button class="b" data-t="'+x[0]+'">'+x[1]+'</button>').join('')+'</div><div id="rd-gc"></div>';
 goTab();
}
function goTab(){
 const c=R('rd-gc');
 document.querySelectorAll('.rd-tabs button').forEach(b=>b.classList.toggle('alt',b.dataset.t!==GT));
 if(GT==='p'){c.innerHTML='<label>رقم الصفحة (من 1 إلى 604)</label><div class="row"><input id="rd-gp" type="number" min="1" max="604" value="'+cur+'"><button class="b" data-go="p">اذهب</button></div>';}
 else if(GT==='s'){c.innerHTML='<input id="rd-gs" placeholder="ابحث باسم السورة أو رقمها"><div id="rd-gsl"></div>';surList('');}
 else if(GT==='j'){let h='<div class="rd-jg">';for(let j=1;j<=30;j++)h+='<button class="b alt" data-gj="'+j+'">الجزء '+j+'<br><small>ص '+JST(j)+'</small></button>';c.innerHTML=h+'</div>';}
 else{c.innerHTML='<input id="rd-gq" placeholder="اكتب جزءاً من آية (مثال: الرحمن الرحيم)"><div id="rd-gr" style="font-size:14px;padding:6px 0"></div>';}
}
function surList(f){
 const q=nzq(f),el=R('rd-gsl');let h='';
 N.forEach((n,i)=>{if(!q||nzq(n).indexOf(q)>-1||String(i+1)===q)h+='<div class="rd-li" data-gs="'+i+'"><span>'+(i+1)+'. '+n+'</span><span>ص '+PG[i]+'</span></div>';});
 el.innerHTML=h||'<div style="padding:8px">لا نتائج</div>';
}
async function qLoad(){
 if(QT)return;
 const d=await(await fetch('qtext.json')).json();
 if(!PGR)PGR=await(await fetch('pages.json')).json();
 QN=d.t.map(nzq);QS=[];QA=[];
 d.n.forEach((c,i)=>{for(let a=1;a<=c;a++){QS.push(i+1);QA.push(a);}});
 QT=d;
}
function pageOf(s,a){for(let p=1;p<=604;p++){const L=PGR[p-1];for(let k=0;k<L.length;k++){const r=L[k];if(r[0]===s&&a>=r[1]&&a<=r[2])return p;}}return 1;}
function hl(i,terms){
 return QT.t[i].split(' ').map(w=>{const n=nzq(w);return terms.some(t=>n.indexOf(t)>-1)?'<mark>'+esc(w)+'</mark>':esc(w);}).join(' ');
}
async function doSearch(){
 const inp=R('rd-gq'),out=R('rd-gr');if(!inp||!out)return;
 const raw=inp.value,q=nzq(raw);
 if(q.length<2){out.textContent='اكتب حرفين على الأقل (جزءاً من الآية)';return;}
 out.textContent='جاري البحث...';
 try{await qLoad();}catch(e){out.textContent='تعذر تحميل نص القرآن';return;}
 if(!R('rd-gq')||R('rd-gq').value!==raw)return;
 const terms=q.split(' ');let res=[];
 for(let i=0;i<QN.length;i++)if(QN[i].indexOf(q)>-1)res.push(i);
 if(!res.length&&terms.length>1)for(let i=0;i<QN.length;i++){if(terms.every(t=>QN[i].indexOf(t)>-1))res.push(i);}
 const total=res.length;res=res.slice(0,60);
 if(!total){out.textContent='لا توجد نتائج';return;}
 out.innerHTML='<div style="margin-bottom:6px">'+total+' نتيجة'+(total>60?' (تُعرض أول 60)':'')+'</div>'+res.map(i=>{
  const s=QS[i],a=QA[i],p=pageOf(s,a);
  return '<div class="rd-li" data-gq="'+p+'" style="display:block"><b style="color:#c9a24a">سورة '+N[s-1]+' — آية '+a+' — صفحة '+p+'</b><div style="font-size:17px;line-height:2">'+hl(i,terms)+'</div></div>';
 }).join('');
}
R('rd-g').onclick=()=>{if(sheet==='go')sheetClose();else goShow();};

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
