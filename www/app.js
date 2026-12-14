const $=id=>document.getElementById(id);
const P=()=>window.Capacitor&&window.Capacitor.Plugins||{};
const ls={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

// ---- tabs
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x===b));
 document.querySelectorAll('section').forEach((s,i)=>s.classList.toggle('on',i==b.dataset.t));});

// ---- duas
const DEAD=["اللهم اغفر لموتانا وموتى المسلمين وارحمهم وعافهم واعف عنهم، وأكرم نزلهم ووسع مدخلهم.","اللهم اجعل قبورهم روضة من رياض الجنة ولا تجعلها حفرة من حفر النار.","اللهم نقّهم من الخطايا كما يُنقّى الثوب الأبيض من الدنس، وأبدلهم داراً خيراً من دارهم.","اللهم ثبّتهم عند السؤال، وآنس وحشتهم، وانظر إليهم بعين رحمتك، وأسكنهم الفردوس الأعلى.","رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا.","رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ."];
const LIVE=["اللهم احفظ أحياءنا وأطل أعمارهم على طاعتك، وأحسن أعمالهم، وبارك لهم في صحتهم وأرزاقهم.","اللهم اجعل ذريتنا هداةً مهتدين، وقرة أعين لنا في الدنيا والآخرة.","رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا.","اللهم ألّف بين قلوبنا، واجمعنا على الخير، واجمعنا في جنات النعيم.","اللهم اكفنا بحلالك عن حرامك وأغننا بفضلك عمن سواك."];
const ADHK=["سبحان الله وبحمده، سبحان الله العظيم.","لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.","أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه.","اللهم صلِّ وسلّم على نبينا محمد.","لا حول ولا قوة إلا بالله.","حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم."];
const fill=(id,a)=>$(id).innerHTML=a.map(t=>`<div class="dua">${t}</div>`).join('');
fill('d-dead',DEAD);fill('d-live',LIVE);fill('d-adhk',ADHK);

// ---- tasbeeh
let TS=ls.get('ts',[["سبحان الله",33],["الحمد لله",33],["الله أكبر",34],["لا إله إلا الله",100],["أستغفر الله",100],["سبحان الله وبحمده سبحان الله العظيم",100],["اللهم صل وسلم على نبينا محمد",100],["لا حول ولا قوة إلا بالله",100]]);
let ti=ls.get('ti',0),tc=0;
function tr(){if(ti>=TS.length)ti=0;const[t,n]=TS[ti];$('t-name').textContent=t;$('t-target').textContent=n;$('t-idx').textContent=ti+1;$('t-n').textContent=TS.length;$('t-btn').textContent=tc;
 $('t-list').innerHTML=TS.map((x,i)=>`<div class="item">${x[0]} (${x[1]}) <button class="b alt" onclick="tdel(${i})">حذف</button></div>`).join('');ls.set('ts',TS);ls.set('ti',ti);}
window.tdel=i=>{if(TS.length>1){TS.splice(i,1);tr();}};
function tnext(){ti=(ti+1)%TS.length;tc=0;tr();}
$('t-btn').onclick=()=>{tc++;navigator.vibrate&&navigator.vibrate(15);if(tc>=TS[ti][1]){navigator.vibrate&&navigator.vibrate([200,80,200]);tnext();}else tr();};
$('t-reset').onclick=()=>{tc=0;tr();};$('t-skip').onclick=tnext;
$('t-add').onclick=()=>{const t=$('t-new').value.trim(),n=parseInt($('t-cnt').value);if(t&&n>0){TS.push([t,n]);$('t-new').value=$('t-cnt').value='';tr();}};
tr();

// ---- speaking
async function speak(text){
 const T=P().TextToSpeech;
 try{
  if(T)await T.speak({text,lang:'ar-SA',rate:0.85,pitch:0.8,volume:1,category:'ambient'});
  else if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(text);u.lang='ar-SA';u.rate=.85;u.pitch=.8;
   const v=speechSynthesis.getVoices().filter(v=>v.lang.startsWith('ar'));u.voice=v.find(x=>/male|maged|majed|naayf|hamed/i.test(x.name)&&!/female/i.test(x.name))||v[0]||null;speechSynthesis.speak(u);}
 }catch(e){}}
