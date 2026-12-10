// صفحة حجز المتجر المتنقل — نسخة مستقلة عن سيرفر ونيس (أحمد ١٠ ديس ٢٠٢٦، مهمة دانة بأمر Addax)
// تنسخ صفحة /mr/ad من ونيس كل ١٥ د وتخدمها من GitHub Pages على mr.addaxsa.com.
// ونيس طايح أو الكود تغيّر بشكل ما نعرفه ⇒ ما نلمس الملفات (الصفحة الحالية تبقى شغالة).
// الحجز نفسه يروح لونيس مثل قبل (POST /mr/ad) — نفس المكان.
const fs = require('fs');
const API = process.env.MR_API || 'https://addax-whatsapp-bot.onrender.com';
const get = async (p) => { const r = await fetch(API + p, { headers: { 'cache-control': 'no-cache', 'user-agent': 'addax-mr-build' } }); if (!r.ok) throw new Error(p + ' ' + r.status); return r.text(); };
function rep(s, a, b, name) { if (!s.includes(a)) throw new Error('ما لقيت: ' + name); return s.split(a).join(b); }
(async () => {
  let html = await get('/mr/ad'); let px = await get('/mr-px.js'); const ng = await get('/ng.js');
  const v = (html.match(/\/mr-app\.js\?v=([\w]+)/) || [])[1]; if (!v) throw new Error('ما لقيت رقم نسخة التطبيق');
  let app = await get('/mr-app.js?v=' + v);
  // ✓ تحقق: البيانات فيها منتجات وبلا بيانات عميل
  const d = JSON.parse((html.match(/<script type="application\/json" id="mrd">([\s\S]*?)<\/script>/) || [])[1] || 'null');
  const n = d && (d.sections || []).reduce((a, s) => a + (s.groups || []).reduce((b, g) => b + (g.items || []).length, 0) + (s.items || []).length, 0);
  if (!n || n < 5) throw new Error('الكتالوج فاضي (' + n + ')');
  if (d.phone || d.name || d.loc) throw new Error('فيه بيانات عميل بالصفحة — ما ننشر');
  new Function(app); new Function(px); new Function(ng); // سليم كتابيًا
  // ⚡ التطبيق: الطلبات تروح لونيس · البنر webp بأولوية · صور المنتجات أصغر وكسولة
  app = rep(app, "var B = '/' + MODE + '/' + encodeURIComponent(T);", "var B = MODE === 'mr' ? " + JSON.stringify(API + '/mr/ad') + " : '/' + MODE + '/' + encodeURIComponent(T);", 'B');
  app = rep(app, "fetch('/mr-ev'", "fetch(" + JSON.stringify(API + '/mr-ev'), 'mr-ev');
  app = rep(app, "'/mr-tap'", JSON.stringify(API + '/mr-tap'), 'mr-tap');
  app = rep(app, "src: '/mr-banner.jpg', width: '1080', height: '720',", "src: '/b.webp', width: '900', height: '600', loading: 'eager', fetchpriority: 'high',", 'banner');
  app = rep(app, "'/img/fit=scale-down,width=400,height=400/'", "'/img/fit=scale-down,width=400,height=400,format=auto/'", 'thumb');
  app = rep(app, "var e = document.createElement(tag);", "var e = document.createElement(tag); if (tag === 'img') { e.setAttribute('loading', 'lazy'); e.setAttribute('decoding', 'async'); }", 'lazy');
  // 📄 الصفحة: البكسلات بعد ما تكتمل الصفحة (ما تزاحم البنر) · تحميل البنر من أول سطر
  html = rep(html, '<script src="/mr-px.js"></script>', "<script>addEventListener('load',function(){setTimeout(function(){var s=document.createElement('script');s.src='/px.js';document.body.appendChild(s)},200)})</script>", 'px');
  html = rep(html, '/mr-app.js?v=' + v, '/a.js?v=' + v, 'app');
  html = rep(html, '<meta charset="utf-8">', '<meta charset="utf-8"><link rel="preload" as="image" href="/b.webp" fetchpriority="high"><link rel="preconnect" href="https://img.zid.store"><link rel="preconnect" href="' + API + '" crossorigin><meta name="addax-mr-built" content="' + new Date().toISOString() + '">', 'head');
  const old = fs.existsSync('mr/ad/index.html') ? fs.readFileSync('mr/ad/index.html', 'utf8').replace(/<meta name="addax-mr-built"[^>]*>/, '') : '';
  fs.mkdirSync('mr/ad', { recursive: true });
  fs.writeFileSync('a.js', app); fs.writeFileSync('px.js', px); fs.writeFileSync('ng.js', ng);
  if (old !== html.replace(/<meta name="addax-mr-built"[^>]*>/, '')) fs.writeFileSync('mr/ad/index.html', html);
  console.log('✓ ' + n + ' منتج · نسخة ' + v);
})().catch((e) => { console.error('✗ ما تحدّث (الصفحة القديمة باقية): ' + e.message); process.exit(process.env.CI ? 0 : 1); });
