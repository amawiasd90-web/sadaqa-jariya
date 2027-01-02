(function(){
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const dua=a=>a.map(t=>'<div class="dua">'+t+'</div>').join('');
const nz=s=>String(s).replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');

// ===== صفحة صدقة جارية: الوالدان على قيد الحياة =====
const PAR=["اللهم احفظ والدينا بحفظك، وأطل في عمرهما على طاعتك، وأحسن عملهما، وبارك لهما في صحتهما ورزقهما.","اللهم متّعهما بالصحة والعافية، واجعلهما من أهل الجنة، واكتب لهما السعادة في الدنيا والآخرة.","اللهم ارزقنا برّهما، وأعنّا على خدمتهما، وارزقنا رضاهما، ولا تُرِنا فيهما مكروهاً.","اللهم اغفر لهما وارحمهما وتجاوز عن سيئاتهما، وارفع درجاتهما في الدنيا والآخرة.","﴿رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا﴾","﴿رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ﴾","﴿رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَصْلِحْ لِي فِي ذُرِّيَّتِي إِنِّي تُبْتُ إِلَيْكَ وَإِنِّي مِنَ الْمُسْلِمِينَ﴾"];
const DEADG=["اللهم اغفر لموتانا وموتى المسلمين وارحمهم وعافهم واعف عنهم، وأكرم نزلهم ووسّع مدخلهم.","اللهم اجعل قبورهم روضة من رياض الجنة ولا تجعلها حفرة من حفر النار.","اللهم نقّهم من الخطايا كما يُنقّى الثوب الأبيض من الدنس، وأبدلهم داراً خيراً من دارهم.","اللهم ثبّتهم عند السؤال، وآنس وحشتهم، وأسكنهم الفردوس الأعلى.","اللهم لا تحرمنا أجرهم ولا تفتنّا بعدهم واغفر لنا ولهم.","﴿رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِّلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَّحِيمٌ﴾"];
const s0=$('s0');
s0.querySelector('.card').innerHTML='<h2>صدقة جارية</h2>هذا العمل صدقة جارية عن والدينا <b>أبي عمر وأم عمر العماوي</b>، حفظهما الله وأطال في عمرهما على طاعته،<br>وعن والديهما وأبنائهما وبناتهما وأزواجهم وزوجاتهم وأولادهم وذريتهم إلى يوم القيامة.<br><i>«مَن دَلَّ على خيرٍ فله مثلُ أجرِ فاعله»</i> رواه مسلم';
$('d-live').parentElement.insertAdjacentHTML('beforebegin','<div class="card"><h2>دعاء للوالدين</h2>'+dua(PAR)+'</div>');
$('d-live').parentElement.querySelector('h2').textContent='دعاء للأحياء من الأهل والذرية';
$('d-dead').parentElement.querySelector('h2').textContent='دعاء للأموات (عموماً)';
$('d-dead').innerHTML=dua(DEADG);
s0.appendChild($('d-dead').parentElement);
$('d-adhk').parentElement.remove();

// ===== صفحة الأذكار المأثورة (حصن المسلم) =====
const nav=document.querySelector('nav');
nav.insertAdjacentHTML('beforebegin','<section id="s4"><div class="card" id="a-top"><h2>الأذكار المأثورة</h2><input id="a-q" placeholder="ابحث (مثال: الصباح، النوم، السفر، الاستخارة)"><div id="a-st" style="font-size:13px">جاري التحميل...</div></div><div id="a-list"></div><div id="a-view" style="display:none"></div><p style="font-size:12px;text-align:center">المصدر: حصن المسلم للشيخ سعيد بن علي بن وهف القحطاني</p></section>');
const nb=document.createElement('button');nb.dataset.t='4';nb.innerHTML='🤲<br>الأذكار';
nb.onclick=()=>{document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x===nb));document.querySelectorAll('section').forEach((s,i)=>s.classList.toggle('on',i==4));window.scrollTo(0,0);};
nav.insertBefore(nb,nav.children[1]);

let D=[];
const nt=it=>it._n||(it._n=nz(it.t));
function render(){const q=nz($('a-q').value.trim());let n=0;
 $('a-list').innerHTML=D.map((c,i)=>{if(q&&!(c.nc.includes(q)||c.a.some(it=>nt(it).includes(q))))return '';n++;
  return '<div class="card" data-i="'+i+'" style="padding:10px;margin:6px 0"><b>'+esc(c.c)+'</b> <span style="color:#888;font-size:13px">('+c.a.length+')</span></div>';}).join('');
 if(D.length)$('a-st').textContent=n+' من '+D.length+' باباً';}

