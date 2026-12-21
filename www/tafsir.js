(function(){
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const TN={muyassar:'التفسير الميسر',saadi:'تفسير السعدي',jalalayn:'تفسير الجلالين'};
document.head.insertAdjacentHTML('beforeend','<style>.tf{border-right:4px solid var(--gold);padding:6px 10px;margin:8px 0;background:#fbf8ef;border-radius:8px}.tf b{color:var(--g)}.tf div{white-space:pre-wrap;font-size:18px;line-height:2.1}</style>');
$('pgbox').insertAdjacentHTML('afterend','<div id="tf-bar" style="text-align:center;margin-top:6px"><button class="b" id="tf-btn">📖 التفسير</button><select id="tf-sel" style="width:auto;display:inline-block">'+Object.keys(TN).map(k=>'<option value="'+k+'">'+TN[k]+'</option>').join('')+'</select></div><div id="tf-box" style="display:none"></div>');
const T={};let PGR=null,open=false;
$('tf-sel').value=ls.get('tk','muyassar');
const load=async k=>{if(!T[k]){const r=await fetch('tafsir/'+k+'.json');T[k]=await r.json();}return T[k];};
async function render(){
 const box=$('tf-box'),k=$('tf-sel').value,p=Math.min(604,Math.max(1,+$('pn').value||1));
 box.innerHTML='<div style="padding:8px">جاري التحميل...</div>';
 try{
  if(!PGR)PGR=await(await fetch('pages.json')).json();
  const D=await load(k);let h='';
  PGR[p-1].forEach(function(r){
   const s=r[0],a1=r[1],a2=r[2],L=D[s]||[];
   h+='<h3 style="color:var(--g)">سورة '+N[s-1]+' — الآيات '+a1+'–'+a2+'</h3>';
   L.forEach(function(e,i){const st=e[0],en=i+1<L.length?L[i+1][0]-1:9999;
    if(st<=a2&&en>=a1)h+='<div class="tf"><b>'+(en>st&&en<9999?'الآيات '+st+'–'+en:'الآية '+st)+'</b><div>'+esc(e[1])+'</div></div>';});
  });
  box.innerHTML=h+'<p style="font-size:12px;text-align:center">'+TN[k]+'</p>';
 }catch(e){box.innerHTML='<div style="padding:8px">تعذر تحميل التفسير</div>';}
}
$('tf-btn').onclick=()=>{open=!open;$('tf-box').style.display=open?'block':'none';$('tf-btn').textContent=open?'✖ إخفاء التفسير':'📖 التفسير';if(open)render();};
$('tf-sel').onchange=()=>{ls.set('tk',$('tf-sel').value);if(open)render();};
const sp=window.showPage;
window.showPage=async function(p){await sp(p);if(open)render();};
})();
