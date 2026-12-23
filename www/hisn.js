(function(){
const H=id=>document.getElementById(id);
const NAT=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const DHP=()=>{try{return NAT?(P().Dhikr||Capacitor.registerPlugin('Dhikr')):null}catch(e){return null}};
const SHA='93dc3fc489e4291da8816265920b3cb7e2c3b569';
const aurl=f=>'https://raw.githubusercontent.com/rn0x/Adhkar-json/'+SHA+'/audio/'+f+'.mp3';
const strip=s=>String(s).replace(/[\u064B-\u0652\u0670\u0640]/g,'');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let D=[],cfg=ls.get('hs',{on:true,cat:0,item:0}),tAud=null;
const card=$('s2').querySelector('.card');
card.querySelector('h2').insertAdjacentHTML('afterend','<div id="hs-box"><label style="display:block;margin:6px 0"><input type="checkbox" id="hs-on" style="width:auto"> 🎙 صوت بشري (تسجيلات حصن المسلم)</label>'+
 '<div id="hs-sel"><select id="hs-cat"></select><select id="hs-item"></select><div id="hs-txt" class="tf" style="max-height:150px;overflow:auto;font-size:17px;line-height:2"></div><div id="hs-st" style="min-height:22px;font-size:14px"></div></div></div>');
const tts=[$('v-zk'),$('v-custom'),card.querySelector('h3'),$('x-voice'),$('x-vr').parentElement,$('x-vr').parentElement.nextElementSibling];
H('hs-on').checked=cfg.on!==false;
const sv=()=>ls.set('hs',cfg);
function applyMode(){const on=H('hs-on').checked;tts.forEach(e=>{if(e)e.style.display=on?'none':'';});H('hs-sel').style.display=on?'block':'none';}
const cur=()=>{const c=D[cfg.cat];return c?c.a[cfg.item]:null;};
function fillItems(){
 const c=D[cfg.cat];if(!c)return;if(cfg.item>=c.a.length)cfg.item=0;
 H('hs-item').innerHTML=c.a.map((it,k)=>'<option value="'+k+'">'+(k+1)+'. '+esc(strip(it.t).slice(0,48))+'…'+(it.n>1?' ('+it.n+')':'')+'</option>').join('');
 H('hs-item').value=cfg.item;showText();}
function showText(){const it=cur();H('hs-txt').textContent=it?it.t:'';H('hs-st').textContent='';}
function fillCats(){H('hs-cat').innerHTML=D.map((c,i)=>'<option value="'+i+'">'+esc(c.c)+'</option>').join('');if(cfg.cat>=D.length)cfg.cat=0;H('hs-cat').value=cfg.cat;fillItems();}
H('hs-on').onchange=()=>{cfg.on=H('hs-on').checked;sv();applyMode();};
H('hs-cat').onchange=()=>{cfg.cat=+H('hs-cat').value;cfg.item=0;sv();fillItems();};
H('hs-item').onchange=()=>{cfg.item=+H('hs-item').value;sv();showText();};
applyMode();
fetch('adhkar.json').then(r=>r.json()).then(j=>{D=j;fillCats();}).catch(()=>{H('hs-st').textContent='تعذر تحميل قائمة الأذكار';});

async function ensure(it){
 const f=String(it&&it.f||'').replace(/[^A-Za-z0-9_]/g,'');if(!f)throw new Error('لا يوجد تسجيل لهذا الذكر');
 const d=DHP();
 if(!d)return {path:'',src:aurl(f)};
 const path='hisn/'+f+'.mp3';let r=await d.local({path:path});
 if(!r.exists){H('hs-st').textContent='⬇ جاري تنزيل التسجيل...';await d.download({url:aurl(f),path:path});r=await d.local({path:path});}
 if(!r.exists)throw new Error('تعذر تنزيل التسجيل');
 return {path:r.path,src:Capacitor.convertFileSrc('file://'+r.path)};
}
function info(src){
 const a=new Audio(src);
 a.onloadedmetadata=()=>{const sec=Math.round(a.duration||0);if(!sec)return;
  H('hs-st').textContent='✓ التسجيل جاهز — مدته نحو '+sec+' ثانية'+(sec+3>vsec()?' (الفترة المختارة أقصر من التسجيل، فسيُتخطّى التكرار أثناء تشغيله)':'');};
}
const og=$('v-go').onclick,ot=$('v-test').onclick,os=$('v-stop').onclick;
$('v-go').onclick=async()=>{
 if(!H('hs-on').checked)return og();
 try{
  const it=cur();const a=await ensure(it);info(a.src);
  if(!a.path){alert('الصوت البشري يعمل داخل التطبيق على الهاتف');return;}
  const opt=document.createElement('option');opt.value='AUDIO|'+a.path;$('x-voice').appendChild(opt);$('x-voice').value=opt.value;
  const prev=$('v-custom').value;$('v-custom').value=strip(it.t).slice(0,70);
  const p=og();
  $('v-custom').value=prev;opt.remove();$('x-voice').value=ls.get('xv','');
  await p;
 }catch(e){H('hs-st').textContent='تعذر تجهيز التسجيل: '+((e&&e.message)||e);}
};
$('v-test').onclick=async()=>{
 if(!H('hs-on').checked)return ot();
 try{const a=await ensure(cur());info(a.src);if(tAud){try{tAud.pause();}catch(e){}}
  tAud=new Audio(a.src);const pr=tAud.play();if(pr&&pr.catch)pr.catch(()=>{});
 }catch(e){H('hs-st').textContent='تعذر تشغيل التسجيل: '+((e&&e.message)||e);}
};
$('v-stop').onclick=async()=>{if(tAud){try{tAud.pause();}catch(e){}tAud=null;}return os();};
})();
