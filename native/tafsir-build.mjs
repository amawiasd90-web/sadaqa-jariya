import { writeFileSync, mkdirSync } from 'fs';
import { PageList, findSurahAyahByAyahId } from 'quran-meta/hafs';
const SHA = '311a038bf532fa84566ca1bb2cdbeb210da3d5ed';
const B = 'https://raw.githubusercontent.com/spa5k/tafsir_api/' + SHA + '/tafsir/';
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
async function get(u) {
  for (let i = 0; i < 4; i++) {
    try { const r = await fetch(u); if (r.ok) return await r.json(); } catch (e) { }
    await new Promise(r => setTimeout(r, 1000 * (i + 1)));
  }
  throw new Error('failed ' + u);
}
for (const k of Object.keys(TAF)) {
  const out = {}, ids = Array.from({ length: 114 }, (_, i) => i + 1);
  for (let i = 0; i < ids.length; i += 12) {
    await Promise.all(ids.slice(i, i + 12).map(async s => {
      const d = await get(B + TAF[k] + '/' + s + '.json');
      out[s] = d.sort((a, b) => a.ayah - b.ayah).map(e => [e.ayah, e.text]);
    }));
  }
  writeFileSync('www/tafsir/' + k + '.json', JSON.stringify(out));
  console.log('tafsir', k, 'ok');
}
