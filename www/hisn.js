(function(){
const Z=id=>document.getElementById(id);
const NAT=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
const DHP=()=>{try{return NAT?(P().Dhikr||Capacitor.registerPlugin('Dhikr')):null}catch(e){return null}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const BASE=['سُبْحَانَ اللَّهِ','الْحَمْدُ لِلَّهِ','لَا إِلَهَ إِلَّا اللَّهُ','اللَّهُ أَكْبَرُ','لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ','حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ','حَسْبُنَا اللَّهُ سَيُؤْتِينَا اللَّهُ مِنْ فَضْلِهِ إِنَّا إِلَى رَبِّنَا رَاغِبُونَ','صَلِّ عَلَى مُحَمَّدٍ','اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ'];
let mine=ls.get('zk2',[]),recs=ls.get('zkrec',{});
const sel=Z('v-zk'),inp=Z('v-custom');
const hid=t=>{let h=5381;for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))>>>0;return h.toString(16);};
const curT=()=>vtext();
inp.placeholder='اكتب أي ذكر هنا (يُنطق مباشرة، أو أضفه لقائمتك)';
inp.insertAdjacentHTML('afterend','<div style="text-align:center"><button class="b alt" id="zk-add">➕ أضف إلى قائمتي</button><button class="b alt" id="zk-del">🗑 احذف المحدد من قائمتي</button></div><div id="zk-msg" style="min-height:22px;font-size:14px"></div>'+
 '<div class="tf" id="rc-box" style="margin:10px 0"><b>🎙 صوتي أنا</b><div id="rc-st" style="margin:6px 0"></div>'+
 '<div style="text-align:center"><button class="b" id="rc-rec">⏺ سجّل</button><button class="b alt" id="rc-play">▶ اسمع</button><button class="b alt" id="rc-del">🗑 احذف التسجيل</button></div>'+
 '<div style="text-align:center"><button class="b alt" id="rc-exp">📤 تصدير تسجيلاتي لتضمينها في التطبيق</button></div>'+
 '<label style="display:block;margin-top:6px"><input type="checkbox" id="rc-use" style="width:auto"> استعمل تسجيلي عند توفره (بدل صوت الهاتف)</label>'+
 '<p style="font-size:13px;margin:6px 0 0">اضغط ⏺ وانطق الذكر مرة واحدة بصوت واضح، ثم ⏹ للإيقاف (الحد الأقصى 30 ثانية). يمكن أن يسجّله أحد والديك أو أي شخص.</p></div>');
const msg=t=>{Z('zk-msg').textContent=t;};
const st=t=>{Z('rc-st').textContent=t;};
function fill(keep){
 sel.innerHTML=BASE.map(t=>'<option value="'+esc(t)+'">'+esc(t)+'</option>').join('')+
  (mine.length?'<optgroup label="أذكاري">'+mine.map(t=>'<option value="'+esc(t)+'">'+esc(t)+'</option>').join('')+'</optgroup>':'');
 const want=keep!==undefined?keep:ls.get('zk2sel','');
 if(want&&BASE.concat(mine).indexOf(want)>-1)sel.value=want;
 refresh();
}
function refresh(){
 if(recOn)return;
 const t=curT(),r=recs[t],k=baseK(t),a=k&&app[k];
 st(r?'✓ تسجيلك الخاص (نحو '+r.d+' ثانية)':(a?'✓ يُستعمل الصوت المضمَّن في التطبيق (صوت افتراضي)':'لا يوجد تسجيل لهذا الذكر — سيُنطق بصوت الهاتف'));
 Z('rc-play').disabled=!(r||a);Z('rc-del').disabled=!r;
}
Z('rc-use').checked=ls.get('zkuse',true)!==false;
Z('rc-use').onchange=()=>ls.set('zkuse',Z('rc-use').checked);
let recOn=false,recTimer=null,recT0=0,recText='',recPath='',pAud=null,app={};
const baseK=t=>BASE.indexOf(t)+1;
fill();
sel.onchange=()=>{ls.set('zk2sel',sel.value);refresh();};
inp.addEventListener('input',refresh);
Z('zk-add').onclick=()=>{
 const t=inp.value.trim();if(!t){msg('اكتب الذكر أولاً في الخانة أعلاه');return;}
 if(BASE.concat(mine).indexOf(t)>-1){msg('هذا الذكر موجود في القائمة');return;}
 mine.push(t);ls.set('zk2',mine);ls.set('zk2sel',t);inp.value='';fill(t);msg('✓ أُضيف إلى قائمتك');
};
Z('zk-del').onclick=async()=>{
 const t=sel.value,i=mine.indexOf(t);
 if(i<0){msg('يمكنك حذف الأذكار التي أضفتها أنت فقط');return;}
 mine.splice(i,1);ls.set('zk2',mine);ls.set('zk2sel','');
 const r=recs[t];if(r){try{const d=DHP();if(d)await d.deleteFile({path:r.f});}catch(e){}delete recs[t];ls.set('zkrec',recs);}
 fill('');msg('✓ حُذف من قائمتك');
};

// ===== تسجيل الصوت =====
async function stopRec(){
 clearInterval(recTimer);recTimer=null;recOn=false;Z('rc-rec').textContent='⏺ سجّل';
 const d=DHP();let r={};try{r=await d.recStop();}catch(e){}
 const secs=(Date.now()-recT0)/1000;
 if(!r||!r.exists||secs<0.8){st('التسجيل قصير جداً أو لم يُحفظ، أعد المحاولة');return;}
 recs[recText]={f:recPath,d:Math.round(secs*10)/10};ls.set('zkrec',recs);
 refresh();st('✓ حُفظ التسجيل ('+recs[recText].d+' ثانية). اضغط ▶ لتسمعه');
}
Z('rc-rec').onclick=async()=>{
 const d=DHP();if(!d){alert('التسجيل يعمل داخل التطبيق على الهاتف');return;}
 if(recOn){await stopRec();return;}
 const t=curT();if(!t){st('اختر ذكراً أو اكتبه أولاً');return;}
 const path='rec/'+hid(t)+'.m4a';
 try{await d.recStart({path:path});}
 catch(e){const m=String((e&&e.message)||e);st(m.indexOf('no_permission')>-1?'لم يُمنح إذن الميكروفون. فعّله للتطبيق من إعدادات الهاتف ← التطبيقات ← صدقة جارية ← الأذونات':'تعذر بدء التسجيل: '+m);return;}
 recOn=true;recText=t;recPath=path;recT0=Date.now();Z('rc-rec').textContent='⏹ إيقاف التسجيل';st('⏺ جاري التسجيل... انطق الذكر الآن');
 recTimer=setInterval(()=>{const s=Math.floor((Date.now()-recT0)/1000);st('⏺ جاري التسجيل... '+s+' ث — انطق الذكر الآن');if(s>=30)stopRec();},250);
};
async function recSrc(t){
 const r=recs[t],d=DHP();if(!r||!d)return null;
 const i=await d.local({path:r.f});
 if(!i.exists){delete recs[t];ls.set('zkrec',recs);refresh();return null;}
 return {path:i.path,src:Capacitor.convertFileSrc('file://'+i.path)};
}
function stopPlay(){if(pAud){try{pAud.pause();}catch(e){}pAud=null;}}
async function getAud(t){
 if(!DHP())return null;
 if(recs[t]){const r=await recSrc(t);if(r)return {path:r.path,src:r.src,kind:'own'};}
 const k=baseK(t);
 if(k&&app[k])return {path:app[k],src:Capacitor.convertFileSrc('file://'+app[k]),kind:'app'};
 return null;
}
Z('rc-play').onclick=async()=>{
 if(recOn)return;stopPlay();
 const a=await getAud(curT());if(!a){st('لا يوجد تسجيل لهذا الذكر');return;}
 pAud=new Audio(a.src);const p=pAud.play();if(p&&p.catch)p.catch(()=>{});
};
Z('rc-del').onclick=async()=>{
 if(recOn)return;const t=curT(),r=recs[t];if(!r)return;
 if(!confirm('حذف تسجيل هذا الذكر؟'))return;
 stopPlay();try{const d=DHP();if(d)await d.deleteFile({path:r.f});}catch(e){}
 delete recs[t];ls.set('zkrec',recs);refresh();
};

// ===== التشغيل بالصوت المسجّل =====
const og=$('v-go').onclick,ot=$('v-test').onclick,os=$('v-stop').onclick;
$('v-go').onclick=async()=>{
 if(recOn)await stopRec();
 const t=curT();
 if(!(Z('rc-use').checked&&DHP()))return og();
 let a=null;try{a=await getAud(t);}catch(e){}
 if(!a)return og();
 const opt=document.createElement('option');opt.value='AUDIO|'+a.path;$('x-voice').appendChild(opt);$('x-voice').value=opt.value;
 const p=og();
 opt.remove();$('x-voice').value=ls.get('xv','');
 await p;
};
$('v-test').onclick=async()=>{
 if(recOn)return;
 if(Z('rc-use').checked&&DHP()&&(recs[curT()]||app[baseK(curT())])){Z('rc-play').onclick();return;}
 return ot();
};
$('v-stop').onclick=async()=>{stopPlay();return os();};
// ===== تضمين صوتك في التطبيق =====
async function initApp(){
 const d=DHP();if(!d)return;
 await Promise.all(BASE.map(async(t,i)=>{try{const r=await d.copyAsset({asset:'public/vd'+(i+1)+'.m4a',path:'voice/vd'+(i+1)+'.m4a'});app[i+1]=r.path;}catch(e){}}));
 refresh();
}
Z('rc-exp').onclick=async()=>{
 const d=DHP();if(!d){alert('التصدير يعمل داخل التطبيق على الهاتف');return;}
 if(recOn)return;
 const items=BASE.map((t,i)=>({k:i+1,r:recs[t]})).filter(x=>x.r);
 if(!items.length){st('سجّل أولاً بعض الأذكار التسعة الأساسية (الأذكار المضافة يدوياً لا تُضمَّن)');return;}
 const n=new Date(),p2=x=>String(x).padStart(2,'0');
 const folder='SadaqaVoice-'+n.getFullYear()+p2(n.getMonth()+1)+p2(n.getDate())+'-'+p2(n.getHours())+p2(n.getMinutes());
 let ok=0,err='';
 for(const it of items){try{await d.exportFile({path:it.r.f,name:'vd'+it.k+'.m4a',folder:folder});ok++;}catch(e){err=String((e&&e.message)||e);}}
 st(ok?'✓ صُدّر '+ok+' تسجيل إلى مجلد التنزيلات: Download/'+folder+' — ارفع ملفاتها (vd1.m4a ...) إلى GitHub داخل مجلد www'+(ok<items.length?' (فشل بعضها: '+err+')':''):'تعذر التصدير: '+err);
};
initApp();
})();
