import { writeFileSync, mkdirSync } from 'fs';
import { PageList, findSurahAyahByAyahId } from 'quran-meta/hafs';
const SHA = '311a038bf532fa84566ca1bb2cdbeb210da3d5ed';
const QSHA = '93e6f64925ae76273520d636fcaaf061129f2316';
const TAF = { muyassar: 'ar-tafsir-muyassar', saadi: 'ar-tafseer-al-saddi', jalalayn: 'ar-tafsir-al-jalalayn' };
mkdirSync('www/tafsir', { recursive: true });
const pages = [];
for (let p = 1; p <= 604; p++) {
  const from = PageList[p], to = PageList[p + 1] - 1, r = [];
  for (let id = from; id <= to; id++) {
    const sa = findSurahAyahByAyahId(id), s = sa[0], a = sa[1], l = r[r.length - 1];
    if (l && l[0] === s) l[2] = a; else r.push([s, a, a]);
  }
  pages.push(r);
}
writeFileSync('www/pages.json', JSON.stringify(pages));
async function getJson(urls) {
  for (let i = 0; i < 8; i++) {
    try { const r = await fetch(urls[i % urls.length]); if (r.ok) return await r.json(); } catch (e) { }
    await new Promise(r => setTimeout(r, 1500 * (i + 1)));
  }
  throw new Error('failed ' + urls[0]);
}
const get = (slug, s) => getJson([
  'https://raw.githubusercontent.com/spa5k/tafsir_api/' + SHA + '/tafsir/' + slug + '/' + s + '.json',
  'https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@' + SHA + '/tafsir/' + slug + '/' + s + '.json'
]);
// نص القرآن للبحث (إملائي بدون تشكيل)
{
  const q = await getJson([
    'https://raw.githubusercontent.com/fawazahmed0/quran-api/' + QSHA + '/editions/ara-quranspellednod.json',
    'https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@' + QSHA + '/editions/ara-quranspellednod.json'
  ]);
  const arr = q.quran.slice().sort((a, b) => a.chapter - b.chapter || a.verse - b.verse);
  const n = new Array(114).fill(0), t = [];
  for (const v of arr) { n[v.chapter - 1]++; t.push(String(v.text).trim()); }
  if (t.length !== 6236) throw new Error('quran text count ' + t.length);
  writeFileSync('www/qtext.json', JSON.stringify({ n: n, t: t }));
  console.log('quran text ok', t.length);
}
for (const k of Object.keys(TAF)) {
  const out = {}, ids = Array.from({ length: 114 }, (_, i) => i + 1);
  for (let i = 0; i < ids.length; i += 6) {
    await Promise.all(ids.slice(i, i + 6).map(async s => {
      const d = await get(TAF[k], s);
      out[s] = d.sort((a, b) => a.ayah - b.ayah).map(e => [e.ayah, e.text]);
    }));
  }
  writeFileSync('www/tafsir/' + k + '.json', JSON.stringify(out));
  console.log('tafsir', k, 'ok');
}