$('v-zk').innerHTML=ADHK.concat(TS.map(x=>x[0])).map(t=>`<option>${t}</option>`).join('');
let vt=null,vleft=0;
const vtext=()=>$('v-custom').value.trim()||$('v-zk').value;
const vsec=()=>($('v-min').value>0?$('v-min').value*60:+$('v-int').value);
const fmt=s=>String(Math.floor(s/3600)).padStart(2,'0')+':'+String(Math.floor(s%3600/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
$('v-go').onclick=()=>{clearInterval(vt);const iv=vsec();vleft=iv;$('v-count').textContent=fmt(vleft);
 vt=setInterval(()=>{vleft--;if(vleft<=0){speak(vtext());vleft=iv;}$('v-count').textContent=fmt(vleft);},1000);};
$('v-stop').onclick=()=>{clearInterval(vt);$('v-count').textContent='--:--';};
$('v-test').onclick=()=>speak(vtext());

// ---- quran
const N="الفاتحة,البقرة,آل عمران,النساء,المائدة,الأنعام,الأعراف,الأنفال,التوبة,يونس,هود,يوسف,الرعد,إبراهيم,الحجر,النحل,الإسراء,الكهف,مريم,طه,الأنبياء,الحج,المؤمنون,النور,الفرقان,الشعراء,النمل,القصص,العنكبوت,الروم,لقمان,السجدة,الأحزاب,سبأ,فاطر,يس,الصافات,ص,الزمر,غافر,فصلت,الشورى,الزخرف,الدخان,الجاثية,الأحقاف,محمد,الفتح,الحجرات,ق,الذاريات,الطور,النجم,القمر,الرحمن,الواقعة,الحديد,المجادلة,الحشر,الممتحنة,الصف,الجمعة,المنافقون,التغابن,الطلاق,التحريم,الملك,القلم,الحاقة,المعارج,نوح,الجن,المزمل,المدثر,القيامة,الإنسان,المرسلات,النبأ,النازعات,عبس,التكوير,الانفطار,المطففين,الانشقاق,البروج,الطارق,الأعلى,الغاشية,الفجر,البلد,الشمس,الليل,الضحى,الشرح,التين,العلق,القدر,البينة,الزلزلة,العاديات,القارعة,التكاثر,العصر,الهمزة,الفيل,قريش,الماعون,الكوثر,الكافرون,النصر,المسد,الإخلاص,الفلق,الناس".split(',');
const PG=[1,2,50,77,106,128,151,177,187,208,221,235,249,255,262,267,282,293,305,312,322,332,342,350,359,367,377,385,396,404,411,415,418,428,434,440,446,453,458,467,477,483,489,496,499,502,507,511,515,518,520,523,526,528,531,534,537,542,545,549,551,553,554,556,558,560,562,564,566,568,570,572,574,575,577,578,580,582,583,585,586,587,587,589,590,591,591,592,593,594,595,595,596,596,597,597,598,598,599,599,600,600,601,601,601,602,602,602,603,603,603,604,604,604];
const REC={"مشاري العفاسي":"https://server8.mp3quran.net/afs/","سعد الغامدي":"https://server7.mp3quran.net/s_gmd/","ماهر المعيقلي":"https://server12.mp3quran.net/maher/","عبدالباسط (مرتل)":"https://server7.mp3quran.net/basit/","السديس":"https://server11.mp3quran.net/sds/","الشاطري":"https://server11.mp3quran.net/shatri/","الحصري":"https://server13.mp3quran.net/husr/"};
const p3=n=>String(n).padStart(3,'0');
$('sur').innerHTML=N.map((n,i)=>`<option value="${i+1}">${i+1} - ${n}</option>`).join('');
$('rec').innerHTML=Object.keys(REC).map(r=>`<option>${r}</option>`).join('');
let cs=ls.get('cs',1);$('sur').value=cs;
const norm=s=>s.replace(/[\u064B-\u0652\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/^ال/,'').replace(/\s+/g,'').trim();
function play(){$('au').src=REC[$('rec').value]+p3(cs)+'.mp3';$('au').play().catch(()=>{});}
function showPage(p){p=Math.min(604,Math.max(1,p));$('pn').value=p;$('pg').src='https://quran.ksu.edu.sa/png_big/'+p3(p)+'.png';ls.set('pg',p);}
function setSurah(n){cs=n;$('sur').value=n;ls.set('cs',n);showPage(PG[n-1]);play();}
$('sur').onchange=()=>setSurah(+$('sur').value);$('rec').onchange=play;
$('au').onended=()=>{if(cs<114)setSurah(cs+1)};
$('nx').onclick=()=>cs<114&&setSurah(cs+1);$('pv').onclick=()=>cs>1&&setSurah(cs-1);
$('m-l').onclick=()=>{$('q-l').style.display='block';$('q-r').style.display='none';};
$('m-r').onclick=()=>{$('q-l').style.display='none';$('q-r').style.display='block';showPage(+ls.get('pg',PG[cs-1]));};
let z=1;const zoom=d=>{z=Math.min(4,Math.max(.6,z+d));$('pg').style.width=(z*100)+'%';};
$('zi').onclick=()=>zoom(.25);$('zo').onclick=()=>zoom(-.25);
$('pp').onclick=()=>showPage(+$('pn').value-1);$('np').onclick=()=>showPage(+$('pn').value+1);$('pn').onchange=()=>showPage(+$('pn').value);
function find(t){const q=norm(t);if(!q)return;const i=N.findIndex(n=>norm(n).includes(q)||q.includes(norm(n)));if(i>=0){setSurah(i+1);return true}}
$('q').oninput=()=>{const q=norm($('q').value);if(q)$('sur').innerHTML=N.map((n,i)=>[n,i]).filter(([n])=>norm(n).includes(q)).map(([n,i])=>`<option value="${i+1}">${i+1} - ${n}</option>`).join('')||'<option>لا نتائج</option>';};
$('mic').onclick=async()=>{
 const S=P().SpeechRecognition;
 try{
  if(S){await S.requestPermissions();const r=await S.start({language:'ar-SA',maxResults:3,prompt:'قل اسم السورة',popup:true,partialResults:false});
   const m=r.matches||[];for(const t of m){if(find(t)){$('q').value=t;return;}}alert('لم أتعرف على السورة');}
  else{const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return alert('البحث الصوتي غير متاح');const rc=new R();rc.lang='ar-SA';rc.onresult=e=>{const t=e.results[0][0].transcript;$('q').value=t;find(t)||alert('لم أتعرف على السورة');};rc.start();}
 }catch(e){alert('تعذر البحث الصوتي');}};
