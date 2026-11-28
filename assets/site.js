/* gramcoin.io: live price and converter. No accounts, no cookies, no wallet code. */
(function () {
  'use strict';
  var SNAP = {"ts":1795797074,"rates":{"eur":0.903731,"usd":0.988485,"gbp":0.754614,"pln":4.04,"uah":44.51,"try":50.2,"inr":91.88,"brl":5.49,"idr":18164.7,"ngn":1347.05,"aed":3.63,"rub":81.2},"chg":{"eur":3.9584041165892527,"usd":3.6122774914962568,"gbp":3.712674615619021,"pln":3.6806140478258307,"uah":3.4935792317318652,"try":3.8122305920072916,"inr":4.138766895254982,"brl":0.16382818489817727,"idr":3.5812385968888067,"ngn":3.947903344347966,"aed":3.6122774914962554,"rub":3.5783933930450242}};
  var CUR = ["eur","usd","gbp","pln","uah","try","inr","brl","idr","ngn","aed","rub"];
  var API = 'https://api.coingecko.com/api/v3/simple/price?ids=the-open-network&vs_currencies=' +
    CUR.join(',') + '&include_24hr_change=true&include_last_updated_at=true';
  var CACHE_KEY = 'gram-price-v1';
  var state = { rates: SNAP.rates, chg: SNAP.chg, ts: SNAP.ts, live: false };

  function digits(v) { return v >= 1000 ? 0 : v >= 1 ? 2 : v >= 0.01 ? 4 : 6; }
  function money(v, cur, fixed) {
    var d = fixed == null ? digits(Math.abs(v)) : fixed;
    try {
      return new Intl.NumberFormat('en', { style: 'currency', currency: cur.toUpperCase(),
        minimumFractionDigits: Math.min(d, 2), maximumFractionDigits: d }).format(v);
    } catch (e) { return v.toFixed(d) + ' ' + cur.toUpperCase(); }
  }
  function gram(v) {
    return new Intl.NumberFormat('en', { maximumFractionDigits: v >= 100 ? 2 : 4 }).format(v) + ' GRAM';
  }
  function stamp(ts) {
    var d = new Date(ts * 1000);
    var mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getUTCMonth()];
    function p(n) { return (n < 10 ? '0' : '') + n; }
    var yr = d.getUTCFullYear() === new Date().getUTCFullYear() ? '' : ' ' + d.getUTCFullYear();
    return d.getUTCDate() + ' ' + mon + yr + ', ' + p(d.getUTCHours()) + ':' + p(d.getUTCMinutes()) + ' UTC';
  }
  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  // Reject anything that does not look like a sane GRAM quote, so a wrong asset never shows as the price.
  function valid(q) {
    return q && typeof q.usd === 'number' && q.usd > 0.01 && q.usd < 1000 && typeof q.eur === 'number';
  }

  function paint() {
    each('[data-price]', function (el) {
      var c = el.getAttribute('data-price');
      if (state.rates[c] != null) el.textContent = money(state.rates[c], c);
    });
    each('[data-chg]', function (el) {
      var c = el.getAttribute('data-chg'), v = state.chg[c];
      if (v == null) { el.hidden = true; return; }
      el.hidden = false;
      el.textContent = (v >= 0 ? '+' : '') + v.toFixed(2) + '% 24h';
      el.className = 'chg' + (v < 0 ? ' down' : '');
    });
    each('[data-g2c]', function (el) {
      var c = el.getAttribute('data-cur'), a = parseFloat(el.getAttribute('data-g2c'));
      if (state.rates[c] != null) el.textContent = money(a * state.rates[c], c);
    });
    each('[data-c2g]', function (el) {
      var c = el.getAttribute('data-cur'), a = parseFloat(el.getAttribute('data-c2g'));
      if (state.rates[c]) el.textContent = gram(a / state.rates[c]);
    });
    each('[data-stamp]', function (el) {
      el.className = 'stamp' + (state.live ? ' live' : '');
      el.innerHTML = '<span class="dot"></span>' + (state.live
        ? 'Live, ' + stamp(state.ts)
        : 'Snapshot, ' + stamp(state.ts));
      el.title = state.live ? 'Live price' : 'The live price has not loaded. Showing the last saved price.';
    });
    each('[data-converter]', calc);
    each('[data-dock]', dockCalc);
    try { document.dispatchEvent(new Event('gram:rates')); } catch (e) { /* old browsers */ }
  }

  function calc(box) {
    var amt = parseFloat(String(box.querySelector('[data-amt]').value).replace(',', '.'));
    var cur = box.querySelector('[data-cur-select]').value;
    var rev = box.getAttribute('data-dir') === 'c2g';
    var out = box.querySelector('[data-out]');
    var rate = state.rates[cur];
    box.querySelector('[data-amt-label]').textContent = rev ? 'Amount in ' + cur.toUpperCase() : 'Amount in GRAM';
    if (!rate || !(amt >= 0)) { out.innerHTML = 'Enter an amount.'; return; }
    out.innerHTML = rev
      ? money(amt, cur, 2) + ' is about <strong>' + gram(amt / rate) + '</strong>'
      : gram(amt) + ' is about <strong>' + money(amt * rate, cur) + '</strong>';
  }

  // Buy dock: an estimate plus a hand-off link. No payment happens on this site.
  function dockCalc(d) {
    var amt = parseFloat(String(d.querySelector('[data-dock-amt]').value).replace(',', '.'));
    var cur = d.querySelector('[data-dock-cur]').value, rate = state.rates[cur];
    d.querySelector('[data-dock-out]').textContent = rate && amt > 0 ? gram(amt / rate) : '0 GRAM';
    Array.prototype.forEach.call(d.querySelectorAll('[data-v]'), function (b) {
      var v = parseFloat(b.getAttribute('data-v'));
      b.textContent = money(v, cur, 0);
      b.setAttribute('aria-pressed', v === amt ? 'true' : 'false');
    });
  }
  function dockPick(d) {
    var r = d.querySelector('input[name="dk-p"]:checked'), go = d.querySelector('[data-dock-go]');
    if (!r) return;
    var ref = r.hasAttribute('data-ref');
    go.setAttribute('href', r.getAttribute('data-url'));
    go.setAttribute('rel', ref ? 'sponsored nofollow noopener' : 'noopener');
    d.querySelector('[data-dock-name]').textContent = r.getAttribute('data-name');
    d.querySelector('[data-dock-ref]').hidden = !ref;
  }
  function dockBind(d) {
    if (d.__bound) return;
    d.__bound = true;
    var amt = d.querySelector('[data-dock-amt]');
    amt.addEventListener('input', function () {
      var v = amt.value.replace(/[^0-9.,]/g, '');
      if (v !== amt.value) amt.value = v;
      dockCalc(d);
    });
    d.querySelector('[data-dock-cur]').addEventListener('change', function () { dockCalc(d); });
    d.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-v]');
      if (b) { amt.value = b.getAttribute('data-v'); dockCalc(d); }
    });
    d.addEventListener('change', function (e) { if (e.target.name === 'dk-p') dockPick(d); });
    dockPick(d);
  }

  function bind() {
    each('[data-dock]', dockBind);
    each('[data-converter]', function (box) {
      if (box.__bound) return;
      box.__bound = true;
      box.querySelector('[data-amt]').addEventListener('input', function () { calc(box); });
      box.querySelector('[data-cur-select]').addEventListener('change', function () { calc(box); });
      box.querySelector('[data-swap]').addEventListener('click', function () {
        box.setAttribute('data-dir', box.getAttribute('data-dir') === 'c2g' ? 'g2c' : 'c2g');
        calc(box);
      });
    });
    paint();
  }

  function take(q) {
    var rates = {}, chg = {};
    CUR.forEach(function (c) {
      if (typeof q[c] === 'number') rates[c] = q[c];
      if (typeof q[c + '_24h_change'] === 'number') chg[c] = q[c + '_24h_change'];
    });
    state = { rates: rates, chg: chg, ts: q.last_updated_at || Math.floor(Date.now() / 1000), live: true };
    paint();
  }

  function load() {
    try {
      var c = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (c && Date.now() - c.at < 60000 && valid(c.q)) { take(c.q); return; }
    } catch (e) { /* storage may be unavailable */ }
    var ctl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, 8000);
    fetch(API, ctl ? { signal: ctl.signal } : undefined)
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (j) {
        clearTimeout(t);
        var q = j && j['the-open-network'];
        if (!valid(q)) throw new Error('bad quote');
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), q: q })); } catch (e) { /* ignore */ }
        take(q);
      })
      .catch(function () { clearTimeout(t); /* keep the dated snapshot on screen */ });
  }

  window.GRAM = { bind: bind, rate: function (c) { return state.rates[c]; } };
  function start() {
    bind();
    load();
    setInterval(function () { if (!document.hidden) load(); }, 60000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* gramcoin.io: drawing and motion. Engraved rosette, price scale, split-flap, menu. */
(function () {
  'use strict';
  var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var loops = [], raf = 0;
  function run(now) {
    raf = 0;
    loops = loops.filter(function (l) { return l.el.isConnected; });
    var again = false;
    loops.forEach(function (l) { if (l.on && !document.hidden && l.tick(now) !== false) again = true; });
    if (again) raf = requestAnimationFrame(run);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(run); }
  document.addEventListener('visibilitychange', kick);
  function fit(cv, ctx) {
    var r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.max(1, Math.round(r.width * d)); cv.height = Math.max(1, Math.round(r.height * d));
    ctx.setTransform(d, 0, 0, d, 0, 0);
    return { w: r.width, h: r.height };
  }
  function seen(el, fn, th) {
    if (!('IntersectionObserver' in window)) { fn(true); return; }
    new IntersectionObserver(function (e) { fn(e[0].isIntersecting); }, { threshold: th || 0 }).observe(el);
  }

  /* Guilloche: the engraved rosettes of banknotes and assay certificates, turning slowly. */
  function guilloche(cv) {
    if (cv.__fx) return; cv.__fx = 1;
    var ctx = cv.getContext('2d'), S = fit(cv, ctx), t0 = performance.now(), lastT = 0, small = cv.hasAttribute('data-small');
    /* n curves, each the same wave shifted by an equal phase step: together they weave a band */
    function ring(cx, cy, R, n, petals, A, B, t, rot, alpha) {
      for (var k = 0; k < n; k++) {
        var ph = k / n * 6.2832 + t;
        ctx.beginPath();
        for (var i = 0; i <= 240; i++) {
          var a = i / 240 * 6.2832;
          var r = R * (1 + A * Math.sin(petals * a + ph) + B * Math.sin(2 * petals * a - ph * 2));
          var x = cx + r * Math.cos(a + rot), y = cy + r * Math.sin(a + rot);
          if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        ctx.strokeStyle = 'rgba(110,165,255,' + alpha + ')';
        ctx.stroke();
      }
    }
    function draw(now) {
      var t = (now - t0) / 1000, W = S.w, H = S.h;
      ctx.clearRect(0, 0, W, H); ctx.lineWidth = 0.7;
      if (small) {
        var sx = W * 0.86, sy = H * 0.52, sr = H * 0.5;
        ring(sx, sy, sr, 16, 10, 0.16, 0.03, t * 0.25, t * 0.012, 0.28);
        ring(sx, sy, sr * 0.5, 12, 6, 0.26, 0.05, -t * 0.3, -t * 0.02, 0.32);
        ring(sx, sy, sr * 1.5, 10, 16, 0.07, 0.015, t * 0.2, t * 0.008, 0.13);
        return;
      }
      var wide = W > 1020, cx = W * (wide ? 0.737 : 0.5), cy = H * (wide ? 0.47 : 0.3), R = Math.min(W * (wide ? 0.3 : 0.6), H * 0.5);
      ring(cx, cy, R, 16, 12, 0.14, 0.03, t * 0.25, t * 0.012, 0.27);
      ring(cx, cy, R * 0.52, 12, 8, 0.24, 0.05, -t * 0.3, -t * 0.02, 0.34);
      ring(cx, cy, R * 1.42, 10, 18, 0.06, 0.012, t * 0.2, t * 0.008, 0.17);
      ring(cx, cy, R * 1.9, 6, 24, 0.035, 0, -t * 0.15, -t * 0.006, 0.1);
    }
    draw(performance.now());
    window.addEventListener('resize', function () { if (cv.isConnected) { S = fit(cv, ctx); draw(performance.now()); } });
    if (RM) return;
    var l = { el: cv, on: true, tick: function (now) { if (now - lastT > 40) { lastT = now; draw(now); } return true; } };
    loops.push(l); seen(cv, function (v) { l.on = v; if (v) kick(); }); kick();
  }

  /* The scale: a ruler that slides until the needle sits on the price. */
  function scale(cv) {
    if (cv.__fx) return; cv.__fx = 1;
    var cur = cv.getAttribute('data-scale'), ctx = cv.getContext('2d'), S = fit(cv, ctx), v = null, vel = 0, target = null;
    function draw() {
      var W = S.w; ctx.clearRect(0, 0, W, S.h);
      if (v == null) return;
      var major = Math.pow(10, Math.floor(Math.log(target) / Math.LN10)) / 10, minor = major / 10, px = 11;
      var dec = Math.max(0, -Math.round(Math.log(major) / Math.LN10)), c = W / 2;
      var a = Math.floor((v - c / px * minor) / minor), b = Math.ceil((v + c / px * minor) / minor);
      ctx.textAlign = 'center'; ctx.font = '500 11px "DM Mono", ui-monospace, monospace';
      for (var i = a; i <= b; i++) {
        var x = c + (i * minor - v) / minor * px, maj = i % 10 === 0, mid = i % 5 === 0;
        ctx.fillStyle = maj ? 'rgba(226,236,255,.8)' : mid ? 'rgba(226,236,255,.42)' : 'rgba(226,236,255,.2)';
        ctx.fillRect(Math.round(x), 0, 1, maj ? 26 : mid ? 16 : 9);
        if (maj) { ctx.fillStyle = '#8e9bb8'; ctx.fillText((i * minor).toFixed(dec), x, 50); }
      }
    }
    var prev = 0;
    var l = { el: cv, on: true, tick: function (now) {
      /* time-based ease, so a slow device ends on the same reading as a fast one */
      var dt = prev ? Math.min(0.1, (now - prev) / 1000) : 0.016; prev = now;
      v += (target - v) * (1 - Math.exp(-dt * 4.2)); draw();
      if (Math.abs(target - v) < target * 2e-5) { v = target; prev = 0; draw(); return false; }
      return true;
    } };
    loops.push(l);
    function aim() {
      var r = window.GRAM && window.GRAM.rate(cur);
      if (!(r > 0)) return;
      if (v == null) v = RM ? r : r * 0.965;
      target = r; if (RM) { v = r; draw(); } else kick();
    }
    document.addEventListener('gram:rates', function () { if (cv.isConnected) aim(); });
    window.addEventListener('resize', function () { if (cv.isConnected) { S = fit(cv, ctx); draw(); } });
    aim();
  }

  /* Split-flap: the tiles shuffle and settle on the new ticker. */
  function flap(el) {
    if (el.__fx) return; el.__fx = 1;
    var word = el.getAttribute('data-flap'), tiles = el.querySelectorAll('i'), busy = false, A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    function play() {
      if (busy || RM) return; busy = true;
      var left = tiles.length;
      Array.prototype.forEach.call(tiles, function (t, i) {
        var end = performance.now() + 420 + i * 190;
        var id = setInterval(function () {
          if (performance.now() >= end) { clearInterval(id); t.textContent = word.charAt(i); if (--left === 0) busy = false; return; }
          t.textContent = A.charAt(Math.floor(Math.random() * 26));
        }, 55);
      });
    }
    var first = true;
    seen(el, function (v) { if (v && first) { first = false; play(); } }, 0.6);
    el.addEventListener('pointerenter', play); el.addEventListener('click', play);
  }

  function fx() {
    var q = function (s, f) { Array.prototype.forEach.call(document.querySelectorAll(s), f); };
    q('canvas[data-guilloche]', guilloche);
    q('canvas[data-scale]', scale);
    q('[data-flap]', flap);
    q('.seal', function (el) { if (el.__fx) return; el.__fx = 1; seen(el, function (v) { if (v) el.classList.add('press'); }, 0.5); });
  }

  function chrome() {
    var top = document.querySelector('.top'), btn = top && top.querySelector('.menu');
    if (!btn) return;
    function set(open) {
      if (open) top.setAttribute('data-open', ''); else top.removeAttribute('data-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.documentElement.style.overflow = open ? 'hidden' : '';
    }
    btn.addEventListener('click', function () { set(!top.hasAttribute('data-open')); });
    top.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.nav a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-toc]');
      if (!a) return;
      var t = document.getElementById(a.getAttribute('href').slice(1));
      if (!t) return;
      e.preventDefault(); t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
    });
  }

  function buybar() {
    var bar = document.querySelector('[data-buybar]');
    if (!bar || !('IntersectionObserver' in window)) return;
    bar.hidden = false;
    var hide = {}, past = false;
    function draw() {
      var blocked = false, k;
      for (k in hide) if (hide[k]) blocked = true;
      bar.classList.toggle('on', past && !blocked);
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { hide[e.target.getAttribute('data-bb')] = e.isIntersecting; });
      draw();
    }, { threshold: 0.05 });
    ['#buy', '.foot', '.top[data-open]'].forEach(function (s, i) {
      var el = document.querySelector(s);
      if (el) { el.setAttribute('data-bb', 'b' + i); io.observe(el); }
    });
    function onScroll() { var p = window.scrollY > 420; if (p !== past) { past = p; draw(); } }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  if (window.GRAM) window.GRAM.fx = fx;
  function start() { chrome(); fx(); buybar(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
