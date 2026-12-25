(function(){
const T=id=>document.getElementById(id);
const NAT=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const DHP=()=>{try{return NAT?(P().Dhikr||Capacitor.registerPlugin('Dhikr')):null}catch(e){return null}};
const HP=()=>{try{return NAT&&Capacitor.isPluginAvailable&&Capacitor.isPluginAvailable('Haptics')?(P().Haptics||Capacitor.registerPlugin('Haptics')):null}catch(e){return null}};
const nz=s=>String(s).replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064A ]/g,' ').replace(/\s+/g,' ').trim();
const AR=['سُبْحَانَ اللَّهِ','الْحَمْدُ لِلَّهِ','لَا إِلَهَ إِلَّا اللَّهُ','اللَّهُ أَكْبَرُ','لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ','حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ','حَسْبُنَا اللَّهُ سَيُؤْتِينَا اللَّهُ مِنْ فَضْلِهِ إِنَّا إِلَى رَبِّنَا رَاغِبُونَ','صَلِّ عَلَى مُحَمَّدٍ','اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ'];
const NK={};AR.forEach((t,i)=>{NK[nz(t)]=i+1;});

// ===== الاهتزاز عند كل ضغطة =====
function buzz(kind){
 const h=HP();
 try{
  if(h){if(kind==='tap')h.impact({style:'MEDIUM'}).catch(()=>{});else h.vibrate({duration:350}).catch(()=>{});}
  else if(navigator.vibrate){navigator.vibrate(kind==='tap'?35:[200,80,200]);}
 }catch(e){}
}

// ===== نطق اسم التسبيح مرة واحدة =====
$('t-skip').parentElement.insertAdjacentHTML('afterend','<label style="display:block;text-align:center;margin-top:8px"><input type="checkbox" id="ts-say" style="width:auto"> 🔊 انطق اسم التسبيح عند البدء</label>');
T('ts-say').checked=ls.get('tsv',true)!==false;
T('ts-say').onchange=()=>ls.set('tsv',T('ts-say').checked);
let ann='',aud=null;
const key=()=>ti+'|'+TS[ti][0];
function stopAud(){if(aud){try{aud.pause();}catch(e){}aud=null;}}
async function findAud(name){
 const d=DHP();if(!d||ls.get('zkuse',true)===false)return null;
 const n=nz(name);
 try{
  const recs=ls.get('zkrec',{});
  for(const t in recs){if(nz(t)===n){const i=await d.local({path:recs[t].f});if(i.exists)return i.path;}}
  const k=NK[n];
  if(k){const i=await d.local({path:'voice/vd'+k+'.m4a'});if(i.exists)return i.path;}
 }catch(e){}
 return null;
}
async function speakName(name){
 stopAud();
 const mine=key();
 const p=await findAud(name);
 if(mine!==key())return;
 if(p){aud=new Audio(Capacitor.convertFileSrc('file://'+p));const r=aud.play();if(r&&r.catch)r.catch(()=>{});return;}
 const k=NK[nz(name)],txt=k?AR[k-1]:name,d=DHP();
 try{if(d)d.speak({text:txt,voice:ls.get('xv','')});else speak(txt);}catch(e){}
}
function say(){if(!T('ts-say').checked)return;ann=key();speakName(TS[ti][0]);}

$('t-btn').onclick=()=>{
 tc++;buzz('tap');
 if(tc>=TS[ti][1]){
  if(tc===1&&ann!==key())say();
  buzz('done');tnext();say();
 }else{
  tr();
  if(tc===1&&ann!==key())say();
 }
};
$('t-skip').onclick=()=>{tnext();say();};
})();
