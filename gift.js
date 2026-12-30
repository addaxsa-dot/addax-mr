/* 🎁 #1509 (أحمد ٣١ ديس ٢٠٢٦): كرت وبوكس إهداء لصفحة التوصيل الفوري. نفس خانات وأسماء نافذة «تخصيص رسالة الإهداء» بالموقع (#adx-g5)، فـcv.js (عارض «شوف كرتك») يشتغل عليها كما هو.
   النصوص كلها بـfast.json (gift_*). الحفظ يرجع للصفحة، والتجهيز بونيس giftIn (mobileReq.js). */
(function () {
  var IMG = 'https://media.zid.store/f7f85d0a-d70c-4c7d-a404-aa25596d8046/', IMGS = ['ef31e85d-7c91-4062-b140-3202df4d4955.jpg', '3e42ec27-83b0-438d-8fd9-96c6f1d4c79c.jpg', '2b990783-497b-495a-9a79-4dcbafe0006d.jpg'], MAX = 5;
  var thumb = function (u, w) { return 'https://img.zid.store/img/fit=scale-down,width=' + w + ',height=' + w + '/' + IMG + u; };
  var css = '#adx-g5,#adx-g5v{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:10px;box-sizing:border-box;direction:rtl}'
    + '#adx-g5 .g5c{background:#fff;color:#111;border-radius:16px;width:100%;max-width:440px;max-height:100%;overflow:auto;padding:14px;box-sizing:border-box}'
    + '#adx-g5 .g5h{display:flex;align-items:center;justify-content:space-between}#adx-g5 .g5h b{font-size:17px}#adx-g5 .g5x{border:0;background:none;color:#555;font-size:26px;line-height:1;padding:6px 10px}'
    + '#adx-g5 .g5calm{background:#fdecea;color:#b71c1c;border-radius:10px;padding:9px 12px;font-size:13px;font-weight:700;line-height:1.7;margin:6px 0 2px}'
    + '#adx-g5 label{display:block;font-size:13.5px;font-weight:700;margin:10px 0 5px}#adx-g5 label i{font-style:normal;font-weight:400;color:#767676;font-size:12px}'
    + '#adx-g5 input,#adx-g5 textarea{display:block;width:100%;box-sizing:border-box;border:1px solid #ccc;border-radius:10px;padding:11px 12px;font:inherit;font-size:16px;color:#111;background:#fff;text-align:right;direction:rtl}#adx-g5 textarea{min-height:84px;resize:vertical}'
    + '#adx-g5 .g5s{font-size:12px;color:#767676;margin-top:5px}#adx-g5 .g5r{display:flex;gap:10px}#adx-g5 .g5r>div{flex:1;min-width:0}#adx-g5 .g5err{color:#c62828;font-size:13px;font-weight:700;margin-top:6px}'
    + '#adx-g5 .g5box{display:flex;align-items:center;gap:10px;margin:14px 0 4px;padding:10px;border:1.5px dashed #555;border-radius:14px}#adx-g5 .g5th{flex:0 0 56px;width:56px;height:56px;border:0;padding:0;background:#fff;border-radius:10px;overflow:hidden}#adx-g5 .g5th img{width:100%;height:100%;object-fit:contain;display:block}'
    + '#adx-g5 .g5bt{flex:1;min-width:0}#adx-g5 .g5bt b{display:block;font-size:15px}#adx-g5 .g5bt small{display:block;font-size:13px;color:#555}#adx-g5 .g5see{border:0;background:none;color:#1565c0;text-decoration:underline;font-size:13px;font-weight:400;padding:4px 0}'
    + '#adx-g5 .g5act{flex:0 0 auto}#adx-g5 .g5add{min-height:44px}#adx-g5 .g5q{display:flex;align-items:center;border:1px solid #ccc;border-radius:10px}#adx-g5 .g5q button{background:none;color:#111;font-size:20px;width:38px;height:44px;padding:0}#adx-g5 .g5q span{min-width:22px;text-align:center;font-weight:700}'
    + '#adx-g5 .g5f{display:flex;gap:10px;margin-top:12px}#adx-g5 .g5f button{flex:1;min-height:46px}#adx-g5 .g5no{background:#fff;color:#111;border:1px solid #ccc}#adx-g5 .g5del{display:block;margin:8px auto 0;background:none;color:#767676;text-decoration:underline;font-weight:400;font-size:13px}'
    + '#adx-g5v{z-index:61;background:rgba(0,0,0,.88);flex-direction:column;gap:10px}#adx-g5v div{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;width:100%;max-width:440px}#adx-g5v img{flex:0 0 100%;width:100%;max-height:70vh;object-fit:contain;scroll-snap-align:center;background:#fff;border-radius:12px}#adx-g5v button{background:#fff;color:#111;min-width:140px}';
  var E = function (t, a, k) { var e = document.createElement(t); Object.keys(a || {}).forEach(function (n) { if (n === 'text') e.textContent = a[n]; else if (n === 'click') e.addEventListener('click', a[n]); else e.setAttribute(n, a[n]); }); (k || []).forEach(function (c) { if (c) e.appendChild(c); }); return e; };
  var dig = function (s) { return String(s || '').replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }).replace(/[۰-۹]/g, function (c) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(c); }).replace(/\D/g, ''); };
  /* نفس phone بنافذة الموقع (#1485: أي دولة). السيرفر يفحص بعدها */
  function phone(s) { var d = dig(s); if (d.indexOf('00') === 0) d = d.slice(2); if (/^9665\d{8}$/.test(d)) d = '0' + d.slice(3); if (/^5\d{8}$/.test(d)) d = '0' + d; if (/^05\d{8}$/.test(d)) return d; return /^[1-9]\d{9,14}$/.test(d) && !/^966/.test(d) && !/^5\d{9}$/.test(d) && !/^(\d)\1+$/.test(d) ? '+' + d : ''; }
  function box3(tx) {
    var v = E('div', { id: 'adx-g5v', role: 'dialog', 'aria-label': tx('gift_see') }, [E('div', {}, IMGS.map(function (u) { return E('img', { src: thumb(u, 800), alt: tx('gift_box_name') }); })), E('button', { type: 'button', text: tx('gift_close'), click: function () { v.remove(); } })]);
    v.addEventListener('click', function (e) { if (e.target === v) v.remove(); }); document.body.appendChild(v);
  }
  /** cur = المحفوظ أو null · o = {tx, price, save(d|null)} */
  function open(cur, o) {
    if (!document.getElementById('adx-g5css')) document.head.appendChild(E('style', { id: 'adx-g5css', text: css }));
    if (!window.__adxCV && !document.getElementById('adx-cvjs')) document.head.appendChild(E('script', { id: 'adx-cvjs', src: '/cv.js' }));
    var tx = o.tx, d = cur || {}, n = d.box || 0, old = document.getElementById('adx-g5'); if (old) old.remove();
    var inp = function (name, ph, max, x) { var e = E(name === 'msg' ? 'textarea' : 'input', Object.assign({ name: name, id: 'g5-' + name, placeholder: ph, maxlength: max, autocomplete: 'off' }, x || {})); e.value = d[name] || ''; return e; };
    var lab = function (name, t) { return E('label', { 'for': 'g5-' + name }, [document.createTextNode(t + ' '), E('i', { text: tx('gift_opt') })]); };
    var to = inp('to', tx('gift_name_ph'), 60, { type: 'text' }), from = inp('from', tx('gift_name_ph'), 60, { type: 'text' }), msg = inp('msg', tx('gift_msg_ph'), 512), media = inp('media', tx('gift_media_ph'), 300, { type: 'text', inputmode: 'url' }), rn = inp('rn', tx('gift_name_ph'), 40, { type: 'text' }), rp = inp('rp', '05xxxxxxxx', 20, { type: 'tel', inputmode: 'tel' });
    var cnt = E('div', { 'class': 'g5s g5cnt' }), err = E('div', { 'class': 'g5err', role: 'alert' }), act = E('div', { 'class': 'g5act' }), dirty = false;
    var count = function () { cnt.textContent = tx('gift_count', { n: msg.value.length }); }; count(); msg.addEventListener('input', count);
    var paint = function () {
      act.innerHTML = ''; var set = function (x) { return function () { n = Math.max(0, Math.min(MAX, x)); dirty = true; paint(); }; };
      if (!n) return act.appendChild(E('button', { type: 'button', 'class': 'g5add', text: tx('gift_add'), click: set(1) }));
      act.appendChild(E('div', { 'class': 'g5q', role: 'group', 'aria-label': tx('gift_box_name') }, [E('button', { type: 'button', text: '+', 'aria-label': 'زيادة', click: set(n + 1) }), E('span', { text: String(n), 'aria-live': 'polite' }), E('button', { type: 'button', text: '−', 'aria-label': 'نقص', click: set(n - 1) })]));
    }; paint();
    var close = function () { m.remove(); };
    var save = function () {
      var p = phone(rp.value); if (rp.value.trim() && !p) { err.textContent = tx('gift_bad_phone'); rp.focus(); return; }
      var md = media.value.trim(); if (md && !/^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(md)) { err.textContent = tx('gift_bad_link'); media.focus(); return; }
      var r = { to: to.value.trim(), from: from.value.trim(), msg: msg.value.trim(), media: md, rn: rn.value.trim(), rp: p, box: n }; r.card = !!(r.to || r.from || r.msg || r.media || r.rn || r.rp);
      close(); o.save(r.card || r.box ? r : null);
    };
    var c = E('div', { 'class': 'g5c', role: 'dialog', 'aria-modal': 'true', 'aria-label': tx('gift_title') }, [
      E('div', { 'class': 'g5h' }, [E('b', { text: tx('gift_title') }), E('button', { type: 'button', 'class': 'g5x', text: '×', 'aria-label': tx('gift_close'), click: close })]), E('div', { 'class': 'g5calm', text: tx('gift_calm') }),
      lab('to', tx('gift_to')), to, lab('from', tx('gift_from')), from, lab('msg', tx('gift_msg')), msg, cnt, lab('media', tx('gift_media')), media, E('div', { 'class': 'g5s', text: tx('gift_media_note') }),
      E('div', { 'class': 'g5r' }, [E('div', {}, [lab('rn', tx('gift_rn')), rn]), E('div', {}, [lab('rp', tx('gift_rp')), rp])]),
      E('div', { 'class': 'g5box' }, [E('button', { type: 'button', 'class': 'g5th', 'aria-label': tx('gift_see'), click: function () { box3(tx); } }, [E('img', { src: thumb(IMGS[0], 160), alt: '' })]), E('div', { 'class': 'g5bt' }, [E('b', { text: tx('gift_box_name') }), E('small', { text: tx('gift_box_sub', { price: o.price }) }), E('button', { type: 'button', 'class': 'g5see', text: tx('gift_see'), click: function () { box3(tx); } })]), act]),
      err, E('div', { 'class': 'g5f' }, [E('button', { type: 'button', 'class': 'g5ok', text: tx('gift_save'), click: save }), E('button', { type: 'button', 'class': 'g5no', text: tx('gift_cancel'), click: close })]),
      cur ? E('button', { type: 'button', 'class': 'g5del', text: tx('gift_del'), click: function () { close(); o.save(null); } }) : null]);
    var m = E('div', { id: 'adx-g5' }, [c]); c.addEventListener('input', function () { dirty = true; err.textContent = ''; });
    m.addEventListener('click', function (e) { if (e.target === m && !dirty) close(); }); document.body.appendChild(m);
  }
  window.ADXGIFT = { open: open, phone: phone };
})();
