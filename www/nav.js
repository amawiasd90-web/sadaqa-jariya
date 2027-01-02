(function(){
const V=id=>document.getElementById(id);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let GT=ls.get('nvt','q'),QT=null,QN=null,QS=null,QA=null,PGR=null,qT=null;
const JST=j=>j===1?1:20*j-18;
const nzq=s=>String(s).replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g,'').replace(/[إأآٱ]/g,'ا').replace(/[ىی]/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ء/g,'').replace(/\s+/g,' ').trim();
document.head.insertAdjacentHTML('beforeend','<style>.nv-tabs{display:flex;gap:6px;margin:6px 0}.nv-tabs button{flex:1;padding:8px 2px}.nv-li{display:flex;justify-content:space-between;gap:8px;padding:9px 6px;border-bottom:1px solid #8884}.nv-jg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.nv-sc{max-height:46vh;overflow:auto}#nv mark{background:#c9a24a88;color:inherit;border-radius:3px;padding:0 2px}</style>');
$('s3').insertAdjacentHTML('afterbegin','<div class="card" id="nv"><h2>🔍 بحث وانتقال</h2><div class="nv-tabs" id="nv-tabs">'+
 [['q','بحث في الآيات'],['s','سورة'],['j','جزء'],['p','صفحة']].map(x=>'<button class="b" data-t="'+x[0]+'">'+x[1]+'</button>').join('')+'</div><div id="nv-c"></div></div>');
const openAt=p=>{if(window.openReaderAt)window.openReaderAt(p);};
function tab(){
 const c=V('nv-c');
 document.querySelectorAll('#nv-tabs button').forEach(b=>b.classList.toggle('alt',b.dataset.t!==GT));
 if(GT==='q')c.innerHTML='<input id="nv-q" placeholder="اكتب جزءاً من آية (مثال: الرحمن الرحيم)"><div id="nv-r" class="nv-sc" style="font-size:14px;padding:6px 0"></div>';
 else if(GT==='s'){c.innerHTML='<input id="nv-s" placeholder="ابحث باسم السورة أو رقمها"><div id="nv-sl" class="nv-sc"></div>';surList('');}
 else if(GT==='j'){let h='<div class="nv-jg">';for(let j=1;j<=30;j++)h+='<button class="b alt" data-gj="'+j+'">الجزء '+j+'<br><small>ص '+JST(j)+'</small></button>';c.innerHTML=h+'</div>';}
 else c.innerHTML='<label>رقم الصفحة (من 1 إلى 604)</label><div class="row"><input id="nv-p" type="number" min="1" max="604" placeholder="مثال: 50"><button class="b" data-go="p">افتح</button></div>';
}
function surList(f){
 const q=nzq(f),el=V('nv-sl');let h='';
 N.forEach((n,i)=>{if(!q||nzq(n).indexOf(q)>-1||String(i+1)===q)h+='<div class="nv-li" data-gs="'+i+'"><span>'+(i+1)+'. '+n+'</span><span>ص '+PG[i]+'</span></div>';});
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
function hl(i,terms){return QT.t[i].split(' ').map(w=>{const n=nzq(w);return terms.some(t=>n.indexOf(t)>-1)?'<mark>'+esc(w)+'</mark>':esc(w);}).join(' ');}
async function doSearch(){
 const inp=V('nv-q'),out=V('nv-r');if(!inp||!out)return;
 const raw=inp.value,q=nzq(raw);
 if(q.length<2){out.textContent=raw?'اكتب حرفين على الأقل (جزءاً من الآية)':'';return;}
 out.textContent='جاري البحث...';
 try{await qLoad();}catch(e){out.textContent='تعذر تحميل نص القرآن';return;}
 if(!V('nv-q')||V('nv-q').value!==raw)return;
 const terms=q.split(' ');let res=[];
 for(let i=0;i<QN.length;i++)if(QN[i].indexOf(q)>-1)res.push(i);
 if(!res.length&&terms.length>1)for(let i=0;i<QN.length;i++){if(terms.every(t=>QN[i].indexOf(t)>-1))res.push(i);}
 const total=res.length;res=res.slice(0,60);
 if(!total){out.textContent='لا توجد نتائج';return;}
 out.innerHTML='<div style="margin-bottom:6px">'+total+' نتيجة'+(total>60?' (تُعرض أول 60)':'')+'</div>'+res.map(i=>{
  const s=QS[i],a=QA[i],p=pageOf(s,a);
  return '<div class="nv-li" data-gq="'+p+'" style="display:block"><b style="color:#c9a24a">سورة '+N[s-1]+' — آية '+a+' — صفحة '+p+'</b><div style="font-size:17px;line-height:2">'+hl(i,terms)+'</div></div>';
 }).join('');
}
V('nv').onclick=e=>{
 const t=e.target;
 const tb=t.closest('[data-t]');if(tb){GT=tb.dataset.t;ls.set('nvt',GT);tab();return;}
 const g=t.closest('[data-go]');if(g){const p=Math.floor(+V('nv-p').value);if(p>=1&&p<=604)openAt(p);return;}
 const s=t.closest('[data-gs]');if(s){openAt(PG[+s.dataset.gs]);return;}
 const j=t.closest('[data-gj]');if(j){openAt(JST(+j.dataset.gj));return;}
 const q=t.closest('[data-gq]');if(q){openAt(+q.dataset.gq);return;}
};
V('nv').oninput=e=>{
 if(e.target.id==='nv-s')surList(e.target.value);
 if(e.target.id==='nv-q'){clearTimeout(qT);qT=setTimeout(doSearch,300);}
};
tab();
})();
