// صفحة المتجر المتنقل — الرابط الوحيد https://mr.addaxsa.com (أحمد ١٠ ديس ٢٠٢٦، Addax «نفذ» #894)
// الكود ثابت بهالمستودع (a.js · template.html) وما يتغير إلا بتعديل هنا — تحديثات ونيس ما توصله.
// هالسكربت (Action كل ١٥ د) يحدّث بس بيانات الكتالوج (المنتجات والمقاسات المتوفرة) من ونيس ويحقنها بالصفحة.
// ونيس طايح أو البيانات ناقصة ⇒ ما نلمس شي (آخر نسخة تبقى).
// الصفحات: /  = صفحة الإعلان والعامة · /12345 = رابط العميل الخاص (404.html — بياناته تجي من ونيس)
const fs = require('fs');
const API = 'https://addax-whatsapp-bot.onrender.com';
(async () => {
  const r = await fetch(API + '/mr/ad/data', { headers: { 'cache-control': 'no-cache', 'user-agent': 'addax-mr-build' } });
  if (!r.ok) throw new Error('/mr/ad/data ' + r.status);
  const d = await r.json();
  const n = (d.sections || []).reduce((a, s) => a + (s.groups || []).reduce((b, g) => b + (g.items || []).length, 0) + (s.items || []).length, 0);
  if (n < 5) throw new Error('الكتالوج فاضي (' + n + ')');
  if (d.phone || d.name || d.loc) throw new Error('فيه بيانات عميل — ما ننشر');
  // 🏬 ٣١ ديس (عبدالله): /data صار فيه الموجود بالمستودع بس (للحجز العادي). صفحة الفوري تفلتر لحالها من /mr-fast ⇒ تاخذ الكتالوج كامل مثل قبل
  const rf = await fetch(API + '/mr/ad/data?wh=0', { headers: { 'cache-control': 'no-cache', 'user-agent': 'addax-mr-build' } }); if (!rf.ok) throw new Error('/mr/ad/data?wh=0 ' + rf.status);
  const full = await rf.json(); if (!(full.sections || []).length || full.phone || full.name || full.loc) throw new Error('كتالوج الفوري ناقص');
  const mrd = '<script type="application/json" id="mrd">' + JSON.stringify(d).replace(/</g, '\\u003c').replace(new RegExp(String.fromCharCode(0x2028), 'g'), '\\u2028').replace(new RegExp(String.fromCharCode(0x2029), 'g'), '\\u2029') + '</script>';
  const t = fs.readFileSync('template.html', 'utf8'); if (!t.includes('<!--MRD-->')) throw new Error('القالب بلا <!--MRD-->');
  const html = t.replace('<!--MRD-->', mrd);
  const old = fs.existsSync('index.html') ? fs.readFileSync('index.html', 'utf8') : '';
  if (old !== html) fs.writeFileSync('index.html', html);
  // رابط العميل: نفس الصفحة بلا كتالوج (تجيب بياناته من ونيس)
  fs.writeFileSync('404.html', t.replace('<!--MRD-->', '<script>if(!/^\\/\\d{5}\\/?$/.test(location.pathname))location.replace("/"+location.search)</script>'));
  // ⚡ #1484: /fast = صفحة التوصيل الفوري (نفس a.js، إعداداتها fast.json، وقسمها بس من الكتالوج)
  if (fs.existsSync('fast.json')) {
    const cfg = JSON.parse(fs.readFileSync('fast.json', 'utf8')); const esc = (o) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, ' ');
    const fd = Object.assign({}, full, { sections: full.sections.filter((s) => String(s.id) === String(cfg.section)) });
    if (!fd.sections.length) throw new Error('قسم الفوري ' + cfg.section + ' مو بالكتالوج');
    const ft = t.replace(/<title>[^<]*<\/title>/, () => '<title>' + cfg.title + '</title>').replace(/<header>[^<]*<\/header>/, () => '<header>' + cfg.header + '</header>')
      .replace('<!--MRD-->', () => '<script type="application/json" id="mrd">' + esc(fd) + '</script><script type="application/json" id="fastcfg">' + esc(cfg) + '</script>');
    fs.mkdirSync('fast', { recursive: true }); fs.writeFileSync('fast/index.html', ft);
    // #1488: القطع اللي تطلع بصفحة الفوري ⇒ زر «متوفر توصيل فوري» بموقعنا ما يطلع لغيرها
    const sk = cfg.skip ? new RegExp(cfg.skip) : null, ids = [...new Set(fd.sections.flatMap((s) => (s.groups || []).flatMap((g) => g.items || [])).filter((i) => !sk || !sk.test(i.name)).map((i) => String(i.id)))];
    fs.writeFileSync('fast/ids.json', JSON.stringify(ids));
  }
  console.log('✓ ' + n + ' منتج');
})().catch((e) => { console.error('✗ ما تحدّث (الصفحة الحالية باقية): ' + e.message); process.exit(process.env.CI ? 0 : 1); });
