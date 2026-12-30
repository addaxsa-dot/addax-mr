/* ADDAX-GIFT-CARDVIEW v1 (Ahmed 2026-12-06, Addax #723): "شوف كرتك" button inside the gift dialog (#adx-g5 — product page + checkout row).
   Draws the printed card (same layout as أدوات/كرت-الطباعة/كرت-زد.js: 10x15cm, double frame, deer+ADDAX on top, إلى / message / من, QR if attachment)
   in the browser from the dialog inputs. Nothing is sent anywhere. ES5. Off: localStorage adx_cv_off=1. Rollback: publish the previous GTM version. */
(function () {
  try {
    var cvDup = !!window.__adxCV; window.__adxCV = 1; /* ١٦ ديس: نسخة GTM ممكن تسبق ⇒ نسجّل العارض بس وما نضيف زر ثاني */
    try { if (localStorage.getItem("adx_cv_off")) return; } catch (e) {}
    var LOGO = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABwAQAAAAChxso2AAABwUlEQVR42m2TMXLUQBRE37SENQHFKnRmHYGQjA04COdwgBcuglNCn8CCiNA3QK7iAKrCwa5ZqwlmRtpipainq/V/958/+Ktt23+NfyX4x2IEgBqRvxFxWQ4zOyCOZ+xPxHTGAn5MLTY+YWe4R3jlNzGssvk7IsLC9meCCRxS489LY6PlEKZXKcb3e00nLeqMepWU3aB9PGvRjhrbEkPFbkR0xaWKsRqxLda0m0uFEt7V4utkUFHt4qxYcKx4ztW+qYinu9DsM/6ha+YUztLDF/o8Eip1iX6hFjwAPBHVsk8X3yryDHBLxwS2J7jBcGMfCRZ9mrvAI1f2yMbiNSOMvAWbyu6xBTuACgQfJ+hrwB6x2TgnNi0IIjvoQFDTT6dT34JADOlu7ImrEduCkFc4a8P57uySQmXzimDIxdxDZa9sav1/scctwKEFD80AzdBYlJmBB3q4oDEeUoX5BRwB0S7F8s22S4sOcTFHtqGGYCu9St4kvzsI2e82cJFNdhCBYODQlGz7d9f3toPh0F1u+qStn+IS8/c2Q+1HcgVHDpkNL2HRHstY+KQZvq/WXmx3u8a2D2tsjGts/WGGojjDAeAfn7XSxhgr+e4AAAAASUVORK5CYII=";
    var W = 1181, H = 1772;
    var css = ""
      + "#adx-g5 .adx-cv-btn{display:block;width:100%;margin:10px 0 2px;height:44px;border-radius:10px;border:1px solid #111;background:#fff;color:#111;font:inherit;font-size:15px;font-weight:700;cursor:pointer}"
      + "#adx-cv{position:fixed;inset:0;z-index:2147483600;background:rgba(0,0,0,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl;font-family:inherit;padding:14px;box-sizing:border-box}"
      + "#adx-cv .cvw{position:relative;overflow:hidden;background:#fff;box-shadow:0 6px 24px rgba(0,0,0,.4)}"
      + "#adx-cv .cvc{position:absolute;left:0;top:0;width:" + W + "px;height:" + H + "px;transform-origin:0 0;background:#fff;color:#000;direction:rtl;font-family:'Segoe UI Light','Segoe UI',Tahoma,Arial,sans-serif;font-weight:300}"
      + "#adx-cv .f{position:absolute;border:solid #000;box-sizing:content-box}#adx-cv .f1{inset:38px;border-width:7px}#adx-cv .f2{inset:61px;border-width:3px}"
      + "#adx-cv .lg{position:absolute;left:0;right:0;top:112px;display:flex;justify-content:center;align-items:flex-end;gap:16px;direction:rtl}"
      + "#adx-cv .lg img{height:112px;display:block}#adx-cv .lg span{font-size:68px;line-height:1;letter-spacing:.12em;margin-bottom:6px;margin-right:-.12em}"
      + "#adx-cv .who{position:absolute;left:150px;right:150px;text-align:center;font-size:50px;line-height:1.3;white-space:nowrap;overflow:hidden}"
      + "#adx-cv .ar{position:absolute;left:150px;right:150px;top:440px;display:flex;align-items:center;justify-content:center}"
      + "#adx-cv .t{text-align:center;line-height:1.55;width:100%}#adx-cv .t p{margin:0;overflow-wrap:anywhere}"
      + "#adx-cv .qr{position:absolute;left:50%;margin-left:-135px;bottom:170px;width:270px;height:270px;box-sizing:border-box;border:6px dashed #000;display:flex;align-items:center;justify-content:center;font-size:56px;font-weight:700}"
      + "#adx-cv .qrt{position:absolute;left:0;right:0;bottom:118px;text-align:center;font-size:30px}"
      + "#adx-cv .cvn{color:#fff;font-size:13px;margin:10px 0 0;text-align:center;line-height:1.6;max-width:340px}"
      + "#adx-cv .cvx{margin-top:10px;height:44px;padding:0 34px;border-radius:10px;border:0;background:#fff;color:#111;font:inherit;font-size:15px;font-weight:700;cursor:pointer}";
    var st = document.createElement("style"); st.textContent = css; (document.head || document.documentElement).appendChild(st);
    var esc = function (s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
    /* same idea as make-card.js clean(): colored hearts => ♥, other emoji dropped (thermal printer is black/white) */
    var clean = function (s) {
      s = String(s || "");
      try {
        s = s.replace(new RegExp("[\\u2764\\u2665\\u{1F495}-\\u{1F49F}\\u{1F90D}\\u{1F90E}\\u{1F9E1}\\u{1F5A4}\\u{1FA77}-\\u{1FA79}]\\uFE0F?", "gu"), "♥")
             .replace(new RegExp("[\\u{1F339}\\u{1F338}\\u{1F490}]\\uFE0F?", "gu"), "✿")
             .replace(new RegExp("[\\u2B50\\u{1F31F}\\u2728]\\uFE0F?", "gu"), "★")
             .replace(new RegExp("[\\u{1F389}\\u{1F382}\\u{1F381}]\\uFE0F?", "gu"), "✦")
             .replace(new RegExp("[\\u{1F000}-\\u{1FAFF}\\u2600-\\u27BF\\u2B00-\\u2BFF\\uFE0F\\u200D]", "gu"), function (c) { return "♥✿★☺✦".indexOf(c) > -1 ? c : ""; });
      } catch (e) {}
      return s.replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").replace(/^\s+|\s+$/g, "");
    };
    var val = function (box, n) { var i = box.querySelector('[name="' + n + '"]'); return i ? i.value : ""; };
    var show = function (box) {
      var to = clean(val(box, "to")).replace(/\n/g, " "), from = clean(val(box, "from")).replace(/\n/g, " "), msg = clean(val(box, "msg")), media = /^https?:\/\//i.test(String(val(box, "media")).replace(/^\s+/, ""));
      var old = document.getElementById("adx-cv"); if (old) old.parentNode.removeChild(old);
      var lines = msg ? msg.split("\n") : [], body = "";
      for (var i = 0; i < lines.length; i++) body += '<p dir="auto">' + (esc(lines[i]) || "&nbsp;") + "</p>";
      if (!to && !from && !msg && !media) body = '<p style="color:#999">اكتب رسالتك فوق وتطلع هنا</p>';
      var m = document.createElement("div"); m.id = "adx-cv";
      m.innerHTML = '<div class="cvw"><div class="cvc"><div class="f f1"></div><div class="f f2"></div>'
        + '<div class="lg"><img alt="" src="' + LOGO + '"><span>ADDAX</span></div>'
        + (to ? '<div class="who" style="top:330px">إلى: ' + esc(to) + "</div>" : "")
        + '<div class="ar" style="bottom:' + (media ? 580 : 360) + 'px"><div class="t">' + body + "</div></div>"
        + (from ? '<div class="who" style="bottom:' + (media ? 470 : 250) + 'px">من: ' + esc(from) + "</div>" : "")
        + (media ? '<div class="qr">QR</div><div class="qrt">امسح الرمز — فيه هديتك</div>' : "")
        + '</div></div><div class="cvn">هذا شكل الكرت اللي نطبعه ويوصل مع هديتك</div><button type="button" class="cvx">رجوع للتعديل</button>';
      document.body.appendChild(m);
      var vw = Math.min(window.innerWidth - 28, 360), vh = window.innerHeight - 150, s = Math.min(vw / W, vh / H);
      var wr = m.querySelector(".cvw"), cd = m.querySelector(".cvc");
      wr.style.width = Math.round(W * s) + "px"; wr.style.height = Math.round(H * s) + "px"; cd.style.transform = "scale(" + s + ")";
      /* biggest font that fits (like كرت-زد.js: 22..78px) — layout ignores transform, so measure in print px */
      var t = m.querySelector(".t"), a = m.querySelector(".ar");
      if (msg) { var lo = 22, hi = 78, best = 22; while (lo <= hi) { var mid = (lo + hi) >> 1; t.style.fontSize = mid + "px"; if (t.scrollHeight <= a.clientHeight && t.scrollWidth <= a.clientWidth + 1) { best = mid; lo = mid + 1; } else hi = mid - 1; } t.style.fontSize = best + "px"; }
      else t.style.fontSize = "44px";
      var close = function () { if (m.parentNode) m.parentNode.removeChild(m); };
      m.querySelector(".cvx").addEventListener("click", close);
      m.addEventListener("click", function (e) { if (e.target === m) close(); });
      try { (window.dataLayer = window.dataLayer || []).push({ event: "gift_card_preview" }); } catch (e) {}
    };
    window.__adxCardShow = show; /* ١٦ ديس: «هديّتك على ذوقه» تستخدم نفس عارض الكرت */
    if (cvDup) return;
    var add = function () {
      var box = document.querySelector("#adx-g5 .g5c"); if (!box) return;
      /* Addax 6 Dec: last thing in the dialog, under the gift-box card (.g5box); no box card yet => under the message counter */
      var gb = box.querySelector(".g5box"), at = gb ? (gb.closest(".g5c > *") || gb) : box.querySelector(".g5cnt"); if (!at) return;
      var b = box.querySelector(".adx-cv-btn");
      if (b && b.previousSibling === at) return;
      if (!b) { b = document.createElement("button"); b.type = "button"; b.className = "adx-cv-btn"; b.textContent = "👀 شوف كرتك";
        b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); show(box); }); }
      at.parentNode.insertBefore(b, at.nextSibling);
    };
    add();
    var mo = new MutationObserver(function () { if (mo.t) return; mo.t = setTimeout(function () { mo.t = 0; add(); }, 150); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
})();
