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
const DHK=()=>{try{return(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())?(P().Dhikr||Capacitor.registerPlugin('Dhikr')):null}catch(e){return null}};
function openCat(i){const c=D[i];$('a-list').style.display='none';$('a-top').style.display='none';const v=$('a-view');v.style.display='block';
 v.innerHTML='<button class="b alt" id="a-back">→ رجوع</button><h2>'+esc(c.c)+'</h2>'+c.a.map((it,k)=>'<div class="card"><div style="font-size:19px;line-height:2.2">'+esc(it.t)+'</div>'+(it.n>1?'<div style="color:var(--g)">التكرار: '+it.n+'</div>':'')+'<button class="b" data-sp="'+i+','+k+'">🔊 استماع</button><button class="b alt" data-ts="'+i+','+k+'">📿 للمسبحة</button></div>').join('');
 window.scrollTo(0,0);}
function back(){$('a-view').style.display='none';$('a-list').style.display='block';$('a-top').style.display='block';window.scrollTo(0,0);}
$('a-q').oninput=render;
$('a-list').onclick=e=>{const d=e.target.closest('[data-i]');if(d)openCat(+d.dataset.i);};
$('a-view').onclick=e=>{const t=e.target;
 if(t.id==='a-back')return back();
 if(t.dataset.sp){const[i,k]=t.dataset.sp.split(',');const it=D[i].a[k];const d=DHK();if(d)d.speak({text:it.t,voice:ls.get('xv','')});else speak(it.t);}
 if(t.dataset.ts){const[i,k]=t.dataset.ts.split(',');const it=D[i].a[k];TS.push([it.t,it.n>0?it.n:1]);tr();t.textContent='✓ أُضيف';}};
fetch('adhkar.json').then(r=>r.json()).then(j=>{D=j;D.forEach(c=>{c.nc=nz(c.c);});render();}).catch(()=>{$('a-st').textContent='تعذر تحميل الأذكار';});
})();
