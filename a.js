// ١٦ نوف ٢٠٢٦ — طلب المتجر المتنقل (src/mobileReq.js): /mr/<رمز> صفحة العميل · /mp/<مفتاح> صفحة تجهيز منذر. بلا مكتبات.
(function () {
  var parts = location.pathname.split('/');
  /* 🔗 #1524 (أحمد ٣١ ديس): زر المتنقل بالواتساب يرسل addaxsa.com/pages/mobile-store?c=<رمز العميل ٥ أرقام> ⇒ الرمز من رابط الصفحة الأم (أو من رابطنا ?c=) ونكمل كأن الرابط /12345 */
  var CIN = false; if (!parts[1]) { try { var _c = new URLSearchParams(location.search).get('c'); CIN = window.top !== window.self; if (!_c && CIN) { var _p = new URL(document.referrer); if (/^([\w-]+\.)?addaxsa\.com$/.test(_p.hostname)) _c = _p.searchParams.get('c'); }
    if (/^\d{5}$/.test(_c || '')) { parts[1] = _c; var _m = document.getElementById('mrd'); if (_m) _m.remove(); } else CIN = false; } catch (e) { CIN = false; } }
  var MODE = parts[1]; var T = parts[2] || ''; var FP = MODE === 'fast', FC = {}, EMB = false; try { EMB = FP && window.top !== window.self; } catch (e) { EMB = FP; } /* #1486: EMB = معروضة داخل صفحة موقعنا بزد */ if (FP) { MODE = 'mr'; T = 'ad'; try { FC = JSON.parse(document.getElementById('fastcfg').textContent); FC.pre = JSON.parse(document.getElementById('mrd').textContent); } catch (e) {} } /* ⚡ #1484 (أحمد ٢٩ ديس): /fast = صفحة التوصيل الفوري لحالها، إعداداتها fast.json */ /* #894 mr.addaxsa.com: / = الإعلان · /12345 = رابط العميل */ if (/^\d{5}$/.test(MODE)) { T = MODE; MODE = 'mr'; } else if (!MODE || (MODE === 'mr' && (!T || T === 'ad'))) { MODE = 'mr'; T = 'ad'; }
  /* 🏠 #1514 (أحمد ٣١ ديس): الصفحة العامة تنعرض داخل صفحة زد addaxsa.com/pages/… ⇒ EMB لها بعد، ورموز الإعلان (utm · نقرات) تنتقل من رابط الصفحة الأم لرابط الإطار مرة وحدة هنا، فكل اللي بعده (رسوم قوقل · البكسل · القمع) يقراها كالعادة. يحتاج referrerpolicy="unsafe-url" على الـiframe */
  if (CIN) EMB = true;
  if (MODE === 'mr' && T === 'ad') { try { EMB = window.top !== window.self; } catch (e) { EMB = true; }
    if (EMB) try { var _r = new URL(document.referrer), _q = new URLSearchParams(location.search), _n = 0;
      if (/^([\w-]+\.)?addaxsa\.com$/.test(_r.hostname)) { _r.searchParams.forEach(function (v, k) { if (/^(utm_\w+|ttclid|ScCid|fbclid|gclid)$/.test(k) && !_q.has(k)) { _q.set(k, v); _n++; } }); if (_n) history.replaceState(history.state, '', location.pathname + '?' + _q + location.hash); } } catch (e) {} }
  var B = MODE === 'mr' ? "https://addax-whatsapp-bot.onrender.com/mr/" + encodeURIComponent(T) : '/' + MODE + '/' + encodeURIComponent(T);
  var AX = MODE === 'mp' && /[?&]ax=1/.test(location.search); /* 📱 #802 (Addax ٨ ديس «نفّذ»): من تطبيق الأونر — نفس التطبيق بلا تصاميم المطبعة · جدول المقاسات · أغلاطي · ملاحظات Addax */
  var app = document.getElementById('app');
  /* 👑 #813/#815 (Addax ٨ ديس «نفّذ»): وضع المالك — مفتاح Addax (السيرفر يرجّع axf) ⇒ كل خطوة بضغطة بلا مسح ولا صورة · «👤 سواها Addax» · الإطفاء WH_AX_FREE=0 */
  var AXF = function () { return !!(typeof M !== 'undefined' && M && M.axf); }; var AXT = '👤 سواها Addax';
  function h(tag, attrs, kids) {
    var e = document.createElement(tag); if (tag === 'img') { e.setAttribute('loading', 'lazy'); e.setAttribute('decoding', 'async'); }
    for (var k in attrs || {}) { if (k === 'on') { for (var ev in attrs.on) e.addEventListener(ev, attrs.on[ev]); } else if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function clear() { app.innerHTML = ''; var b = document.querySelector('.bar'); if (b) b.remove(); }
  function b64u(s) { var p = '='.repeat((4 - s.length % 4) % 4); var r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); var a = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) a[i] = r.charCodeAt(i); return a; }
  function whEnable(btn) {
    btn.disabled = true; btn.textContent = '…';
    (async function () {
      try {
        if (!('serviceWorker' in navigator) || !('PushManager' in window)) throw new Error('أضف التطبيق للشاشة الرئيسية أول (مشاركة ⇒ إضافة إلى الشاشة الرئيسية) وافتحه منها');
        var perm = await Notification.requestPermission(); if (perm !== 'granted') throw new Error('ما سمحت بالإشعارات — من الإعدادات ⇒ الإشعارات ⇒ تطبيق المستودع');
        var reg = await navigator.serviceWorker.register('/mp-sw.js', { scope: '/mp/' }); await navigator.serviceWorker.ready;
        var sub = await reg.pushManager.getSubscription(); if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64u(M.vapid) });
        var r = await api('/wpush', { sub: sub.toJSON() }); if (!r.ok) throw new Error(r.error || 'ما انحفظ');
        try { localStorage.setItem('whp', '1'); } catch (e) {}
        alert('تمام ✓ أرسلت لك تنبيه تجربة');
      } catch (e) { alert(e.message); btn.disabled = false; btn.textContent = '🔔 فعّل تنبيهات المستودع'; }
    })();
  }
  // 📷 ٢٤ نوف: ماسح الباركود (/mst-scan.js) ينحمّل وقت الحاجة
  function axScan(cb, opt) { if (window.AXScan) return window.AXScan.open(cb, opt); var s = document.createElement('script'); s.src = '/mst-scan.js'; s.onload = function () { window.AXScan.open(cb, opt); }; document.head.appendChild(s); }
  // 🔁 ٢٤ نوف (Addax «نفذ»): وقت تحديث السيرفر (Render ~دقيقة) كانت تطلع «النت ضعيف» ⇒ نعيد المحاولة لحالنا لين ~٩٠ ث مع شريط «ثواني»
  //    القراءة: أي فشل · الإرسال: بس 502/503/504 (الطلب ما وصل السيرفر) — عشان ما يتكرر طلب
  var WAIT = null; function waitBar(on) { if (on && !WAIT) { WAIT = h('div', { style: 'position:fixed;top:0;left:0;right:0;z-index:99;background:#ff8f00;color:#111;text-align:center;font-weight:800;padding:8px', text: '⏳ السيرفر يتحدّث — ثواني وترجع لحالها، لا تسكّر الصفحة' }); document.body.appendChild(WAIT); } else if (!on && WAIT) { WAIT.remove(); WAIT = null; } }
  function api(u, body, n) {
    n = n || 0;
    return fetch(B + u, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : { cache: 'no-store' })
      .then(function (r) { if (r.status === 502 || r.status === 503 || r.status === 504) throw { retry: 1 }; return r.json().catch(function () { if (!body) throw { retry: 1 }; throw new Error('رد غريب من السيرفر'); }); })
      .then(function (j) { if (n) waitBar(false); return j; }, function (e) {
        var can = (e && e.retry) || (!body && e instanceof TypeError);
        if (can && n < 14) { if (n >= 4) waitBar(true); /* 🤫 ٣ ديس #547: أول ~١٤ ث بصمت */ return new Promise(function (ok) { setTimeout(ok, Math.min(2000 + n * 1000, 9000)); }).then(function () { return api(u, body, n + 1); }); }
        waitBar(false); try { if (typeof ev === 'function') ev('net', (e && e.message) || ('retry-out ' + u)); } catch (x) {}
        throw (e && e.retry) ? new Error('السيرفر ما رد') : e;
      });
  }
  var ON = 'background:#111;color:#fff;border-color:#111';
  var OFF = 'opacity:.35;text-decoration:line-through';
  function bar(label, next, onNext, onBack) {
    var b = h('div', { class: 'bar' }, [onBack ? h('button', { class: 'l', text: '→ رجوع', on: { click: onBack } }) : null, h('span', { text: label })]);
    var n = h('button', { text: next, on: { click: function () { if (onNext) onNext(); } } }); if (!onNext) n.disabled = true; b.appendChild(n);
    document.body.appendChild(b); return n;
  }

  // ============ العميل ============
  var S = { data: null, sec: 0, picks: [], name: '', phone: '', loc: null, district: '', when: { day: '', slot: '', note: '' } };
  function key(id, size) { return id + '|' + size; }
  function has(id, size) { return S.picks.some(function (p) { return key(p.id, p.size) === key(id, size); }); }
  function toggle(it, size) {
    var k = key(it.id, size); if (!has(it.id, size)) ev('pick');
    if (has(it.id, size)) S.picks = S.picks.filter(function (p) { return key(p.id, p.size) !== k; });
    else S.picks.push({ id: it.id, size: size, name: it.name, image: it.image, price: Number((it.prices && it.prices[size]) || it.price) || 0 });
  }
  // 📣 ٢٤ نوف (Addax): صفحة الإعلان — بنر + عنوان + صفوف تتسحب (هوديات ٩٩ · ١٢٩ · الكولكشن · الباقي · بنطلونات)
  var AD = /[?&]src=ad\b/.test(location.search) || T === 'ad';
  // ٢٦ نوف (Addax «نفذ»): رابط الواتساب /mr/<رمز> بنفس شكل صفحة الإعلان — LAY للشكل، AD يبقى للتتبع والبكسل
  var LAY = AD || MODE === 'mr';
  // 📊 ٢٤ نوف (Addax «نفذ»): عداد الخطوات — رقم عشوائي بالجهاز (بلا جوال) ⇒ /mr-ev
  var VID = (function () { try { var v = localStorage.getItem('adx_mr_vid'); if (!v) { v = Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4); localStorage.setItem('adx_mr_vid', v); } return v; } catch (e) { return Math.random().toString(36).slice(2, 14); } })();
  var EVS = {};
  function ev(e, x) { if (!AD || (EVS[e] && !/err|net/.test(e))) return; EVS[e] = 1; try { var src = (UTM && (UTM.click || UTM.source)) || ''; fetch("https://addax-whatsapp-bot.onrender.com/mr-ev", { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ e: e, v: VID, s: String(src).toLowerCase().replace(/[^a-z,]/g, '').slice(0, 12), c: (UTM && UTM.content) || undefined, x: x ? String(x).slice(0, 120) : undefined }) }).catch(function () {}); } catch (er) {} }
  // 📣 ٢٤ نوف (ليث): utm من رابط الإعلان ⇒ ينحفظ بالجهاز (العميل يرجع بعدين) ⇒ ينرسل مع الطلب ⇒ كرت الأونر
  var UTM = (function () { if (!AD) return null; var q = new URLSearchParams(location.search), u = {}, k = 0;
    ['source', 'content', 'campaign', 'medium'].forEach(function (n) { var v = q.get('utm_' + n); if (v) { u[n] = v.slice(0, 60); k++; } });
    var c = []; if (q.get('ttclid')) c.push('tt'); if (q.get('ScCid')) c.push('sc'); if (q.get('fbclid')) c.push('fb'); if (c.length) { u.click = c.join(','); k++; }
    try { if (k) localStorage.setItem('adx_mr_utm', JSON.stringify(u)); else u = JSON.parse(localStorage.getItem('adx_mr_utm') || 'null'); } catch (e) { if (!k) u = null; }
    if (FP) { u = Object.assign({}, u || {}); if (!u.source) u.source = 'fast-page'; } // #1484: يبان بالكرت إنه من صفحة الفوري
    return u; })();
  // 🎯 رموز النقرة نفسها (الشراء بعد بيع المندوب ينسب للإعلان) + كوكيز البكسل وقت الإرسال
  var CLK = (function () { if (!AD) return null; var q = new URLSearchParams(location.search), c = {}, k = 0;
    [['ttclid', 'ttclid'], ['fbclid', 'fbclid'], ['ScCid', 'sccid']].forEach(function (p) { var v = q.get(p[0]); if (v) { c[p[1]] = v.slice(0, 600); k++; } }); if (c.fbclid) c.at = Date.now();
    try { if (k) localStorage.setItem('adx_mr_clk', JSON.stringify(c)); else c = JSON.parse(localStorage.getItem('adx_mr_clk') || '{}') || {}; } catch (e) { if (!k) c = {}; }
    return c; })();
  function clkNow() { if (!CLK) return undefined; var c = {}, ck = function (n) { var m = document.cookie.match(new RegExp('(?:^|; )' + n + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : ''; };
    for (var k in CLK) c[k] = CLK[k]; if (ck('_ttp')) c.ttp = ck('_ttp'); if (ck('_fbp')) c.fbp = ck('_fbp'); return c; }
  // 🔙 ٢٤ نوف (Addax «نفذ»): رجوع الجوال/السحب يقفل نافذة المنتج والسلة ويرجّع من صفحة البيانات للقطع — بدل ما يطلّع العميل من الصفحة
  var VIEW = 'cat', CATY = 0, UIB = 0;
  function stage() { if (document.getElementById('adprod')) return 'prod'; if (document.getElementById('adsheet')) return 'sheet'; return VIEW; }
  function navPush(kind) { if (!LAY) return; try { var s = history.state; if (s && s.mr) { if (s.mr !== kind) history.replaceState({ mr: kind }, ''); } else history.pushState({ mr: kind }, ''); } catch (e) {} }
  function closeTop() {
    var o = document.getElementById('adprod') || document.getElementById('adsheet'); if (o) { o.remove(); return true; }
    if (VIEW === 'form') { VIEW = 'cat'; custCatalog(); window.scrollTo(0, CATY); return true; }
    return false;
  }
  function navBack() { try { if (LAY && history.state && history.state.mr) { UIB = 1; history.back(); return; } } catch (e) {} closeTop(); }
  // 🎥 ٢٤ نوف (Addax «نفذ»): كل ضغطة باسمها ومكانها + آخر مكان قبل ما يطلع ⇒ /mr-tap (تقرير لتطبيق الأونر كل ٣ س — src/mrTaps.js)
  var TQ = [];
  function tap(lab) { if (!AD || !lab) return; TQ.push([stage(), String(lab).slice(0, 40), Date.now()]); if (TQ.length >= 40) tapSend(); }
  function tapSend(end) {
    if (!AD || (!TQ.length && !end)) return; var now = Date.now();
    var b = { v: VID, s: String((UTM && (UTM.click || UTM.source)) || '').toLowerCase().replace(/[^a-z,]/g, '').slice(0, 12), t: TQ.map(function (x) { return [x[0], x[1], now - x[2]]; }) }; TQ = [];
    if (end) b.end = end;
    var body = JSON.stringify(b);
    try { if (navigator.sendBeacon && navigator.sendBeacon("https://addax-whatsapp-bot.onrender.com/mr-tap", body)) return; } catch (e) {}
    try { fetch("https://addax-whatsapp-bot.onrender.com/mr-tap", { method: 'POST', keepalive: true, body: body }).catch(function () {}); } catch (e) {}
  }
  function tapLabel(t) {
    if (!t || !t.closest) return '';
    var pn = function (x) { var c = x.closest('.card'); var n = c && c.querySelector('.n'); return n ? n.textContent : ''; };
    var el = t.closest('button,a,input,select,textarea,img,.n,.card,#adprod,#adsheet');
    if (!el) { var tx0 = (t.textContent || '').replace(/\s+/g, ' ').trim(); return '⚪ ' + (tx0 && tx0.length < 40 ? tx0 : 'مكان فاضي'); }
    if (el.id === 'adprod' || el.id === 'adsheet') return el === t ? 'برا النافذة (قفلها)' : '⚪ ' + ((t.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 25) || 'فراغ بالنافذة');
    if (el.tagName === 'IMG') { if (el.closest('#adprod')) return 'صورة بنافذة المنتج'; var n = pn(el); return n ? 'صورة منتج: ' + n : '⚪ صورة'; }
    if (el.classList.contains('n')) return 'اسم منتج: ' + el.textContent;
    if (el.classList.contains('card')) return '⚪ ' + (t.classList.contains('p') ? 'السعر' : 'الكرت') + ': ' + pn(el);
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return 'خانة: ' + (el.placeholder || el.name || el.type || '');
    var tx = (el.getAttribute('aria-label') || el.textContent || '').replace(/\(\d+\)/g, '').replace(/\d+\s*ر\.س/g, '').replace(/\s+/g, ' ').trim();
    if (el.parentNode && el.parentNode.classList && el.parentNode.classList.contains('sz')) tx = 'مقاس ' + tx;
    if (el.id === 'adwa' || /wa\.me/.test(el.href || '')) tx = 'واتساب تواصل معنا';
    if (el.id === 'adcart') tx = '🛒 زر السلة';
    return tx.slice(0, 35) || el.tagName.toLowerCase();
  }
  if (AD) {
    document.addEventListener('click', function (e) { try { tap(tapLabel(e.target)); } catch (x) {} }, true);
    setInterval(function () { tapSend(); }, 15000);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState !== 'hidden') return;
      var p = document.querySelector('#adprod [data-pn]'); var de = document.documentElement;
      tapSend({ st: stage(), p: p ? p.getAttribute('data-pn') : '', y: Math.round((window.scrollY + window.innerHeight) * 100 / Math.max(1, de.scrollHeight)) });
    });
    window.addEventListener('popstate', function () { if (!UIB) tap('↩️ رجوع الجوال'); UIB = 0; closeTop(); });
  } else if (LAY) window.addEventListener('popstate', function () { UIB = 0; closeTop(); });
  // ⚡ ٢٦ نوف (Addax «نفذ»): صور الكروت 400 بدل 770 (الكرت بالجوال قرابة 170) — صفحة المنتج تبقى 770
  function thumb(u) { return String(u || '').replace('/img/fit=scale-down,width=770,height=770/', '/img/fit=scale-down,width=400,height=400,format=auto/'); }
  function adRows() {
    var secs = S.data.sections, by = function (id) { return secs.filter(function (s) { return String(s.id) === id; })[0]; };
    var items = function (s) { var o = []; (s ? s.groups : []).forEach(function (g) { o = o.concat(g.items); }); return o; };
    var col = {}; items(by('1770263')).forEach(function (it) { col[it.id] = 1; });
    var hood = items(by('1779213')), r = [
      // ٢٤ نوف (Addax): الترتيب كولكشن 2027 ⇒ ١٧٩ ⇒ ١٢٩ ⇒ ٩٩ ⇒ الأطفال ⇒ البنطلونات
      { t: 'كولكشن 2027', l: hood.filter(function (it) { return col[it.id] && it.price !== 99 && it.price !== 129; }) },
      { t: 'هوديات 179 ر.س', l: hood.filter(function (it) { return !col[it.id] && it.price !== 99 && it.price !== 129; }) },
      { t: 'هوديات 129 ر.س', l: hood.filter(function (it) { return it.price === 129; }) },
      { t: 'هوديات 99 ر.س', l: hood.filter(function (it) { return it.price === 99; }) }
    ];
    // ٢٤ نوف (Addax بالصور): هذي القطع أول صفوفها
    var FIRST = ['سلاش', 'نقاء', 'الشطرنج', 'فارسيتي', 'القطر', 'الغابة', 'الدرب'];
    var rank = function (it) { for (var i = 0; i < FIRST.length; i++) if (it.name.indexOf(FIRST[i]) >= 0) return i; return 99; };
    r.forEach(function (x) { x.l = x.l.map(function (it, i) { return [it, i]; }).sort(function (p, q) { return (rank(p[0]) - rank(q[0])) || (p[1] - q[1]); }).map(function (p) { return p[0]; }); });
    // ٢٤ نوف (Addax): الأطفال تحت المنتجات — قطعة ثانية للسلة
    r.push({ t: 'تبي قطعة ثانية؟ ضيف من الأطفال 👶', l: items(by('1770607')) });
    r.push({ t: 'بنطلونات', l: items(by('1407931')) });
    if (FAST && WHF) r.forEach(function (x) { x.l = x.l.map(fastIt).filter(Boolean); }); // ⚡ #1023
    return r.filter(function (x) { return x.l.length; });
  }
  // ٢٥ نوف (Addax «نفذ» عن طلب ليث): بدل شريط «التالي» ⇒ زر أسود ثابت يسار «حجز الموعد» يرسل من نفس الصفحة (العميل ما يطلع)
  function adBar() {
    var b = document.querySelector('.bar'); if (b) b.remove();
    var k = document.getElementById('adbook');
    if (!k) { k = h('button', { id: 'adbook', style: 'position:fixed;left:12px;bottom:16px;z-index:8;background:#111;color:#fff;border:0;border-radius:30px;padding:11px 18px;font:inherit;font-weight:800;font-size:15px;box-shadow:0 4px 14px rgba(0,0,0,.3)', on: { click: adBook } }); document.body.appendChild(k); }
    k.style.display = S.picks.length ? '' : 'none'; k.disabled = false; k.textContent = (FP ? fpTx('button') : FAST ? '⚡ اطلب الحين' : AD15 ? '📅 اطلب الزيارة' : '📅 حجز الموعد') + (S.picks.length ? ' (' + S.picks.length + ')' : '');
    adCart(); if (FP && FCPAINT) FCPAINT(); if (FP) fpDock();
  }
  // #1512: الزر الثابت كان يغطي الكود والمجموع ⇒ أول ما يوصل العميل للنموذج يصير زر عادي تحت المجموع
  var DOCK = null;
  function fpDock() {
    var k = document.getElementById('adbook'), sl = document.getElementById('fpslot'); if (!k || !sl) return;
    var go = function () { var tp = document.getElementById('adtop'); if (!tp || !sl.isConnected) return; var inn = tp.getBoundingClientRect().top < window.innerHeight - 90; if (inn === (k.parentNode === sl)) return; if (inn) { sl.appendChild(k); k.style.cssText = 'display:' + (S.picks.length ? 'block' : 'none') + ';width:100%;margin:12px 0 0;background:#111;color:#fff;border:0;border-radius:12px;padding:15px;font:inherit;font-weight:800;font-size:17px'; } else { document.body.appendChild(k); k.style.cssText = k.getAttribute('data-fix'); k.style.display = S.picks.length ? '' : 'none'; } };
    if (!k.getAttribute('data-fix')) k.setAttribute('data-fix', k.style.cssText);
    if (DOCK) window.removeEventListener('scroll', DOCK); DOCK = go; window.addEventListener('scroll', go, { passive: true }); go();
  }
  // 🏠 ٢٩ نوف (Addax «نفّذ الأربع»): سطر فوق الخانات · سعر المقاس بالكرت والنافذة · «اطلب الزيارة» · تنبيه برا الرياض ورابط الموقع
  // /mr/ad بس: العلامة #ad15 يحطها السيرفر (MR_AD15=0 يطفيها) — رابط العميل والمستودع والمندوب ما تجيهم
  //<ad15>
  function pxOf(it, s) { return Number((it.prices && it.prices[s]) || it.price) || 0; } // نفس حساب السلة (toggle)
  function ltr(x) { return '\u2066' + x + '\u2069'; } // الأرقام ما تنقلب بالعربي
  // المختار أول ⇐ ما اختار: اللي بالسلة ⇐ ولا شي: كل المقاسات («129–179» لو تختلف)
  function pxText(it, sizes, sel, cart) {
    var l = sel.length ? sel : cart, p = (l.length ? l : sizes).map(function (s) { return pxOf(it, s); });
    var lo = Math.min.apply(null, p), hi = Math.max.apply(null, p);
    if (lo === hi) return lo + ' ر.س';
    if (l.length) return l.map(function (s) { return ltr(s + ': ' + pxOf(it, s)); }).join(' · ') + ' ر.س';
    return ltr(lo + '–' + hi) + ' ر.س';
  }
  function cityNorm(v) { return String(v || '').toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^\u0621-\u064Aa-z]+/g, ' ').trim(); }
  // مطابقة كاملة للخانة ⇒ «طريق مكة» و«حي المدينة» ما يطلع لها شي · أي اسم هو حي بالرياض (RYD) ما ينحسب مدينة
  var CITIES = ['جدة', 'مكة', 'مكة المكرمة', 'المدينة', 'المدينة المنورة', 'الدمام', 'الخبر', 'الظهران', 'الطائف', 'أبها', 'تبوك', 'خميس مشيط', 'بريدة', 'القصيم', 'عنيزة', 'حائل', 'جازان', 'جيزان', 'نجران', 'الباحة', 'سكاكا', 'الجوف', 'عرعر', 'الجبيل', 'ينبع', 'الأحساء', 'الاحسا', 'الهفوف', 'القطيف', 'حفر الباطن', 'رابغ', 'القنفذة', 'بيشة', 'محايل عسير', 'القريات', 'رفحاء', 'jeddah', 'makkah', 'mecca', 'madinah', 'medina', 'dammam', 'khobar', 'taif', 'abha', 'tabuk'].map(cityNorm);
  function outCity(v) { var n = cityNorm(v); return CITIES.indexOf(n) >= 0 && RYD.map(cityNorm).indexOf(n) < 0; }
  function siteUrl(u) {
    var b = 'https://addaxsa.com/', s = u && u.source;
    if (!s) return b;
    if (s.toLowerCase() === 'google') return b + '?utm_source=google&utm_medium=gbp&utm_campaign=mr_to_site';
    return b + '?utm_source=' + encodeURIComponent(s) + (u.medium ? '&utm_medium=' + encodeURIComponent(u.medium) : '');
  }
  //</ad15>
  var AD15 = AD && !!document.getElementById('ad15');
  // ⚡ ١٥ ديس (أحمد #1023، Addax «نفذ»): زر «توصيل فوري» فوق — يعرض القطع الجاهزة بمستودعنا بس (/mr-fast) · رابط دفع + توصيل 50 · العادي = الزيارة (مجانية من 179)
  var FAST = 0, WHF = null, FASTFEE = 50, LASTF = null, FREEFROM = 250; // 🚚 #1519 (Addax ٣١ ديس «رسوم توصيل نفسها يلي في زد»): ٢٠، ومن 250 تنشال، لكل المصادر = visitFee بونيس
  var FPX = 0, FCP = null; // #1488: سعر الصفحة الموحّد من السيرفر · الكود المطبّق {code, disc, total, k}
  var FST = null, FSTT = 0;
  var FMIN = FP ? Number(FC.min) || 1 : 1; // #1484: المقاس يختفي إذا بقى أقل من FMIN
  function fpLoad() { return fetch('https://addax-whatsapp-bot.onrender.com/mr-fast', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) { if (!d || !d.ok || !d.s) throw new Error('mr-fast'); if (FP) fpState(d); WHF = d.s; FASTFEE = Number(d.fee) || 50; FPX = Number(d.price) || 0; BOXP = Number(d.box) || 0; FAST = 1; if (FPX) S.picks.forEach(function (p) { if (p.price <= FPX) p.price = FPX; }); var n = S.picks.length; S.picks = S.picks.filter(function (p) { var w = WHF[p.id]; return w && w[p.size || ''] >= FMIN; }); return n - S.picks.length; }); }
  // #1512: الحالة من ونيس (stop · open · flip). واقف ⇒ النص اللي آخره _off لو موجود. ونيس ما قال الحالة ⇒ ما نوعد بوقت
  function fpState(d) { FST = d; clearTimeout(FSTT); var ms = (d.flip || 0) - Date.now(); if (d.flip) FSTT = setTimeout(fpFlip, Math.max(5e3, Math.min(ms + 1500, 6 * 3600e3))); }
  function fpFlip() { fetch('https://addax-whatsapp-bot.onrender.com/mr-fast', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) { if (d && d.ok) { fpState(d); fpPaint(); } }).catch(function () { clearTimeout(FSTT); FSTT = setTimeout(fpFlip, 30e3); }); }
  function fpWhen() { return FST && typeof FST.stop === 'boolean' ? fpTx('when') : ''; }
  var fpPaint = function () { var w = document.getElementById('fpwhen'), a = document.getElementById('adfee'), s = document.getElementById('fpsub'); if (w) { w.textContent = fpWhen() ? '🕛 ' + fpWhen() : ''; } if (a && fpWhen()) a.textContent = '⚡ ' + fpWhen(); if (s) s.textContent = fpTx('sub'); };
  if (FP) document.addEventListener('visibilitychange', function () { if (!document.hidden && FST && FST.flip && Date.now() > FST.flip) fpFlip(); });
  function fpTx(k, o) { if (FST && FST.stop && FC[k + '_off']) k += '_off'; o = Object.assign({ open: FST && FST.open }, o); return String(FC[k] || '').replace(/\{(\w+)\}/g, function (_, x) { return o && o[x] != null ? o[x] : ''; }); }
  function fpItems() { var sk = FC.skip ? new RegExp(FC.skip) : null, seen = {}, o = []; S.data.sections.forEach(function (s) { if (String(s.id) !== String(FC.section)) return; s.groups.forEach(function (g) { g.items.forEach(function (it) { if (seen[it.id] || (sk && sk.test(it.name))) return; seen[it.id] = 1; var f = fastIt(it); if (f) f = Object.assign({}, f, { name: (FC.names && FC.names[it.id]) || String(f.name).replace(/([\u0600-\u06ff])[\s_\-–]+[A-Za-z][A-Za-z \-–]{2,}$/, '$1') }); /* #1512 أسماء العرض بـfast.json، والذيل الإنجليزي بعد العربي ينشال */ if (f) o.push(FPX && f.price <= FPX ? Object.assign({}, f, { price: FPX, prices: null }) : f); }); }); }); return o; }
  // 🎟 #1488: كود الخصم مثل سلة زد. السيرفر يحسب (الخصم من القطع بس)، وتغيّرت القطع ⇒ يتشيّك من جديد لحاله
  function fcKey() { return S.picks.map(function (p) { return p.id + '|' + p.size; }).sort().join() + '|b' + gfBox(); }
  function fcOk() { return FCP && FCP.k === fcKey() ? FCP : null; }
  function fcApply(code, cb) {
    var k = fcKey();
    fetch('https://addax-whatsapp-bot.onrender.com/mr-fast/code', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: code, box: gfBox() || undefined, items: S.picks.map(function (p) { return { id: p.id, size: p.size }; }) }) })
      .then(function (r) { return r.json(); }).then(function (d) { FCP = d && d.ok ? { code: d.code, disc: d.disc, total: d.total, k: k, skipped: d.skipped } : null; cb(d && d.ok ? '' : d && d.limited ? fpTx('code_wait') : (d && d.error) || fpTx('code_err')); }).catch(function () { FCP = null; cb(fpTx('code_err')); });
  }
  function fcBox() {
    var inp = h('input', { id: 'fcin', type: 'text', placeholder: fpTx('code_ph'), value: S.fcode || '', autocomplete: 'off', style: 'flex:1;min-width:0;box-sizing:border-box;direction:rtl;text-align:right;font:inherit;font-size:16px;padding:12px 14px;border:1.5px solid #bbb;border-radius:12px;background:#fff;color:#111' });
    var btn = h('button', { id: 'fcbtn', type: 'button', text: fpTx('code_btn'), style: 'border:0;border-radius:12px;background:#111;color:#fff;font:inherit;font-weight:800;padding:0 20px;min-height:48px' });
    var msg = h('div', { id: 'fcmsg', role: 'status', style: 'font-size:14px;font-weight:700;line-height:1.7' }), sum = h('div', { id: 'fcsum' });
    var row = function (a, b, s) { return h('div', { style: 'display:flex;justify-content:space-between;padding:3px 0;' + (s || '') }, [h('span', { text: a }), h('span', { text: b })]); };
    var paint = function (er) {
      var c = fcOk(), t = S.picks.reduce(function (a, p) { return a + (p.price || 0); }, 0), bt = gfBox() * BOXP; sum.innerHTML = '';
      msg.textContent = er || (c && c.skipped && c.skipped.length ? fpTx('code_part') : ''); msg.style.color = er ? '#c62828' : '#555'; btn.disabled = false; inp.disabled = !!c; btn.textContent = fpTx(c ? 'code_rm' : 'code_btn');
      if (!S.picks.length) return;
      sum.appendChild(row(fpTx('sum_items'), t + ' ر.س')); if (bt) sum.appendChild(row(fpTx('sum_box', { n: gfBox() }), bt + ' ر.س')); if (c) sum.appendChild(row(fpTx('sum_code', { code: c.code }), '- ' + c.disc + ' ر.س', 'color:#1b7a34;font-weight:700')); sum.appendChild(row(fpTx('sum_fee'), FASTFEE + ' ر.س')); sum.appendChild(row(fpTx('sum_total'), (c ? c.total : t + bt + FASTFEE) + ' ر.س', 'font-weight:800;font-size:17px;border-top:1px solid #ddd;margin-top:4px;padding-top:7px'));
    };
    var go = function () { if (!S.picks.length) return paint(fpTx('code_pick')); if (!String(S.fcode || '').trim()) return paint(fpTx('code_empty')); btn.disabled = true; btn.textContent = '…'; fcApply(S.fcode, paint); };
    inp.addEventListener('input', function () { S.fcode = inp.value; msg.textContent = ''; });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    btn.addEventListener('click', function () { if (fcOk()) { FCP = null; S.fcode = ''; inp.value = ''; return paint(); } go(); });
    FCPAINT = function () { if (FCP && FCP.k !== fcKey()) { if (S.picks.length) { btn.disabled = true; fcApply(FCP.code, paint); } else { FCP = null; paint(); } } else paint(); };
    paint(); return h('div', { id: 'fcbox', style: 'margin:4px 0 12px' }, [h('div', { style: 'display:flex;gap:8px;margin:0 0 6px' }, [inp, btn]), msg, sum]);
  }
  var FCPAINT = null;
  // 🎁 #1509: زر «هدية أو كرت» ⇒ نافذة gift.js. سعر البوكس من السيرفر (/mr-fast box)، والسيرفر القديم ما يرسله ⇒ الزر ما يطلع
  var BOXP = 0;
  function gfBox() { return FP && BOXP && S.gift ? (S.gift.box || 0) : 0; }
  function gfBtn() {
    var g = S.gift, ti = g ? [g.card ? fpTx('gift_has_card') : '', g.box ? fpTx('gift_has_box', { n: g.box }) : ''].filter(Boolean).join(' · ') : fpTx('gift_btn');
    var b = h('button', { id: 'gfbtn', type: 'button', style: 'display:block;width:100%;box-sizing:border-box;margin:4px 0 12px;padding:12px;border:1.5px ' + (g ? 'solid #1b7a34' : 'dashed #111') + ';border-radius:12px;background:#fff;color:#111;font:inherit;text-align:center;line-height:1.6' }, [h('b', { text: '🎁 ' + ti, style: 'display:block;font-size:16px' }), h('span', { text: g ? fpTx('gift_edit') : fpTx('gift_sub', { price: BOXP }), style: 'font-size:13px;font-weight:400;color:#555' })]);
    b.addEventListener('click', function () {
      var go = function () { window.ADXGIFT.open(S.gift, { tx: fpTx, price: BOXP, save: function (d) { S.gift = d; var o = document.getElementById('gfbtn'); if (o) o.replaceWith(gfBtn()); if (FCPAINT) FCPAINT(); } }); };
      tap('🎁 هدية أو كرت'); if (window.ADXGIFT) return go(); var s = document.createElement('script'); s.src = '/gift.js'; s.onload = go; document.head.appendChild(s);
    });
    return b;
  }
  function fastIt(it) { var w = WHF && WHF[it.id]; if (!w) return null; if (!it.sizes.length) return w[''] >= FMIN ? it : null; var sz = it.sizes.filter(function (x) { return w[x] >= FMIN; }); return sz.length ? Object.assign({}, it, { sizes: sz }) : null; }
  // 🏬 ٣١ ديس (عبدالله): /data صار الموجود بالمستودع بس للحجز العادي · زر الفوري ياخذ الكتالوج كامل (?wh=0) ويفلتر من /mr-fast مثل قبل
  var FULL = null, NORM = null;
  function fastGo(on) {
    if (!on) { if (NORM) { S.data = Object.assign({}, S.data, { sections: NORM }); NORM = null; } FAST = 0; tap('⚡ رجوع لكل القطع'); custCatalog(); window.scrollTo(0, 0); return; }
    tap('⚡ توصيل فوري');
    var go = function () { FAST = 1; if (FULL) { NORM = S.data.sections; S.data = Object.assign({}, S.data, { sections: FULL }); } S.picks = S.picks.filter(function (p) { var w = WHF[p.id]; return w && w[p.size || ''] > 0; }); custCatalog(); window.scrollTo(0, 0); };
    if (WHF) return go();
    var b = document.getElementById('adfast'); if (b) { b.disabled = true; b.textContent = 'لحظة…'; }
    fetch('https://addax-whatsapp-bot.onrender.com/mr-fast', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) { if (!d || !d.ok || !d.s) throw 0; WHF = d.s; FASTFEE = Number(d.fee) || 50; return fetch(B + '/data?wh=0', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (f) { if (f && (f.sections || []).length) FULL = f.sections; }).catch(function () {}).then(go); })
      .catch(function () { if (b) { b.disabled = false; b.textContent = '⚡ توصيل فوري — ما فتح، جرّب مرة ثانية'; } });
  }
  function fastBtn() {
    return h('button', { id: 'adfast', text: FAST ? '→ رجوع لكل القطع' : '⚡ توصيل فوري — القطع الجاهزة عندنا الحين', style: 'display:block;width:100%;margin:6px 0 10px;padding:13px;border-radius:12px;border:2px solid #111;background:' + (FAST ? '#fff' : '#ffd400') + ';color:#111;font:inherit;font-weight:800;font-size:16px', on: { click: function () { fastGo(!FAST); } } });
  }
  var FEE15 = AD15 ? Number(document.getElementById('ad15').getAttribute('data-fee')) || 0 : 0; // رسوم الزيارة من السيرفر (Addax ٢٩ نوف: «خليه زياره تظهر 20 وفقط في الرياض»)
  function siteLink() { return h('a', { href: siteUrl(UTM), target: '_blank', rel: 'noopener', text: 'تسوّق من الموقع', style: 'color:#111;font-weight:800;text-decoration:underline;white-space:nowrap' }); }
  // أحياء الرياض للاقتراح بس — العميل يقدر يكتب أي حي
  var RYD = ['الملقا', 'النرجس', 'الياسمين', 'الصحافة', 'العارض', 'القيروان', 'حطين', 'العقيق', 'الوادي', 'الغدير', 'النخيل', 'الربيع', 'الندى', 'المروج', 'المرسلات', 'الملك فهد', 'التعاون', 'الازدهار', 'الواحة', 'المصيف', 'الورود', 'الرحمانية', 'السليمانية', 'العليا', 'المعذر', 'الرائد', 'النزهة', 'الفلاح', 'الندوة', 'المونسية', 'قرطبة', 'اليرموك', 'غرناطة', 'الحمراء', 'الروضة', 'القدس', 'النهضة', 'الريان', 'الخليج', 'الشهداء', 'النسيم', 'الرمال', 'المعيزيلة', 'السلي', 'الجزيرة', 'الروابي', 'السلام', 'الفيحاء', 'النظيم', 'الخالدية', 'المنار', 'الربوة', 'الملز', 'جرير', 'الوزارات', 'البديعة', 'الشفا', 'بدر', 'العزيزية', 'الدار البيضاء', 'المنصورية', 'الحزم', 'عكاظ', 'نمار', 'ظهرة لبن', 'عرقة', 'السويدي', 'السويدي الغربي', 'العريجاء', 'العريجاء الغربية', 'العريجاء الوسطى', 'الدريهمية', 'شبرا', 'طويق', 'لبن', 'المهدية', 'الخزامى', 'الرفيعة', 'العوالي', 'ظهرة نمار', 'ديراب', 'الزهرة', 'الشميسي', 'المربع', 'الفوطة', 'منفوحة', 'الدرعية', 'الجنادرية', 'اشبيلية', 'النفل', 'المغرزات', 'المصانع', 'الحائر', 'بنبان', 'الخير', 'القادسية', 'السعادة', 'الفاروق', 'المشاعل', 'طيبة', 'الملك عبدالله', 'الملك عبدالعزيز', 'الملك سلمان', 'الفيصلية', 'الوشام', 'أم الحمام', 'صلاح الدين', 'المحمدية', 'الرحمانية', 'الصفا', 'الجرادية', 'عتيقة', 'غبيرة', 'الدفاع', 'المنصورة', 'اليمامة', 'العمل', 'الدوبية', 'الخالدية', 'هجرة وادي لبن', 'المهدية'].filter(function (x, i, a) { return a.indexOf(x) === i; });
  // ٢٥ نوف (Addax): أول شي بالصفحة ٣ مربعات — الكلمة داخل المربع وتختفي أول ما يكتب
  function adTopForm() {
    var IN = 'display:block;width:100%;box-sizing:border-box;direction:rtl;text-align:right;font:inherit;font-size:16px;padding:13px 14px;margin:0 0 8px;border:1.5px solid #bbb;border-radius:12px;background:#fff;color:#111';
    var f = function (o) { o.style = IN; return h('input', o); };
    var nm = f({ id: 'adnm', type: 'text', placeholder: 'اسمك', value: S.name, autocomplete: 'name' });
    var ph = f({ id: 'adph', type: 'tel', inputmode: 'numeric', placeholder: 'جوالك', value: S.phone, autocomplete: 'tel' });
    var ds = f({ id: 'adds', type: 'text', placeholder: 'الحي', value: S.district, list: 'adryd', autocomplete: 'off' });
    var dl = h('datalist', { id: 'adryd' }); RYD.forEach(function (x) { dl.appendChild(h('option', { value: x })); });
    var tr = function (e, k) { e.addEventListener('input', function () { S[k] = e.value; e.style.borderColor = '#bbb'; var er = document.getElementById('aderr'); if (er) er.textContent = ''; }); e.addEventListener('focus', function () { ev('form'); }); };
    // تنبيه برا الرياض — كلام بس، ما يمنع الإرسال
    var out = AD15 ? h('div', { id: 'ad15o', style: 'display:none;background:#fff8e1;border:1px solid #ffe082;border-radius:10px;padding:9px 12px;margin:0 0 8px;font-size:14px;line-height:1.7' }, [FP ? fpTx('out') : 'المتجر المتنقل بالرياض بس، ونشحن لك من الموقع — ', siteLink()]) : null;
    var chk = function () { if (out) out.style.display = outCity(ds.value) ? 'block' : 'none'; };
    ds.addEventListener('input', chk); ds.addEventListener('change', chk); chk();
    tr(nm, 'name'); tr(ph, 'phone'); tr(ds, 'district');
    app.appendChild(h('div', { id: 'adtop', style: 'margin:0 0 12px' }, [h('h3', { id: 'adstep', text: FP ? fpTx('form') : 'آخر خطوة: وين نجيك؟ 🚐', style: 'text-align:center;margin:18px 0 10px' }), (FAST || FEE15) ? h('div', { id: 'adfee', style: 'text-align:center;font-weight:700;margin:0 0 10px', text: FP && fpWhen() ? '⚡ ' + fpWhen() : FAST ? '⚡ التوصيل الفوري ' + FASTFEE + ' ر.س' : '🚐 نجيك لين بابك. التوصيل ' + FEE15 + ' ر.س، ومن ' + FREEFROM + ' ر.س ما عليك توصيل' }) : null, nm, ph, ds, dl, out, FP ? fpLoc(f, tr) : null, FP && BOXP ? gfBtn() : null, FP && FC.code_on ? fcBox() : null, h('div', { id: 'aderr', style: 'color:#c62828;font-weight:700' }), FP ? h('div', { id: 'fpslot' }) : null, AD15 && !FP ? h('div', { id: 'ad15s', style: 'font-size:13px;color:#555;text-align:center' }, ['تبي تشتري من موقعنا على طول؟ ', siteLink()]) : null]));
  }
  // #1512: الشارع أو الموقع، الاثنين اختياري والحي يكفي
  function fpLoc(f, tr) {
    var st = f({ id: 'adst', type: 'text', placeholder: fpTx('street_ph'), value: S.street || '', maxlength: '100', autocomplete: 'street-address' }); tr(st, 'street');
    var b = h('button', { id: 'adloc', type: 'button', text: fpTx(S.loc ? 'loc_ok' : 'loc_btn'), style: 'display:block;width:100%;box-sizing:border-box;margin:0 0 12px;padding:12px;border:1.5px solid ' + (S.loc ? '#1b7a34' : '#bbb') + ';border-radius:12px;background:#fff;color:#111;font:inherit;font-size:15px;font-weight:700' });
    b.addEventListener('click', function () {
      tap('📍 موقعي'); var no = function () { b.disabled = false; b.textContent = fpTx('loc_no'); st.focus(); }; if (!navigator.geolocation) return no(); b.disabled = true; b.textContent = fpTx('loc_wait');
      navigator.geolocation.getCurrentPosition(function (p) { S.loc = { lat: p.coords.latitude, lng: p.coords.longitude }; b.disabled = false; b.textContent = fpTx('loc_ok'); b.style.borderColor = '#1b7a34'; }, no, { enableHighAccuracy: true, timeout: 15000 });
    });
    return h('div', null, [st, b]);
  }
  function adPhone(v) {
    var d = String(v || '').replace(/[٠-٩]/g, function (c) { return String(c.charCodeAt(0) - 1632); }).replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 1776); }).replace(/[^0-9]/g, '');
    if (/^9665[0-9]{8}$/.test(d)) d = '0' + d.slice(3); else if (/^5[0-9]{8}$/.test(d)) d = '0' + d;
    return /^05[0-9]{8}$/.test(d) ? d : '';
  }
  // الضغط ⇒ أول مربع ناقص يتلوّن وتطلع له الصفحة (بلا رسالة منبثقة) · ما فيه قطع ⇒ ينزل لأول صف
  function adBook() {
    var er = document.getElementById('aderr'), say = function (t) { if (er) er.textContent = t; };
    var bad = function (id, t) { var e = document.getElementById(id); tap('⚠ حجز: ' + t); say(t); if (e) { e.style.borderColor = '#c62828'; e.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(function () { try { e.focus({ preventScroll: true }); } catch (x) {} }, 350); } };
    if (VIEW !== 'cat' || !document.getElementById('adtop')) { var sh = document.getElementById('adsheet'), pd = document.getElementById('adprod'); if (sh) sh.remove(); if (pd) pd.remove(); custCatalog(); er = document.getElementById('aderr'); }
    if (String(S.name).trim().length < 2) return bad('adnm', 'اكتب اسمك');
    var p = adPhone(S.phone); if (!p) return bad('adph', 'اكتب جوالك 05xxxxxxxx');
    if (!S.loc && String(S.district).trim().length < 2) return bad('adds', 'اكتب اسم الحي');
    if (FP && outCity(S.district)) return bad('adds', fpTx('out').replace(/[\s—]+$/, ''));
    if (!S.picks.length) { tap('⚠ حجز: بلا قطع'); var ot = document.getElementById('adtoast'); if (ot) ot.remove(); var tt = h('div', { id: 'adtoast', text: 'اختر قطعة ومقاسها واضغط «أضف للسلة» 🤍', style: 'position:fixed;left:12px;right:12px;bottom:74px;z-index:9;background:#c62828;color:#fff;font-weight:800;text-align:center;padding:11px;border-radius:12px' }); document.body.appendChild(tt); setTimeout(function () { tt.remove(); }, 3500); var t = document.getElementById('adrows'); if (t) t.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    var cq = FP && FCP ? fcOk() : null; if (FP && FCP && !cq) return say(fpTx('code_wait2')); if (FP && FC.code_on && !cq && String(S.fcode || '').trim()) return bad('fcin', fpTx('code_apply'));
    var k = document.getElementById('adbook'); if (k) { k.disabled = true; k.textContent = 'يرسل…'; }
    ev('send'); say('');
    api('', { name: S.name, phone: p, loc: S.loc || undefined, district: S.district, street: FP && S.street ? S.street : undefined, utm: UTM || undefined, clk: clkNow(), fast: FAST ? 1 : undefined, page: FP ? 'fast' : undefined, code: cq ? cq.code : undefined, total: cq ? cq.total : gfBox() ? S.picks.reduce(function (a, p) { return a + (p.price || 0); }, 0) + gfBox() * BOXP + FASTFEE : undefined, gift: FP && BOXP && S.gift ? S.gift : undefined, items: S.picks.map(function (x) { return { id: x.id, size: x.size }; }) })
      .then(function (r) {
        if (!r.ok) { ev('err', r.error); adBar(); say(r.error || 'ما انرسل — جرب مرة ثانية'); if (FP) fpLoad().then(function () { custCatalog(); var e3 = document.getElementById('aderr'); if (e3) { e3.textContent = r.error || ''; e3.scrollIntoView({ block: 'center' }); } }).catch(function () {});  var tp = document.getElementById('adtop'); if (tp) tp.scrollIntoView({ block: 'center' }); return; }
        ev('ok'); if (AD && window.adxLead) { try { window.adxLead(r.id); } catch (e) {} }
        ['adbook', 'adwa'].forEach(function (i) { var e = document.getElementById(i); if (e) e.remove(); }); VIEW = 'done'; LASTF = r.fast ? r : null; custDone(); window.scrollTo(0, 0);
      })
      .catch(function (er2) { ev('net', er2 && er2.message); adBar(); say('النت ضعيف — جرب مرة ثانية'); });
  }
  // ٢٤ نوف (Addax): أيقونة سلة فوق يسار بالهيدر بعدد القطع ⇒ تفتح «منتجاتك» يشوف وش حط ويشيل
  function adCart() {
    var hd = document.querySelector('header'); if (!hd) return;
    if (!hd.dataset.ad) { hd.dataset.ad = '1'; hd.textContent = FP ? fpTx('header') : 'لا تشتري من كلامنا.. اشتري اللي تشوفه'; if (FP && !EMB && FC.logo) hd.insertBefore(h('a', { id: 'fplogo', href: 'https://addaxsa.com/', style: 'display:block;margin:0 0 4px' }, [h('img', { src: FC.logo, alt: 'ADDAX', style: 'height:34px;width:auto;display:block;filter:brightness(0) invert(1)' })]), hd.firstChild); hd.style.fontSize = '15px'; hd.style.paddingLeft = '76px'; document.title = FP ? fpTx('title') : 'لا تشتري من كلامنا.. اشتري اللي تشوفه — ADDAX'; } // ٢٤ نوف Addax: بدل «المتجر المتنقل»
    var c = document.getElementById('adcart');
    if (!c) { c = h('button', { id: 'adcart', style: 'position:absolute;left:10px;top:50%;transform:translateY(-50%);background:#fff;color:#111;border:0;border-radius:20px;padding:6px 12px;font:inherit;font-weight:800;font-size:15px', on: { click: adSheet } }); hd.appendChild(c); }
    c.textContent = '🛒 ' + S.picks.length;
  }
  function adSheet() {
    var old = document.getElementById('adsheet'); if (old) old.remove();
    var tot = S.picks.reduce(function (a, p) { return a + (p.price || 0); }, 0);
    var box = h('div', { style: 'background:#fff;border-radius:16px 16px 0 0;max-height:80vh;overflow:auto;padding:14px 12px 16px;position:absolute;bottom:0;left:0;right:0' });
    var ov = h('div', { id: 'adsheet', style: 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:20', on: { click: function (e) { if (e.target === ov) navBack(); } } }, [box]);
    box.appendChild(h('div', { style: 'display:flex;justify-content:space-between;align-items:center;margin:-14px -12px 10px;padding:12px;position:sticky;top:-14px;background:#fff;z-index:2;border-bottom:1px solid #eee' }, [h('b', { text: '🛒 منتجاتك (' + S.picks.length + ')', style: 'font-size:17px' }), h('button', { text: '→ رجوع للقطع', 'aria-label': 'رجوع', style: 'border:1px solid #111;background:#fff;color:#111;border-radius:10px;padding:7px 12px;font:inherit;font-weight:800;font-size:15px', on: { click: navBack } })]));
    if (!S.picks.length) box.appendChild(h('div', { class: 'muted', text: 'سلتك فاضية — اختر مقاسك واضغط «أضف للسلة» 🤍', style: 'padding:16px 0;text-align:center' }));
    S.picks.forEach(function (p) {
      box.appendChild(h('div', { style: 'display:flex;gap:10px;align-items:center;border-bottom:1px solid #eee;padding:8px 0' }, [
        p.image ? h('img', { src: p.image, alt: '', style: 'width:56px;height:74px;object-fit:contain;background:#fff;border-radius:8px;border:1px solid #eee' }) : null,
        h('div', { style: 'flex:1' }, [h('div', { text: p.name, style: 'font-weight:700;font-size:14px' }), h('div', { class: 'muted', text: (p.size ? 'المقاس ' + ltr(p.size) + ' · ' : '') + ltr(p.price) + ' ر.س' /* #1512 كان ينقلب */ })]),
        h('button', { text: 'شيل', style: 'border:1px solid #c62828;color:#c62828;background:#fff;border-radius:8px;padding:6px 10px;font:inherit', on: { click: function () { S.picks = S.picks.filter(function (x) { return !(x.id === p.id && x.size === p.size); }); ov.remove(); custCatalog(); adSheet(); } } })
      ]));
    });
    if (S.picks.length) {
      box.appendChild(h('div', { style: 'display:flex;justify-content:space-between;margin:12px 0;font-weight:800' }, [h('span', { text: 'المجموع' }), h('span', { text: tot + ' ر.س' })]));
      var gb = gfBox() * BOXP; if (gb) { tot += gb; box.appendChild(h('div', { id: 'gfrow', style: 'display:flex;justify-content:space-between;margin:-4px 0 12px;font-weight:700' }, [h('span', { text: fpTx('sum_box', { n: gfBox() }) }), h('span', { text: gb + ' ر.س' })])); }
      var VF = FAST ? FASTFEE : (FEE15 && tot >= FREEFROM ? 0 : FEE15); // ⚡ #1023: الفوري 50 · الزيارة مجانية من 179
      if (FAST || FEE15) box.appendChild(h('div', { id: 'ad15c', style: 'display:flex;justify-content:space-between;margin:-4px 0 12px;font-weight:700' }, [h('span', { text: FAST ? '⚡ توصيل فوري' : 'التوصيل (بالرياض فقط)' }), h('span', { text: VF ? VF + ' ر.س' : 'بدون رسوم' })]));
      box.appendChild(h('div', { class: 'muted', text: FP ? fpTx('cart', { total: fcOk() ? fcOk().total : tot + VF }) : FAST ? 'المجموع مع التوصيل ' + (tot + VF) + ' ر.س — تدفع الحين برابط دفع يوصلك واتساب (أبل باي · تمارا · تابي)، ومندوبنا يطلع لك بطلبك أول ما تدفع ⚡' : VF ? 'تجرّبها عند بابك وتدفع قيمة اللي يعجبك + التوصيل ' + VF + ' ر.س 🤍' : 'تجرّبها عند بابك وتدفع بس قيمة اللي يعجبك 🤍', style: 'margin-bottom:10px' }));
      box.appendChild(h('button', { text: 'كمل الطلب ←', style: 'display:block;width:100%;padding:13px;border-radius:12px;border:0;background:#111;color:#fff;font:inherit;font-weight:800;font-size:16px', on: { click: function () { ov.remove(); if (LAY) { try { history.back(); } catch (e) {} adBook(); } else custForm(); } } }));
    }
    document.body.appendChild(ov); navPush('sheet');
  }
  // 📣 ٢٤ نوف: صندوق المقاس + «أضف للسلة» — نفسه بالكرت وبنافذة المنتج (PAINTS يحدّث الاثنين)
  var PAINTS = [];
  function repaint() { PAINTS.forEach(function (f) { f(); }); }
  function buyBox(it) {
    // ٢٤ نوف (Addax): المقاس يتحدد ⇒ زر «أضف للسلة» تحت كل منتج يضيفه · المقاس اللي بالسلة أسود، ضغطه يشيله
    var sz = h('div', { class: 'sz' }), sel = {}, SEL = 'border:2px solid #111;font-weight:800', bs = [];
    var sizes = it.sizes.length ? it.sizes : [''];
    var pr = h('div', { text: it.price + ' ر.س' }); // سعر الكرت/النافذة — /mr/ad: يتغيّر مع المقاس (عرض بس)
    var paint = function () { if (AD15) pr.textContent = pxText(it, sizes, sizes.filter(function (s) { return sel[s]; }), sizes.filter(function (s) { return has(it.id, s); })); bs.forEach(function (x) { x.b.setAttribute('style', has(it.id, x.s) ? ON : sel[x.s] ? SEL : ''); }); var n = sizes.filter(function (s) { return has(it.id, s); }).length; add.textContent = n ? '✓ بالسلة (' + n + ') · كمل ←' : (sizes.length === 1 && !sizes[0] ? '🛒 أضف للسلة' : '☝️ اضغط مقاسك'); add.style.background = n ? '#2e7d32' : '#111'; };
    sizes.forEach(function (size) {
      var b = h('button', { text: size || 'أبيها', on: { click: function () { toggle(it, size); sel = {}; adBar(); repaint(); } } }); // ١٠ ديس: ضغطة وحدة تضيف/تشيل
      bs.push({ b: b, s: size }); sz.appendChild(b);
    });
    var add = h('button', { style: 'display:block;width:calc(100% - 16px);margin:0 8px 8px;padding:10px;border-radius:10px;border:0;color:#fff;font:inherit;font-weight:800;font-size:14px', on: { click: function () {
      var pick = sizes.filter(function (s) { return sel[s] && !has(it.id, s); });
      if (!pick.length && sizes.length === 1 && !has(it.id, sizes[0])) pick = sizes;
      if (!pick.length) { if (sizes.some(function (s) { return has(it.id, s); })) { adBook(); return; } tap('⚠ طلع له: اختر مقاسك أول'); sz.style.outline = '2px solid #c62828'; sz.style.borderRadius = '10px'; setTimeout(function () { sz.style.outline = ''; }, 1500); return; }
      pick.forEach(function (s) { toggle(it, s); }); sel = {}; adBar(); repaint();
    } } });
    paint();
    PAINTS.push(paint);
    return [sz, add, pr];
  }
  // 📣 ٢٤ نوف (Addax): الضغط على صورة/اسم المنتج ⇒ نافذة فيها كل الصور + الوصف + جدول المقاس + أضف للسلة
  var PD = {};
  function adProd(it) {
    var old = document.getElementById('adprod'); if (old) old.remove();
    var box = h('div', { style: 'background:#fff;border-radius:16px 16px 0 0;max-height:92vh;overflow:auto;padding:10px 12px 18px;position:absolute;bottom:0;left:0;right:0' });
    var ov = h('div', { id: 'adprod', style: 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:21', on: { click: function (e) { if (e.target === ov) navBack(); } } }, [box]);
    box.setAttribute('data-pn', it.name);
    box.appendChild(h('div', { style: 'display:flex;justify-content:space-between;align-items:center;margin:-10px -12px 6px;padding:10px 12px;position:sticky;top:-10px;background:#fff;z-index:2;border-bottom:1px solid #eee' }, [h('button', { text: '→ رجوع للقطع', 'aria-label': 'رجوع', style: 'border:1px solid #111;background:#fff;color:#111;border-radius:10px;padding:7px 12px;font:inherit;font-weight:800;font-size:15px', on: { click: navBack } }), h('button', { text: '✕', 'aria-label': 'إغلاق', style: 'border:0;background:none;color:#111;font-size:24px;padding:2px 8px', on: { click: navBack } })]));
    var gal = h('div', { style: 'display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;margin:0 -12px' });
    var dots = h('div', { style: 'text-align:center;margin:6px 0 2px;min-height:10px' });
    var info = h('div', {});
    box.appendChild(gal); box.appendChild(dots);
    box.appendChild(h('div', { text: it.name, style: 'font-weight:800;font-size:18px;margin:8px 0 2px' }));
    var bb = buyBox(it); bb[2].style.cssText = 'font-weight:700;margin-bottom:8px'; box.appendChild(bb[2]); box.appendChild(bb[0]); bb[1].style.margin = '6px 0 10px'; bb[1].style.width = '100%'; box.appendChild(bb[1]);
    box.appendChild(info);
    var show = function (imgs) {
      gal.innerHTML = ''; dots.innerHTML = '';
      imgs.forEach(function (x, i) { gal.appendChild(h('img', { src: x.l || x.m, alt: '', style: 'flex:0 0 100%;width:100%;aspect-ratio:3/4;object-fit:contain;background:#fff;scroll-snap-align:center' })); if (imgs.length > 1) dots.appendChild(h('span', { style: 'display:inline-block;width:7px;height:7px;border-radius:50%;margin:0 3px;background:' + (i ? '#ccc' : '#111') })); });
      gal.onscroll = function () { var k = Math.round(Math.abs(gal.scrollLeft) / (gal.clientWidth || 1)); [].forEach.call(dots.children, function (d, i) { d.style.background = i === k ? '#111' : '#ccc'; }); };
    };
    show([{ m: it.image, l: it.image }]);
    info.appendChild(h('div', { class: 'muted', text: '…' }));
    var fill = function (d) {
      if (!document.body.contains(ov)) return;
      if (d.images && d.images.length) show(d.images);
      info.innerHTML = '';
      var c = d.chart;
      if (c && c.sizes.length) {
        info.appendChild(h('h3', { text: '📏 جدول المقاس (بالإنش)', style: 'margin:12px 0 6px;font-size:16px' }));
        var tb = h('table', { style: 'width:100%;border-collapse:collapse;font-size:14px;text-align:center' });
        var td = 'border:1px solid #ddd;padding:7px 4px';
        tb.appendChild(h('tr', {}, [h('th', { text: 'المقاس', style: td + ';background:#f4f4f4' })].concat(c.rows.map(function (r) { return h('th', { text: r[1], style: td + ';background:#f4f4f4' }); }))));
        c.sizes.forEach(function (x) { tb.appendChild(h('tr', {}, [h('td', { text: x.s, style: td + ';font-weight:800' })].concat(c.rows.map(function (r) { return h('td', { text: x.v[r[0]] != null ? String(x.v[r[0]]) : '—', style: td }); })))); });
        info.appendChild(h('div', { style: 'overflow-x:auto' }, [tb]));
      }
      if (d.desc) { info.appendChild(h('h3', { text: 'الوصف', style: 'margin:14px 0 6px;font-size:16px' })); info.appendChild(h('div', { text: d.desc, style: 'white-space:pre-line;line-height:1.7;font-size:14px;color:#333' })); }
    };
    if (PD[it.id]) fill(PD[it.id]);
    else fetch(B + '/p/' + encodeURIComponent(it.id)).then(function (r) { return r.json(); }).then(function (d) { PD[it.id] = d; fill(d); }).catch(function () { fill({}); });
    document.body.appendChild(ov); navPush('prod');
  }
  // ⚡ #1484: صفحة /fast — شبكة وحدة من مخزون المستودع، بلا زيارة ولا كاش ولا رجوع لكل القطع
  function fpCatalog() {
    PAINTS = []; VIEW = 'cat';
    if (!WHF) {
      app.appendChild(h('div', { class: 'msg', style: 'text-align:center', text: 'نشوف الجاهز عندنا الحين…' }));
      fpLoad().then(custCatalog).catch(function (e) { ev('caterr', e && e.message); clear(); app.appendChild(h('div', { class: 'msg', style: 'text-align:center' }, [h('div', { text: fpTx('neterr'), style: 'margin-bottom:10px;font-weight:700' }), h('button', { text: 'جرّب مرة ثانية', on: { click: custCatalog } })])); });
      return;
    }
    var L = fpItems(), PRE = fpPre(L);
    app.appendChild(h('h2', { id: 'adrows', text: fpTx('h1'), style: 'font-size:22px;line-height:1.5;margin:8px 0 2px;text-align:center' }));
    app.appendChild(h('div', { id: 'fpsub', text: fpTx('sub'), style: 'text-align:center;font-size:15px;line-height:1.7' }));
    if (fpWhen()) app.appendChild(h('div', { id: 'fpwhen', text: '🕛 ' + fpWhen(), style: 'text-align:center;font-weight:700;font-size:14px;line-height:1.7;margin:8px 0 0' })); // #1528
    app.appendChild(h('div', { id: 'fpfee', text: fpTx('fee', { fee: FASTFEE }), style: 'text-align:center;font-weight:700;font-size:14px;background:#ffd400;border-radius:10px;padding:9px 10px;margin:10px 0 ' + (FC.fee_note ? '4px' : '14px') }));
    if (FC.fee_note) app.appendChild(h('div', { class: 'muted', text: fpTx('fee_note'), style: 'text-align:center;margin:0 0 14px' }));
    if (!L.length) app.appendChild(h('div', { class: 'msg', style: 'text-align:center', text: fpTx('empty') }));
    var gr = h('div', { class: 'grid', id: 'fpgrid' });
    L.forEach(function (it, i) {
      var bb = buyBox(it); bb[2].className = 'p';
      var im = it.image ? h('img', { src: thumb(it.image), alt: it.name, style: 'aspect-ratio:3/4;object-fit:contain;background:#fff;cursor:pointer', on: { click: function () { adProd(it); } } }) : null; if (im && i < 4) im.setAttribute('loading', 'eager');
      gr.appendChild(h('div', { class: 'card', style: 'display:flex;flex-direction:column' }, [im, h('div', { class: 'n', text: it.name, style: 'cursor:pointer', on: { click: function () { adProd(it); } } }), bb[2], h('div', { style: 'flex:1' }, [bb[0]]), bb[1]]));
    });
    app.appendChild(gr);
    if (L.length) adTopForm();
    if (!EMB && !document.getElementById('adwa')) document.body.appendChild(h('a', { id: 'adwa', href: 'https://wa.me/966582903042?text=' + encodeURIComponent(fpTx('wa')), target: '_blank', rel: 'noopener', text: '💬', 'aria-label': 'تواصل معنا ونساعدك', style: 'position:fixed;right:12px;bottom:16px;z-index:7;background:#25d366;color:#fff;font-size:22px;width:48px;height:48px;line-height:48px;text-align:center;border-radius:50%;text-decoration:none;box-shadow:0 3px 10px rgba(0,0,0,.25)' }));
    app.appendChild(h('div', { style: 'height:70px' }));
    adBar();
    if (PRE) { repaint(); var tp = PRE.n ? document.getElementById('adtop') : app; if (tp && (PRE.n || PRE.miss)) tp.insertBefore(h('div', { id: 'fppre', text: fpTx(PRE.miss ? 'gone' : 'added'), style: 'background:' + (PRE.miss ? '#fff8e1' : '#e8f5e9') + ';border-radius:12px;padding:11px 12px;margin:0 0 10px;font-size:15px;font-weight:700;text-align:center' }), tp.firstChild); if (PRE.n) { tp.scrollIntoView({ block: 'start' }); setTimeout(function () { window.scrollBy(0, -70); }, 0); } if (PRE.open && !PRE.n) adProd(PRE.open); }
  }
  // #1512: زر المنتج وسطر السلة بموقعنا يفتحون الصفحة على نفس القطع: ?i=<رقم المنتج>~<المقاس>,… (مرة وحدة، والسعر من الصفحة نفسها)
  var PREQ = FP ? new URLSearchParams(location.search).get('i') || '' : '';
  function fpPre(L) {
    if (!PREQ) return null; var r = { n: 0, miss: 0 };
    PREQ.split(',').slice(0, 10).forEach(function (x) { var a = x.split('~'), z = String(a[1] || '').toUpperCase(), it = L.filter(function (y) { return String(y.id) === a[0]; })[0]; if (!it || (z && it.sizes.indexOf(z) < 0)) { r.miss++; return; } if (z || !it.sizes.length) { if (!has(it.id, z)) toggle(it, z); r.n++; } else r.open = it; });
    PREQ = ''; return r.n || r.miss || r.open ? r : null;
  }
  // رابط الدفع يطلع بنفس الصفحة أول ما يجهز (ونيس /mr-fast/pay/<رقم الطلب العشوائي>) · ما طلع خلال ٣ د ⇒ الواتساب
  function fpDone() {
    var t0 = Date.now(), box = h('div', { id: 'fppay', style: 'margin-top:12px;font-weight:700', text: fpTx('wait') });
    app.appendChild(h('div', { class: 'msg', style: 'text-align:center;line-height:1.8' }, [h('b', { text: '✅ وصل طلبك' + (LASTF.no ? ' #' + LASTF.no : ''), style: 'font-size:18px' }), box]));
    var id = LASTF.id, late = function () { box.textContent = fpTx('late'); };
    var go = function () {
      fetch('https://addax-whatsapp-bot.onrender.com/mr-fast/pay/' + encodeURIComponent(id), { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return {}; }).then(function (d) {
        if (d.link && /^https:\/\//.test(d.link)) { box.innerHTML = ''; box.appendChild(h('a', { id: 'fplink', href: d.link, target: '_top', text: fpTx('pay'), style: 'display:block;background:#111;color:#fff;text-decoration:none;border-radius:12px;padding:15px;font-weight:800;font-size:18px' })); box.appendChild(h('div', { class: 'muted', text: fpTx('paid_note'), style: 'margin-top:8px' })); return; }
        if (d.failed && d.code) { box.textContent = fpTx('code_fail'); FCP = null; S.fcode = ''; box.appendChild(h('button', { text: fpTx('back'), style: 'display:block;width:100%;margin-top:10px;background:#111;color:#fff;border:0;border-radius:12px;padding:14px;font:inherit;font-weight:800', on: { click: function () { clear(); fpLoad().then(custCatalog, custCatalog); } } })); return; }
        if (d.failed || Date.now() - t0 > 180e3) return late();
        setTimeout(go, 4000);
      });
    };
    go();
  }
  function adCatalog() {
    if (FP) return fpCatalog();
    PAINTS = []; VIEW = 'cat';
    // ١٠ ديس (#920 Addax «نفذ»): القطع أول شي — الخانات والبنر تحتها (62 فتح ⇐ 0 قطعة لما كانت الخانات فوق)
    var BAN = h('img', { src: '/b.webp', width: '900', height: '600', loading: 'lazy', alt: 'المتجر المتنقل', style: 'display:block;width:calc(100% + 24px);margin:12px -12px 0;height:auto' });
    if (AD) app.appendChild(fastBtn()); // ⚡ #1023
    app.appendChild(h('h2', { id: 'adrows', text: FAST ? '⚡ هذي القطع جاهزة عندنا الحين: تختار، تدفع أونلاين، ومندوبنا يطلع لك بطلبك.' : 'اختر القطع اللي تعجبك، ونجيبها لباب بيتك لتجربتها بدون أي التزام بالشراء.', style: 'font-size:18px;line-height:1.6;margin:4px 0 6px;text-align:center' }));
    app.appendChild(h('div', { class: 'muted', text: 'اسحب يمين ويسار، واضغط مقاسك ينضاف لسلتك على طول 🤍', style: 'text-align:center;margin-bottom:6px' }));
    var FIRST = 0; // ١٠ ديس: أول صورتين بأول شاشة تتحمّل أول (الصفحة تفتح أسرع بعد ما صارت القطع فوق)
    adRows().forEach(function (row) {
      app.appendChild(h('h3', { text: row.t, style: 'margin:16px 0 8px' }));
      var rail = h('div', { style: 'display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding-bottom:6px;margin:0 -12px;padding-inline:12px' });
      row.l.forEach(function (it) {
        var bb = buyBox(it), sz = bb[0], add = bb[1]; bb[2].className = 'p';
        rail.appendChild(h('div', { class: 'card', style: 'flex:0 0 46%;max-width:220px;scroll-snap-align:start' }, [it.image ? h('img', { src: thumb(it.image), loading: FIRST < 3 ? 'eager' : 'lazy', fetchpriority: FIRST++ < 2 ? 'high' : 'auto', alt: it.name, style: 'aspect-ratio:3/4;object-fit:contain;background:#fff;cursor:pointer', on: { click: function () { adProd(it); } } }) : null, h('div', { class: 'n', text: it.name, style: 'cursor:pointer', on: { click: function () { adProd(it); } } }), bb[2], sz, add]));
      });
      app.appendChild(rail);
    });
    adTopForm(); app.appendChild(BAN);
    // ٢٤ نوف (Addax): واتساب ثابت «تواصل معنا ونساعدك» — الخط 42 (9909 محظور، Addax «نفذ على 42»)
    if (!EMB && !document.getElementById('adwa')) document.body.appendChild(h('a', { id: 'adwa', href: 'https://wa.me/966582903042?text=' + encodeURIComponent('هلا، أبي مساعدة بالمتجر المتنقل 🚐'), target: '_blank', rel: 'noopener', text: '💬', 'aria-label': 'تواصل معنا ونساعدك', title: 'تواصل معنا ونساعدك', style: 'position:fixed;right:12px;bottom:16px;z-index:7;background:#25d366;color:#fff;font-weight:800;font-size:22px;width:48px;height:48px;line-height:48px;text-align:center;border-radius:50%;text-decoration:none;box-shadow:0 3px 10px rgba(0,0,0,.25)' }));
    app.appendChild(h('div', { style: 'height:70px' }));
    adBar();
  }
  ev('open');
  function custCatalog() {
    clear();
    if (!S.data) {
      // ⚡ ٢٦ نوف: الكتالوج نازل مع الصفحة (#mrd) — ما فيه ⇒ /data زي قبل
      var pre = null; try { var me = document.getElementById('mrd'); if (me) { pre = JSON.parse(me.textContent); me.remove(); } } catch (e) { pre = null; } if (FP && FC.pre) pre = FC.pre; // #1484: clear() فوق يمسح #mrd قبل القراءة، فينقرا أول ما تفتح
      if (!pre || !pre.sections) app.appendChild(h('div', { class: 'msg', text: 'لحظة نجهّز لك الكتالوج…' }));
      (pre && pre.sections ? Promise.resolve(pre) : api('/data')).then(function (d) {
        if (!d.sections) throw 0; ev('cat'); S.data = d; S.phone = d.phone || ''; S.name = d.name || ''; S.loc = d.loc || null; S.district = d.district || ''; if (d.when) S.when = { day: d.when.day || '', slot: d.when.slot || '', note: d.when.note || '' };
        var all = {}; d.sections.forEach(function (s) { s.groups.forEach(function (g) { g.items.forEach(function (it) { all[it.id] = it; }); }); });
        var pe = EVS.pick; EVS.pick = 1; (d.mine || []).forEach(function (m) { var it = all[m.id]; if (it) toggle(it, m.size); }); if (!pe) delete EVS.pick;
        custCatalog();
      }).catch(function (er) { ev('caterr', er && er.message); clear(); app.appendChild(h('div', { class: 'msg err', text: 'الكتالوج ما حمّل — حدّث الصفحة' })); });
      return;
    }
    if (LAY) return adCatalog();
    app.appendChild(h('div', { class: 'muted', text: 'اختر القطعة واضغط مقاسك (تقدر تختار أكثر من مقاس) — المندوب يجيبها لك تشوفها وتقيسها 🤍' }));
    var tabs = h('div', { class: 'tabs' });
    S.data.sections.forEach(function (s, i) { tabs.appendChild(h('button', { class: i === S.sec ? 'on' : '', text: s.name, on: { click: function () { S.sec = i; custCatalog(); } } })); });
    app.appendChild(tabs);
    var sec = S.data.sections[S.sec] || S.data.sections[0];
    sec.groups.forEach(function (g) {
      if (g.name) app.appendChild(h('h3', { text: g.name }));
      var grid = h('div', { class: 'grid' });
      g.items.forEach(function (it) {
        var sz = h('div', { class: 'sz' });
        (it.sizes.length ? it.sizes : ['']).forEach(function (size) {
          var b = h('button', { text: size || 'أبيها', on: { click: function () { toggle(it, size); var y = window.scrollY; custCatalog(); window.scrollTo(0, y); } } });
          if (has(it.id, size)) b.setAttribute('style', ON);
          sz.appendChild(b);
        });
        grid.appendChild(h('div', { class: 'card' }, [it.image ? h('img', { src: thumb(it.image), loading: 'lazy', alt: '' }) : null, h('div', { class: 'n', text: it.name }), h('div', { class: 'p', text: it.price + ' ر.س' }), sz]));
      });
      app.appendChild(grid);
    });
    bar(S.picks.length + ' قطعة', 'التالي ←', S.picks.length ? custForm : null, null);
  }
  function custForm(err) {
    ev('form'); if (LAY) { if (VIEW !== 'form') CATY = window.scrollY; VIEW = 'form'; navPush('form'); }
    clear(); window.scrollTo(0, 0);
    app.appendChild(h('h3', { text: 'اللي اخترته' }));
    S.picks.forEach(function (p, i) {
      app.appendChild(h('div', { class: 'row' }, [
        p.image ? h('img', { src: p.image, alt: '', style: 'width:48px;height:48px;object-fit:cover;border-radius:8px' }) : null,
        h('span', { style: 'flex:1', text: p.name + (p.size ? ' — ' + p.size : '') }),
        h('button', { class: 'l', text: '✕', on: { click: function () { S.picks.splice(i, 1); if (!S.picks.length) return custCatalog(); custForm(); } } }),
      ]));
    });
    app.appendChild(h('h3', { text: 'اسمك' }));
    var nm = h('input', { type: 'text', placeholder: 'الاسم', value: S.name, style: 'direction:rtl;text-align:right;font-size:16px' });
    nm.addEventListener('input', function () { S.name = nm.value; });
    app.appendChild(nm);
    app.appendChild(h('h3', { text: 'رقم جوالك' }));
    var ph = h('input', { type: 'tel', inputmode: 'numeric', placeholder: '05xxxxxxxx', value: S.phone });
    ph.addEventListener('input', function () { S.phone = ph.value; });
    app.appendChild(ph);
    // 📍 ١٦ نوف (Addax «نفذ خليه من نفس صفحة»): موقع العميل — زر الجوال أو الحي (واحد منهم إجباري)
    app.appendChild(h('h3', { text: 'موقعك 📍' }));
    var lm = h('div', { class: 'muted', text: S.loc ? '✅ موقعك انحفظ' : 'اضغط الزر وافتح «السماح» عشان المندوب يوصلك بالضبط' });
    app.appendChild(h('button', { style: 'width:100%', text: S.loc ? '📍 حدّث موقعي' : '📍 حدّد موقعي', on: { click: function () {
      if (!navigator.geolocation) { lm.textContent = 'جوالك ما يدعم الموقع — اكتب اسم الحي تحت'; return; }
      lm.textContent = 'يحدد موقعك…';
      navigator.geolocation.getCurrentPosition(function (p) { S.loc = { lat: p.coords.latitude, lng: p.coords.longitude }; custForm(); },
        function () { lm.textContent = 'ما قدرنا ناخذ الموقع — اسمح للمتصفح أو اكتب اسم الحي تحت'; }, { enableHighAccuracy: true, timeout: 15000 });
    } } }));
    app.appendChild(lm);
    var ds = h('input', { type: 'text', placeholder: 'اسم الحي (لو ما حددت الموقع)', value: S.district, style: 'direction:rtl;text-align:right;font-size:16px;margin-top:6px' });
    ds.addEventListener('input', function () { S.district = ds.value; });
    app.appendChild(ds);
    // 🚐 ١٧ نوف (Addax «نفذ»): العميل ما يختار يوم ولا وقت — مندوبنا يوصله بالمساء ويجيه تحديث
    app.appendChild(h('div', { class: 'msg', style: 'margin-top:10px' }, AD ? [h('b', { text: '💬 بتوصلك رسالة واتساب' }), h('div', { text: 'بعد تجهيز طلبك، وتقدر تحدد الموعد المناسب لك.' })] /* ٢٤ نوف Addax */ : [h('b', { text: '🚐 مندوبنا بيوصلك في المساء' }), h('div', { text: 'بتجيك رسالة على الواتساب يوم ما يطلع لك، وفيها القطع اللي معه.' })]));
    if (0) {
    function chips(opts, key) {
      return h('div', { class: 'tabs', style: 'flex-wrap:wrap' }, opts.map(function (o) {
        return h('button', { class: S.when[key] === o[0] ? 'on' : '', text: o[1], on: { click: function () { S.when[key] = o[0]; custForm(); } } });
      }));
    }
    // 📅 ١٦ نوف (Addax «نفذ اقتراحك»): لين أسبوعين — صفّين «هالأسبوع» و«الأسبوع الجاي»
    var dl = (S.data.days || []).map(function (d) { return [d.v, d.label]; });
    if (!dl.length) dl = [['today', 'اليوم'], ['tomorrow', 'بكرة']];
    app.appendChild(h('div', { class: 'muted', text: 'هالأسبوع' }));
    app.appendChild(chips(dl.slice(0, 7), 'day'));
    if (dl.length > 7) { app.appendChild(h('div', { class: 'muted', style: 'margin-top:6px', text: 'الأسبوع الجاي' })); app.appendChild(chips(dl.slice(7), 'day')); }
    app.appendChild(h('div', { class: 'muted', style: 'margin-top:6px', text: 'الوقت' }));
    app.appendChild(chips([['asr', 'العصر'], ['maghrib', 'المغرب'], ['lail', 'الليل']], 'slot'));
    var wn = h('input', { type: 'text', placeholder: 'وقت معيّن؟ (اختياري — مثلاً بعد 8)', value: S.when.note, style: 'direction:rtl;text-align:right;font-size:16px;margin-top:6px' });
    wn.addEventListener('input', function () { S.when.note = wn.value; });
    app.appendChild(wn);
    }
    if (err) app.appendChild(h('div', { class: 'msg err', text: err }));
    var n = bar(S.picks.length + ' قطعة', '✓ تمام اطلب', function () {
      if (String(S.name).trim().length < 2) return custForm('اكتب اسمك');
      if (!S.loc && String(S.district).trim().length < 2) return custForm('حدّد موقعك 📍 أو اكتب اسم الحي');
      n.disabled = true; n.textContent = 'يرسل…'; ev('send');
      api('', { name: S.name, phone: S.phone, loc: S.loc || undefined, district: S.district, utm: UTM || undefined, clk: clkNow(), fast: FAST ? 1 : undefined, page: FP ? 'fast' : undefined, items: S.picks.map(function (p) { return { id: p.id, size: p.size }; }) })
        .then(function (r) { if (!r.ok) { ev('err', r.error); return custForm(r.error || 'ما انرسل'); } ev('ok'); if (AD && window.adxLead) { try { window.adxLead(r.id); } catch (e) {} } LASTF = r.fast ? r : null; custDone(); })
        .catch(function (er) { ev('net', er && er.message); custForm('النت ضعيف — جرب مرة ثانية'); });
    }, custCatalog);
  }
  function custDone() {
    clear();
    if (FP && LASTF) return fpDone();
    if (LASTF) { app.appendChild(h('div', { class: 'msg ok' }, [h('b', { text: '✅ وصل طلبك' + (LASTF.no ? ' #' + LASTF.no : '') }), h('div', { text: 'يوصلك الحين رابط الدفع على الواتساب. أول ما تدفع، مندوبنا يطلع لك بطلبك ⚡🤍' })])); return; } // ⚡ #1023
    app.appendChild(h('div', { class: 'msg ok' }, [h('b', { text: '✅ وصل طلبك' }), h('div', { text: 'نجهّز قطعك، وبتجيك رسالة على الواتساب يوم ما يطلع لك مندوبنا في المساء 🚐' })]));
    app.appendChild(h('button', { class: 'l', style: 'width:100%', text: 'أبي أعدّل اختياري', on: { click: custCatalog } }));
  }

  // ============ منذر: التجهيز ============
  var M = { list: [], open: null, picks: [] };
  // 🔴 ٦ ديس (Addax #679): أول ما يفتح التطبيق — طلبات التبديل المتأخرة (+٦ ساعات) بشاشة حمراء. ما تختفي إلا بـ«بشحنها الحين» أو «عندي شك» + السبب (يوصل الأونر)
  function lsShow() {
    api('/lsw').then(function (r) {
      var L = (r && r.list) || []; var old = document.getElementById('lsw'); if (old) old.remove(); if (!L.length) return;
      var box = h('div', { style: 'background:#fff;color:#111;border-radius:14px;padding:12px;margin:10px auto;max-width:520px' });
      var wrap = h('div', { id: 'lsw', style: 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:98;background:#c62828;color:#fff;overflow:auto;padding:16px;font-size:17px' }, [
        h('div', { style: 'font-size:46px;text-align:center', text: '⛔' }),
        h('div', { style: 'font-size:22px;font-weight:900;text-align:center;margin:4px 0 6px', text: 'طلبات تبديل ما انشحنت' }),
        h('div', { style: 'text-align:center;font-weight:700;margin-bottom:8px', text: 'ليه ما شحنتها وهي متوفرة؟ اشحنها الحين. وإذا عندك شك اكتب ليه ما أرسلتها' }), box]);
      var left = L.length; var done = function () { left--; if (!left) setTimeout(function () { wrap.remove(); prepLoad(true); }, 900); };
      L.forEach(function (x) {
        var row = h('div', { style: 'border-bottom:1px solid #eee;padding:10px 0' }, [
          h('div', { style: 'font-weight:900;font-size:18px', text: '#' + x.id + ' · ' + x.name }),
          h('div', { style: 'color:#c62828;font-weight:800', text: '⏰ متأخر ' + x.hours + ' ساعة · ' + x.ship + (x.xorder ? ' · الطلب الأصلي ' + x.xorder : '') }),
          h('div', { text: x.items.map(function (i) { return i.name + ' ' + i.size + (i.qty > 1 ? ' ×' + i.qty : ''); }).join(' · ') })]);
        var ok = h('button', { style: 'flex:1;background:#2e7d32;color:#fff;font-weight:900;font-size:17px', text: '✓ بشحنها الحين' });
        var no = h('button', { class: 'l', style: 'flex:1;color:#c62828;border-color:#c62828;font-weight:800', text: 'عندي شك' });
        var btns = h('div', { style: 'display:flex;gap:8px;margin-top:8px' }, [ok, no]);
        var send = function (kind, why, btn) { ok.disabled = true; no.disabled = true; btn.textContent = 'يرسل…';
          api('/lsw', { id: x.id, kind: kind, why: why }).then(function (j) { if (!j.ok) { ok.disabled = false; no.disabled = false; btn.textContent = '✗ ' + (j.error || 'ما انحفظ'); return; }
            row.style.opacity = '.5'; btns.textContent = kind === 'doubt' ? '📨 وصل سببك للأونر' : '✓ جهّزه واشحنه الحين'; done(); })
          .catch(function () { ok.disabled = false; no.disabled = false; btn.textContent = 'النت ضعيف — جرب مرة ثانية'; }); };
        ok.addEventListener('click', function () { send('ship', '', ok); });
        no.addEventListener('click', function () { var why = prompt('ليه ما أرسلته؟ (يوصل للأونر)'); if (why == null) return; why = String(why).trim(); if (why.length < 3) { alert('اكتب السبب'); return; } send('doubt', why, no); });
        row.appendChild(btns); box.appendChild(row);
      });
      document.body.appendChild(wrap);
    }).catch(function () {});
  }
  function prepLoad(keep) {
    if (!keep) { clear(); app.appendChild(h('div', { class: 'msg', text: 'يحمّل الطلبات…' })); }
    api('/list').then(function (r) {
      M.list = (r && r.list) || []; M.nsc = !!(r && r.nsc); M.axf = !!(r && r.axf); M.xprep = (r && r.xprep) || []; M.xdone = (r && r.xdone) || []; M.back = (r && r.back) || []; M.inspect = (r && r.inspect) || []; M.days = (r && r.days) || []; M.own = (r && r.own) || ''; M.mist = (r && r.mist) || null; M.wo = (r && r.wo) || []; M.redo = (r && r.redo) || []; M.onote = (r && r.onote) || []; M.xback = (r && r.xback) || [];
      var want = M.open || (location.hash || '').slice(1);
      var hit = want && M.list.filter(function (x) { return x.id === want; })[0];
      var wh = M.wopen && M.wo.filter(function (x) { return x.id === M.wopen; })[0];
      if (hit) prepOpen(hit); else if (wh) woOpen(wh); else prepList();
      if (!keep && !M.own) lsShow();
      if (M._ry != null) { var _r = M._ry; M._ry = null; setTimeout(function () { window.scrollTo(0, _r); }, 30); }
    }).catch(function (e) {
      // ٢٤ نوف: خطأ رسم الصفحة كان يطلع «النت ضعيف» ⇒ الحين يقول وش صار + يوصل لأحمد بالعداد
      var net = !e || e instanceof TypeError || /السيرفر ما رد/.test(e.message || '');
      try { fetch('/mp-err', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ m: net ? 'net' : String((e && e.stack) || e).slice(0, 400) }) }).catch(function () {}); } catch (x) {}
      clear(); app.appendChild(h('div', { class: 'msg err', text: net ? 'السيرفر ما رد بعد 90 ثانية — اضغط تحديث' : '⚠ خلل بالصفحة — انبلّغ أحمد. اضغط تحديث' }));
      app.appendChild(h('button', { style: 'width:100%', text: '↻ تحديث', on: { click: function () { prepLoad(); } } })); /* 🔁 ٣ ديس: نشر السيرفر أطول من ٩٠ ث ⇒ يعيد لحاله كل ١٠ ث (حد ٢٠ مرة) بدل ما ينتظر ضغطة */ if (net) { M._nr = (M._nr || 0) + 1; if (M._nr <= 20) setTimeout(function () { if (document.body.contains(app) && app.querySelector('.msg.err')) prepLoad(); }, 10000); }
    });
  }
  // 📝 ١٦ نوف (Addax «اللي قلته ونفذ»): ملاحظة Addax على الطلب — مربع أحمر بكلام أبيض فوق الطلب
  // 📤 ١٦ نوف (أحمد، Addax «نفذ اقتراحك»): كل ملاحظات الطلب (r.notes — الأولى addaxNote) بالمربع الأحمر تحت بعض مع الوقت ومين كتبها
  var NTM = function (n) { var t = ''; try { t = new Date(n.at).toLocaleString('ar-SA-u-ca-gregory-nu-latn', { weekday: 'short', hour: 'numeric', minute: '2-digit' }); } catch (e) {} return t + (n.by ? ' · ' + n.by : ''); };
  var NOTES = function (r) { return (r.notes && r.notes.length ? r.notes : r.addaxNote ? [{ text: r.addaxNote, at: r.at, by: r.by }] : []).concat((r.onotes || []).map(function (t) { return { text: t, by: 'Addax' }; })); };
  // ✕ ٢١ نوف (Addax «اقتراحك نفّذ»): من رابط Addax بس — شيل الطلب من المستودع (ما يلمس زد) · المشال يطلع له باهت مع «↩ رجّع»
  var OH = function (c) { if (!M.own) return null; var k = selKey(c); return h('button', { class: 'l', style: 'flex:none;margin:0 6px;padding:6px 10px;font-size:15px;font-weight:800;' + (c.ohid ? 'background:#fff;color:#2e7d32' : 'background:#fff;color:#c62828'), text: c.ohid ? '↩ رجّع' : '✕', on: { click: function (e) { e.stopPropagation(); if (!c.ohid && !confirm('تشيل هذا الطلب من تطبيق المستودع؟ (ما يتغير شي بزد — وترجعه بأي وقت)')) return; e.target.disabled = true; api('/oh', { key: k, act: c.ohid ? 'show' : 'hide' }).then(function (j) { if (!j.ok) alert(j.error || 'ما صار'); prepLoad(true); }).catch(function () { alert('ما وصل — تأكد من النت'); prepLoad(true); }); } } }); };
  var NOTE = 'background:#c62828;color:#fff;border-radius:12px;padding:14px;font-size:18px;font-weight:700;margin:0 0 8px;white-space:pre-wrap;line-height:1.6';
  var LBL = { new: '🆕 جديد', ready: '✅ جاهز — عند المندوب', sold: '💰 انباع', nosale: '✗ ما اشترى', cancelled: 'ملغي' };
  function mistPop(MI) {
    M.mistOpen = true; var ov = h('div', { style: 'position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:99;display:flex;align-items:center;justify-content:center;padding:16px' });
    var bt = h('button', { style: 'width:100%;margin-top:12px;background:#111;color:#fff', text: '✓ قريتها' });
    bt.addEventListener('click', function () { bt.disabled = true; api('/mist/seen', {}).then(function (x) { if (!x.ok) throw 0; ov.remove(); MI.seenToday = true; }).catch(function () { bt.disabled = false; bt.textContent = 'النت ضعيف — جرب مرة ثانية'; }); });
    ov.appendChild(h('div', { style: 'background:#fff;color:#111;border-radius:14px;padding:18px;max-width:420px;width:100%;text-align:center' }, [h('div', { style: 'font-size:24px;font-weight:800', text: '❗ أغلاطك هالشهر: ' + MI.n }),
      h('div', { class: 'muted', style: 'margin-top:6px', text: MI.n ? 'شوفها بـ«❗ أغلاطي» — كل غلطة بطلبها ونوعها' : 'ما عندك أغلاط هالشهر 🤍 كمّل كذا' }), bt]));
    document.body.appendChild(ov);
  }
  function prepList() {
    // ↕ ١٨ نوف (Addax «نفذ»): التحديث والرجوع من الطلب يرجعون لنفس المكان مو أول الصفحة
    var _ty = M.tab || 'today'; var _y = M._v === 'list:' + _ty ? window.scrollY : (M._v === 'item' && M._ly != null ? M._ly : 0);
    M.open = null; clear(); window.scrollTo(0, 0); setTimeout(function () { M._v = 'list:' + (M.tab || 'today'); if (_y) window.scrollTo(0, _y); }, 0);
    if (location.hash) history.replaceState(null, '', location.pathname);
    app.appendChild(h('button', { class: 'l', style: 'width:100%;margin-bottom:8px', text: '↻ تحديث', on: { click: function () { prepLoad(); } } }));
    // 🔔 ١٨ نوف: تنبيهات المستودع على الجوال
    var whOn = false; try { whOn = localStorage.getItem('whp') === '1'; } catch (e) {}
    if (M.vapid && !M.isAddax && !whOn) app.appendChild(h('button', { style: 'width:100%;margin-bottom:8px', text: '🔔 فعّل تنبيهات المستودع', on: { click: function (e) { whEnable(e.target); } } }));
    if (M.own) app.appendChild(h('a', { href: M.own, style: 'display:block;text-align:center;background:#111;color:#fff;border-radius:10px;padding:10px;margin-bottom:8px;font-weight:700;text-decoration:none' }, ['🔔 تطبيق الأونر — تنبيهاتك']));
    // 🏬 ١٨ نوف (أحمد، Addax «نفذ»): تطبيق المستودع — تبويبين: طلبات اليوم · راجعة
    var nB = (M.back || []).length + (M.inspect || []).length; M.tab = M.tab || ({ '#back': 'back', '#out': 'out', '#hid': 'hid' })[location.hash] || 'today';
    // 🏬 ١٨ نوف (دفعة ٣أ): نوافذ منذر الأربع — الرياض (زد بني + تبديل + متجر متنقل) · برا الرياض · المخفية · راجعة
    var WO = M.wo || []; var nT = function (t) { return WO.filter(function (c) { return c.tab === t; }).length; };
    var xOut = function (c) { return c.riyadh === false; }; var XP = (M.xprep || []).filter(function (c) { return M.tab === 'out' ? xOut(c) : M.tab === 'today' && !xOut(c); }); var nXo = (M.xprep || []).filter(xOut).length;
    // 🔍 ٢٨ نوف (Addax «حط في تطبيق مستودع خانة بحث بطلبات»): رقم الطلب · اسم العميل/المستلم · جوال (أو آخر أرقامه) · المدينة · اسم القطعة — بكل التبويبات
    if (!M._qi) { M._qi = h('input', { type: 'search', placeholder: '🔍 ابحث: رقم الطلب · الاسم · الجوال', style: 'width:100%;box-sizing:border-box;font-size:17px;padding:12px;border:2px solid #111;border-radius:10px;margin:0 0 8px', autocomplete: 'off', enterkeyhint: 'search' });
      M._qi.addEventListener('input', function () { M.q = M._qi.value; prepList(); try { M._qi.focus(); var l = M._qi.value.length; M._qi.setSelectionRange(l, l); } catch (e) {} }); }
    M._qi.value = M.q || ''; app.appendChild(M._qi);
    var QN = String(M.q || '').trim().toLowerCase().replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
    if (QN.length >= 2) {
      var QD = QN.replace(/\D/g, ''); var hit = WO.filter(function (c) { var hay = [c.id, c.name, c.receiver && c.receiver.name, c.city, c.district].concat((c.items || []).map(function (x) { return x.name; })).join(' ').toLowerCase(); var ph = [c.phone, c.receiver && c.receiver.phone].join(' ').replace(/\D/g, '');
        return hay.indexOf(QN) >= 0 || (QD.length >= 3 && (ph.indexOf(QD) >= 0 || String(c.id).indexOf(QD) >= 0)); }).sort(function (a, b) { return b.at - a.at; });
      var tn = { ryd: '🟤 الرياض', out: '⚫ برا الرياض', hid: '🙈 المخفية' };
      // 📦 ٧ ديس (#782، Addax «ابغى شوف وش وصل للعميل»): الطلبات اللي طلعت من الشاشة (اتشحنت · وصلت · انلغت) محفوظة بالسيرفر ⇒ نسأله بعد ما توقف الكتابة
      var FQ = M._fq === QN ? M._fh : null;
      if (M._fq !== QN) { clearTimeout(M._ft); M._ft = setTimeout(function () { var q = QN; fetch(B + '/find?q=' + encodeURIComponent(q), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (j) { M._fq = q; M._fh = (j && j.hits) || []; }).catch(function () { M._fq = q; M._fh = []; }).then(function () { if (String(M.q || '').trim().toLowerCase().replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }) === q && !M.open) prepList(); }); }, 450); }
      var nA = (FQ || []).length;
      app.appendChild(h('div', { style: 'font-weight:800;margin:4px 0 8px', text: hit.length || nA ? ('نتائج البحث (' + (hit.length + nA) + ')') : FQ ? 'ما لقيت طلب بهالبحث' : '…أدوّر بالمحفوظ' }));
      hit.slice(0, 30).forEach(function (c) { app.appendChild(h('div', { class: 'muted', style: 'font-size:13px;margin:6px 4px 0', text: (tn[c.tab] || '') + (c.doneAt ? ' · ✓ اكتمل' : '') })); woRow(c); });
      (FQ || []).forEach(function (c) { arcRow(c); });
      return;
    }
    app.appendChild(h('div', { class: 'tabs' }, [['today', '🟤 الرياض (' + (nT('ryd') + (M.xprep || []).length - nXo + M.list.filter(function (r) { return r.status === 'new'; }).length) + ')'], ['out', '⚫ برا الرياض (' + (nT('out') + nXo) + ')'], ['hid', '🙈 المخفية (' + (nT('hid') + (M.xdone || []).length + M.list.filter(function (r) { return r.status !== 'new'; }).length) + ')'], ['back', '📦 راجعة (' + nB + ')']].map(function (t) { return h('button', { class: M.tab === t[0] ? 'on' : '', style: t[0] === 'back' && nB ? 'border:2px solid #d32f2f' : '', text: t[1], on: { click: function () { M.tab = t[0]; prepList(); } } }); })));
    // ❗ ١٨ نوف (Addax «نفذ»): «أغلاطي» — الأغلاط بس (بلا خصومات ولا مبالغ) · أول فتح كل يوم «أغلاطك هالشهر: n» ⇒ «قريتها»
    // 🔁 ١٨ نوف (Addax «اقتراحك نفّذ»): Addax أعاد لك تنبيه ⇒ مربع أحمر فوق لين «✓ شفته»
    if (AX) app.appendChild(h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px' }, [h('a', { href: '/own/' + encodeURIComponent(T), style: 'padding:9px 12px;border-radius:10px;background:#111;color:#fff;font-weight:800;text-decoration:none' }, ['⬅ تطبيق الأونر']), h('a', { href: '/own/' + encodeURIComponent(T) + '#wv-det', style: 'padding:9px 12px;border-radius:10px;background:#fff;color:#111;border:1px solid #999;font-weight:800;text-decoration:none' }, ['📊 تحليلات المستودع'])]));
    (AX ? [] : M.redo || []).forEach(function (x) {
      app.appendChild(h('div', { style: 'background:#d32f2f;color:#fff;border-radius:12px;padding:12px;margin:0 0 10px;white-space:pre-wrap;line-height:1.55' }, [
        h('div', { style: 'font-size:18px;font-weight:800;margin-bottom:6px', text: '🔁 من Addax — انتبه' + (x.n > 1 ? ' (المرة ' + x.n + ')' : '') }),
        h('div', { text: x.text }),
        M.own ? h('div', { style: 'margin-top:8px;font-weight:700', text: '⏳ ينتظر المستودع يضغط «شفته»' }) : h('button', { style: 'width:100%;margin-top:10px;background:#fff;color:#d32f2f;font-weight:800;font-size:17px', text: '✓ شفته', on: { click: function (e) { e.target.disabled = true; api('/rs/' + encodeURIComponent(x.id), {}).then(function (j) { if (!j.ok) alert(j.error || 'ما صار'); prepLoad(true); }).catch(function () { alert('ما وصل — تأكد من النت'); prepLoad(true); }); } } })
      ]));
    });
    // 📝 ٢١ نوف (Addax «اقتراحك نفّذ»): ملاحظة Addax بلا رقم طلب (أو طلبها مو هنا) ⇒ مربع فوق لين «✓ شفتها»
    (AX ? [] : M.onote || []).forEach(function (x) {
      var nk = NCOL[x.to] || NCOL.w;
      app.appendChild(h('div', { style: 'background:' + nk[2] + ';color:#fff;border-radius:12px;padding:12px;margin:0 0 10px;white-space:pre-wrap;line-height:1.55' }, [
        h('div', { style: 'font-size:18px;font-weight:800;margin-bottom:6px', text: '📝 ملاحظة من Addax · ' + nk[3] + (x.order ? ' — طلب #' + x.order : '') }),
        h('div', { style: 'font-size:17px', text: x.text }),
        M.own ? h('div', { style: 'margin-top:8px;font-weight:700', text: '⏳ ينتظر المستودع يضغط «شفتها»' }) : h('button', { style: 'width:100%;margin-top:10px;background:#fff;color:#c62828;font-weight:800;font-size:17px', text: '✓ شفتها', on: { click: function (e) { e.target.disabled = true; api('/on/' + encodeURIComponent(x.id), {}).then(function (j) { if (!j.ok) alert(j.error || 'ما صار'); prepLoad(true); }).catch(function () { alert('ما وصل — تأكد من النت'); prepLoad(true); }); } } })
      ]));
    });
    // ➕ #450: قطع مع المندوب ما رجعت — تنمسح وحدة وحدة
    if ((M.xback || []).length) app.appendChild(xbBox());
    var MI = M.mist || { n: 0, items: [] };
    app.appendChild(h('a', { href: B + '/st', style: 'display:block;text-align:center;background:#111;color:#fff;border-radius:10px;padding:12px;margin:0 0 8px;font-weight:800;text-decoration:none;font-size:17px' }, ['📦 المخزون والباركود']));
    // 📏 ٢٤ نوف (Addax «اعتمد»): جدول مقاسات المنتجات + عدّاد الباقي (src/sizeSheet.js)
    if (!AX) app.appendChild(h('a', { href: B + '/pr', style: 'display:block;text-align:center;background:#4a148c;color:#fff;border-radius:10px;padding:13px;margin:0 0 8px;font-weight:800;text-decoration:none;font-size:17px' }, ['🎨 تصاميم المطبعة']));
    var msA = h('a', { href: B + '/ms', style: 'display:block;text-align:center;background:#fff;color:#111;border:2px solid #111;border-radius:10px;padding:12px;margin:0 0 8px;font-weight:800;text-decoration:none;font-size:17px' }, ['📏 جدول مقاسات المنتجات']);
    if (!AX) app.appendChild(msA);
    fetch(B + '/ms/left').then(function (r) { return r.json(); }).then(function (j) { if (j && j.ok && j.total) { msA.textContent = j.left ? '📏 جدول مقاسات المنتجات — باقي ' + j.left : '📏 جدول مقاسات المنتجات ✓ خلص'; if (j.left) msA.style.borderColor = '#ef6c00'; } }).catch(function () {});
    if (!AX) app.appendChild(h('button', { class: M.tab === 'mist' ? '' : 'l', style: 'width:100%;margin:0 0 8px;' + (MI.n ? 'border:2px solid #d32f2f' : ''), text: '❗ أغلاطي هالشهر (' + MI.n + ')', on: { click: function () { M.tab = M.tab === 'mist' ? 'today' : 'mist'; prepList(); } } }));
    if (!M.own && M.mist && !MI.seenToday && !M.mistOpen) mistPop(MI);
    if (M.tab === 'mist') {
      if (!MI.items.length) app.appendChild(h('div', { class: 'msg', text: 'ما فيه أغلاط هالشهر ✓ كمّل كذا 🤍' }));
      MI.items.forEach(function (x) { app.appendChild(h('div', { class: 'card', style: 'margin:8px 0;padding:10px;border-radius:12px;border:2px solid #d32f2f' }, [h('b', { text: '❗ ' + x.txt }), h('div', { text: (x.name ? x.name + ' · ' : '') + (x.order ? 'طلب ' + x.order : 'بدون رقم طلب') + (x.test ? ' · 🧪 تجربة' : '') }), h('div', { class: 'muted', text: x.day }),
        x.photos && x.photos.length ? h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin-top:6px' }, x.photos.map(function (u) { return h('a', { href: u, target: '_blank', rel: 'noopener' }, [h('img', { src: u, alt: '', style: 'width:80px;height:80px;object-fit:cover;border-radius:6px' })]); })) : null])); });
      return;
    }
    // 🎨 ١٨ نوف (Addax «ونفذ اقتراحك»): الألوان — بني طلبات زد (حتى شحن «متجر متقل» = نفس المندوب) · بيج طلب خدمة المتجر المتنقل · أحمر تبديل · أسود برا الرياض
    app.appendChild(h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;font-size:13px;margin:0 0 8px' }, [['#6d4c41', '#fff', 'طلبات زد'], ['#efe3cc', '#111', 'خدمة المتجر المتنقل'], ['#d32f2f', '#fff', 'تبديل'], ['#111', '#fff', 'برا الرياض'], ['#6a1b9a', '#fff', '🎁 إهداء']].map(function (x) { return h('span', { style: 'background:' + x[0] + ';color:' + x[1] + ';padding:3px 8px;border-radius:8px;border:1px solid #111', text: x[2] }); })));
    // 🔁 ١٦ نوف (Addax «نفّذ اقتراحك»): تبديل الرياض — جهّز ⇒ «✅ اكتمل التجهيز» ⇒ يروح للمندوب · 📦 بعد يومين «هل استلمتها؟»
    var act = function (u, btn) { btn.disabled = true; btn.textContent = 'يرسل…'; api(u, {}).then(function (x) { if (!x.ok) { btn.textContent = '✗ ' + (x.error || 'ما انحفظ'); return; } prepLoad(true); }).catch(function () { btn.disabled = false; btn.textContent = 'النت ضعيف — جرب مرة ثانية'; }); };
    var pics = function (lines) { return lines.map(function (x) { return h('div', { style: 'display:flex;gap:8px;align-items:center;margin:6px 0' }, [x.img ? h('img', { src: x.img, alt: '', style: 'width:96px;height:96px;flex:none;border-radius:8px;object-fit:cover' }) : null, h('div', {}, [h('div', { class: 'n', text: x.name }), h('div', { style: 'font-size:20px;font-weight:800', text: (x.size ? 'مقاس ' + x.size : '') + (x.qty > 1 ? ' × ' + x.qty : '') }), x.old ? h('div', { class: 'muted', text: 'بدال: ' + x.old }) : null])]); }); };
    var TONE = function (t) { return t === 'red' ? 'background:#d32f2f;color:#fff;border:2px solid #d32f2f' : t === 'black' ? 'background:#111;color:#fff;border:2px solid #111' : t === 'hand' ? 'background:#fff;color:#111;border:3px solid #d32f2f' : 'border:2px solid #111'; };
    if (M.tab === 'today' || M.tab === 'out') selTop((M.tab === 'today' ? (M.list || []).filter(function (r) { return r.status === 'new'; }) : []).concat(XP).concat(WO.filter(function (c) { return c.tab === (M.tab === 'today' ? 'ryd' : 'out'); })));
    if (XP.length) {
      app.appendChild(h('h3', { text: '🔁 تبديلات — جهّزها (' + XP.length + ')' }));
      XP.forEach(function (c) {
        var b1 = h('button', { style: 'flex:1', text: '✅ اكتمل التجهيز', on: { click: function () { act('/xp/' + c.token + '/done', b1); } } });
        var b2 = c.status === 'missing' ? h('div', { class: 'muted', style: 'flex:1;align-self:center', text: '⏳ مو موجودة — العميل انبلّغ إنها تتجهز' }) : h('button', { class: 'l', style: 'flex:1', text: '⏳ القطعة مو موجودة' });
        if (c.status !== 'missing') b2.addEventListener('click', function () { act('/xp/' + c.token + '/missing', b2); });
        var out = c.riyadh === false;
        if (c.fix) { // 🧵 ١٨ نوف: معيبة بنفس المقاس ⇒ صلّح نفس القطعة · جديدة بصورة بس
          b1 = h('button', { style: 'flex:1;background:#2e7d32;color:#fff', text: '🧵 صلّحت نفس القطعة' }); b1.addEventListener('click', function () { act('/xp/' + c.token + '/fixed', b1); });
          var nin = h('input', { type: 'file', accept: 'image/*', capture: 'environment', style: 'display:none' });
          var bn = h('button', { class: 'l', style: 'flex:1', text: AXF() ? '🆕 ما تنفع — سوّيت جديدة 👑' : '🆕 ما تنفع — سوّيت جديدة 📷' }); bn.addEventListener('click', function () { if (AXF()) { if (confirm('متأكد إن القطعة ما تنفع وسوّيت جديدة؟')) act('/xp/' + c.token + '/new', bn); return; } nin.click(); }); /* 👑 #813/#815 (Addax ٨ ديس «نفّذ»): بلا صورة */
          nin.addEventListener('change', function () { var f = nin.files && nin.files[0]; if (!f) return; var fr = new FileReader(); fr.onload = function () { var im = new Image(); im.onload = function () {
            var s = Math.min(1, 1280 / Math.max(im.width, im.height)); var cv = document.createElement('canvas'); cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
            var q = 0.7, d = cv.toDataURL('image/jpeg', q); while (d.length > 850000 && q > 0.3) { q -= 0.15; d = cv.toDataURL('image/jpeg', q); }
            if (!confirm('متأكد إن القطعة ما تنفع وسوّيت جديدة؟ الصورة توصل Addax')) return;
            bn.disabled = true; bn.textContent = 'يرسل…'; api('/xp/' + c.token + '/new', { photo: d }).then(function (x) { if (!x.ok) { bn.disabled = false; bn.textContent = '✗ ' + (x.error || 'ما انحفظ'); return; } prepLoad(true); }).catch(function () { bn.disabled = false; bn.textContent = 'النت ضعيف — جرب مرة ثانية'; });
          }; im.src = fr.result; }; fr.readAsDataURL(f); });
          b2 = h('div', { style: 'flex:1;display:flex' }, [bn, nin]);
        }
        if (c.reprint) { // 🖨 ١٨ نوف (Addax «نفذ»): عيب طباعة ⇒ أعد طباعة نفس القطعة بصورة · جديدة ما تطلع (تحتاجها ⇒ للأونر)
          var rin = h('input', { type: 'file', accept: 'image/*', capture: 'environment', style: 'display:none' });
          b1 = h('button', { style: 'flex:1;background:#2e7d32;color:#fff', text: AXF() ? '🖨 أعدت طباعة نفس القطعة 👑' : '🖨 أعدت طباعة نفس القطعة 📷' }); b1.addEventListener('click', function () { if (AXF()) return act('/xp/' + c.token + '/reprint', b1); rin.click(); }); /* 👑 #813/#815 (Addax ٨ ديس «نفّذ»): بلا صورة */
          rin.addEventListener('change', function () { var f = rin.files && rin.files[0]; if (!f) return; var fr = new FileReader(); fr.onload = function () { var im = new Image(); im.onload = function () {
            var s = Math.min(1, 1280 / Math.max(im.width, im.height)); var cv = document.createElement('canvas'); cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
            var q = 0.7, d = cv.toDataURL('image/jpeg', q); while (d.length > 850000 && q > 0.3) { q -= 0.15; d = cv.toDataURL('image/jpeg', q); }
            b1.disabled = true; b1.textContent = 'يرسل…'; api('/xp/' + c.token + '/reprint', { photo: d }).then(function (x) { if (!x.ok) { b1.disabled = false; b1.textContent = '✗ ' + (x.error || 'ما انحفظ'); return; } prepLoad(true); }).catch(function () { b1.disabled = false; b1.textContent = 'النت ضعيف — جرب مرة ثانية'; });
          }; im.src = fr.result; }; fr.readAsDataURL(f); });
          var ba = c.askNew ? h('div', { class: 'muted', style: 'flex:1;align-self:center', text: '📨 وصلت Addax — انتظر رده' }) : h('button', { class: 'l', style: 'flex:1', text: '📨 تحتاج جديدة — للأونر' });
          if (!c.askNew) ba.addEventListener('click', function () { if (!confirm('ترسل لـAddax إن القطعة تحتاج جديدة من المخزون؟')) return; act('/xp/' + c.token + '/asknew', ba); });
          b2 = h('div', { style: 'flex:1;display:flex' }, [ba, rin]);
        }
        var xsb = canSel(c) ? selBox(c) : null; if (xsb) xsb.setAttribute('data-sel', selKey(c));
        app.appendChild(h('div', { class: 'card', style: 'margin:8px 0;padding:10px;border-radius:12px;' + 'background:#d32f2f;color:#fff;border:2px solid #d32f2f' }, [
          h('div', { style: 'font-size:20px;font-weight:800;margin-bottom:4px;display:flex;align-items:center' }, [xsb, OH(c), h('span', { text: (c.labelAt ? '🖨 ' : '') + (out ? '🔁 تبديل برا الرياض (' + (c.city || '') + ') — جهّزه للبوليصة' : '🔁 طلب تبديل — جهّزه') })]),
          c.zid ? h('a', { href: c.zid, target: '_blank', rel: 'noopener', style: 'color:#fff;font-weight:700;display:block;margin-bottom:4px' }, ['🔗 افتح طلبه بزد']) : null,
          c.test ? h('div', { style: 'background:#fff4e5;color:#8a5300;padding:4px 8px;border-radius:6px;margin-bottom:6px', text: c.demo ? '🧪 طلب عرض — لا يروح للمندوب' : '🧪 تجربة — لا تطلّعها' }) : null,
          h('b', { text: 'تبديل · ' + (c.name || '') + (c.phone0 ? ' · ' + c.phone0 : '') + (c.order ? ' · طلب ' + c.order : '') }), c.district ? h('div', { class: 'muted', text: 'الحي: ' + c.district }) : null,
          c.fix ? h('div', { style: 'background:#fff4e5;color:#8a3b00;border-radius:10px;padding:8px;margin:6px 0;font-weight:800', text: '🧵 قطعة معيبة — صلّح نفس قطعة العميل. جديدة بس لو ما تنفع وبصورة' }) : null,
          c.reprint ? h('div', { style: 'background:#fff4e5;color:#8a3b00;border-radius:10px;padding:8px;margin:6px 0;font-weight:800', text: '🖨 عيب طباعة — أعد طباعة نفس القطعة وصوّرها. جديدة من المخزون ما تطلع' }) : null,
          c.note ? h('div', { style: 'background:#fff;color:#b71c1c;border-radius:10px;padding:10px;margin:6px 0;font-size:17px;font-weight:800;white-space:pre-wrap;line-height:1.6', text: '📝 ملاحظة العميل:\n' + c.note }) : null,
          (c.ownW || []).length ? h('div', {}, NBOXES(c.ownW, c.ownWC, true)) : null,
          (c.ownD || []).length ? h('div', { style: 'background:#e3f2fd;color:#0d47a1;border-radius:10px;padding:10px;margin:6px 0;font-size:17px;font-weight:800;white-space:pre-wrap;line-height:1.6', text: '🚐 سلّم المندوب هالملاحظة:\n' + c.ownD.join('\n') }) : null,
        ].concat(pics(c.lines)).concat([out ? null : h('a', { href: B.replace('/mp/', '/wp/') + '/xp/' + encodeURIComponent(c.token) + '/label', target: '_blank', rel: 'noopener', style: 'display:block;text-align:center;background:#fff;color:#111;border-radius:10px;padding:12px;margin-top:8px;font-weight:800;text-decoration:none' }, ['🏷 اطبع بوليصة الرياض' + (c.collect > 0 ? ' (يحصّل ' + c.collect + ' ر.س)' : '')]), h('div', { style: 'display:flex;gap:8px;margin-top:8px' }, [b1, b2])])));
      });
    }
    // 📦 ١٧ نوف ليل (Addax «نفذ»): استلام قطع الترجيع/التبديل = ٣ صور إجباري + ملاحظة اختيارية
    var gotPhotos = function (c, u, g) {
      var box = h('div', { style: 'margin-top:8px;padding:10px;border:2px dashed #111;border-radius:10px' }); var shots = [];
      var info = h('div', { style: 'font-weight:700;margin-bottom:6px', text: '📷 صوّر القطع (' + c.photos + ' صور): 0 من ' + c.photos });
      var inp = h('input', { type: 'file', accept: 'image/*', capture: 'environment', style: 'display:none' });
      var shoot = h('button', { style: 'width:100%', text: '📷 صوّر' }); shoot.addEventListener('click', function () { inp.click(); });
      var note = h('textarea', { placeholder: 'ملاحظة (اختياري): قطعة ناقصة · متسخة · مو نفس المقاس…', style: 'width:100%;margin-top:6px;min-height:60px;font-size:15px;box-sizing:border-box' });
      var send = h('button', { style: 'width:100%;margin-top:6px;background:#2e7d32;color:#fff', text: '✅ أرسل الاستلام' }); send.disabled = true;
      var thumbs = h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin:6px 0' });
      inp.addEventListener('change', function () { var f = inp.files && inp.files[0]; if (!f) return; var fr = new FileReader(); fr.onload = function () { var im = new Image(); im.onload = function () {
        var s = Math.min(1, 1280 / Math.max(im.width, im.height)); var cv = document.createElement('canvas'); cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        var q = 0.7, d = cv.toDataURL('image/jpeg', q); while (d.length > 850000 && q > 0.3) { q -= 0.15; d = cv.toDataURL('image/jpeg', q); }
        shots.push(d); thumbs.appendChild(h('img', { src: d, style: 'width:70px;height:70px;object-fit:cover;border-radius:6px' })); info.textContent = '📷 صوّر القطع (' + c.photos + ' صور): ' + shots.length + ' من ' + c.photos; send.disabled = shots.length < c.photos; inp.value = ''; };
        im.src = fr.result; }; fr.readAsDataURL(f); });
      send.addEventListener('click', function () { send.disabled = true; send.textContent = 'يرسل…'; api(u + 'got', { photos: shots, note: note.value }).then(function (x) { if (!x.ok) { send.disabled = false; send.textContent = '✗ ' + (x.error || 'ما انحفظ') + ' — جرب مرة ثانية'; return; } prepLoad(true); }).catch(function () { send.disabled = false; send.textContent = 'النت ضعيف — جرب مرة ثانية'; }); });
      [info, thumbs, shoot, inp, note, send].forEach(function (e) { box.appendChild(e); }); g.parentNode.parentNode.appendChild(box); g.disabled = true;
    };
    // 📷 ١٨ نوف: الجديد — كل قطعة صورتها + ✓ + 📷 خاص فيها
    var perPiece = function (c, u, g) {
      var box = h('div', { style: 'margin-top:8px;padding:10px;border:2px dashed currentColor;border-radius:10px' });
      var pcs = []; (c.lines || []).forEach(function (x) { for (var q = 0; q < (x.qty || 1) && pcs.length < c.photos; q++) pcs.push(x); });
      while (pcs.length < c.photos) pcs.push({ name: 'قطعة ' + (pcs.length + 1) });
      var shots = pcs.map(function () { return null; }); var cks = pcs.map(function () { return false; });
      var send = h('button', { style: 'width:100%;margin-top:6px;background:#2e7d32;color:#fff', text: '✅ أرسل الاستلام' });
      var cu = c.cust || null; var mt = '';
      var ok = function () { send.disabled = !(shots.every(Boolean) && cks.every(Boolean) && (!c.match || (mt && (mt !== 'diff' || (note && note.value.trim().length >= 3))))); };
      // 🔎 ١٨ نوف (Addax «نفذ»): شريط أصفر «ملاحظة العميل» — السبب · العيب · كلامه · صوره
      if (c.match && cu) box.appendChild(h('div', { style: 'background:#fff59d;color:#111;border-radius:10px;padding:10px;margin:0 0 8px;white-space:pre-wrap;line-height:1.6' }, [h('div', { style: 'font-weight:800;font-size:17px', text: '📝 ملاحظة العميل' }),
        h('div', { text: [cu.why ? 'السبب: ' + cu.why : '', cu.dtype ? 'العيب: ' + cu.dtype : '', cu.note ? 'كلامه: ' + cu.note : ''].filter(Boolean).join('\n') || 'ما كتب شي' }),
        cu.photos && cu.photos.length ? h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin-top:6px' }, cu.photos.map(function (u) { return h('a', { href: u, target: '_blank', rel: 'noopener' }, [h('img', { src: u, alt: '', style: 'width:80px;height:80px;object-fit:cover;border-radius:6px' })]); })) : null]));
      pcs.forEach(function (x, i) {
        var inp = h('input', { type: 'file', accept: 'image/*', capture: 'environment', style: 'display:none' });
        var th = h('div', { style: 'width:70px;height:70px;border-radius:6px;border:1px dashed #999;flex:none' });
        var ck = h('button', { class: 'l', text: '☐ استلمتها', on: { click: function () { cks[i] = !cks[i]; ck.textContent = cks[i] ? '✓ استلمتها' : '☐ استلمتها'; ck.setAttribute('style', cks[i] ? 'background:#2e7d32;color:#fff' : ''); ok(); } } });
        var sh = h('button', { text: '📷 صوّرها', on: { click: function () { inp.click(); } } });
        inp.addEventListener('change', function () { var f = inp.files && inp.files[0]; if (!f) return; var fr = new FileReader(); fr.onload = function () { var im = new Image(); im.onload = function () {
          var s = Math.min(1, 1280 / Math.max(im.width, im.height)); var cv = document.createElement('canvas'); cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
          var q = 0.7, d = cv.toDataURL('image/jpeg', q); while (d.length > 800000 && q > 0.3) { q -= 0.15; d = cv.toDataURL('image/jpeg', q); }
          shots[i] = d; th.innerHTML = ''; th.appendChild(h('img', { src: d, style: 'width:70px;height:70px;object-fit:cover;border-radius:6px' })); sh.textContent = '📷 صوّر مرة ثانية'; inp.value = ''; ok(); };
          im.src = fr.result; }; fr.readAsDataURL(f); });
        box.appendChild(h('div', { style: 'display:flex;gap:8px;align-items:center;margin:6px 0;flex-wrap:wrap' }, [x.img ? h('img', { src: x.img, alt: '', style: 'width:70px;height:70px;flex:none;border-radius:6px;object-fit:cover' }) : null,
          h('div', { style: 'flex:1;min-width:120px' }, [h('b', { text: (i + 1) + '. ' + (x.name || '') }), x.size ? h('div', { text: 'مقاس ' + x.size }) : null]), th, ck, sh, inp]));
        // ⚠ ٢٤ نوف ليل (Addax «نفذ»): فيها عيب ⇒ امسح باركود القطعة المعيبة ثم صوّر العيب ⇒ يوصل الأونر
        var dbx = h('div', { style: 'margin:0 0 8px' }); var dinp = h('input', { type: 'file', accept: 'image/*', capture: 'environment', style: 'display:none' }); var dcode = null;
        var df = h('button', { style: 'width:100%;background:#e65100;color:#fff', text: '⚠ فيها عيب؟ امسح باركودها' });
        var dph = h('button', { style: 'width:100%;margin-top:4px;display:none;background:#b71c1c;color:#fff', text: '📷 صوّر العيب' });
        df.addEventListener('click', function () { axScan(function (code, ui) { ui.say('⏳ أتأكد…'); var go = function (yes) { api('/match', { c: code, pid: x.pid || x.id, name: x.name, size: x.size || '', sure: yes ? 1 : 0 }).then(function (m) { if (m.confirm) return ui.sure ? ui.sure(m.q, m.img, function () { go(true); }) : (confirm(m.q) ? go(true) : ui.say('✗ امسح القطعة الصح', true)); if (!m.ok) return ui.say(m.error || 'ما تطابق', true); dcode = m.c; ui.say('✓ ' + (m.n || x.name) + ' ' + (m.s || '')); setTimeout(function () { ui.close(); df.textContent = '✓ انمسحت — صوّر العيب تحت'; dph.style.display = 'block'; }, 600); }).catch(function () { ui.say('ما وصل السيرفر — امسح مرة ثانية', true); }); }; go(false); return false; }); });
        dph.addEventListener('click', function () { dinp.click(); });
        dinp.addEventListener('change', function () { var f = dinp.files && dinp.files[0]; if (!f) return; var fr = new FileReader(); fr.onload = function () { var im = new Image(); im.onload = function () {
          var s = Math.min(1, 1280 / Math.max(im.width, im.height)); var cv = document.createElement('canvas'); cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
          var q = 0.7, d = cv.toDataURL('image/jpeg', q); while (d.length > 800000 && q > 0.3) { q -= 0.15; d = cv.toDataURL('image/jpeg', q); }
          dph.disabled = true; dph.textContent = 'يرسل…'; dinp.value = '';
          api('/rdef', { c: dcode, pid: x.pid || x.id, name: x.name, size: x.size || '', photo: d, kind: c.kind, ref: c.id, i: i, order: c.order || c.no || '', cust: (c.name || '') + (c.phone0 ? ' ' + c.phone0 : ''), note: note ? note.value : '' }).then(function (j) {
            if (!j.ok) { dph.disabled = false; dph.textContent = '✗ ' + (j.error || 'ما انحفظ') + ' — صوّر مرة ثانية'; return; }
            df.disabled = true; df.textContent = '⚠ العيب انحفظ ووصل الأونر ✓'; dph.style.display = 'none'; dbx.appendChild(h('img', { src: d, style: 'width:90px;height:90px;object-fit:cover;border-radius:6px;margin-top:4px' }));
            if (note && note.value.indexOf('عيب: ' + x.name) < 0) note.value = (note.value ? note.value + '\n' : '') + '⚠ عيب: ' + x.name + (x.size ? ' ' + x.size : '');
          }).catch(function () { dph.disabled = false; dph.textContent = 'ما وصل السيرفر — صوّر مرة ثانية'; });
        }; im.src = fr.result; }; fr.readAsDataURL(f); });
        [df, dph, dinp].forEach(function (e) { dbx.appendChild(e); }); box.appendChild(dbx);
      });
      if (c.warn) box.appendChild(h('div', { style: 'background:#c62828;color:#fff;font-weight:800;padding:8px;border-radius:8px;margin:6px 0', text: '⚠ ' + c.warn }));
      var note = h('textarea', { placeholder: 'ملاحظة (اختياري): قطعة ناقصة · متسخة · مو نفس المقاس…', style: 'width:100%;margin-top:6px;min-height:60px;font-size:15px;box-sizing:border-box' });
      send.addEventListener('click', function () { send.disabled = true; send.textContent = 'يرسل…'; api(u + 'got', { photos: shots, checks: cks, note: note.value, match: mt || undefined, ack: mt === 'ok' }).then(function (x) { if (!x.ok) { send.disabled = false; send.textContent = '✗ ' + (x.error || 'ما انحفظ') + ' — جرب مرة ثانية'; return; } prepLoad(true); }).catch(function () { send.disabled = false; send.textContent = 'النت ضعيف — جرب مرة ثانية'; }); });
      if (c.match) {
        var yes = h('button', { class: 'l', style: 'flex:1', text: '✅ نعم كلام العميل صحيح' }); var no = h('button', { class: 'l', style: 'flex:1', text: '⚠ غير كلام العميل' });
        var pick = function (v) {
          if (v === 'ok' && cu && cu.fault && !confirm('⚠ المرة الجاية أنت مسؤول عن هذا الخطأ.\nتنكتب غلطة بـ«❗ أغلاطي». موافق؟')) return;
          mt = v; yes.setAttribute('style', 'flex:1;' + (v === 'ok' ? 'background:#2e7d32;color:#fff' : '')); no.setAttribute('style', 'flex:1;' + (v === 'diff' ? 'background:#e65100;color:#fff' : ''));
          note.placeholder = v === 'diff' ? 'لازم: وش الفرق عن كلام العميل؟ (صوّرها فوق)' : 'ملاحظة (اختياري)';
          send.textContent = v === 'diff' ? '📨 إرسال للأونر' : cu && cu.reprint ? '✅ استلمتها — بعدها 🖨 أعد طباعة نفس القطعة' : '✅ أرسل الاستلام'; ok();
        };
        yes.addEventListener('click', function () { pick('ok'); }); no.addEventListener('click', function () { pick('diff'); }); note.addEventListener('input', ok);
        box.appendChild(h('div', { style: 'font-weight:800;margin-top:8px', text: 'القطع مثل كلام العميل؟' })); box.appendChild(h('div', { style: 'display:flex;gap:8px;margin-top:4px' }, [yes, no]));
      }
      box.appendChild(note); box.appendChild(send); ok(); g.parentNode.parentNode.appendChild(box); g.disabled = true;
    };
    // 📷 ٢٦ نوف (Addax نقطة ٩ و١٠ و٢٢): الراجعة بالمسح — صف لكل قطعة وجنبه 📷 ⇒ يمسح باركودها ⇒ «فيها عيب؟ لا / نعم» (نعم = صورة) ⇒ ✓
    //   تبديل/ترجيع (x): تطلع المنتجات والباركود لازم يطابق القطعة · راجع مندوب (m): العدد بس وأي باركود ⇒ ترجع لمخزونها
    var scanBack = function (c, u, g) {
      var isM = c.kind === 'm' || !!c.mk; var box = h('div', { style: 'margin-top:8px;padding:10px;border:2px dashed currentColor;border-radius:10px' });
      var pcs = []; if (isM) { for (var q0 = 0; q0 < (c.left || 0); q0++) pcs.push({}); } else { (c.lines || []).forEach(function (x) { for (var q = 0; q < (x.qty || 1) && pcs.length < c.photos; q++) pcs.push(x); }); while (pcs.length < c.photos) pcs.push({ name: 'قطعة ' + (pcs.length + 1) }); }
      var st = pcs.map(function () { return null; }); // {c, n, s, img, bad, tok, ask}
      var rows = h('div'); var note = h('textarea', { placeholder: 'ملاحظة (اختياري): قطعة ناقصة · متسخة…', style: 'width:100%;margin-top:6px;min-height:50px;font-size:15px;box-sizing:border-box' });
      var send = h('button', { style: 'width:100%;margin-top:6px;background:#2e7d32;color:#fff', text: '✅ خلص — أرسل الاستلام' });
      var cu = c.cust || null;
      if (!isM && cu && (cu.why || cu.dtype || cu.note)) box.appendChild(h('div', { style: 'background:#fff59d;color:#111;border-radius:10px;padding:10px;margin:0 0 8px;white-space:pre-wrap;line-height:1.6' }, [h('div', { style: 'font-weight:800;font-size:17px', text: '📝 ملاحظة العميل' }), h('div', { text: [cu.why ? 'السبب: ' + cu.why : '', cu.dtype ? 'العيب: ' + cu.dtype : '', cu.note ? 'كلامه: ' + cu.note : ''].filter(Boolean).join('\n') })]));
      box.appendChild(h('div', { style: 'font-weight:800;margin-bottom:6px', text: isM ? '🚐 راجع مندوب — ' + pcs.length + ' قطعة: امسح باركود كل وحدة وترجع لمخزونها' : '📷 امسح باركود كل قطعة (' + pcs.length + ')' }));
      var shot = function (cb) { var inp = h('input', { type: 'file', accept: 'image/*', capture: 'environment', style: 'display:none' }); box.appendChild(inp); inp.addEventListener('change', function () { var f = inp.files && inp.files[0]; if (!f) return; var fr = new FileReader(); fr.onload = function () { var im = new Image(); im.onload = function () {
        var s = Math.min(1, 1280 / Math.max(im.width, im.height)); var cv = document.createElement('canvas'); cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        var q = 0.7, d = cv.toDataURL('image/jpeg', q); while (d.length > 800000 && q > 0.3) { q -= 0.15; d = cv.toDataURL('image/jpeg', q); } inp.remove(); cb(d); }; im.src = fr.result; }; fr.readAsDataURL(f); }); inp.click(); };
      var draw = function () {
        rows.innerHTML = ''; var nx = -1; for (var k = 0; k < st.length; k++) if (!st[k] || st[k].ask) { nx = k; break; }
        pcs.forEach(function (x, i) {
          var r = st[i]; var done = r && !r.ask; var im = (r && r.img) || x.img || '';
          var nm = r ? (r.n || x.name || '') + (r.s ? ' · مقاس ' + r.s : '') : isM ? 'قطعة ' + (i + 1) : (x.name || '') + (x.size ? ' · مقاس ' + x.size : '');
          var right;
          if (done) right = h('div', { style: 'font-size:22px;font-weight:900;padding:0 6px;color:' + (r.bad ? '#e65100' : '#2e7d32'), text: r.bad ? '⚠ عيب' : '✓' });
          else if (r && r.ask) right = null;
          else { right = h('button', { style: 'width:72px;font-size:26px;padding:10px;' + (i === nx ? 'background:#1565c0;color:#fff' : 'background:#bbb'), text: '📷' }); if (i !== nx) right.disabled = true; else right.addEventListener('click', function () { scanOne(i, x); }); }
          rows.appendChild(h('div', { style: 'display:flex;gap:8px;align-items:center;margin:6px 0;padding:6px;border-radius:10px;' + (done ? 'background:rgba(46,125,50,.18)' : '') }, [
            h('div', { style: 'font-size:20px;font-weight:900;width:26px;text-align:center', text: String(i + 1) }),
            im ? h('img', { src: im, alt: '', style: 'width:60px;height:60px;flex:none;border-radius:6px;object-fit:cover' }) : null,
            h('div', { style: 'flex:1;min-width:90px;font-weight:700', text: nm }), right]));
          if (r && r.ask) { // فيها عيب؟
            var no = h('button', { style: 'flex:1;background:#2e7d32;color:#fff;font-size:18px', text: 'لا — سليمة ✓' }); var yes = h('button', { style: 'flex:1;background:#b71c1c;color:#fff;font-size:18px', text: 'نعم — صوّر العيب 📷' });
            no.addEventListener('click', function () { r.ask = false; r.bad = false; draw(); });
            yes.addEventListener('click', function () { shot(function (d) { yes.disabled = no.disabled = true; yes.textContent = 'يرسل…';
              api('/rdef', { c: r.c, pid: x.pid || x.id, name: r.n || x.name, size: r.s || x.size || '', photo: d, kind: c.kind, ref: c.id, i: i, order: c.order || c.no || '', cust: (c.name || '') + (c.phone0 ? ' ' + c.phone0 : ''), note: note.value }).then(function (j) {
                if (!j.ok) { yes.disabled = no.disabled = false; yes.textContent = '✗ ' + (j.error || 'ما انحفظ') + ' — صوّر ثاني'; return; } r.ask = false; r.bad = true; r.tok = j.tok; draw();
              }).catch(function () { yes.disabled = no.disabled = false; yes.textContent = 'النت ضعيف — صوّر ثاني'; }); }); });
            rows.appendChild(h('div', { style: 'margin:0 0 8px;padding:8px;border-radius:10px;background:#fff;color:#111' }, [h('div', { style: 'font-weight:900;font-size:18px;margin-bottom:6px', text: 'فيها عيب؟' }), h('div', { style: 'display:flex;gap:8px' }, [no, yes])]));
          }
        });
        var n = st.filter(function (r) { return r && !r.ask; }).length; send.disabled = n < pcs.length; send.textContent = '✅ خلص — أرسل الاستلام (' + n + ' من ' + pcs.length + ')';
      };
      var scanOne = function (i, x) {
        axScan(function (code, ui) { ui.say('⏳ أتأكد…');
          var p = isM ? api('/st/code/' + encodeURIComponent(code)) : api('/match', { c: code, pid: x.pid || x.id, name: x.name, size: x.size || '', sure: true });
          p.then(function (m) { if (!m || !m.ok) return ui.say((m && m.error) || 'ما تطابق', true);
            st[i] = { c: String(m.c || code).toUpperCase(), n: m.n || x.name || '', s: m.s || x.size || '', img: m.img ? (/^https?:|^\//.test(m.img) ? m.img : B + '/' + m.img) : '', ask: true }; ui.say('✓ ' + st[i].n + ' ' + st[i].s); setTimeout(function () { ui.close(); draw(); }, 500);
          }).catch(function () { ui.say('ما وصل السيرفر — امسح مرة ثانية', true); }); return false; }, { title: '📷 القطعة ' + (i + 1) + (isM ? '' : ': ' + (x.name || '') + ' ' + (x.size || '')) });
      };
      send.addEventListener('click', function () { send.disabled = true; send.textContent = 'يرسل…';
        var body = isM ? { codes: st.map(function (r) { return { c: r.c, bad: !!r.bad }; }), checks: st.map(function () { return true; }) } : { scan: st.map(function (r) { return { c: r.c, bad: !!r.bad, tok: r.tok || '' }; }), note: note.value };
        api(u + 'got', body).then(function (x) { if (!x.ok) { send.disabled = false; send.textContent = '✗ ' + (x.error || 'ما انحفظ') + ' — جرب مرة ثانية'; return; } if (x.mis) alert('🔴 ' + x.mis + ' قطعة مو اللي استلمها المندوب — راحت لـAddax وما دخلت المخزون. خلّها على جنب'); prepLoad(true); }).catch(function () { send.disabled = false; send.textContent = 'النت ضعيف — جرب مرة ثانية'; }); });
      if (c.warn) box.appendChild(h('div', { style: 'background:#c62828;color:#fff;font-weight:800;padding:8px;border-radius:8px;margin:6px 0', text: '⚠ ' + c.warn }));
      box.appendChild(rows); if (!isM) box.appendChild(note); box.appendChild(send); draw(); g.parentNode.parentNode.appendChild(box); g.disabled = true;
    };
    // ☑ ١٨ نوف (Addax «ونفذ اقتراحك»): «استلمتها» بلا صور (المتجر المتنقل) = ✓ لكل قطعة قبل الإرسال
    var checkOnly = function (c, u, g) {
      var box = h('div', { style: 'margin-top:8px;padding:10px;border:2px dashed currentColor;border-radius:10px' });
      var need = c.left || (c.lines || []).length; var cks = (c.lines || []).map(function () { return false; });
      var send = h('button', { style: 'width:100%;margin-top:6px;background:#2e7d32;color:#fff', text: '✅ أرسل الاستلام' });
      var ok = function () { var n = cks.filter(Boolean).length; send.disabled = n !== need; send.textContent = '✅ أرسل الاستلام (' + n + ' من ' + need + ')'; };
      var lbl = function (x, on) { return (on ? '✓ ' : '☐ ') + (x.name || '') + (x.size ? ' · مقاس ' + x.size : ''); };
      box.appendChild(h('div', { style: 'font-weight:700', text: 'علّم ✓ على كل قطعة استلمتها (' + need + ')' }));
      (c.lines || []).forEach(function (x, i) { var ck = h('button', { class: 'l', text: lbl(x, false) }); ck.setAttribute('style', 'width:100%;margin:4px 0'); ck.addEventListener('click', function () { cks[i] = !cks[i]; ck.textContent = lbl(x, cks[i]); ck.setAttribute('style', 'width:100%;margin:4px 0' + (cks[i] ? ';background:#2e7d32;color:#fff' : '')); ok(); }); box.appendChild(ck); });
      send.addEventListener('click', function () { send.disabled = true; send.textContent = 'يرسل…'; api(u + 'got', { checks: cks }).then(function (x) { if (!x.ok) { send.disabled = false; send.textContent = '✗ ' + (x.error || 'ما انحفظ'); return; } prepLoad(true); }).catch(function () { send.disabled = false; send.textContent = 'النت ضعيف — جرب مرة ثانية'; }); });
      ok(); box.appendChild(send); g.parentNode.parentNode.appendChild(box); g.disabled = true;
    };
    // 🔍 ١٨ نوف: Addax يفحص قطع برا الرياض قبل البوليصة
    // 📦 ٢٤ نوف ليل (Addax «نفذ»): الراجعة نافذتين — داخل الرياض · خارج الرياض
    var BOUT = function (c) { return c.riyadh === false || c.tone === 'black'; };
    var BL = (M.back || []).filter(function (c) { return M.btab === 'out' ? BOUT(c) : !BOUT(c); });
    if (M.tab === 'back') { M.btab = M.btab || 'in'; var nIn = (M.back || []).filter(function (c) { return !BOUT(c); }).length; var nOut = (M.back || []).length - nIn + (M.inspect || []).length;
      BL = (M.back || []).filter(function (c) { return M.btab === 'out' ? BOUT(c) : !BOUT(c); });
      app.appendChild(h('div', { class: 'tabs' }, [['in', '🚐 راجع مندوب (' + nIn + ')'], ['out', '📦 راجع iMile (' + nOut + ')']].map(function (t) { return h('button', { class: M.btab === t[0] ? 'on' : '', text: t[1], on: { click: function () { M.btab = t[0]; prepList(); } } }); })));
      if (M.btab === 'in' && !nIn && nOut) app.appendChild(h('div', { class: 'msg', text: 'ما فيه راجع من المندوب — شوف «راجع iMile» (' + nOut + ')' }));
      if (M.btab === 'out' && !nOut && nIn) app.appendChild(h('div', { class: 'msg', text: 'ما فيه راجع من iMile — شوف «راجع مندوب» (' + nIn + ')' }));
      // 📷 ٢٤ نوف (Addax «نفذ»): صوّر بوليصة iMile ⇒ اسم العميل وجواله وطلب زد (كل الترجيعات القديمة والجديدة — /imr)
      // 📦 ٢٦ نوف (Addax «نفذ» #12): شحنة iMile رجعت (العميل ما استلم) ⇒ كل قطعة: المجرودة بالمسح · الباقي ✓ ⇒ «رجّعها للمخزون»
      var rtoEl = function (W, wb) {
        var box = h('div', { style: 'margin-top:8px;padding:10px;border-radius:10px;background:#fff;color:#111' });
        if (W.got) { box.appendChild(h('div', { style: 'font-weight:900;font-size:18px;color:#1b5e20', text: '✅ رجعت للمخزون قبل — ' + (W.by || '') + ' · ' + new Date(W.at).toLocaleDateString('en-GB') })); (W.lines || []).forEach(function (l) { box.appendChild(h('div', { text: (l.how === 'scan' ? '✅ ' : '☑ ') + l.name + (l.size ? ' — ' + l.size : '') })); }); return box; }
        box.appendChild(h('div', { style: 'font-weight:900;font-size:19px', text: '📦 شحنة راجعة — رجّع قطعها للمخزون' }));
        box.appendChild(h('div', { style: 'font-size:14px;margin-bottom:4px', text: 'طلب ' + W.order + ' · ' + (W.name || '') + ' · ' + (W.city || '') }));
        var sc = {}, tk = {}, msg = h('div', { style: 'font-weight:800;margin-top:6px' });
        var go = h('button', { style: 'width:100%;margin-top:8px;background:#111;color:#fff;font-weight:800;font-size:17px', text: '✅ رجّعها للمخزون' });
        var ready = function () { var ok = AXF() || W.items.every(function (x, i) { return x.counted ? !!sc[i] : !!tk[i]; }); /* 👑 #813/#815 (Addax ٨ ديس «نفّذ»): Addax يرجّعها بلا مسح ولا ✓ */ go.disabled = !ok; go.style.opacity = ok ? '1' : '.5'; };
        W.items.forEach(function (x, i) {
          var row = h('div', { style: 'display:flex;gap:8px;align-items:center;margin:6px 0;padding-top:6px;border-top:1px solid #ddd' });
          if (x.img) row.appendChild(h('img', { src: x.img, style: 'width:54px;height:54px;object-fit:cover;border-radius:8px;flex:none' }));
          row.appendChild(h('div', { style: 'flex:1;font-weight:800', text: x.name + (x.size ? ' — ' + x.size : '') }));
          var bt = h('button', { style: 'flex:none;font-weight:800;font-size:15px;padding:8px 10px;background:#eee;color:#111', text: x.counted ? '📷 امسحها' : '☐ وصلت' });
          bt.addEventListener('click', function () {
            if (!x.counted) { tk[i] = !tk[i]; bt.textContent = tk[i] ? '☑ وصلت' : '☐ وصلت'; bt.style.background = tk[i] ? '#c8e6c9' : '#eee'; ready(); return; }
            axScan(function (code) { api('/match', { c: code, pid: x.pid, name: x.name, size: x.size, sure: 1 }).then(function (m) { if (!m.ok) { msg.style.color = '#b71c1c'; msg.textContent = m.error || '✗ مو القطعة'; return; } sc[i] = m.c; bt.textContent = '✅ ' + m.c; bt.style.background = '#c8e6c9'; msg.textContent = ''; ready(); }).catch(function () { msg.textContent = 'ما وصل السيرفر'; }); }, { title: '📷 ' + x.name + (x.size ? ' ' + x.size : '') });
          });
          row.appendChild(bt); box.appendChild(row);
          if (!x.counted) box.appendChild(h('div', { style: 'font-size:12px;color:#666;margin-top:-4px', text: 'منتجها ما انجرد بعد — ✓ بس، ما تزيد الكمية' }));
        });
        go.addEventListener('click', function () { go.disabled = true; go.textContent = '…يحفظ'; api('/imr-back', { order: W.order, waybill: wb || '', scans: sc, ticks: Object.keys(tk).filter(function (k) { return tk[k]; }).map(Number) }).then(function (j) { if (!j.ok) { go.disabled = false; go.textContent = '✅ رجّعها للمخزون'; msg.style.color = '#b71c1c'; msg.textContent = j.error || 'ما انحفظ'; return; } box.innerHTML = ''; box.appendChild(h('div', { style: 'font-weight:900;font-size:19px;color:#1b5e20', text: '✅ رجعت للمخزون — ' + j.n + ' قطعة زادت' + (j.ticks ? ' · ' + j.ticks + ' ✓ بلا جرد' : '') })); }).catch(function () { go.disabled = false; go.textContent = '✅ رجّعها للمخزون'; msg.textContent = 'ما وصل — جرّب ثاني'; }); });
        box.appendChild(go); box.appendChild(msg); ready(); return box;
      };
      if (M.btab === 'out') {
        var imr = h('div', { style: 'background:#111;color:#fff;border-radius:12px;padding:10px;margin:0 0 10px' });
        var imb = h('button', { style: 'width:100%;background:#fff;color:#111;font-weight:800;font-size:17px', text: '📷 امسح بوليصة iMile — يطلع الطلب' });
        var imt = h('input', { type: 'text', inputmode: 'numeric', placeholder: 'ما طلع؟ اكتب رقم الشحنة أو آخر 4 أرقام أو رقم طلب زد واضغط Enter', style: 'width:100%;margin-top:6px;font-size:16px;box-sizing:border-box' });
        var imo = h('div', { style: 'margin-top:8px;font-size:17px;line-height:1.7' });
        var imUnk = ''; // 🧾 ٢٦ نوف (نقطة ١٣ و٢١): ملصق RRC ما عرفناه ⇒ يكتب الرقم/آخر ٤ ⇒ نربطه عشان المرة الجاية يطلع بالمسح
        var imShow = function (code) {
          code = String(code || '').trim().replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); if (!code) return;
          imo.textContent = '⏳ أدوّر ' + code + '…';
          api('/imr/' + encodeURIComponent(code)).then(function (r) {
            imo.innerHTML = '';
            if (r && r.many) { imo.appendChild(h('div', { style: 'color:#ffd54f;font-weight:800', text: r.error })); r.many.forEach(function (m) { var b = h('button', { style: 'display:block;width:100%;margin:4px 0;background:#fff;color:#111;font-size:16px', text: (m.name || '—') + ' · طلب ' + (m.order || '—') + ' · …' + String(m.waybill).slice(-6) }); b.addEventListener('click', function () { imt.value = m.waybill; imShow(m.waybill); }); imo.appendChild(b); }); return; }
            if (!r || !r.ok) { if (r && r.unknown) { imUnk = r.code; setTimeout(function () { imt.value = ''; imt.focus(); }, 30); } imo.appendChild(h('div', { style: 'color:#ff8a80;font-weight:800', text: '✗ ' + ((r && r.error) || 'ما لقيتها') })); return; }
            if (imUnk && imUnk !== String(r.waybill).toUpperCase()) { var u = imUnk; imUnk = ''; api('/imr-link', { code: u, waybill: r.waybill }).catch(function () {}); imo.appendChild(h('div', { style: 'color:#a5d6a7;font-size:14px', text: '🔗 ربطت الملصق ' + u + ' بهالبوليصة — المرة الجاية يطلع بالمسح' })); }
            [['👤 ', r.name || '—'], ['📱 ', r.phone || '—'], ['🧾 طلب زد: ', r.order || '—'], ['🚚 بوليصة: ', r.waybill + (r.status ? ' · ' + r.status : '')], ['👕 ', r.items || ''], ['📅 ', r.created || '']].forEach(function (x) { if (x[1]) imo.appendChild(h('div', { style: x[0] === '🧾 طلب زد: ' ? 'font-weight:800;font-size:20px' : '', text: x[0] + x[1] })); });
            // 🔁 ٢٦ نوف (Addax): نفس المسح يطلّع طلب العميل اللي سواه من رابط التبديل + زر الاستلام
            var X = r.x;
            if (!X && r.wo) { imo.appendChild(rtoEl(r.wo, r.waybill)); return; } // 📦 ٢٦ نوف (Addax #12): شحنة راجعة ⇒ قطع طلب زد ⇒ مسح ⇒ المخزون
            if (!X) { imo.appendChild(h('div', { style: 'margin-top:8px;padding:8px;border-radius:10px;background:#333;color:#ffd54f;font-weight:700', text: 'ℹ ما فيه طلب تبديل/ترجيع من الرابط لهالطلب' })); return; }
            var xb = h('div', { style: 'margin-top:8px;padding:10px;border-radius:10px;background:#fff;color:#111' });
            xb.appendChild(h('div', { style: 'font-weight:900;font-size:19px', text: (X.kind === 'return' ? '↩️ طلب ترجيع' : '🔁 طلب تبديل') + ' من الرابط' + (X.test ? ' · 🧪 تجربة' : '') }));
            (X.lines || []).forEach(function (l) {
              var row = h('div', { style: 'display:flex;gap:8px;align-items:center;margin:6px 0;padding-top:6px;border-top:1px solid #ddd' });
              if (l.img) row.appendChild(h('img', { src: l.img, style: 'width:54px;height:54px;object-fit:cover;border-radius:8px;flex:none' }));
              row.appendChild(h('div', { style: 'flex:1' }, [h('div', { style: 'font-weight:800', text: 'راجعة: ' + l.name + (l.size ? ' — ' + l.size : '') + (l.qty > 1 ? ' ×' + l.qty : '') }), h('div', { style: 'font-weight:900;font-size:18px;color:' + (l.to ? '#1b5e20' : '#b71c1c'), text: l.to ? '⇐ يبي: ' + l.to : '⇐ ترجيع (بلا بديل)' })]));
              xb.appendChild(row);
            });
            if ((X.extras || []).length) xb.appendChild(h('div', { style: 'font-weight:700', text: '➕ زيادة: ' + X.extras.join(' · ') }));
            if (X.why || X.dtype) xb.appendChild(h('div', { text: 'السبب: ' + [X.why, X.dtype].filter(Boolean).join(' · ') }));
            if (X.note) xb.appendChild(h('div', { text: '📝 العميل: ' + X.note }));
            var xc = (M.back || []).filter(function (c) { return c.kind === 'x' && c.id === X.token && !c.undo; })[0];
            if (xc) { var xu = '/back/x/' + encodeURIComponent(xc.id) + '/'; var xg = h('button', { style: 'width:100%;margin-top:8px;background:#111;color:#fff;font-weight:800;font-size:17px', text: xc.scanBack ? '✅ استلمتها — 📷 امسح كل قطعة (' + xc.photos + ')' : '✅ استلمتها' }); xg.addEventListener('click', function () { if (xc.scanBack) scanBack(xc, xu, xg); else if (xc.perPiece) perPiece(xc, xu, xg); else if (xc.photos) gotPhotos(xc, xu, xg); else checkOnly(xc, xu, xg); }); xb.appendChild(xg); }
            else xb.appendChild(h('div', { style: 'margin-top:6px;font-weight:800;color:' + (X.got ? '#1b5e20' : '#b71c1c'), text: X.got ? '✅ مستلمة قبل' : X.stop ? '⛔ الطلب موقوف — كلّم Addax' : X.test ? 'تجربة — ما لها كرت استلام' : '⏳ iMile ما سجّلت وصولها للحين — كرت الاستلام يطلع بعدها' }));
            imo.appendChild(xb);
          }).catch(function () { imo.textContent = 'ما وصل السيرفر — جرّب ثاني'; });
        };
        imb.addEventListener('click', function () { axScan(function (code) { imt.value = code; imShow(code); }, { title: '📷 بوليصة iMile' }); });
        imt.addEventListener('keydown', function (e) { if (e.key === 'Enter') imShow(imt.value); });
        imr.appendChild(imb); imr.appendChild(imt); imr.appendChild(imo); app.appendChild(imr);
      }
    }
    if (M.tab === 'back' && M.btab === 'out' && (M.inspect || []).length) {
      app.appendChild(h('h3', { text: '🔍 افحص قبل البوليصة (' + M.inspect.length + ')' }));
      M.inspect.forEach(function (c) {
        var a = h('button', { style: 'flex:1;background:#2e7d32;color:#fff', text: '✅ سليمة' + (c.kind === 'exchange' ? ' — جهّز البديل' : '') }); a.addEventListener('click', function () { act('/in/' + c.token + '/ok', a); });
        var d = h('button', { style: 'flex:1;background:#c62828;color:#fff', text: '⚠ عيب' }); d.addEventListener('click', function () { act('/in/' + c.token + '/defect', d); });
        app.appendChild(h('div', { class: 'card', style: 'margin:8px 0;padding:10px;border-radius:12px;background:#111;color:#fff' + (c.late ? ';outline:4px solid #d32f2f' : '') }, [
          h('div', { style: 'font-size:18px;font-weight:800', text: (c.kind === 'return' ? '↩️ ترجيع' : '🔁 تبديل') + ' · ' + (c.city || 'برا الرياض') + (c.late ? ' · ⏰ متأخر' : '') }),

          c.note ? h('div', { style: 'background:#c62828;padding:6px;border-radius:6px;margin:4px 0', text: '📝 ' + c.note }) : null,
          h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin:6px 0' }, (c.photos || []).map(function (p) { return h('a', { href: p, target: '_blank', rel: 'noopener' }, [h('img', { src: p, alt: '', style: 'width:96px;height:96px;object-fit:cover;border-radius:8px' })]); })),
        ].concat(pics(c.lines)).concat([h('b', { style: 'display:block;margin-top:6px', text: (c.name || '') + ' · ' + (c.phone0 || '') + ' · طلب ' + c.order + (c.kind === 'return' ? ' · مبلغه ' + c.amount + ' ر.س' : '') }), h('div', { style: 'display:flex;gap:8px;margin-top:8px' }, [a, d])])));
      });
    }
    if (M.tab === 'back' && BL.length) {
      app.appendChild(h('h3', { text: '📦 قطع راجعة — استلمتها؟ (' + BL.length + ')' }));
      BL.forEach(function (c) {
        var u = '/back/' + c.kind + '/' + encodeURIComponent(c.id) + '/';
        // ↩ ١٨ نوف: دقيقة تراجع بعد «استلمتها» (الضغط بالغلط)
        if (c.undo) { var ub = h('button', { class: 'l', style: 'width:100%;margin-top:6px', text: '↩ تراجع — رجّعها (دقيقة)' }); ub.addEventListener('click', function () { act(u + 'undo', ub); }); app.appendChild(h('div', { class: 'card', style: 'margin:8px 0;padding:10px;border-radius:12px;border:2px dashed #111' }, [h('b', { text: '✅ انحفظ الاستلام — ' + c.title }), h('div', { text: (c.name || '') + (c.order ? ' · طلب ' + c.order : '') }), ub])); return; }
        var g = h('button', { style: 'flex:1', text: c.scanBack ? '✅ استلمتها — 📷 امسح كل قطعة (' + (c.kind === 'm' ? c.left : c.photos) + ')' : c.perPiece ? '✅ استلمتها — ✓ وصورة لكل قطعة (' + c.photos + ') 📷' : c.photos ? '✅ استلمتها — صوّر ' + c.photos + ' صور 📷' : '✅ استلمتها — ✓ لكل قطعة' }); if (AXF()) g.textContent = '👑 استلمتها — بلا تصوير ولا مسح'; g.addEventListener('click', function () { if (AXF()) { g.disabled = true; g.textContent = 'يرسل…'; api(u + 'got', { ax: 1 }).then(function (x) { if (!x.ok) { g.disabled = false; g.textContent = '✗ ' + (x.error || 'ما انحفظ'); return; } if (x.miss && x.miss.length) alert('دخل المخزون ' + (x.inN || 0) + ' · ما انطابق: ' + x.miss.join('، ')); prepLoad(true); }).catch(function () { g.disabled = false; g.textContent = 'النت ضعيف — جرب مرة ثانية'; }); return; } /* 👑 #813/#815 (Addax ٨ ديس «نفّذ») */ if (c.scanBack) scanBack(c, u, g); else if (c.perPiece) perPiece(c, u, g); else if (c.photos) gotPhotos(c, u, g); else checkOnly(c, u, g); });
        var l = h('button', { class: 'l', style: 'flex:1', text: '✗ ما وصلت' }); l.addEventListener('click', function () { var nt = window.prompt('وش صار؟ (ملاحظة ترجع للمندوب — اختياري)', ''); if (nt === null) return; l.disabled = true; l.textContent = 'يرسل…'; api(u + 'lost', { note: nt }).then(function (x) { if (!x.ok) { l.textContent = '✗ ' + (x.error || 'ما انحفظ'); return; } prepLoad(true); }).catch(function () { l.disabled = false; l.textContent = 'النت ضعيف — جرّب مرة ثانية'; }); });
        var drv = (c.dnote || (c.dpu || []).length) ? h('div', { style: 'background:#fff;color:#111;border-radius:10px;padding:8px;margin:6px 0' }, [c.dnote ? h('div', { style: 'font-weight:800;white-space:pre-wrap', text: '📝 المندوب: ' + c.dnote }) : null, (c.dpu || []).length ? h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin-top:4px' }, c.dpu.map(function (p) { return h('a', { href: p, target: '_blank', rel: 'noopener' }, [h('img', { src: p, alt: 'صورة المندوب', style: 'width:72px;height:72px;object-fit:cover;border-radius:8px' })]); })) : null]) : null;
        // ✕ #824/#825 (Addax ٨ ديس «نفّذ»): رابط Addax بس — ✕ على الكرت (المندوب = تنشال من عهدته بلا مخزون · الباقي يختفي من المستودع ويرجع بـ«↩ رجّع») + ✗ لكل قطعة بعهدة المندوب + عمر الكرت
        var bx = function (lab, sty, fn) { return h('button', { class: 'l', style: 'flex:none;margin:0 6px;padding:6px 10px;font-size:15px;font-weight:800;background:#fff;' + sty, text: lab, on: { click: function (e) { e.stopPropagation(); fn(e.target); } } }); };
        var bgo = function (b, p, body, ok) { b.disabled = true; api(p, body).then(function (j) { if (!j.ok) alert(j.error || 'ما صار'); else if (ok) alert(ok); prepLoad(true); }).catch(function () { alert('ما وصل — تأكد من النت'); prepLoad(true); }); };
        var BX = !M.own ? null : c.kind === 'd' ? bx('✕', 'color:#c62828', function (b) { if (confirm('تشيل الكرت كله من عهدة المندوب؟ ولا قطعة تدخل المخزون — وينشال من تطبيق المندوب بعد')) bgo(b, u + 'hdrop', {}, '🗑 انشال من العهدة — ما دخل المخزون'); })
          : bx(c.ohid ? '↩ رجّع' : '✕', c.ohid ? 'color:#2e7d32' : 'color:#c62828', function (b) { if (!c.ohid && !confirm('تشيل هذا الكرت من تطبيق المستودع؟ (ما يتغير شي ثاني — وترجعه بأي وقت)')) return; bgo(b, '/oh', { key: 'b:' + c.kind + ':' + c.id, act: c.ohid ? 'show' : 'hide' }); });
        var bage = c.at ? WAGE(c) : '';
        var bpics = function (L) { return !(M.own && c.kind === 'd') ? pics(L) : L.map(function (x) { var r = pics([x])[0]; r.appendChild(h('button', { class: 'l', style: 'flex:none;margin-inline-start:auto;padding:6px 12px;font-size:18px;font-weight:900;background:#fff;color:#c62828', text: '✗', on: { click: function (e) { if (confirm('تشيل «' + x.name + (x.size ? ' ' + x.size : '') + '» من عهدة المندوب؟ ما تدخل المخزون')) bgo(e.target, u + 'hdrop', { pcs: [(x.name || '') + '|' + (x.size || '')] }); } } })); return r; }); };
        app.appendChild(h('div', { class: 'card', style: 'margin:8px 0;padding:10px;border-radius:12px;' + TONE(c.ex ? 'red' : c.tone) + (c.ohid ? ';opacity:.45' : '') }, [
          h('div', { style: 'font-size:18px;font-weight:800;display:flex;align-items:center' }, [h('span', { style: 'flex:1', text: c.title + (bage ? ' · ' + bage : '') }), BX]),
          c.ohid ? h('div', { style: 'font-weight:800', text: '🗑 شلته — المستودع ما يشوفه' }) : null,
          c.city && c.tone === 'black' ? h('div', { text: '📍 ' + c.city }) : null,
          c.of ? h('div', { class: 'muted', text: 'باقي ' + c.left + ' من ' + c.of + ' قطعة' }) : null,
          drv,
        ].concat((c.kind === 'm' || c.mk) && c.scanBack ? [h('div', { style: 'font-size:22px;font-weight:900;margin:6px 0', text: '🚐 ' + c.left + ' قطعة راجعة' })] : bpics(c.lines || [])).concat([h('b', { style: 'display:block;margin-top:6px', text: (c.no ? '#' + c.no + ' · ' : '') + (c.name || '') + (c.phone0 ? ' · ' + c.phone0 : '') + (c.order ? ' · طلب ' + c.order : '') }), h('div', { style: 'display:flex;gap:8px;margin-top:8px' }, [g, l])])));
      });
    }
    if (M.tab === 'back') { if (!nB) app.appendChild(h('div', { class: 'msg', text: 'ما فيه قطع راجعة ✓' })); return; }
    // 🏬 ١٨ نوف (دفعة ٣أ): طلبات زد — الرياض بني · شحن «متجر متقل» بيج · برا الرياض أسود · المخفية رمادي
    if (M.tab === 'out' || M.tab === 'hid') {
      var L = WO.filter(function (c) { return c.tab === M.tab; });
      if (M.tab === 'out') {
        // 🖨 دفعة ٣ب: بوليصات iMile — ملف PDF واحد للي ما انطبعت (زد يطلّع البوليصة بعد «جاهز»)
        var nb = WO.filter(function (c) { return !c.riyadh && c.waybill && !c.billAt; }).length; var nr = WO.filter(function (c) { return !c.riyadh && c.waybill && c.billAt && Date.now() - c.billAt < 2 * 864e5; }).length;
        var bb = h('button', { style: 'width:100%;margin-bottom:6px;background:#111;color:#fff;font-size:17px', text: '🖨 طباعة بوليصات iMile (' + nb + ')' });
        if (!nb) bb.disabled = true; else bb.addEventListener('click', function () { printGo(B.replace('/mp/', '/wp/') + '/wo-bills.pdf', nb + ' بوليصة'); });
        app.appendChild(bb);
        if (nr) app.appendChild(h('button', { class: 'l', style: 'width:100%;margin-bottom:8px', text: '↻ إعادة طباعة بوليصات آخر يومين (' + (nb + nr) + ')', on: { click: function () { printGo(B.replace('/mp/', '/wp/') + '/wo-bills.pdf?all=1', 'مرة ثانية ' + (nb + nr) + ' بوليصة'); } } }));
        app.appendChild(h('div', { class: 'muted', style: 'margin:0 0 8px', text: 'البوليصة تطلع هنا لحالها بعد ما الطلب يصير «جاهز» بزد (يمكن 15 دقيقة)' }));
      }
      if (M.tab === 'hid' && (M.xdone || []).length) { // 🔁 #390: تبديل الرياض جاهز — يختفي لما المندوب يمسحه
        app.appendChild(h('h3', { text: '🔁 تبديل الرياض — جاهز، ينتظر مسح المندوب (' + M.xdone.length + ')' }));
        M.xdone.forEach(function (c) { app.appendChild(h('div', { style: 'background:#e0e0e0;color:#111;border-radius:12px;padding:12px;margin:0 0 8px' }, [h('div', { style: 'font-weight:800', text: '#' + c.order + ' · ' + c.name }), h('div', { text: c.district || '' }), h('div', { style: 'white-space:pre-wrap;font-size:14px', text: c.lines.map(function (x) { return '• ' + x.name + (x.size ? ' · ' + x.size : '') + (x.qty > 1 ? ' ×' + x.qty : ''); }).join('\n') }), h('a', { href: B.replace('/mp/', '/wp/') + '/xp/' + encodeURIComponent(c.token) + '/label', target: '_blank', rel: 'noopener', style: 'display:block;text-align:center;background:#fff;color:#111;border-radius:10px;padding:12px;margin-top:8px;font-weight:800;text-decoration:none' }, ['🏷 أعد طباعة البوليصة'])])); });
      }
      if (M.tab === 'hid') app.appendChild(h('div', { class: 'muted', style: 'margin:0 0 8px', text: 'اللي اكتمل تجهيزها — تختفي لحالها لما زد يقول: الرياض «تم التوصيل» · برا الرياض «جاري التوصيل»' }));
      if (!L.length && !XP.length) app.appendChild(h('div', { class: 'msg', text: M.tab === 'out' ? 'ما فيه طلبات برا الرياض تنتظر التجهيز ✓' : 'ما فيه شي مخفي' }));
      L.forEach(woRow);
      if (M.tab === 'hid') { var rd = M.list.filter(function (r) { return r.status === 'ready'; }); if (rd.length) { app.appendChild(h('h3', { text: '🚐 المتجر المتنقل — تجهّزت وعند المندوب (' + rd.length + ')' })); rd.forEach(row); } var dn = M.list.filter(function (r) { return ['new', 'ready'].indexOf(r.status) < 0; }); if (dn.length) { app.appendChild(h('h3', { text: '🚐 المتجر المتنقل — اللي انقفلت (' + dn.length + ')' })); dn.forEach(row); } }
      return;
    }
    var ryd = WO.filter(function (c) { return c.tab === 'ryd'; });
    // 🚐 ١٨ نوف (Addax): المتجر المتنقل فوق (له موعد) — اللي تجهّز ينتقل للمخفية
    var mNew = M.list.filter(function (r) { return r.status === 'new'; });
    if (!mNew.length && !ryd.length && !XP.length) app.appendChild(h('div', { class: 'msg', text: 'ما فيه طلبات الحين.' }));
    // 📅 ١٦ نوف: القريبة فوق (حسب يوم الزيارة) ⇒ «طلبات بعدين» (الزيارة بعد أكثر من ٣ أيام — لا تجهّزها بدري) ⇒ المقفولة
    function row(r) {
      var msb = canSel(r) ? selBox(r) : null; if (msb) msb.setAttribute('data-sel', selKey(r));
      app.appendChild(h('div', { class: 'row', style: 'cursor:pointer;background:#efe3cc;color:#111' + (r.status === 'new' && !r.later ? ';border:2px solid #111' : '') + (r.later ? ';opacity:.75' : '') + (r.ohid ? ';opacity:.45' : ''), on: { click: function () { prepOpen(r); } } }, [msb,
        h('div', { style: 'flex:1' }, [h('b', { text: (r.no ? '#' + r.no + ' · ' : '') + r.name + ' · ' + r.phone0 }), M.own && r.src ? h('div', { style: 'font-size:13px;font-weight:700;margin:2px 0', text: r.src + ' · ' + (r.result || ('⏳ ' + (LBL[r.status] || r.status))) }) : null, r.cx && r.cx.status === 'pending' ? h('div', { style: 'color:#c62828;font-weight:800', text: '⏳ طلب إلغاء عند الأونر' }) : null, NOTES(r).length ? h('div', {}, NOTES(r).map(function (n) { return h('div', { style: NOTE + ';font-size:13px;padding:4px 8px;margin:4px 0', text: '📝 ' + n.text + ' (' + NTM(n) + ')' }); })) : null, r.whenTxt ? h('div', { text: r.whenTxt }) : null, h('div', { class: 'muted', text: r.items.length + ' قطعة · ' + new Date(r.at).toLocaleString('ar-SA-u-ca-gregory-nu-latn', { dateStyle: 'short', timeStyle: 'short' }) + (r.reasonText ? ' · ' + r.reasonText : '') })]),
        h('span', { text: LBL[r.status] || r.status }), OH(r),
      ]));
    };
    var near = mNew.filter(function (r) { return !r.later; });
    var later = mNew.filter(function (r) { return r.later; });
    if (near.length) { app.appendChild(h('h3', { text: '🚐 المتجر المتنقل (' + near.length + ')' })); near.forEach(row); }
    if (ryd.length) { app.appendChild(h('h3', { text: '🟤 طلبات زد — الرياض (' + ryd.length + ')' })); ryd.forEach(woRow); }
    if (later.length) { app.appendChild(h('h3', { text: '🗓 المتجر المتنقل بعدين (' + later.length + ') — الزيارة بعد أكثر من 3 أيام، لا تجهّزها بدري' })); later.forEach(row); }
  }
  // 🎨 ٢٦ نوف (Addax): كل ملاحظة لونها حسب وجهتها — 📦 المستودع برتقالي · 🚐 المندوب أزرق · 📦🚐 الاثنين بنفسجي
  var NCOL = { w: ['#fff3e0', '#e65100', '#ef6c00', '📦 للمستودع'], d: ['#e3f2fd', '#0d47a1', '#1565c0', '🚐 للمندوب'], wd: ['#f3e5f5', '#4a148c', '#6a1b9a', '📦🚐 للمستودع والمندوب'] };
  var NBOX = function (t, to, big) { var k = NCOL[to] || NCOL.w; return h('div', { style: 'background:' + k[0] + ';color:' + k[1] + ';border:2px solid ' + k[2] + ';border-inline-start:8px solid ' + k[2] + ';border-radius:10px;padding:' + (big ? '10px' : '4px 8px') + ';margin:4px 0;font-weight:800;white-space:pre-wrap;font-size:' + (big ? '17px' : '14px') }, [h('div', { style: 'font-size:12px;opacity:.85', text: '📝 من Addax · ' + k[3] }), h('div', { text: t })]); };
  var NBOXES = function (arr, cols, big) { return (arr || []).map(function (t, i) { return NBOX(t, (cols || [])[i], big); }); };
  var XYEL = 'display:inline-block;background:#ffeb3b;color:#111;font-weight:900;font-size:16px;border-radius:6px;padding:2px 10px;margin:4px 0';
  var WOTONE = function (c) { return c.tab === 'hid' ? 'background:#e0e0e0;color:#111' : c.store === 'riot' ? 'background:#0277bd;color:#fff' /* 🟦 #762 رايوت: سماوي غامق */ : c.gift1 ? 'background:#6a1b9a;color:#fff' : !c.riyadh ? 'background:#111;color:#fff' : 'background:#6d4c41;color:#fff'; };
  // 🟦 #762 (Addax «يقدر يكبر صورة المنتج يشوف وش طباعه من الامام وش من الخلف»): صورتين أمام/خلف · ضغطة ⇒ تكبر الشاشة كاملة
  function RZOOM(L, k) { var ov = h('div', { style: 'position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px' });
    var lab = h('div', { style: 'color:#fff;font-size:22px;font-weight:900;margin-bottom:8px' }); var im = h('img', { alt: '', style: 'max-width:100%;max-height:78vh;object-fit:contain;background:#fff;border-radius:8px;touch-action:pinch-zoom' });
    var show = function () { im.src = L[k]; lab.textContent = (k === 0 ? 'الأمام' : k === 1 ? 'الخلف' : 'صورة ' + (k + 1)) + ' (' + (k + 1) + ' من ' + L.length + ')'; }; show();
    var row = h('div', { style: 'display:flex;gap:10px;margin-top:10px' }); if (L.length > 1) row.appendChild(h('button', { class: 'l', style: 'font-size:20px;padding:10px 18px', text: 'الصورة الثانية ⇄', on: { click: function (e) { e.stopPropagation(); k = (k + 1) % L.length; show(); } } }));
    row.appendChild(h('button', { class: 'l', style: 'font-size:20px;padding:10px 18px', text: '✕ سكّر', on: { click: function () { ov.remove(); } } }));
    ov.appendChild(lab); ov.appendChild(im); ov.appendChild(row); document.body.appendChild(ov); }
  function RIMGS(x) { var L = x.imgs; return h('div', { style: 'display:flex;gap:6px;flex:none' }, L.slice(0, 2).map(function (u, k) { return h('div', { style: 'text-align:center;cursor:zoom-in', on: { click: function (e) { e.stopPropagation(); RZOOM(L, k); } } }, [h('img', { src: u, alt: '', style: 'width:110px;height:110px;border-radius:10px;object-fit:contain;background:#fff;border:2px solid #0277bd' }), h('div', { style: 'font-size:13px;font-weight:800', text: (k === 0 ? 'الأمام' : 'الخلف') + ' 🔍' })]); })); }
  var WAGE = function (c) { var d = Math.floor((Date.now() - c.at) / 864e5); return d < 1 ? 'اليوم' : d === 1 ? 'أمس' : 'من ' + d + ' أيام'; };
  // ☑ ١٨ نوف (Addax «نفذ»): تحديد طلبات ⇒ «🖨 اطبع البوليصات» فوق — الرياض بوليصتنا · برا الرياض iMile. 🖨 = انطبعت قبل
  M.sel = M.sel || {};
  // 🚐 ١٩ نوف (Addax «طلبات المتجر المتنقل ما يطلع بوليصة»): طلب خدمة المتجر المتنقل (بيج) له ☑ وبوليصة الرياض — مفتاح m:
  var isM = function (c) { return c.phone0 != null && !!c.status && !c.token; };
  var selKey = function (c) { return isM(c) ? 'm:' + c.id : c.token ? 'x:' + c.token : 'wo:' + c.id; };
  var canSel = function (c) { if (c.cx && c.cx.status === 'pending') return false; return isM(c) ? c.status === 'new' || c.status === 'ready' : c.token ? c.riyadh !== false : c.tab !== 'hid'; };
  // ☑ ٢٥ نوف (Addax «نفذ»): برا الرياض — التحديد = «منتجاته كلها موجودة» ⇒ «جاهز» بزد على طول ⇒ بوليصة iMile تطلع خلال دقايق وتنطبع قبل التجهيز
  M.uns = M.uns || {};
  var isOut = function (c) { return !isM(c) && !c.token && !c.riyadh; };
  function selBox(c) { var k = selKey(c); if (isOut(c) && (c.zidEarly || c.waybill) && !c.billAt && !M.uns[k]) M.sel[k] = 1; /* 🖨 ٣ ديس (Addax «خلي بوليصة اميال مطبوع جاهز قبل لا تصير جاهز في زد»، #548): بوليصتنا طلعت ⇒ متحددة للطباعة على طول */ return h('input', { type: 'checkbox', style: 'width:28px;height:28px;flex:none;margin:0 0 0 8px', on: { click: function (e) { e.stopPropagation(); var x = e.target;
      if (x.checked && !c.zidEarly && !altWarn([c])) { x.checked = false; return woOpen(c); }
      if (x.checked) { M.sel[k] = 1; delete M.uns[k];
        if (isOut(c) && !c.waybill && !c.zidEarly) { x.disabled = true; api('/wo/' + c.id + '/early', {}).then(function (r) { x.disabled = false; if (!r.ok) { delete M.sel[k]; x.checked = false; selBar(); return window.alert(r.error || 'ما ضبط'); } c.zidEarly = { at: Date.now() }; prepLoad(true); }, function () { x.disabled = false; delete M.sel[k]; x.checked = false; selBar(); window.alert('النت ضعيف — حاول مرة ثانية'); }); }
      } else { delete M.sel[k]; M.uns[k] = 1;
        if (isOut(c) && c.zidEarly && !c.waybill) api('/wo/' + c.id + '/unearly', {}).then(function (r) { if (r.ok) { delete c.zidEarly; prepLoad(true); } else window.alert(r.error); }); }
      selBar(); } } }); }
  function selBar() {
    var el = document.getElementById('selbar'); if (!el) return; var pool = el._pool || []; var out = M.tab === 'out'; var ks = pool.filter(function (c) { return M.sel[selKey(c)] && (!out || c.waybill); }).map(selKey); var wt = out ? pool.filter(function (c) { return M.sel[selKey(c)] && !c.waybill; }).length : 0;
    var bt = el.querySelector('.go'); bt.disabled = !ks.length; bt.textContent = '🖨 اطبع ' + (out ? 'بوليصات iMile' : 'البوليصات') + ' (' + ks.length + ')' + (wt ? ' · ⏳ ' + wt + ' تنتظر بوليصتها' : '');
    [].forEach.call(document.querySelectorAll('input[data-sel]'), function (x) { x.checked = !!M.sel[x.getAttribute('data-sel')]; });
  }
  function selTop(pool) {
    pool = pool.filter(canSel); if (!pool.length) return;
    var el = h('div', { id: 'selbar', style: 'position:sticky;top:46px;z-index:4;background:#f4f4f4;padding:6px 0;display:flex;gap:6px' });
    el._pool = pool; var W = B.replace('/mp/', '/wp/');
    el.appendChild(h('button', { class: 'l', style: 'flex:none;padding:10px', text: '☑ اللي ما انطبع', on: { click: function () { pool.forEach(function (c) { if (!c.labelAt && !c.billAt && (!isOut(c) || c.waybill)) M.sel[selKey(c)] = 1; else delete M.sel[selKey(c)]; }); selBar(); /* برا الرياض: اللي بوليصته طلعت بس — الباقي يتحدد بيده بعد ما يشوف منتجاته */ } } }));
    el.appendChild(h('button', { class: 'l', style: 'flex:none;padding:10px', text: '☐ شيل', on: { click: function () { M.sel = {}; selBar(); } } }));
    el.appendChild(h('button', { class: 'go', style: 'flex:1;background:#111;color:#fff;font-size:16px', on: { click: function () {
      var ks = pool.filter(function (c) { return M.sel[selKey(c)] && (M.tab !== 'out' || c.waybill); }).map(selKey); if (!ks.length) return;
      if (!altWarn(pool.filter(function (c) { return ks.indexOf(selKey(c)) >= 0; }))) return;
      var u = M.tab === 'out' ? W + '/wo-bills.pdf?ids=' + encodeURIComponent(ks.map(function (k) { return k.replace(/^wo:/, ''); }).join(',')) : W + '/labels?ids=' + encodeURIComponent(ks.join(','));
      ks.forEach(function (k) { delete M.sel[k]; M.uns[k] = 1; }); printGo(u, ks.length + (M.tab === 'out' ? ' بوليصة iMile' : ' كرت'), function () { prepLoad(true); });
    } } }));
    app.appendChild(el); setTimeout(selBar, 0);
    // ⏳ بوليصة تنتظر ⇒ الشاشة تتحدّث لحالها كل ٣٠ ث لين تطلع
    clearTimeout(M.ebT); if (M.tab === 'out' && pool.some(function (c) { return isOut(c) && c.zidEarly && !c.waybill; })) M.ebT = setTimeout(function () { if (M.tab === 'out' && !M.wopen && !M.open) prepLoad(true); }, 30e3);
  }
  // 📞 ٢٨ نوف (Addax «نفّذ»): رقم جوال ثاني بالملاحظة/الهدية ⇒ ممكن جوال المستلم ⇒ تنبيه قبل الطباعة + «هذا رقم المستلم» (يتسجّل بزد، بلا رسالة للعميل)
  var ALTN = function (c) { return (c.alt || []).length; };
  var RCPT = function (c) { var r = c.rcp; if (!r) return ''; return r.st === 'ok' ? '✅ المستلم انسجّل بزد: ' + r.name + ' ' + r.phone : r.st === 'wait' || r.st === 'gone' ? '⏳ المستلم يتسجّل بزد: ' + r.name + ' ' + r.phone : '✗ المستلم ما انسجّل: ' + (r.error || 'فشل'); };
  // 🖨 ٢٩ نوف (Addax «كرت مانطبع يسوي سماح ماتطلع له طباعه»): window.open بعد «متأكد؟» يوقفه المتصفح ويطلب «سماح» ⇒ زر رابط حقيقي (لمسة على رابط ما تنوقف أبد)
  function printGo(u, what, after) { var ov = h('div', { style: 'position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px' }); var bx = h('div', { style: 'background:#fff;border-radius:14px;padding:18px;width:100%;max-width:360px;text-align:center' }); bx.appendChild(h('div', { style: 'font-weight:700;margin-bottom:12px', text: '🖨 ' + what })); var a = h('a', { href: u, target: '_blank', rel: 'noopener', style: 'display:block;background:#111;color:#fff;border-radius:10px;padding:14px;font-size:17px;text-decoration:none;margin-bottom:8px', text: '🖨 افتح الطباعة' }); a.addEventListener('click', function () { setTimeout(function () { try { ov.remove(); } catch (e) {} if (after) after(); }, 800); }); bx.appendChild(a); bx.appendChild(h('button', { class: 'l', style: 'width:100%', text: 'إلغاء', on: { click: function () { ov.remove(); if (after) after(); } } })); ov.appendChild(bx); document.body.appendChild(ov); }
  function altWarn(list) { var a = list.filter(ALTN); if (!a.length) return true; return window.confirm('⚠ ' + a.map(function (c) { return '#' + c.id + ' بالملاحظة رقم ثاني ' + c.alt.join(' · '); }).join('\n') + '\n\nممكن يكون جوال المستلم والبوليصة تطلع بجوال المشتري.\nافتح الطلب واضغط «هذا رقم المستلم» قبل الطباعة.\n\nأكمل على كل حال؟'); }
  function altBox(c) {
    var box = h('div', { style: 'background:#fdecea;color:#b71c1c;border:2px solid #d32f2f;border-radius:12px;padding:10px;margin:8px 0;font-weight:700' });
    if (c.rcp) box.appendChild(h('div', { style: 'margin-bottom:6px', text: RCPT(c) }));
    if (!ALTN(c)) return c.rcp ? box : null;
    box.appendChild(h('div', { style: 'font-size:18px;font-weight:900', text: '📞 بالطلب رقم ثاني — جوال المستلم؟' }));
    box.appendChild(h('div', { style: 'font-weight:400;margin:4px 0', text: 'جوال المشتري: ' + (c.phone || '-') + ((c.receiver && c.receiver.phone) ? ' · المستلم الحالي: ' + c.receiver.phone : '') + '\nتأكد قبل ما تطبع البوليصة — شركة الشحن تتصل على الرقم اللي بالبوليصة.' }));
    var nm = h('input', { type: 'text', placeholder: 'اسم المستلم', value: (c.gcd && c.gcd.to) || (c.receiver && c.receiver.name) || '', style: 'width:100%;box-sizing:border-box;font-size:16px;padding:10px;border:1px solid #b71c1c;border-radius:8px;margin:6px 0' });
    box.appendChild(nm);
    c.alt.forEach(function (ph) {
      var y = h('button', { style: 'flex:1;background:#b71c1c;color:#fff', text: '✓ ' + ph + ' هذا رقم المستلم' });
      var n = h('button', { class: 'l', style: 'flex:none', text: 'مو المستلم' });
      y.addEventListener('click', function () { if (!nm.value.trim()) { nm.focus(); nm.style.borderWidth = '3px'; return; } y.disabled = n.disabled = true; y.textContent = '⏳ يتسجّل بزد…'; api('/wo/' + c.id + '/rcp', { phone: ph, name: nm.value.trim() }).then(function (r) { if (!r.ok) { y.disabled = n.disabled = false; y.textContent = '✗ ' + (r.error || 'ما انحفظ'); return; } prepLoad(true); }).catch(function () { y.disabled = n.disabled = false; y.textContent = 'النت ضعيف — جرب مرة ثانية'; }); });
      n.addEventListener('click', function () { y.disabled = n.disabled = true; api('/wo/' + c.id + '/rcp', { phone: ph, no: 1 }).then(function (r) { if (!r.ok) { y.disabled = n.disabled = false; n.textContent = '✗ ' + (r.error || ''); return; } prepLoad(true); }).catch(function () { y.disabled = n.disabled = false; }); });
      box.appendChild(h('div', { style: 'display:flex;gap:6px;margin-top:6px' }, [y, n]));
    });
    return box;
  }
  // ⏸ ٦ ديس (أحمد #707، Addax «نفّذ»): تعديل عنوان/مستلم — Addax أو سند حوّلوا العميل لواتساب 5331 ⇒ المستودع يشوف ويأكد هنا
  function edBox(c) {
    var box = h('div', { style: 'background:#fff3e0;color:#bf360c;border:3px solid #e65100;border-radius:12px;padding:12px;margin:8px 0;font-weight:700' });
    box.appendChild(h('div', { style: 'font-size:19px;font-weight:900', text: '⏸ تعديل — لا تجهّزه ولا تطبع لين تخلص هنا' }));
    if (c.ed.why) box.appendChild(h('div', { style: 'font-weight:400;margin:4px 0;white-space:pre-wrap', text: 'وش يبي العميل: ' + c.ed.why }));
    var ph = String(c.phone || '').replace(/\D/g, '').replace(/^0/, ''); if (/^5\d{8}$/.test(ph)) ph = '966' + ph;
    box.appendChild(h('a', { href: 'https://wa.me/' + ph, target: '_blank', rel: 'noopener', style: 'display:block;text-align:center;background:#2e7d32;color:#fff;border-radius:10px;padding:12px;margin:8px 0;font-weight:900;font-size:18px;text-decoration:none' }, ['💬 واتساب العميل — ' + (c.name || '') + ' (شوف الكلام)']));
    var r = c.receiver || {}; var g = c.gcd || {};
    var cardTo = g.to ? (r.name && g.to === r.name ? 'المستلم (' + g.to + ')' : g.to === c.name ? 'صاحب الطلب (' + g.to + ')' : g.to) : '';
    box.appendChild(h('div', { style: 'font-weight:400;white-space:pre-wrap;color:#333;background:#fff;border-radius:8px;padding:8px', text:
      'الطلب: ' + (c.items || []).map(function (x) { return x.name + (x.size ? ' ' + x.size : '') + ((x.qty || 1) > 1 ? ' ×' + x.qty : ''); }).join('، ') +
      '\nصاحب الطلب: ' + (c.name || '') + ' · ' + (c.phone || '') +
      '\nالمستلم الحين: ' + (r.name || r.phone ? (r.name || '') + ' · ' + (r.phone || 'بلا جوال') : 'نفس صاحب الطلب') +
      '\nالعنوان الحين: ' + [c.city, c.district, c.short].filter(Boolean).join(' · ') +
      (c.gift || g.to || g.from ? '\n🎁 الكرت: ' + (cardTo ? 'باسم ' + cardTo : 'بلا اسم') + (g.from ? ' · من: ' + g.from : '') + (c.gift ? '\n' + c.gift : '') : '') }));
    box.appendChild(h('div', { style: 'font-size:18px;font-weight:900;margin-top:10px', text: 'العميل غيّر العنوان أو المستلم؟' }));
    var yes = h('button', { style: 'flex:1;background:#e65100;color:#fff', text: 'نعم' }); var no = h('button', { class: 'l', style: 'flex:1', text: 'لا — كمّل عادي' });
    var form = h('div', { style: 'display:none;margin-top:8px' }); var f = {};
    var IN = 'width:100%;box-sizing:border-box;font-size:16px;padding:10px;border:1px solid #e65100;border-radius:8px;margin:2px 0 6px';
    [['name', 'اسم المستلم', r.name || c.name], ['phone', 'جوال المستلم', r.phone || c.phone], ['city', 'المدينة', c.city], ['district', 'الحي', c.district], ['short', 'العنوان الوطني المختصر', c.short], ['street', 'الشارع / وصف المكان', '']].forEach(function (x) {
      f[x[0]] = h('input', { type: x[0] === 'phone' ? 'tel' : 'text', placeholder: x[2] ? 'الحين: ' + x[2] : 'اختياري', style: IN });
      form.appendChild(h('div', { style: 'font-size:14px', text: x[1] })); form.appendChild(f[x[0]]);
    });
    form.appendChild(h('div', { style: 'font-weight:400;font-size:14px', text: 'اكتب بس اللي تغيّر — الفاضي ينأخذ من الطلب نفسه.' }));
    var go = h('button', { style: 'width:100%;margin-top:8px;background:#e65100;color:#fff;font-size:18px', text: '✓ احفظ وطلّع بوليصة جديدة' }); form.appendChild(go);
    yes.addEventListener('click', function () { form.style.display = 'block'; yes.disabled = true; f.name.focus(); });
    no.addEventListener('click', function () { if (!window.confirm('العميل ما غيّر شي؟ الطلب يرجع يتجهّز عادي')) return; yes.disabled = no.disabled = true; api('/wo/' + c.id + '/ed', { no: 1 }).then(function (j) { if (!j.ok) { yes.disabled = no.disabled = false; no.textContent = '✗ ' + (j.error || ''); return; } prepLoad(true); }).catch(function () { yes.disabled = no.disabled = false; no.textContent = 'النت ضعيف — جرب مرة ثانية'; }); });
    go.addEventListener('click', function () { var b = {}; Object.keys(f).forEach(function (k) { b[k] = f[k].value.trim(); }); go.disabled = true; go.textContent = '⏳ يتحفظ…'; api('/wo/' + c.id + '/ed', b).then(function (j) { if (!j.ok) { go.disabled = false; go.textContent = '✗ ' + (j.error || 'ما انحفظ'); return; } window.alert(j.msg || '✓ انحفظ'); prepLoad(true); }).catch(function () { go.disabled = false; go.textContent = 'النت ضعيف — جرب مرة ثانية'; }); });
    box.appendChild(h('div', { style: 'display:flex;gap:6px;margin-top:6px' }, [yes, no])); box.appendChild(form);
    return box;
  }
  function edOpenBtn(c) { // Addax بس: يوقف الكرت لين المستودع يأكد
    var b = h('button', { class: 'l', style: 'width:100%;margin:0 0 8px', text: '⏸ العميل يبي يغيّر العنوان/المستلم — وقّفه وحوّله لـ5331' });
    b.addEventListener('click', function () { var why = window.prompt('وش يبي يغيّر العميل؟ (يشوفه المستودع)') ; if (why === null) return; b.disabled = true; api('/wo/' + c.id + '/ed', { open: 1, why: why }).then(function (j) { if (!j.ok) { b.disabled = false; b.textContent = '✗ ' + (j.error || ''); return; } prepLoad(true); }).catch(function () { b.disabled = false; }); });
    return b;
  }
  // 📦 #782: كرت محفوظ (قراءة بس) — وش انرسل للعميل بالضبط
  function arcRow(c) {
    var dt = function (t) { if (!t) return ''; var d = new Date(t); return d.getDate() + '/' + (d.getMonth() + 1) + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); };
    var its = (c.items || []).map(function (x, i) { var sc = c.scans && c.scans[i]; return '• ' + x.name + (x.size ? ' · مقاس ' + x.size : '') + ' × ' + (x.qty || 1) + (sc ? ' · انمسح ' + sc : ''); }).join('\n');
    app.appendChild(h('div', { class: 'muted', style: 'font-size:13px;margin:6px 4px 0', text: '📦 محفوظ · ' + (c.riyadh ? 'الرياض' : 'برا الرياض') + (c.archState ? ' · ' + c.archState : '') }));
    app.appendChild(h('div', { class: 'row', style: 'display:block;background:#f5f5f5;border:1px solid #bbb' }, [
      c.store === 'riot' ? h('div', { style: 'display:inline-block;color:#0277bd;font-weight:900', text: 'RIOT رايوت' }) : null,
      h('b', { style: 'display:block', text: '#' + c.id + ' · ' + (c.rcv || c.name || '') + (c.city ? ' · ' + c.city : '') }),
      c.ex ? h('div', { style: XYEL, text: 'هذا طلب تبديل' }) : null,
      h('div', { style: 'white-space:pre-wrap;margin-top:6px;font-size:16px', text: its || '—' }),
      c.gift ? h('div', { style: 'margin-top:4px', text: '🎁 هدية' }) : null,
      h('div', { class: 'muted', style: 'margin-top:6px;font-size:13px', text: (c.doneAt ? '✓ جهّزه ' + (c.doneBy || '') + ' ' + dt(c.doneAt) : 'ما انعلّم «جاهز» بالتطبيق') + (c.waybill ? ' · بوليصة ' + c.waybill : '') + (c.ship ? ' · ' + c.ship : '') + (c.fromZid ? ' · من زد (انشال من الشاشة قبل ما نبدأ نحفظ)' : ' · انحفظ ' + dt(c.archAt)) })]));
  }
  function woRow(c) {
    var n = c.items.reduce(function (a, x) { return a + (x.qty || 1); }, 0);
    var sb = canSel(c) ? selBox(c) : null; if (sb) sb.setAttribute('data-sel', selKey(c));
    app.appendChild(h('div', { class: 'row', style: 'cursor:pointer;' + WOTONE(c) + (c.late ? ';border:3px solid #d32f2f' : '') + (c.ohid ? ';opacity:.45' : ''), on: { click: function () { woOpen(c); } } }, [sb,
      h('div', { style: 'flex:1' }, [c.store === 'riot' ? h('div', { style: 'display:inline-block;background:#fff;color:#0277bd;font-weight:900;border-radius:6px;padding:1px 8px;margin-bottom:4px', text: 'RIOT رايوت' }) : null, h('b', { text: '#' + c.id + ' · ' + ((c.receiver && c.receiver.name) || c.name) + (c.gw ? ' · 🎁 المستلم ما حط عنوانه (تكمل عادي)' : '') + (c.wrap && !c.gw ? (c.wrapOk ? ' · 🎁 مغلّف ✓' : ' · 🎁 غلّف البوكس') : '') + (c.btw ? ' · 🏦 لا تجهّزه' : '') }),
        c.urg ? h('div', { style: XYEL + ';display:block;font-size:20px;text-align:center;padding:6px 10px', text: '🚚 شحن عاجل — طلب تبديل، جهّزه اليوم' }) : null, // 🚚 ٦ ديس (Addax #689)
        c.ex && !c.urg ? h('div', { style: XYEL, text: 'هذا طلب تبديل' }) : null, // 🔁 ٢٦ نوف (Addax): نفس طلب زد بالضبط، الفرق بس الكلمة الصفراء
        h('div', { text: (c.riyadh ? (c.district || 'الرياض') : c.city) + ' · ' + WAGE(c) + (c.late ? ' ⏳' : '') + (c.labelAt || c.billAt ? ' · 🖨 انطبعت' : '') }),
        c.tab !== 'hid' ? h('div', { style: 'font-size:14px;margin:3px 0;white-space:pre-wrap', text: c.items.map(function (x) { return '• ' + x.name + (x.size ? ' · ' + x.size : '') + ((x.qty || 1) > 1 ? ' ×' + x.qty : ''); }).join('\n') }) : null,
        isOut(c) && c.tab !== 'hid' && c.zidEarly ? h('div', { style: 'font-weight:800', text: c.waybill ? '✅ جاهز بزد · البوليصة طلعت' : c.b4 ? '✅ جاهز بزد · ' + c.b4 : '⏳ انرسل «جاهز» لزد — البوليصة تطلع هنا خلال دقايق' }) : null,
        (c.note || c.gift) ? h('div', { text: (c.note ? '📝 ملاحظة ' : '') + (c.gift ? '🎁 إهداء' : '') }) : null,
        ALTN(c) ? h('div', { style: 'color:#c62828;font-weight:800', text: '📞 رقم ثاني ' + c.alt.join(' · ') + ' — جوال المستلم؟ افتحه قبل الطباعة' }) : c.rcp ? h('div', { style: 'font-weight:800', text: RCPT(c) }) : null,
        (c.xpc || []).length && c.tab !== 'hid' ? h('div', { style: XYEL, text: '➕ قطعة زيادة برا الكيس' + (c.xpc.some(function (x) { return x.st === 'new'; }) ? '' : ' ✓') }) : null,
        (c.onotes || []).length ? h('div', {}, NBOXES(c.onotes, c.onotesC)) : null,
        c.ohid ? h('div', { style: 'font-weight:800', text: '🗑 شلته — المستودع ما يشوفه' }) : null,
        c.sizeWarn ? h('div', { style: 'color:#c62828;font-weight:800', text: '📏 لا تطبع — المقاس ينتظر تأكيد' }) : null,
        c.heavy ? h('div', { style: 'color:#c62828;font-weight:800', text: '📦 لا تطبع iMile — يتشحن بطرود' }) : null,
        c.rcpHold ? h('div', { style: 'color:#c62828;font-weight:800', text: '🎁 البوليصة موقوفة — المستلم' }) : null,
        c.ed && !c.ed.end ? h('div', { style: 'color:#e65100;font-weight:900;font-size:17px', text: '⏸ تعديل عنوان — لا تجهّزه، افتحه' }) : null, // ⏸ #707
        c.chg && !c.chg.ok ? h('div', { style: 'color:#c62828;font-weight:800', text: c.chg.own ? '✏️ الأونر عدّل الطلب — افتحه' : '⚠ العميل غيّر الطلب — افتحه' }) : null,
        c.zidRdy && !c.doneAt ? h('div', { style: 'color:#c62828;font-weight:800', text: '⏳ زد يقول جاهز — جهّزه واطبع البوليصة' }) : null,
        c.collect > 0 ? h('div', { style: 'font-weight:800', text: '💵 يحصّل ' + c.collect + ' ر.س' }) : null,
        c.cx && c.cx.status === 'pending' ? h('div', { style: 'color:#c62828;font-weight:800', text: '⏳ طلب إلغاء عند الأونر' }) : null]),
      OH(c), h('span', { text: c.tab === 'hid' ? (c.zid && c.zid.state === 'ok' ? '✅ جاهز بزد' : c.zid && c.zid.state === 'err' ? '⚠ زد ما تغيّر' : '⏳ يتحوّل جاهز') : (c.done + '/' + c.items.length + ' ✓ · ' + n + ' قطعة') }),
    ]));
  }
  // ➕ #450: القطعة الزيادة (برا الكيس)
  function xpBox(c) {
    return h('div', { style: 'background:#ffeb3b;color:#111;border-radius:12px;padding:12px;margin:8px 0;font-weight:800' }, [h('div', { style: 'font-size:20px', text: '⛔ برا الكيس — قطعة زيادة للمندوب' }), h('div', { style: 'font-size:15px', text: 'امسحها وعطها المندوب بيده، لا تحطها مع الطلب' })].concat(c.xpc.map(function (x) {
      var post = function (b, ui) { b.o = c.id; api('/xpc/' + encodeURIComponent(x.id), b).then(function (r) { if (!r.ok) return ui ? ui.say(r.error || 'ما انحفظ', true) : woOpen(c, r.error || 'ما انحفظ'); if (ui) ui.close(); if (b.a === 'miss') x.miss = true; else x.st = 'wh'; woOpen(c); }).catch(function () { if (ui) ui.say('النت ضعيف — جرّب مرة ثانية', true); else woOpen(c, 'النت ضعيف — جرّب مرة ثانية'); }); };
      var ok = x.st !== 'new';
      var sb = h('button', { style: 'width:100%;margin-top:8px;font-size:17px;' + (ok ? 'background:#2e7d32;color:#fff' : 'background:#111;color:#fff'), text: ok ? '✓ ممسوحة — برا الكيس' + (x.wh && x.wh.ax ? ' · ' + AXT : '') : AXF() ? '👑 جاهزة برا الكيس — بلا مسح' : '📷 امسح القطعة الزيادة' }); if (ok) sb.disabled = true; else if (AXF()) sb.addEventListener('click', function () { sb.disabled = true; post({ c: '' }); }); /* 👑 #813/#815 (Addax ٨ ديس «نفّذ») */ else sb.addEventListener('click', function () { axScan(function (code, ui) { ui.say('⏳ أتأكد…'); post({ c: code }, ui); return false; }); });
      var mb = ok ? null : x.miss ? h('div', { style: 'margin-top:6px', text: '⏳ انرسل لـAddax إنها مو موجودة' }) : h('button', { class: 'l', style: 'width:100%;margin-top:6px', text: 'مو موجودة بالمستودع', on: { click: function () { if (confirm('متأكد «' + x.name + '» مو موجودة؟')) post({ a: 'miss' }); } } });
      return h('div', { style: 'background:#fff;border-radius:10px;padding:10px;margin-top:8px' }, [h('div', { style: 'display:flex;gap:10px;align-items:center' }, [x.img ? h('img', { src: x.img, alt: '', style: 'width:90px;height:90px;flex:none;border-radius:10px;object-fit:cover' }) : null, h('div', {}, [h('div', { class: 'n', text: x.name }), x.size ? h('div', { style: 'font-size:22px', text: 'مقاس ' + x.size }) : null])]), sb, mb]);
    })));
  }
  function xbBox() {
    return h('div', { style: 'background:#fff8e1;border:2px solid #f9a825;border-radius:12px;padding:12px;margin:0 0 10px' }, [h('div', { style: 'font-size:18px;font-weight:800', text: '🚐 قطع مع المندوب ما رجعت (' + M.xback.length + ')' })].concat(M.xback.map(function (x) {
      var go = function (code, ui) { api('/xback', { c: code, id: x.id }).then(function (r) { if (!r.ok) { if (ui) ui.say(r.error || 'ما انحفظ', true); else alert(r.error || 'ما انحفظ'); if (r.mis) prepLoad(true); return; } if (ui) ui.close(); prepLoad(true); }).catch(function () { if (ui) ui.say('النت ضعيف — جرّب مرة ثانية', true); else alert('النت ضعيف — جرّب مرة ثانية'); }); };
      return h('div', { style: 'display:flex;gap:10px;align-items:center;margin-top:8px;border-top:1px solid #f0d58a;padding-top:8px' }, [x.img ? h('img', { src: x.img, alt: '', style: 'width:56px;height:56px;flex:none;border-radius:8px;object-fit:cover' }) : null, h('div', { style: 'flex:1;min-width:0' }, [h('div', { class: 'n', text: x.name + (x.size ? ' · ' + x.size : '') }), h('div', { class: 'muted', text: 'طلب ' + x.order + ' · ' + (x.side === 'w' ? 'المستودع مسحها والمندوب قال ما عطوني' : 'مع ' + x.who) }), x.mis ? h('div', { style: 'color:#c62828;font-weight:800', text: '⏳ رجعت قطعة ثانية «' + x.mis.name + '» — ينتظر Addax' }) : null, x.src === 'orig' && x.noCode ? h('button', { class: 'l', style: 'margin-top:4px;font-size:13px', text: 'رجعت (ما لها باركود)', on: { click: function () { if (confirm('استلمت «' + x.name + '» من المندوب؟')) go('!'); } } }) : null]),
        AXF() ? h('button', { style: 'flex:none;background:#2e7d32;color:#fff', text: (x.side === 'w' ? 'لقيتها' : 'رجعت') + ' 👑', on: { click: function () { if (confirm('«' + x.name + '» ' + (x.side === 'w' ? 'لقيتها' : 'رجعت') + '؟ (بلا مسح)')) go(''); } } }) /* 👑 #813/#815 (Addax ٨ ديس «نفّذ») */ : h('button', { style: 'flex:none;background:#1565c0;color:#fff', text: x.side === 'w' ? '📷 لقيتها' : '📷 رجعت', on: { click: function () { axScan(function (code, ui) { ui.say('⏳ أتأكد…'); go(code, ui); return false; }); } } })]);
    })));
  }
  // ❌ ١٩ نوف (Addax «نفذ»): «طلب إلغاء» — السبب إجباري ⇒ يروح لتطبيق الأونر ⇒ Addax يأكد (زد أو المتجر المتنقل). ما ينرسل للعميل شي
  function cxBox(kind, ref, cx) {
    var RED = 'background:#fdecea;color:#b71c1c;border:2px solid #d32f2f;border-radius:12px;padding:10px;margin:0 0 8px;font-weight:700;white-space:pre-wrap';
    var reload = function () { M.wopen = null; M.open = null; prepLoad(true); };
    if (cx && cx.status === 'pending') {
      var u = h('button', { class: 'l', style: 'width:100%;margin-top:8px', text: '↩ اسحب طلب الإلغاء' });
      u.addEventListener('click', function () { u.disabled = true; api('/cx-undo', { kind: kind, ref: ref }).then(function (j) { if (!j.ok) { u.disabled = false; u.textContent = '✗ ' + (j.error || 'ما انحفظ'); return; } reload(); }).catch(function () { u.disabled = false; u.textContent = 'النت ضعيف — جرب مرة ثانية'; }); });
      return h('div', { style: RED }, ['⏳ طلب الإلغاء عند الأونر — لا تجهّزه ولا تطبعه\nالسبب: ' + cx.reason, u]);
    }
    var note = cx && cx.status === 'no' ? h('div', { style: RED.replace('#fdecea', '#fff8e1').replace('#b71c1c', '#6d4c00').replace('#d32f2f', '#f9a825') , text: '✗ الأونر ما لغاه — كمّل تجهيزه' + (cx.note ? '\n' + cx.note : '') }) : null;
    var b = h('button', { class: 'l', style: 'width:100%;margin:0 0 8px;color:#c62828;border-color:#c62828', text: '❌ طلب إلغاء' });
    b.addEventListener('click', function () { var why = prompt('سبب الإلغاء؟ (يوصل للأونر)'); if (why == null) return; why = String(why).trim(); if (why.length < 3) { alert('اكتب السبب'); return; }
      b.disabled = true; b.textContent = 'يرسل…'; api('/cx', { kind: kind, ref: ref, reason: why }).then(function (j) { if (!j.ok) { b.disabled = false; b.textContent = '✗ ' + (j.error || 'ما انحفظ'); return; } reload(); }).catch(function () { b.disabled = false; b.textContent = 'النت ضعيف — جرب مرة ثانية'; }); });
    return h('div', {}, [note, b]);
  }
  // ✏️ ٣ ديس (أحمد #126): زر «رابط تعديل» — نفس رابط تطبيق الأونر (/mp/:k/oel ⇒ orderEdit.ownLink)
  function oelBox(c) {
    var box = h('div', {}); var b = h('button', { class: 'l', style: 'width:100%;margin:0 0 8px', text: '✏️ العميل يبي يغيّر منتج أو مقاس — رابط تعديل له' });
    b.addEventListener('click', function () { b.disabled = true; b.textContent = 'يطلّع الرابط…'; api('/oel', { order: c.id }).then(function (j) {
      if (!j || !j.ok) { b.disabled = false; b.textContent = '✗ ' + ((j && j.error) || 'ما طلع الرابط'); return; }
      var cp = h('button', { style: 'width:100%;margin-top:8px;background:#1565c0;color:#fff', text: '📋 انسخ الرابط' });
      cp.addEventListener('click', function () { var ok = function () { cp.textContent = '✓ انسخ — أرسله للعميل من جوالك'; }; var man = function () { prompt('انسخ الرابط', j.url); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(j.url).then(ok, man); else man(); });
      box.replaceChild(h('div', { style: 'background:#e3f2fd;color:#0d47a1;border-radius:12px;padding:10px;margin:0 0 8px;font-weight:700;white-space:pre-wrap;word-break:break-all' }, ['✏️ رابط تعديل طلب ' + j.order + (j.name ? ' (' + j.name + ')' : '') + ':\n' + j.url + '\nالعميل يختار المنتج والمقاس، ولو أغلى يدفع الفرق قبل. لما يعدّل يطلع هنا «⚠ العميل غيّر الطلب».', cp]), b);
    }).catch(function () { b.disabled = false; b.textContent = 'النت ضعيف — جرب مرة ثانية'; }); });
    box.appendChild(b); return box;
  }
  function woOpen(c, err) { if (M._v && M._v.indexOf('list:') === 0) M._ly = window.scrollY; M._v = 'item';
    M.wopen = c.id; clear(); window.scrollTo(0, 0);
    var back = function () { M.wopen = null; prepList(); };
    app.appendChild(h('button', { class: 'l', style: 'width:100%;margin-bottom:8px', text: '→ رجوع للطلبات', on: { click: back } }));
    if (err) app.appendChild(h('div', { class: 'msg err', text: err }));
    // 🎁 ٢٦ نوف (Addax «نفذ»): هدية والمستلم ما حط عنوانه ⇒ لا تجهّز
    if (c.btw) app.appendChild(h('div', { style: 'background:#b71c1c;color:#fff;border-radius:12px;padding:12px;margin:8px 0;font-weight:800;font-size:17px', text: '🏦 تحويل بنكي — لا تجهّزه. ننتظر Addax يأكد إن التحويل وصل' + (c.btNo ? ' (قال ما وصل للحين)' : '') }));
    if (c.gw) app.appendChild(h('div', { style: 'background:#6a1b9a;color:#fff;border-radius:12px;padding:12px;margin:8px 0;font-weight:800;font-size:16px', text: '🎁 هدية — المستلم ما حط عنوانه. جهّزها واضغط «اكتمل» عادي، تنشحن على عنوان الطلب' }));
    // 🚚 ٣ ديس (أحمد #535): زد منفصل عن iMile ⇒ فوق ٧ كيلو/طرود = Addax يشحنه · المستلم ناقص/مختلف = البوليصة موقوفة
    if (c.heavy) app.appendChild(h('div', { style: 'background:#b71c1c;color:#fff;border-radius:12px;padding:12px;margin:8px 0;font-weight:800;font-size:17px', text: '📦 لا تطبع iMile — ' + (c.hvWhy || 'فوق 7 كيلو أو العميل اختار طرود') + '. Addax انبلّغ ويقرر الشحن' }));
    if (c.rcpHold) app.appendChild(h('div', { style: 'background:#6a1b9a;color:#fff;border-radius:12px;padding:12px;margin:8px 0;font-weight:800;font-size:16px', text: '🎁 بوليصته موقوفة: ' + c.rcpHold }));
    if (c.ed && !c.ed.end && !c.doneAt) app.appendChild(edBox(c)); else if (M.isAddax && !c.doneAt && c.tab !== 'hid') app.appendChild(edOpenBtn(c)); // ⏸ #707
    if (c.edAddr) app.appendChild(h('div', { style: 'background:#fff3e0;color:#bf360c;border-radius:12px;padding:10px;margin:8px 0;font-weight:800', text: '✏️ العنوان انعدّل (' + (c.edAddr.by || '') + '): ' + [c.edAddr.name, c.edAddr.phone, c.edAddr.city, c.edAddr.district, c.edAddr.short, c.edAddr.street].filter(Boolean).join(' · ') }));
    if (c.gz) app.appendChild(h('div', { style: 'background:#b71c1c;color:#fff;border-radius:12px;padding:12px;margin:8px 0;font-weight:800;font-size:17px', text: c.gz }));
    else if (c.gOurs) { // 🟣 ٢٩ نوف (Addax #316): بوليصة الهدية من هنا بس
      var gOk = c.gScan && c.gScan === c.gwbNo;
      var gb = c.waybill ? h('button', { style: 'width:100%;font-size:18px;font-weight:800;background:#6a1b9a;color:#fff', text: c.billAt ? '🖨 اطبع بوليصة الهدية مرة ثانية' : '🖨 اطبع بوليصة الهدية', on: { click: function () { printGo(B.replace('/mp/', '/wp/') + '/wo-bills.pdf?ids=' + encodeURIComponent(c.id), 'بوليصة الهدية'); } } }) : h('div', { style: 'font-weight:800', text: c.shipAlert ? '⚠ البوليصة ما طلعت — Addax انبلّغ' : '⏳ البوليصة تتجهز — تطلع هنا خلال دقايق' });
      var gs = c.waybill && c.tab !== 'hid' ? h('button', { style: 'width:100%;margin-top:6px;' + (gOk ? 'background:#2e7d32;color:#fff' : 'background:#1565c0;color:#fff'), text: gOk ? '✓ البوليصة صح' + (c.gScanAx ? ' · ' + AXT : '') : AXF() ? '👑 لصقت البوليصة — بلا مسح' : '📷 امسح البوليصة بعد ما تلصقها' }) : null;
      if (gs && AXF() && !gOk) gs.addEventListener('click', function () { gs.disabled = true; api('/wo/' + c.id + '/gscan', { c: '' }).then(function (r) { if (!r.ok) return woOpen(c, r.error || 'ما انحفظ'); c.gScan = c.gwbNo; c.gScanAx = 1; woOpen(c); }).catch(function () { woOpen(c, 'النت ضعيف — جرب مرة ثانية'); }); }); /* 👑 #813/#815 (Addax ٨ ديس «نفّذ») */
      else if (gs) gs.addEventListener('click', function () { axScan(function (code, ui) { ui.say('⏳ أتأكد…'); api('/wo/' + c.id + '/gscan', { c: code }).then(function (r) { if (!r.ok) return ui.say(r.error || 'ما انحفظ', true); c.gScan = c.gwbNo; ui.say('✓ بوليصة صح'); setTimeout(function () { ui.close(); woOpen(c); }, 700); }).catch(function () { ui.say('النت ضعيف — امسح مرة ثانية', true); }); }); });
      app.appendChild(h('div', { style: 'background:#ede7f6;color:#4a148c;border-radius:12px;padding:10px;margin:8px 0;font-weight:700' }, [h('div', { style: 'margin-bottom:6px', text: '🎁 هدية — لا تطبع من زد، بوليصتها من هنا بس' }), gb, gs]));
    }
    else if (c.gship && !c.oeShip) app.appendChild(h('div', { style: 'background:#ede7f6;color:#4a148c;border-radius:12px;padding:10px;margin:8px 0;font-weight:700', text: '🎁 هدية برا الرياض — بوليصة iMile تطلع باسم المستلم من أداتنا بعد «اكتمال» (مو من زد)' }));
    var rc = c.receiver;
    app.appendChild(h('div', { class: 'row', style: 'display:block;' + WOTONE(c) }, [
      c.store === 'riot' ? h('div', { style: 'background:#0277bd;color:#fff;border-radius:10px;padding:8px 12px;margin-bottom:6px;font-size:20px;font-weight:900;text-align:center', text: '🟦 طلب RIOT رايوت — البوليصة باسم RIOT' }) : null,
      h('div', { style: 'font-size:20px;font-weight:800', text: 'طلب #' + c.id }),
      c.ex ? h('div', { style: XYEL, text: 'هذا طلب تبديل' }) : null,
      h('div', { text: (rc ? 'المستلم: ' + (rc.name || '') + (rc.phone ? ' · ' + rc.phone : '') + ' — الطالب: ' : '') + c.name + (c.phone ? ' · ' + c.phone : '') }),
      h('div', { text: (c.riyadh ? 'الرياض' : c.city) + (c.district ? ' · ' + c.district : '') + ' · ' + (c.ship || '') + ' · ' + WAGE(c) }),
    ]));
    var _ab = c.tab !== 'hid' && !c.doneAt ? altBox(c) : null; if (_ab) app.appendChild(_ab);
    // 🎁 ٢٦ نوف (Addax «نفذ»): يوصل لمستلم ثاني/هدية ⇒ أول شي: جهّز البوكس مغلّف + «✓ غلّفت البوكس» (بدونه ما يكتمل). لصاحب الطلب ⇒ ما يطلع شي
    if (c.wrap) { var wb = h('button', { style: 'display:block;width:100%;margin-top:10px;padding:12px;border-radius:10px;border:0;font:inherit;font-weight:900;font-size:18px;' + (c.wrapOk ? 'background:#2e7d32;color:#fff' : 'background:#fff;color:#4a148c'), text: c.wrapOk ? '✓ غلّفت البوكس' : '☐ غلّفت البوكس' });
      if (c.tab === 'hid' || c.doneAt) wb.disabled = true; else wb.addEventListener('click', function () { wb.disabled = true; api('/wo/' + c.id + '/wrap', c.wrapOk ? { off: 1 } : {}).then(function (r) { if (!r.ok) return woOpen(c, r.error || 'ما انحفظ'); c.wrapOk = r.wrapOk; woOpen(c); }).catch(function () { woOpen(c, 'النت ضعيف — جرّب مرة ثانية'); }); });
      app.appendChild(h('div', { style: 'background:#4a148c;color:#fff;border-radius:12px;padding:14px;margin:8px 0;font-weight:900;font-size:20px;line-height:1.5' }, ['🎁 هذا الطلب يوصل ' + (c.wrap.to ? 'إلى: ' + c.wrap.to : 'لمستلم ثاني (هدية)'), h('div', { style: 'font-size:18px;margin-top:4px', text: 'جهّز البوكس مغلّف' }), wb])); }
    if (c.collect > 0) app.appendChild(h('div', { style: NOTE.replace('#c62828', '#1b5e20'), text: '💵 دفع عند الاستلام — المندوب يحصّل ' + c.collect + ' ر.س (مكتوبة بالبوليصة)' }));
    if (c.tab !== 'hid') app.appendChild(cxBox('wo', c.id, c.cx));
    // ✏️ #126: العميل يبي يغيّر منتج/مقاس ⇒ رابط «عدّل طلبك» له (الأغلى يدفع الفرق قبل) — المستودع ينسخه ويرسله من جواله
    if (c.tab !== 'hid' && !c.doneAt) app.appendChild(oelBox(c));
    // ⚠ ٢٦ نوف (Addax «نفذ» نقطة ١٥ و٢٢): العميل غيّر منتج بطلبه بزد ⇒ المستودع يشوف كان/الحين، والمسح من جديد
    if (c.chg && !c.chg.ok) app.appendChild(h('div', { style: NOTE }, [(c.chg.own ? '✏️ الأونر عدّل الطلب' : '⚠ العميل غيّر الطلب') + '\nكان: ' + c.chg.was + '\nالحين: ' + c.chg.now + '\nجهّز اللي تحت (الجديد) — المسح بدأ من جديد', h('button', { style: 'display:block;width:100%;margin-top:8px;padding:10px;border-radius:10px;border:0;background:#fff;color:#c62828;font:inherit;font-weight:800', text: '✓ شفته', on: { click: function () { fetch(B + '/wo/' + encodeURIComponent(c.id) + '/chgok', { method: 'POST' }).then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw new Error(j.error || 'ما انحفظ'); c.chg.ok = 1; woOpen(c); }).catch(function (e) { woOpen(c, e.message); }); } } })]));
    if (c.sizeWarn) app.appendChild(h('div', { style: NOTE }, ['📏 لا تطبع البوليصة لين يتأكد المقاس مع العميل\n' + c.sizeWarn, h('button', { style: 'display:block;width:100%;margin-top:8px;padding:10px;border-radius:10px;border:0;background:#fff;color:#c62828;font:inherit;font-weight:800', text: '✓ المقاس تأكد', on: { click: function () { if (!confirm('تأكدتوا من المقاس مع العميل؟')) return; fetch(B + '/wo/' + encodeURIComponent(c.id) + '/sizeok', { method: 'POST' }).then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw new Error(j.error || 'ما انحفظ'); c.sizeWarn = ''; woOpen(c); }).catch(function (e) { woOpen(c, e.message); }); } } })]));
    NBOXES(c.onotes, c.onotesC, true).forEach(function (el) { app.appendChild(el); });
    if ((c.xpc || []).length && c.tab !== 'hid') app.appendChild(xpBox(c));
    if (c.note) app.appendChild(h('div', { style: NOTE, text: '📝 ملاحظة العميل:\n' + c.note }));
    if (c.gift) app.appendChild(h('div', { style: NOTE.replace('#c62828', '#4a148c'), text: '🎁 كرت الإهداء:\n' + c.gift }));
    // 🖨 دفعة ٣ب: كرت الإهداء/الملاحظة · بوليصة الرياض (بلا مرسل)
    var PB = 'flex:1;display:block;text-align:center;background:#fff;color:#111;border:2px solid #111;border-radius:10px;padding:10px;font-weight:700;text-decoration:none';
    var prs = []; if (c.note || c.gift || c.gcd) prs.push(h('a', { href: B.replace('/mp/', '/wp/') + '/wo/' + encodeURIComponent(c.id) + '/print/card', target: '_blank', rel: 'noopener', style: PB }, ['🖨 طباعة الكرت'])); if (c.riyadh) prs.push(h('a', { href: B.replace('/mp/', '/wp/') + '/wo/' + encodeURIComponent(c.id) + '/print/label', target: '_blank', rel: 'noopener', style: PB }, ['🏷 طباعة بوليصة'])); else if (c.waybill) prs.push(h('a', { href: B.replace('/mp/', '/wp/') + '/wo-bills.pdf?ids=' + encodeURIComponent(c.id), target: '_blank', rel: 'noopener', style: PB }, ['🏷 طباعة بوليصة iMile' + (c.waybillNo ? ' ' + c.waybillNo : '')])); else if (!c.riyadh && c.b4) { var sn = h('button', { style: 'flex:1;padding:10px;border-radius:10px;border:2px solid #8a3b00;background:#fff4e5;color:#8a3b00;font-weight:800;text-align:center', text: c.b4 + ' · ⚡ اضغط تطلّعها الحين' }); sn.addEventListener('click', function () { if (!window.confirm('تطلّع بوليصة iMile لهالطلب الحين بدل دفعة 4 العصر؟')) return; sn.disabled = true; sn.textContent = '⏳ تطلع البوليصة…'; api('/wo/' + c.id + '/shipnow', {}).then(function (r) { if (!r.ok) { sn.disabled = false; sn.textContent = '✗ ' + (r.error || 'ما طلعت'); return; } delete c.b4; sn.textContent = '✅ انطلبت — تنزل خلال دقيقة'; prepLoad(true); }); }); prs.push(sn); } /* ⏰ #710 · ⚡ #846 زر «الحين» */ else if (!c.riyadh && (c.ex || c.local || c.doneAt || c.zidEarly)) prs.push(h('div', { style: 'flex:1;padding:10px;border-radius:10px;background:#fff4e5;color:#8a3b00;font-weight:800;text-align:center' }, [c.ex || c.local ? (c.local && !c.ex && !c.doneAt && !c.zidEarly ? '📷 امسح كل القطع واضغط «اكتمال الطلب» — بعدها تطلع بوليصة iMile هنا' : '⏳ بوليصة iMile تطلع هنا أول ما تجهز') : c.shipErr ? '⚠ ما طلعت بوليصة iMile: ' + String(c.shipErr).split(' — ')[0] + ' (أحمد يتابع)' : '⏳ بوليصة iMile لسا ما طلعت — تظهر هنا لحالها أول ما تجهز'])); // 🏷 ٢٩ نوف (Addax «ليه مايظهر بوليصة في تطبيق مستودع» — تبديل الطائف 7000005): برا الرياض البوليصة كانت بس بزر «برا الرياض» الجماعي
    if (prs.length) app.appendChild(h('div', { style: 'display:flex;gap:8px;margin:0 0 8px' }, prs));
    // 🔄 ٧ ديس (أحمد، بلاغ 7000022): البوليصة تنزل بعد «اكتمل» بدقيقة وشوي والشاشة ما تتحدث ⇒ تنفحص كل ١٥ ث لين تطلع
    clearTimeout(M.wbT); if (!c.riyadh && !c.waybill && !c.b4 && (c.doneAt || c.zidEarly)) { var wbW = function () { M.wbT = setTimeout(function () { if (M.wopen !== c.id) return; api('/list').then(function (r) { if (M.wopen !== c.id) return; var n = ((r && r.wo) || []).filter(function (x) { return x.id === c.id; })[0]; if (!n || !n.waybill) return wbW(); M.wo = r.wo; var y = window.scrollY; woOpen(n); window.scrollTo(0, y); }).catch(wbW); }, 15000); }; wbW(); }
    var hid = c.tab === 'hid'; var ck = c.checks || {};
    // ✅ ٢٤ نوف ليل (Addax «نفذ»): c.so ⇒ ✓ = «متوفرة» تعليم بس · «ممسوحة» = جاهزة · الاكتمال بالمسح بس
    var SO = !!c.so; var AV = c.avail || {}; var SCN = function (x, i) { return ((c.scans || {})[i] || 0) >= (x.qty || 1); };
    // 🔒 ٢٥ نوف (Addax «نفذ الجرد»): المسح الإجباري على القطع المجرودة بس (c.sn[i]) — الباقي ☐ جهّزته عادي
    var SOI = function (i) { return SO && (!c.sn || !!c.sn[i]); }; var SOA = c.items.some(function (x, i) { return SOI(i); });
    var AXI = function (i) { return !!(c.ax && c.ax[i]); }; /* 👑 #813/#815 (Addax ٨ ديس «نفّذ»): قطعة ✓ باسم Addax بلا مسح */
    if (SO) { var ck0 = ck; ck = {}; c.items.forEach(function (x, i) { if (SOI(i) ? SCN(x, i) || AXI(i) : ck0[i]) ck[i] = true; }); }
    // 🔢 ٢٥ نوف (Addax «نفذ»: «× 2 تصورت مره وحده — حتاج تكون كمية تحت بعض»): كل قطعة سطر لحالها · المسح يتسكّر بعد كل قطعة
    c.items.forEach(function (x, i) {
      var Q = x.qty > 1 ? x.qty : 1; var sc = (c.scans || {})[i] || 0;
      for (var u = 0; u < Q; u++) (function (u) {
        var last = u === Q - 1; var ud = SOI(i) ? sc > u || AXI(i) : !!ck[i];
        var b = !last ? null : SOI(i) ? h('button', { class: AV[i] ? '' : 'l', style: 'width:100%;margin-top:6px;' + (AV[i] ? 'background:#558b2f;color:#fff' : ''), text: AV[i] ? '✓ متوفرة' : '☐ متوفرة؟' }) : h('button', { style: 'width:100%;margin-top:6px;' + (ck[i] ? 'background:#2e7d32;color:#fff' : ''), text: (ck[i] ? '✓ جهّزته' : '☐ جهّزته') + (Q > 1 ? ' (' + Q + ' قطع)' : '') });
        // 📷 ٢٤ نوف (Addax «كمل كامل»): امسح القطعة ⇒ لازم تطابق المنتج والمقاس · «المسح الإجباري» من Addax يقفل ☐
        var nx = !SOI(i) || u === sc; var sb = h('button', { style: 'width:100%;margin-top:6px;font-size:17px;' + (ud ? 'background:#2e7d32;color:#fff' : nx ? 'background:#1565c0;color:#fff' : ''), text: ud ? '✓ جاهزة' : '📷 امسح القطعة' + (Q > 1 ? ' ' + (u + 1) : '') });
        if (hid || ud || !nx) sb.disabled = true; else sb.addEventListener('click', function () { axScan(function (code, ui) { ui.say('⏳ أتأكد…'); var go = function (yes) { api('/wo/' + c.id + '/scan/' + i, { c: code, sure: yes ? 1 : 0 }).then(function (r) { if (r.confirm) return ui.sure ? ui.sure(r.q, r.img, function () { go(true); }) : (confirm(r.q) ? go(true) : ui.say('✗ امسح القطعة الصح', true)); if (!r.ok) return ui.say(r.error || 'ما انحفظ', true); c.checks = r.checks; c.scans = c.scans || {}; c.scans[i] = r.n; c.done = Object.keys(r.checks).filter(function (k) { return r.checks[k]; }).length; ui.say('✓ صح — ' + x.name + ' ' + (x.size || '') + (r.need > 1 ? ' · قطعة ' + r.n + ' من ' + r.need : '') + (r.from ? ' · من: ' + r.from : '')); setTimeout(function () { ui.close(); woOpen(c); }, 700); }).catch(function () { ui.say('النت ضعيف — امسح مرة ثانية', true); }); }; go(false); return false; }, { multi: true, title: '📷 ' + x.name + ' ' + (x.size || '') + (Q > 1 ? ' · قطعة ' + (u + 1) + ' من ' + Q : '') }); });
        if (b && !SO && c.sr && !ck[i]) b = null; if (b && SOI(i) && ck[i]) b = null;
        if (SO && !SOI(i)) sb = (last && !ck[i]) ? h('div', { class: 'muted', style: 'margin-top:6px', text: 'ما انجردت — اضغط ☐ جهّزته' }) : null;
        if (AXF() && !hid) { /* 👑 #813/#815 (Addax ٨ ديس «نفّذ»): ضغطة وحدة بلا مسح (على آخر قطعة من الكمية) — ضغطة ثانية تشيلها */ if (!ud || AXI(i)) { if (!last) sb = null; else { sb = h('button', { style: 'width:100%;margin-top:6px;font-size:17px;' + (ud ? 'background:#2e7d32;color:#fff' : 'background:#6a1b9a;color:#fff'), text: ud ? '✓ جاهزة · ' + AXT + ' (اضغط تشيلها)' : '👑 جاهزة — بلا مسح' + (Q > 1 ? ' (' + Q + ' قطع)' : '') }); b = null; var sbx = sb; sbx.addEventListener('click', function () { sbx.disabled = true; api('/wo/' + c.id + '/check/' + i, {}).then(function (r) { if (!r.ok) return woOpen(c, r.error || 'ما انحفظ'); c.checks = r.checks; c.ax = r.ax || c.ax; woOpen(c); }).catch(function () { woOpen(c, 'النت ضعيف — جرب مرة ثانية'); }); }); } } }
        else if (ud && AXI(i) && sb && sb.tagName === 'BUTTON') sb.textContent = '✓ جاهزة · ' + AXT;
        if (b && hid) b.disabled = true; else if (b) b.addEventListener('click', function () { b.disabled = true; api('/wo/' + c.id + '/check/' + i, {}).then(function (r) { if (!r.ok) return woOpen(c, r.error || 'ما انحفظ'); c.checks = r.checks; if (r.avail) c.avail = r.avail; c.done = Object.keys(r.checks).filter(function (k) { return r.checks[k]; }).length; woOpen(c); }).catch(function () { woOpen(c, 'النت ضعيف — جرب مرة ثانية'); }); });
        app.appendChild(h('div', { class: 'row', style: 'display:block' }, [h('div', { style: 'display:flex;gap:10px;align-items:center' + (x.imgs && x.imgs.length > 1 ? ';flex-wrap:wrap' : '') }, [x.imgs && x.imgs.length ? RIMGS(x) : x.img ? h('img', { src: x.img, alt: '', style: 'width:110px;height:110px;flex:none;border-radius:10px;object-fit:cover' }) : null,
          h('div', {}, [h('div', { class: 'n', text: x.name }), x.color ? h('div', { style: 'display:inline-block;font-size:24px;font-weight:900;background:#0277bd;color:#fff;border-radius:8px;padding:2px 12px;margin:4px 0', text: '🎨 اللون: ' + x.color }) : null, h('div', { style: 'font-size:24px;font-weight:800', text: (x.size ? 'مقاس ' + x.size : '') }), Q > 1 ? h('div', { style: 'font-size:18px;font-weight:800;color:#1565c0', text: 'قطعة ' + (u + 1) + ' من ' + Q }) : null, x.sku ? h('div', { class: 'muted', text: x.sku }) : null])]), sb, b]));
      })(u);
    });
    if (hid) {
      app.appendChild(h('div', { class: 'msg', text: c.zid && c.zid.state === 'ok' ? '✅ اكتمل وزد «جاهز»' : c.zid && c.zid.state === 'err' ? '⚠ اكتمل بس زد ما تغيّر — Addax انبلّغ' : '⏳ اكتمل — يتحوّل «جاهز» بزد خلال دقايق' }));
      if (c.zid && c.zid.state === 'wait' && !c.zid.took) { var u = h('button', { class: 'l', style: 'width:100%', text: '↩ تراجع — رجّعه للتجهيز', on: { click: function () { u.disabled = true; api('/wo/' + c.id + '/undo', {}).then(function (r) { if (!r.ok) return woOpen(c, r.error); M.wopen = null; M.tab = c.riyadh ? 'today' : 'out'; prepLoad(); }); } } }); app.appendChild(u); }
      return;
    }
    var all = (AXF() || c.items.every(function (x, i) { return ck[i]; })) && !(c.xpc || []).some(function (x) { return x.st === 'new'; }); /* 👑 #813/#815 (Addax ٨ ديس «نفّذ»): Addax «اكتمال» بضغطة — السيرفر يعلّم الباقي باسمه */
    if (AXF()) app.appendChild(h('div', { class: 'muted', style: 'margin-top:8px', text: '👑 وضع المالك: «✅ اكتمال الطلب» يشتغل بلا مسح — القطع اللي ما انمسحت تنكتب «' + AXT + '»' }));
    else if (SOA && !all) app.appendChild(h('div', { class: 'muted', style: 'margin-top:8px', text: '📷 القطع المجرودة لازم تنمسح باركودها قبل ما يصير الطلب جاهز. ✓ «متوفرة» بس تعليم لك.' }));
    var QN = function (x) { return x.qty > 1 ? x.qty : 1; }; var UD = c.items.reduce(function (a, x, i) { return a + (AXI(i) ? QN(x) : SOI(i) ? Math.min((c.scans || {})[i] || 0, QN(x)) : ck[i] ? QN(x) : 0); }, 0); var UT = c.items.reduce(function (a, x) { return a + QN(x); }, 0);
    var nb = bar(UD + '/' + UT + (SO ? ' 📷 قطعة' : ' ✓'), '✅ اكتمال الطلب', all ? function () { var LW = null; try { if (c.riyadh) LW = window.open('', '_blank'); } catch (e) {} /* 🏷 ٢٤ نوف (Addax «نفذ»): اكتمل ⇒ بوليصة المندوب تنفتح للطباعة على طول */ api('/wo/' + c.id + '/done', {}).then(function (r) { if (!r.ok) { if (LW) LW.close(); return woOpen(c, r.error || 'ما انحفظ'); } if (LW) LW.location.href = B.replace('/mp/', '/wp/') + '/wo/' + encodeURIComponent(c.id) + '/print/label'; M.wopen = null; prepLoad(); }).catch(function () { if (LW) LW.close(); woOpen(c, 'النت ضعيف — جرب مرة ثانية'); }); } : null, back);
  }
  function prepOpen(r, err) { if (M._v && M._v.indexOf('list:') === 0) M._ly = window.scrollY; M._v = 'item';
    if (M.open !== r.id) { M.open = r.id; M.picks = r.items.map(function (it, i) { var p = r.prep && r.prep.filter(function (x) { return x.id === it.id && x.asked === it.size; })[0]; var ok = it.stock.filter(function (s) { return s.size === it.size && s.ok; })[0]; return p ? { size: p.size } : !it.stock.length ? { size: '' } : ok ? { size: it.size } : { size: null }; }); }
    clear(); window.scrollTo(0, 0);
    NOTES(r).forEach(function (n, i, all) { app.appendChild(h('div', { class: 'anote', style: NOTE, text: '📝 ملاحظة' + (all.length > 1 ? ' ' + (i + 1) : '') + (r.no ? ' طلب #' + r.no : '') + ' — ' + NTM(n) + ':\n' + n.text })); });
    app.appendChild(h('div', { class: 'msg' }, [h('b', { text: (r.no ? '#' + r.no + ' · ' : '') + r.name + ' · ' + r.phone0 }), h('div', { class: 'muted', text: LBL[r.status] + (r.readyBy ? ' · جهّزه ' + r.readyBy : '') }), r.whenTxt ? h('div', { text: r.whenTxt }) : null, r.feeTxt ? h('div', { text: r.feeTxt }) : null, r.by ? h('div', { class: 'muted', text: (r.direct ? 'من سلة اللوحة: ' : 'أرسل الرابط: ') + r.by }) : null, r.district ? h('div', { text: 'الحي: ' + r.district }) : null, r.map ? h('a', { href: r.map, target: '_blank', rel: 'noopener', text: '📍 موقع العميل على الخريطة' }) : null]));
    // 🏷 ٣٠ نوف (Addax «طلبات المتجر المتنقل ليه مايظهر لهم بوليصه» نفذ، أحمد #331): زر بوليصة الرياض داخل الطلب نفس طلبات زد (كانت بس بالتحديد من القائمة)
    if (r.status === 'new' || r.status === 'ready') app.appendChild(h('a', { href: B.replace('/mp/', '/wp/') + '/labels?ids=' + encodeURIComponent('m:' + r.id), target: '_blank', rel: 'noopener', style: 'display:block;text-align:center;padding:12px;margin:8px 0;border:2px solid #111;border-radius:12px;background:#fff;color:#111;font-weight:800;font-size:17px;text-decoration:none' }, ['🏷 طباعة بوليصة' + (r.labelAt ? ' (انطبعت قبل)' : '')]));
    if (r.status === 'new' || r.status === 'ready') app.appendChild(cxBox('m', r.id, r.cx));
    var open0 = r.status === 'new' || r.status === 'ready';
    app.appendChild(h('div', { class: 'muted', text: 'لكل قطعة اضغط المقاس اللي بتطلعه من المستودع (الرمادي خالص). «شيلها» لو ما تبي تطلعها.' }));
    r.items.forEach(function (it, i) {
      var pk = M.picks[i];
      var sz = h('div', { class: 'sz' });
      it.stock.forEach(function (s) {
        var b = h('button', { text: s.size + (s.qty != null ? ' (' + s.qty + ')' : ''), on: { click: function () { if (!s.ok) return; if (pk.size !== s.size) pk.c = null; pk.size = s.size; pk.skip = false; prepOpen(r); } } });
        if (!s.ok) { b.disabled = true; b.setAttribute('style', OFF); } else if (!pk.skip && pk.size === s.size) b.setAttribute('style', ON);
        sz.appendChild(b);
      });
      sz.appendChild(h('button', { class: 'l', text: pk.skip ? '↩️ رجّعها' : 'شيلها', on: { click: function () { pk.skip = !pk.skip; prepOpen(r); } } }));
      var state = pk.skip ? '— مشالة' : pk.size === null ? '⚠️ مقاسه خالص — اختر غيره' : '';
      // 📷 ٢٤ نوف ليل (Addax «نفذ»): تحت كل قطعة «امسح الباركود» — لازم يطابق المنتج والمقاس المختار
      var scanB = null; var needScan = !it.custom && !it.box && !pk.skip && pk.size !== null && open0;
      var axP = r.prep && r.prep.filter(function (x) { return x.ax && x.id === it.id && x.asked === it.size; })[0]; if (axP && !pk.c) state = (state ? state + ' · ' : '') + AXT + ' (بلا مسح)'; /* 👑 #813/#815 (Addax ٨ ديس «نفّذ») */
      if (needScan) { scanB = h('button', { style: 'width:100%;margin-top:6px;font-size:17px;' + (pk.c ? 'background:#2e7d32;color:#fff' : 'background:#1565c0;color:#fff'), text: pk.c ? '✓ ممسوحة — ' + (pk.size || '') : '📷 امسح باركود القطعة' + (pk.size ? ' (' + pk.size + ')' : '') });
        scanB.addEventListener('click', function () { axScan(function (code, ui) { ui.say('⏳ أتأكد…'); var go = function (yes) { api('/match', { c: code, pid: it.id, name: it.name, size: it.stock.length ? pk.size : '', sure: yes ? 1 : 0 }).then(function (m) { if (m.confirm) return ui.sure ? ui.sure(m.q, m.img, function () { go(true); }) : (confirm(m.q) ? go(true) : ui.say('✗ امسح القطعة الصح', true)); if (!m.ok) return ui.say(m.error || 'ما تطابق', true); pk.c = m.c; ui.say('✓ صح — ' + it.name + ' ' + (m.s || '')); setTimeout(function () { ui.close(); prepOpen(r); }, 700); }).catch(function () { ui.say('ما وصل السيرفر — امسح مرة ثانية', true); }); }; go(false); return false; }, { title: '📷 ' + it.name + (pk.size ? ' ' + pk.size : '') }); }); }
      app.appendChild(h('div', { class: 'card', style: 'display:flex;gap:8px;margin:8px 0;align-items:flex-start' + (pk.skip ? ';opacity:.5' : '') }, [
        it.image ? h('img', { src: thumb(it.image), alt: '', style: 'width:110px;height:110px;flex:none' }) : null,
        h('div', { style: 'flex:1' }, [h('div', { class: 'n', text: (it.custom ? '✳️ ' : '') + it.name }), h('div', { class: 'p', text: it.custom ? 'منتج خاص (مو بزد) · المقاس: ' + (it.size || '—') + ' · ' + it.price + ' ر.س' : it.box ? 'بوكس · ' + (it.price ? it.price + ' ر.س' : 'مجاني') : 'طلب العميل: ' + (it.size || '—') + ' · ' + it.price + ' ر.س' }), state ? h('div', { class: 'p err', text: state }) : null, sz, scanB]),
      ]));
    });
    if (err) app.appendChild(h('div', { class: 'msg err', text: err }));
    var open = r.status === 'new' || r.status === 'ready';
    var okN = M.picks.filter(function (p) { return !p.skip && p.size !== null; }).length;
    var unScan = M.nsc || AXF() ? 0 : /* 👑 #813/#815 (Addax ٨ ديس «نفّذ»): Addax «طلب جاهز» بلا مسح */ r.items.filter(function (it, i) { var p = M.picks[i]; return !it.custom && !it.box && !p.skip && p.size !== null && !p.c; }).length;
    if (open && unScan) app.appendChild(h('div', { class: 'muted', style: 'margin-top:8px', text: '📷 باقي ' + unScan + ' قطعة ما انمسحت — «طلب جاهز» يتفعّل بعد المسح' }));
    else if (open && AXF()) app.appendChild(h('div', { class: 'muted', style: 'margin-top:8px', text: '👑 وضع المالك: «طلب جاهز» يشتغل بلا مسح — القطع اللي ما انمسحت تنكتب «' + AXT + '»' }));
    // 🚐 ١٧ نوف (Addax «نفذ»): يوم التوصيل يحدده المستودع (المساء دايم) — العميل توصله رسالة صباح ذاك اليوم
    if (open && M.days && M.days.length) {
      if (M.dayFor !== r.id) { M.dayFor = r.id; M.day = r.when && r.when.date && M.days.some(function (d) { return d.v === r.when.date; }) ? r.when.date : M.days[0].v; }
      app.appendChild(h('div', { class: 'muted', style: 'margin-top:10px', text: '📅 يوم التوصيل (في المساء)' }));
      app.appendChild(h('div', { class: 'tabs', style: 'flex-wrap:wrap' }, M.days.map(function (d) { return h('button', { class: M.day === d.v ? 'on' : '', text: d.label, on: { click: function () { M.day = d.v; prepOpen(r); } } }); })));
    }
    if (r.status === 'ready') {
      if (r.outAt) app.appendChild(h('div', { class: 'msg ok', text: '🚐 طلع للعميل' + (r.outBy ? ' · ' + r.outBy : '') + ' — وصلته رسالة فيها القطع' }));
      else { var ob = h('button', { style: 'width:100%;margin-top:10px', text: '🚐 طلعت للعميل — أرسل له إن المندوب طالع' }); ob.addEventListener('click', function () { ob.disabled = true; ob.textContent = 'يرسل…'; api('/out/' + r.id, {}).then(function (x) { if (!x.ok) { ob.disabled = false; ob.textContent = '✗ ' + (x.error || 'ما انرسل'); return; } r.outAt = Date.now(); prepLoad(true); }).catch(function () { ob.disabled = false; ob.textContent = 'النت ضعيف — جرب مرة ثانية'; }); }); app.appendChild(ob); }
    }
    var n = bar(okN + ' قطعة جاهزة', r.status === 'ready' ? '✓ عدّل وأرسل للمندوب' : '✓ طلب جاهز', open && okN && !unScan ? function () {
      n.disabled = true; n.textContent = 'يرسل…';
      api('/ready/' + r.id, { day: M.day, picks: M.picks.map(function (p) { return p.skip || p.size === null ? { skip: true } : { size: p.size, c: p.c || undefined }; }) }).then(function (x) {
        if (!x.ok) return prepOpen(r, x.error);
        clear(); app.appendChild(h('div', { class: 'msg ok', text: '✅ انرسل للمندوب من 42 (' + x.count + ' قطعة)' }));
        app.appendChild(h('button', { style: 'width:100%', text: '← الطلبات', on: { click: function () { M.open = null; prepLoad(); } } }));
      }).catch(function () { prepOpen(r, 'النت ضعيف — جرب مرة ثانية'); });
    } : null, function () { prepList(); });
  }

  if (MODE === 'mp') {
    // ↕ ١٨ نوف: رجع للتطبيق (من الطباعة/زد/الخلفية) ⇒ نفس التبويب والطلب والمكان (٣٠ د)
    try { var _s = JSON.parse(localStorage.getItem('mpst:' + location.pathname) || 'null'); if (_s && Date.now() - _s.at < 30 * 60e3 && !location.hash) { M.tab = _s.tab || M.tab; M.wopen = _s.wopen || null; M.open = _s.open || null; M._ly = _s.ly; M._ry = _s.y; } } catch (e) {}
    var _sv = function () { try { localStorage.setItem('mpst:' + location.pathname, JSON.stringify({ at: Date.now(), tab: M.tab, wopen: M.wopen || null, open: M.open || null, ly: M._ly, y: window.scrollY })); } catch (e) {} };
    window.addEventListener('pagehide', _sv); document.addEventListener('visibilitychange', function () { if (document.hidden) _sv(); }); document.addEventListener('click', function (e) { var a = e.target && e.target.closest && e.target.closest('a[href]'); if (a) _sv(); }, true);
    // 🛠️ ٢٨ نوف (Addax «نفذ»): زر «كلّم أحمد» بكل شاشة ⇒ المشكلة توصل أحمد على طول ويرد هنا
    (function askAhmed() {
      var fb = h('button', { style: 'position:fixed;left:10px;bottom:84px;z-index:60;border-radius:24px;padding:10px 14px;background:#111;color:#fff;font-weight:800;font-size:15px;box-shadow:0 2px 8px rgba(0,0,0,.3)', text: '🛠️ كلّم أحمد' });
      document.body.appendChild(fb);
      fb.addEventListener('click', function () {
        var scr = (M.wopen ? 'طلب' : (M.tab || 'today')) + (M.open ? ' · ' + M.open : ''); var ord = M.wopen || M.open || '';
        // 📸 ٢٨ نوف (Addax «خليه يصور يرسل لك»): لقطة الشاشة قبل ما تنفتح النافذة — فشلت ⇒ يكمل بلا لقطة
        var SHOT = ''; var shotP = (function () { return new Promise(function (ok) { var done = false; var fin = function (v) { if (!done) { done = true; ok(v); } }; setTimeout(function () { fin(''); }, 7000);
          function run() { try { window.html2canvas(document.body, { scale: 0.5, useCORS: true, logging: false, ignoreElements: function (el) { return !!(el.getAttribute && el.getAttribute('data-noshot')); }, backgroundColor: '#ffffff', windowWidth: document.documentElement.clientWidth, windowHeight: window.innerHeight, height: window.innerHeight, y: window.scrollY, x: window.scrollX }).then(function (cv) { var q = 0.6, d = cv.toDataURL('image/jpeg', q); while (d.length > 450000 && q > 0.25) { q -= 0.1; d = cv.toDataURL('image/jpeg', q); } fin(d.length < 600000 ? d : ''); }).catch(function () { fin(''); }); } catch (e) { fin(''); } }
          if (window.html2canvas) return run(); var s = document.createElement('script'); s.src = '/mp-h2c.js'; s.onload = run; s.onerror = function () { fin(''); }; document.head.appendChild(s); }); })().then(function (d) { SHOT = d; try { shotSt.textContent = d ? '📸 صورة الشاشة مرفقة تلقائيًا' : '(ما انلقطت صورة الشاشة)'; } catch (e) {} });
        var ov = h('div', { 'data-noshot': '1', style: 'position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:99;display:flex;align-items:center;justify-content:center;padding:14px' });
        var bx = h('div', { style: 'background:#fff;border-radius:14px;padding:14px;width:100%;max-width:420px;max-height:85vh;overflow:auto' });
        var ta = h('textarea', { style: 'width:100%;min-height:90px;font-size:16px;border:1px solid #bbb;border-radius:10px;padding:8px;box-sizing:border-box', placeholder: 'وش المشكلة؟ (مثال: الطلب يطلب بوكس وهو مو هدية)' });
        var shotSt = h('div', { style: 'font-size:13px;color:#555;margin-bottom:4px', text: '📸 يصوّر الشاشة…' });
        var st = h('div', { style: 'margin:8px 0;font-weight:700' }); var hist = h('div', { style: 'margin-top:10px;font-size:14px' });
        // 📎 ٢٩ نوف (Addax «نفّذ» #300): الموظف يرفق صورة الشاشة بنفسه (لين 3 من صور جهازه) — أرفق ⇒ صوره بدال التلقائية، ما أرفق ⇒ التلقائية. التراجع: git revert
        var PICKS = [], pickBusy = 0; var pin = h('input', { type: 'file', accept: 'image/*', multiple: 'multiple', id: 'aa-pick', style: 'display:none' });
        var pbtn = h('button', { type: 'button', class: 'l', style: 'width:100%;margin-bottom:6px', text: '📎 أرفق صورة' }); var thumbs = h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px' });
        function drawPicks() { thumbs.innerHTML = ''; PICKS.forEach(function (d, i) { var x = h('button', { type: 'button', style: 'position:absolute;top:2px;left:2px;width:28px;min-height:28px;height:28px;padding:0;border-radius:14px;background:#c62828;color:#fff;font-weight:800', text: '✕' }); x.addEventListener('click', function () { if (send.disabled) return; PICKS.splice(i, 1); drawPicks(); }); thumbs.appendChild(h('div', { style: 'position:relative' }, [h('img', { src: d, style: 'width:88px;height:110px;object-fit:cover;border:1px solid #ccc;border-radius:8px;display:block' }), x])); });
          pbtn.textContent = PICKS.length ? '📎 أرفق صورة ثانية (' + PICKS.length + '/3)' : '📎 أرفق صورة'; pbtn.style.display = PICKS.length >= 3 ? 'none' : ''; shotSt.style.display = PICKS.length ? 'none' : ''; }
        function shrink(f, cb) { var fr = new FileReader(), im = new Image(); fr.onerror = im.onerror = function () { cb(''); }; im.onload = function () { try { var m = Math.max(im.width, im.height), k = Math.min(1, 1600 / m), q = 0.75, c = document.createElement('canvas'), d = ''; for (;;) { c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k)); var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); d = c.toDataURL('image/jpeg', q); if (d.length <= 450000 || k < 0.05) break; if (q > 0.45) q -= 0.15; else k *= 0.8; } cb(d.length < 600000 ? d : ''); } catch (e) { cb(''); } }; fr.onload = function () { im.src = fr.result; }; fr.readAsDataURL(f); }
        pbtn.addEventListener('click', function () { pin.value = ''; pin.click(); });
        pin.addEventListener('change', function () { var fs = Array.prototype.slice.call(pin.files || []), room = Math.max(0, 3 - PICKS.length - pickBusy); if (fs.length > room) st.textContent = 'الحد 3 صور'; else st.textContent = ''; fs.slice(0, room).forEach(function (f) { pickBusy++; shrink(f, function (d) { pickBusy--; if (d) { PICKS.push(d); drawPicks(); } else st.textContent = '✗ الصورة ما انقرت، جرّب صورة ثانية'; }); }); });
        var send = h('button', { style: 'width:100%;font-size:17px;font-weight:800', text: '📨 أرسل لأحمد' }); var cl = h('button', { class: 'l', style: 'width:100%;margin-top:6px', text: 'إغلاق' });
        send.addEventListener('click', function () { var t = (ta.value || '').trim(); if (!t) { st.textContent = 'اكتب المشكلة أول'; return; } if (pickBusy) { st.textContent = '⏳ الصورة لسا تتجهز، اضغط بعد لحظة'; return; } var mine = PICKS.slice(); pbtn.disabled = true; send.disabled = true; st.textContent = '⏳ يرسل…';
          (mine.length ? Promise.resolve() : shotP).then(function () { return api('/ask-ahmed', { text: t, screen: scr, order: ord, shot: mine.length ? '' : SHOT, shots: mine }); }).then(function (j) { if (!j || !j.ok) throw new Error((j && j.error) || 'ما انرسل'); st.textContent = j.again ? '✓ انضاف للبلاغ اللي قبله — أحمد عليه' : '✓ وصل أحمد — يصلحه الحين ويرد عليك هنا'; ta.value = ''; PICKS = []; drawPicks(); pbtn.disabled = false; send.disabled = false; loadH(); }).catch(function (e) { pbtn.disabled = false; send.disabled = false; st.textContent = '✗ ' + (e.message || 'النت ضعيف'); }); });
        cl.addEventListener('click', function () { ov.remove(); });
        function loadH() { api('/ask-ahmed').then(function (j) { hist.innerHTML = ''; ((j && j.list) || []).forEach(function (x) { hist.appendChild(h('div', { style: 'border-top:1px solid #eee;padding:6px 0' }, [h('div', { style: 'white-space:pre-wrap', text: x.note }), h('div', { style: 'font-weight:800;color:' + (x.st === 'done' ? '#2e7d32' : '#ef6c00'), text: x.st === 'done' ? '🛠️ أحمد: ' + x.reply : (x.st === 'seen' ? '⏳ أحمد يشتغل عليه' : '⏳ وصل') })])); }); }).catch(function () {}); }
        bx.appendChild(h('div', { style: 'font-size:18px;font-weight:800;margin-bottom:8px', text: '🛠️ مشكلة بالتطبيق؟' })); bx.appendChild(ta); bx.appendChild(pin); bx.appendChild(thumbs); bx.appendChild(pbtn); bx.appendChild(shotSt); bx.appendChild(st); bx.appendChild(send); bx.appendChild(cl); bx.appendChild(hist);
        ov.appendChild(bx); document.body.appendChild(ov); loadH(); ta.focus();
      });
    })();
    prepLoad();
  } else custCatalog();
})();
