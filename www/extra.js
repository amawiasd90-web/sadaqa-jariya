(function(){
const NATIVE=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const plug=n=>{try{return P()[n]||Capacitor.registerPlugin(n)}catch(e){return null}};
const DH=NATIVE?plug('Dhikr'):null;
let dl=ls.get('dl',{pages:{},aud:{}});const sv=()=>ls.set('dl',dl);

// ===== الأذكار الناطقة في الخلفية + اختيار الصوت =====
$('s2').querySelector('.card').insertAdjacentHTML('beforeend','<h3>صوت النطق</h3><select id="x-voice"></select><div style="text-align:center"><button class="b alt" id="x-vr">🔄 تحديث الأصوات</button></div><p style="font-size:13px">جرّب الأصوات بزر «تجربة» واختر صوت الذكر. ليعمل في الخلفية: إعدادات الهاتف ← التطبيقات ← صدقة جارية ← البطارية ← «بدون قيود».</p>');
async function loadVoices(){const sel=$('x-voice');let list=[];
 if(DH)try{list=(await DH.getVoices()).voices||[]}catch(e){}
 sel.innerHTML='<option value="">الصوت الافتراضي</option>'+list.map((v,i)=>'<option value="'+v.name+'">صوت '+(i+1)+' — '+v.name+'</option>').join('');
 const saved=ls.get('xv','');sel.value=saved;if(sel.value!==saved)sel.value='';
 if(DH&&!list.length)$('x-vr').textContent='🔄 تحديث (لا توجد أصوات عربية، ثبّت صوتاً من إعدادات تحويل النص إلى كلام)';}
$('x-voice').onchange=()=>ls.set('xv',$('x-voice').value);
$('x-vr').onclick=loadVoices;setTimeout(loadVoices,1500);
$('v-go').onclick=async()=>{clearInterval(vt);const iv=vsec();vleft=iv;$('v-count').textContent=fmt(vleft);
 vt=setInterval(()=>{vleft--;if(vleft<=0){vleft=iv;if(!DH)speak(vtext());}$('v-count').textContent=fmt(vleft);},1000);
 if(DH)try{await DH.start({text:vtext(),seconds:iv,voice:$('x-voice').value})}catch(e){alert('تعذر تشغيل خدمة النطق')}};
$('v-stop').onclick=async()=>{clearInterval(vt);$('v-count').textContent='--:--';if(DH)try{await DH.stop()}catch(e){}};
$('v-test').onclick=()=>{if(DH)DH.speak({text:vtext(),voice:$('x-voice').value});else speak(vtext());};

// ===== القرآن بدون إنترنت =====
const rn=r=>Object.keys(REC)[r],rk=()=>$('rec').selectedIndex;
const ak=(r,n)=>r+'/'+n,ap=(r,n)=>'quran/audio/r'+r+'/'+p3(n)+'.mp3',pp=p=>'quran/pages/'+p3(p)+'.png';
const aurl=(r,n)=>REC[rn(r)]+p3(n)+'.mp3',purl=p=>'https://quran.ksu.edu.sa/png_big/'+p3(p)+'.png';
const loc=async path=>{const r=await DH.local({path});if(!r.exists)throw new Error('missing');return Capacitor.convertFileSrc('file://'+r.path)};
const get=(url,path)=>DH.download({url,path});
window.play=async function(){const r=rk();let src=aurl(r,cs);
 if(NATIVE&&dl.aud[ak(r,cs)])try{src=await loc(ap(r,cs))}catch(e){}
 const a=$('au');a.src=src;a.play().catch(()=>{});};
$('rec').onchange=window.play;
window.showPage=async function(p){p=Math.min(604,Math.max(1,p));$('pn').value=p;ls.set('pg',p);let src=purl(p);
 if(NATIVE&&dl.pages[p])try{src=await loc(pp(p))}catch(e){}
 $('pg').src=src;$('pgbox').scrollTop=0;};
if(NATIVE){
 $('s3').insertAdjacentHTML('beforeend','<div class="card"><h2>التحميل للعمل بدون إنترنت</h2><button class="b" id="x-a1">⬇ تحميل السورة الحالية (صوت)</button><button class="b" id="x-a2">⬇ تحميل كل السور للقارئ المختار</button><button class="b" id="x-p">⬇ تحميل صفحات المصحف (604)</button><button class="b alt" id="x-c">إلغاء</button><div id="x-st" style="margin-top:8px"></div></div>');
 let stop=false;const st=t=>$('x-st').textContent=t;
 async function pool(items,fn,n){let i=0,done=0,fail=0,last='';stop=false;if(!items.length){st('✓ كل شيء محمّل مسبقاً');return}
  const run=async()=>{while(i<items.length&&!stop){const it=items[i++];try{await fn(it)}catch(e){fail++;last=String((e&&e.message)||e).slice(0,80)}done++;st(done+'/'+items.length+(fail?' (فشل '+fail+': '+last+')':''))}};
  await Promise.all(Array.from({length:n},run));
  st(stop?'تم الإيقاف':(fail?'انتهى مع '+fail+' إخفاق ('+last+')، أعد المحاولة':'✓ اكتمل التحميل'));}
 const dA=r=>async n=>{await get(aurl(r,n),ap(r,n));dl.aud[ak(r,n)]=1;sv()};
 $('x-a1').onclick=()=>pool([cs],dA(rk()),1);
 $('x-a2').onclick=()=>{if(!confirm('حجم القارئ كاملاً قد يتجاوز 1 جيجابايت. متابعة؟'))return;const r=rk();
  pool(Array.from({length:114},(_,i)=>i+1).filter(n=>!dl.aud[ak(r,n)]),dA(r),2)};
 $('x-p').onclick=()=>{if(!confirm('حجم صفحات المصحف نحو 240 ميغابايت، يفضّل الاتصال بشبكة Wi-Fi. متابعة؟'))return;
  pool(Array.from({length:604},(_,i)=>i+1).filter(p=>!dl.pages[p]),async p=>{await get('https://raw.githubusercontent.com/GovarJabbar/Quran-PNG/b189391148dfb4d7b44e7de40fe2cf942e7c84ac/'+p3(p)+'.png',pp(p));dl.pages[p]=1;sv()},3)};
 $('x-c').onclick=()=>{stop=true};
}

// ===== القراءة: علامات الحفظ + ملاءمة العرض للشاشة =====
document.head.insertAdjacentHTML('beforeend','<style>#s3.reading{padding:4px}#s3.reading #q-r{padding:6px;margin:4px 0}#pg{display:block;margin:0 auto;max-width:100%}.bm-i{display:flex;align-items:center;gap:6px;padding:8px;border-bottom:1px solid #eee}.bm-i span{flex:1}</style>');
const box=$('pgbox');Object.assign(box.style,{overflowX:'hidden',overflowY:'auto',maxHeight:'80vh',touchAction:'pan-y'});
box.insertAdjacentHTML('beforebegin','<div id="x-zs" style="text-align:center;font-size:13px;margin:4px 0"></div>');
$('q-r').insertAdjacentHTML('afterbegin','<div style="text-align:center"><button class="b" id="x-bs">🔖 حفظ علامة هنا</button><button class="b alt" id="x-bc">▶ متابعة القراءة</button><button class="b alt" id="x-bl">📚 علاماتي</button></div><div id="x-bm" style="display:none;max-height:35vh;overflow:auto"></div>');
let zz=ls.get('zz',1);
const msg=t=>{$('x-zs').textContent=t};
function applyZoom(){zz=Math.min(1,Math.max(.5,zz));$('pg').style.width=Math.round(zz*100)+'%';ls.set('zz',zz);msg('الحجم '+Math.round(zz*100)+'%'+(zz>=1?' (أكبر حجم يناسب عرض الشاشة)':''));}
$('zi').onclick=()=>{zz=Math.round((zz+.1)*10)/10;applyZoom();};
$('zo').onclick=()=>{zz=Math.round((zz-.1)*10)/10;applyZoom();};
const mr=$('m-r').onclick,ml=$('m-l').onclick;
$('m-r').onclick=()=>{mr();$('s3').classList.add('reading');applyZoom();};
$('m-l').onclick=()=>{ml();$('s3').classList.remove('reading');};
const bmGet=()=>ls.get('bm',[]);
const surOf=p=>{let s=0;for(let i=0;i<114;i++)if(PG[i]<=p)s=i;return N[s]};
const cur=()=>Math.min(604,Math.max(1,+$('pn').value||1));
function go(p){showPage(p);box.scrollTop=0;}
function bmList(){const a=bmGet().sort((x,y)=>y.t-x.t);
 $('x-bm').innerHTML=a.length?a.map(b=>'<div class="bm-i"><span>🔖 سورة '+surOf(b.p)+' — صفحة '+b.p+'</span><button class="b" data-g="'+b.p+'">فتح</button><button class="b alt" data-d="'+b.p+'">حذف</button></div>').join(''):'<div style="padding:8px">لا توجد علامات محفوظة</div>';}
$('x-bs').onclick=()=>{const p=cur();let a=bmGet().filter(b=>b.p!==p);a.push({p:p,t:Date.now()});if(a.length>30)a=a.slice(-30);ls.set('bm',a);msg('✓ حُفظت علامة: سورة '+surOf(p)+' — صفحة '+p);bmList();};
$('x-bc').onclick=()=>{const a=bmGet();if(!a.length){msg('لا توجد علامة محفوظة بعد');return}const b=a.reduce((x,y)=>y.t>x.t?y:x);go(b.p);msg('تابع القراءة من: سورة '+surOf(b.p)+' — صفحة '+b.p);};
$('x-bl').onclick=()=>{const v=$('x-bm');v.style.display=v.style.display==='none'?'block':'none';bmList();};
$('x-bm').onclick=e=>{const t=e.target;if(t.dataset.g)go(+t.dataset.g);if(t.dataset.d){ls.set('bm',bmGet().filter(b=>b.p!==+t.dataset.d));bmList();}};
applyZoom();
})();