// ===== مشاركة الذكر =====
const SH_CSS='<style>.sh-p{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;padding-top:8px;border-top:1px dashed #8886}.sh-p button{flex:1 1 30%;min-width:92px}</style>';
document.head.insertAdjacentHTML('beforeend',SH_CSS);
const shareMsg=(i,k)=>{const c=D[i],it=c.a[k];return it.t+(it.n>1?'\n(التكرار: '+it.n+')':'')+'\n\n— '+c.c+' (حصن المسلم)';};
const openExt=u=>{try{window.open(u,'_blank');}catch(e){location.href=u;}};
async function copyText(t){
 try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(t);return true;}}catch(e){}
 try{const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();const ok=document.execCommand('copy');a.remove();return !!ok;}catch(e){return false;}
}
async function shareMore(t,title){
 try{
  const S=(window.Capacitor&&Capacitor.isPluginAvailable&&Capacitor.isPluginAvailable('Share'))?(P().Share||Capacitor.registerPlugin('Share')):null;
  if(S){await S.share({title:title,text:t,dialogTitle:'مشاركة الذكر'});return true;}
  if(navigator.share){await navigator.share({title:title,text:t});return true;}
 }catch(e){return e&&/cancel/i.test(String(e.message||e))?true:false;}
 return false;
}
function sharePanel(btn,i,k){
 const card=btn.closest('.card'),old=card.querySelector('.sh-p');
 if(old){old.remove();return;}
 const id=i+','+k,b=(w,l)=>'<button class="b alt" data-sw="'+w+'|'+id+'">'+l+'</button>';
 card.insertAdjacentHTML('beforeend','<div class="sh-p">'+b('wa','🟢 واتساب')+b('tg','✈️ تيليجرام')+b('sms','💬 رسالة SMS')+b('mail','✉️ بريد')+b('x','𝕏 إكس')+b('copy','📋 نسخ')+b('more','📤 المزيد…')+'<div class="sh-m" style="width:100%;min-height:20px;font-size:13px"></div></div>');
}
async function doShare(w,i,k,btn){
 const t=shareMsg(i,k),title=D[i].c,e=encodeURIComponent,m=btn.closest('.card').querySelector('.sh-m');
 if(w==='wa')openExt('https://wa.me/?text='+e(t));
 else if(w==='tg')openExt('tg://msg?text='+e(t));
 else if(w==='sms')openExt('sms:?body='+e(t));
 else if(w==='mail')openExt('mailto:?subject='+e(title)+'&body='+e(t));
 else if(w==='x')openExt('https://twitter.com/intent/tweet?text='+e(t));
 else if(w==='copy'){m.textContent=(await copyText(t))?'✓ تم النسخ، الصقه حيث تشاء':'تعذر النسخ';}
 else if(w==='more'){const ok=await shareMore(t,title);if(!ok)m.textContent=(await copyText(t))?'تعذرت قائمة المشاركة، فنُسخ الذكر للصقه حيث تشاء':'تعذرت المشاركة';}
}

function openCat(i){const c=D[i];$('a-list').style.display='none';$('a-top').style.display='none';const v=$('a-view');v.style.display='block';
 v.innerHTML='<button class="b alt" id="a-back">→ رجوع</button><h2>'+esc(c.c)+'</h2>'+c.a.map((it,k)=>'<div class="card"><div style="font-size:19px;line-height:2.2">'+esc(it.t)+'</div>'+(it.n>1?'<div style="color:var(--g)">التكرار: '+it.n+'</div>':'')+'<button class="b" data-sh="'+i+','+k+'">📤 مشاركة</button><button class="b alt" data-ts="'+i+','+k+'">📿 للمسبحة</button></div>').join('');
 window.scrollTo(0,0);}
function back(){$('a-view').style.display='none';$('a-list').style.display='block';$('a-top').style.display='block';window.scrollTo(0,0);}
$('a-q').oninput=render;
$('a-list').onclick=e=>{const d=e.target.closest('[data-i]');if(d)openCat(+d.dataset.i);};
$('a-view').onclick=e=>{const t=e.target;
 if(t.id==='a-back')return back();
 if(t.dataset.sh){const[i,k]=t.dataset.sh.split(',');return sharePanel(t,+i,+k);}
 if(t.dataset.sw){const[w,ik]=t.dataset.sw.split('|'),[i,k]=ik.split(',');return doShare(w,+i,+k,t);}
 if(t.dataset.ts){const[i,k]=t.dataset.ts.split(',');const it=D[i].a[k];TS.push([it.t,it.n>0?it.n:1]);tr();t.textContent='✓ أُضيف';}};
fetch('adhkar.json').then(r=>r.json()).then(j=>{D=j;D.forEach(c=>{c.nc=nz(c.c);});render();}).catch(()=>{$('a-st').textContent='تعذر تحميل الأذكار';});
})();
