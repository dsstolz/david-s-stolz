/* ==========================================================================
   site.js — tile-grid navigation, three dials, graph drawings, publication
   and outreach rendering. No cookies, no storage, no third-party requests.

   Change to original code required: the site became a single page with a
   "content" half and a navigation grid of tiles. Navigation, dial and URL code
   (sections 0, 5–7, 9–10) are new. Sections 1, 3, 4 (drawing kit, figures,
   glyphs) and 8 (publication/outreach rendering) are unchanged from before;
   the old menu motifs (section 2) are no longer needed.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     0. Settings and the state space
     ------------------------------------------------------------------------ */

  /* ---- Perceptual-precision dial: set the blur here --------------------- */
  var MAX_BLUR_PX      = 6;    // page blur (px) at perceptual precision 0
  var DIAL_BLUR_SHARE  = 0.3;  // the dials get this fraction of the page blur ...
  var MAX_DIAL_BLUR_PX = 1.8;  // ... but never more than this, so they stay usable

  /* ---- Grid movement ----------------------------------------------------- */
  var MOVE_MS = 700;           // duration of one grid move (ms)

  /* ---- States: every page and every dial is one state / one kind of tile --
     The legal notice is deliberately NOT a state: it is a plain link that is
     always reached deterministically. */
  var STATES = [
    // Change to original code required: "short" = label shown on small tiles (phones)
    { id: 'home',          num: '00', label: 'About',                 short: 'About',    kind: 'page' },
    { id: 'research',      num: '01', label: 'Latest research',       short: 'Research', kind: 'page' },
    { id: 'outreach',      num: '02', label: 'Media & outreach',      short: 'Outreach', kind: 'page' },
    { id: 'links',         num: '03', label: 'Links',                 short: 'Links',    kind: 'page' },
    { id: 'transition',    num: 'β',  label: 'Transition precision',  short: 'Efficacy', kind: 'dial', key: 'b', read: 'beta' },
    { id: 'perception',    num: 'ζ',  label: 'Perceptual precision',  short: 'Sight',    kind: 'dial', key: 'z', read: 'zeta' },
    { id: 'achievability', num: 'α',  label: 'State achievability',   short: 'States',   kind: 'dial', key: 'a', read: 'alpha' },
    { id: 'actions',       num: 'K',  label: 'Number of actions',     short: 'Actions',  kind: 'dial', key: 'k', read: 'kact' }  // Change to original code required (fourth dial)
  ];
  var IDS = STATES.map(function (s) { return s.id; });
  function S(id) { for (var i = 0; i < STATES.length; i++) if (STATES[i].id === id) return STATES[i]; return STATES[0]; }

  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ------------------------------------------------------------------------
     1. Tiny SVG drawing kit. Every stroke has pathLength=1 so that CSS can
        "draw" it by animating stroke-dashoffset from 1 to 0 (see style.css).
     ------------------------------------------------------------------------ */
  function el(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    return n;
  }
  function head(x, y, ang, L) {
    L = L || 4;
    var a1 = ang - 0.45, a2 = ang + 0.45;
    return 'M' + (x - L * Math.cos(a1)).toFixed(2) + ' ' + (y - L * Math.sin(a1)).toFixed(2) +
           'L' + x + ' ' + y +
           'L' + (x - L * Math.cos(a2)).toFixed(2) + ' ' + (y - L * Math.sin(a2)).toFixed(2);
  }
  function prim(p) {
    var cls = 'dr' + (p.node ? ' node' : '') + (p.target ? ' target' : '');
    var out = [];
    switch (p.t) {
      case 'sq': // square node centred at x,y with side s
        out.push(el('rect', { x: p.x - p.s / 2, y: p.y - p.s / 2, width: p.s, height: p.s, pathLength: 1, 'class': cls + ' node' }));
        break;
      case 'rc': // rectangle
        out.push(el('rect', { x: p.x, y: p.y, width: p.w, height: p.h, pathLength: 1, 'class': cls }));
        break;
      case 'ci': // circle node
        out.push(el('circle', { cx: p.x, cy: p.y, r: p.r, pathLength: 1, 'class': cls + ' node' }));
        break;
      case 'ln': // plain line
        out.push(el('line', { x1: p.x1, y1: p.y1, x2: p.x2, y2: p.y2, pathLength: 1, 'class': cls }));
        break;
      case 'ar': // arrow
        out.push(el('line', { x1: p.x1, y1: p.y1, x2: p.x2, y2: p.y2, pathLength: 1, 'class': cls }));
        out.push(el('path', { d: head(p.x2, p.y2, Math.atan2(p.y2 - p.y1, p.x2 - p.x1), p.L), pathLength: 1, 'class': 'dr' }));
        break;
      case 'cv': // curve (path d), optional arrow head at [x, y, angleDeg]
        out.push(el('path', { d: p.dd, pathLength: 1, 'class': cls + (p.dash ? ' dash' : '') }));
        if (p.h) out.push(el('path', { d: head(p.h[0], p.h[1], p.h[2] * Math.PI / 180, p.L), pathLength: 1, 'class': 'dr' }));
        break;
      case 'tx': // label, optional subscript
        var t = el('text', { x: p.x, y: p.y, 'class': 'lbl', 'text-anchor': p.a || 'middle' });
        t.textContent = p.s;
        if (p.sub) {
          var ts = el('tspan', { 'baseline-shift': 'sub', 'font-size': '75%' });
          ts.textContent = p.sub; t.appendChild(ts);
        }
        out.push(t);
        break;
    }
    return out;
  }
  function draw(svg, spec, step, t0) {
    step = step == null ? 0.09 : step; t0 = t0 || 0;
    spec.forEach(function (p, i) {
      var d = (p.d != null ? p.d : t0 + i * step).toFixed(3) + 's';
      prim(p).forEach(function (n) { n.style.setProperty('--d', d); svg.appendChild(n); });
    });
  }

  /* ------------------------------------------------------------------------
     3. Larger figures that unfold on scroll (data-fig="...")
     ------------------------------------------------------------------------ */
  var FIGS = {
    // A POMDP unrolled over three time steps (viewBox 0 0 680 260)
    pomdp: {
      vb: '0 0 680 260', step: 0.11, spec: [
        { t: 'ar', x1: 34, y1: 120, x2: 101, y2: 120 },
        { t: 'tx', x: 60, y: 110, s: 'D' },
        { t: 'sq', x: 120, y: 120, s: 24 },
        { t: 'tx', x: 120, y: 96, s: 's', sub: 't−1' },
        { t: 'ar', x1: 120, y1: 136, x2: 120, y2: 199 },
        { t: 'tx', x: 132, y: 172, s: 'A', a: 'start' },
        { t: 'ci', x: 120, y: 213, r: 12 },
        { t: 'tx', x: 120, y: 246, s: 'o', sub: 't−1' },
        { t: 'ci', x: 340, y: 34, r: 12 },
        { t: 'tx', x: 362, y: 30, s: 'π', a: 'start' },
        { t: 'ar', x1: 330, y1: 44, x2: 236, y2: 112 },
        { t: 'ar', x1: 350, y1: 44, x2: 444, y2: 112 },
        { t: 'ar', x1: 138, y1: 120, x2: 320, y2: 120 },
        { t: 'tx', x: 230, y: 136, s: 'B' },
        { t: 'sq', x: 340, y: 120, s: 24, target: true },
        { t: 'tx', x: 340, y: 96, s: 's', sub: 't' },
        { t: 'ar', x1: 340, y1: 136, x2: 340, y2: 199 },
        { t: 'tx', x: 352, y: 172, s: 'A', a: 'start' },
        { t: 'ci', x: 340, y: 213, r: 12 },
        { t: 'tx', x: 340, y: 246, s: 'o', sub: 't' },
        { t: 'ar', x1: 358, y1: 120, x2: 540, y2: 120 },
        { t: 'tx', x: 450, y: 136, s: 'B' },
        { t: 'sq', x: 560, y: 120, s: 24 },
        { t: 'tx', x: 560, y: 96, s: 's', sub: 't+1' },
        { t: 'ar', x1: 560, y1: 136, x2: 560, y2: 199 },
        { t: 'tx', x: 572, y: 172, s: 'A', a: 'start' },
        { t: 'ci', x: 560, y: 213, r: 12 },
        { t: 'tx', x: 560, y: 246, s: 'o', sub: 't+1' },
        { t: 'cv', dd: 'M578 120 L 660 120', dash: '0.02 0.03' }
      ]
    },
    // Perception–action loop (viewBox 0 0 150 90)
    loop: {
      vb: '0 0 150 90', step: 0.14, spec: [
        { t: 'rc', x: 4, y: 32, w: 40, h: 26 },
        { t: 'tx', x: 24, y: 49, s: 'agent' },
        { t: 'cv', dd: 'M30 32 C 46 4, 104 4, 120 30', h: [120, 30, 62] },
        { t: 'tx', x: 75, y: 10, s: 'a' },
        { t: 'rc', x: 106, y: 32, w: 40, h: 26, target: true },
        { t: 'tx', x: 126, y: 49, s: 'world' },
        { t: 'cv', dd: 'M120 58 C 104 86, 46 86, 30 60', h: [30, 60, 242] },
        { t: 'tx', x: 75, y: 88, s: 'o' }
      ]
    },
    // Hidden Markov chain (viewBox 0 0 150 90)
    chain: {
      vb: '0 0 150 90', step: 0.12, spec: [
        { t: 'sq', x: 12, y: 26, s: 14 },
        { t: 'ar', x1: 12, y1: 34, x2: 12, y2: 63 },
        { t: 'ci', x: 12, y: 71, r: 7 },
        { t: 'ar', x1: 20, y1: 26, x2: 64, y2: 26 },
        { t: 'sq', x: 73, y: 26, s: 14 },
        { t: 'ar', x1: 73, y1: 34, x2: 73, y2: 63 },
        { t: 'ci', x: 73, y: 71, r: 7 },
        { t: 'ar', x1: 81, y1: 26, x2: 125, y2: 26 },
        { t: 'sq', x: 134, y: 26, s: 14, target: true },
        { t: 'ar', x1: 134, y1: 34, x2: 134, y2: 63 },
        { t: 'ci', x: 134, y: 71, r: 7 }
      ]
    },
    // One source, many observers (viewBox 0 0 150 90)
    fan: {
      vb: '0 0 150 90', step: 0.1, spec: [
        { t: 'sq', x: 12, y: 45, s: 14, target: true },
        { t: 'ar', x1: 20, y1: 42, x2: 122, y2: 8 },
        { t: 'ar', x1: 20, y1: 44, x2: 122, y2: 28 },
        { t: 'ar', x1: 20, y1: 45, x2: 122, y2: 45 },
        { t: 'ar', x1: 20, y1: 46, x2: 122, y2: 62 },
        { t: 'ar', x1: 20, y1: 48, x2: 122, y2: 82 },
        { t: 'ci', x: 130, y: 7, r: 6 },
        { t: 'ci', x: 130, y: 27, r: 6 },
        { t: 'ci', x: 130, y: 45, r: 6 },
        { t: 'ci', x: 130, y: 63, r: 6 },
        { t: 'ci', x: 130, y: 83, r: 6 }
      ]
    },
    // A small network (viewBox 0 0 150 90)
    net: {
      vb: '0 0 150 90', step: 0.08, spec: [
        { t: 'ci', x: 10, y: 45, r: 5, target: true },
        { t: 'ln', x1: 14, y1: 42, x2: 46, y2: 16 },
        { t: 'ln', x1: 15, y1: 46, x2: 54, y2: 56 },
        { t: 'ln', x1: 13, y1: 49, x2: 40, y2: 80 },
        { t: 'ci', x: 50, y: 13, r: 4 },
        { t: 'ci', x: 59, y: 57, r: 4 },
        { t: 'ci', x: 44, y: 83, r: 4 },
        { t: 'ln', x1: 54, y1: 15, x2: 92, y2: 30 },
        { t: 'ln', x1: 63, y1: 55, x2: 92, y2: 36 },
        { t: 'ln', x1: 48, y1: 83, x2: 98, y2: 74 },
        { t: 'ci', x: 96, y: 33, r: 4 },
        { t: 'ci', x: 102, y: 73, r: 4 },
        { t: 'ln', x1: 100, y1: 31, x2: 136, y2: 14 },
        { t: 'ln', x1: 100, y1: 35, x2: 136, y2: 52 },
        { t: 'ln', x1: 106, y1: 71, x2: 136, y2: 56 },
        { t: 'ci', x: 140, y: 12, r: 4 },
        { t: 'ci', x: 140, y: 54, r: 4 }
      ]
    },
    // Method icons (square, viewBox 0 0 60 60) // Change to original code required (square icons, bar plot)
    model: {
      vb: '0 0 60 60', step: 0.15, spec: [
        { t: 'ln', x1: 4, y1: 56, x2: 58, y2: 56 },
        { t: 'ln', x1: 4, y1: 56, x2: 4, y2: 2 },
        { t: 'cv', dd: 'M6 54 C 20 54, 24 52, 31 30 S 42 6, 57 6' },
        { t: 'cv', dd: 'M6 48 C 18 46, 26 40, 31 30 S 44 14, 57 12', dash: '0.01 0.02' }
      ]
    },
    behav: {
      vb: '0 0 60 60', step: 0.08, spec: (function () {
        var s = [{ t: 'ln', x1: 4, y1: 56, x2: 58, y2: 56 }, { t: 'ln', x1: 4, y1: 56, x2: 4, y2: 2 }];
        var bars = [[10, 30], [23, 18], [36, 38], [49, 12]];   // [x, top] of four bars, 8 wide
        bars.forEach(function (b) { s.push({ t: 'rc', x: b[0], y: b[1], w: 8, h: 56 - b[1] }); });
        bars.forEach(function (b) {                              // error bars
          var cx = b[0] + 4;
          s.push({ t: 'ln', x1: cx, y1: b[1] - 6, x2: cx, y2: b[1] + 6 });
          s.push({ t: 'ln', x1: cx - 2, y1: b[1] - 6, x2: cx + 2, y2: b[1] - 6 });
        });
        return s;
      })()
    },
    neuro: {
      vb: '0 0 60 60', step: 0.2, spec: [
        { t: 'ln', x1: 2, y1: 40, x2: 58, y2: 40 },
        { t: 'cv', dd: 'M2 40 C 8 40, 10 40, 14 40 C 20 40, 22 8, 30 8 C 38 8, 40 50, 48 47 C 53 45, 55 40, 58 40' },
        { t: 'ln', x1: 14, y1: 56, x2: 14, y2: 46 },
        { t: 'ln', x1: 10, y1: 56, x2: 18, y2: 56 }
      ]
    },
    // Detour: intended vs. realised transition (viewBox 0 0 120 34)
    detour: {
      vb: '0 0 120 34', step: 0.15, spec: [
        { t: 'sq', x: 6, y: 17, s: 8 },
        { t: 'cv', dd: 'M11 15 L 104 6', dash: '0.03 0.03' },
        { t: 'sq', x: 110, y: 6, s: 7 },
        { t: 'cv', dd: 'M11 19 C 50 34, 80 30, 103 28', h: [103, 28, -5] },
        { t: 'sq', x: 110, y: 28, s: 8, target: true }
      ]
    }
  };

  function buildFig(svg) {
    var f = FIGS[svg.getAttribute('data-fig')];
    if (!f) return;
    svg.setAttribute('viewBox', f.vb);
    if (!svg.getAttribute('preserveAspectRatio')) svg.setAttribute('preserveAspectRatio', 'xMinYMin meet');
    draw(svg, f.spec, f.step);
  }

  /* ------------------------------------------------------------------------
     4. Procedural thumbnail: each DOI/name seeds a short trajectory through a
        3x3 state space. Used for publications and link rows.
     ------------------------------------------------------------------------ */
  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) { // mulberry32
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function trajectoryGlyph(seedStr, size) {
    var R = rng(hashStr(seedStr || 'x'));
    var svg = el('svg', { viewBox: '0 0 64 64', 'aria-hidden': 'true', 'class': 'fig' });
    var G = [14, 32, 50];
    for (var gx = 0; gx < 3; gx++) for (var gy = 0; gy < 3; gy++)
      svg.appendChild(el('circle', { cx: G[gx], cy: G[gy], r: 0.8, fill: '#c9d6f5' }));
    var cur = [Math.floor(R() * 3), Math.floor(R() * 3)], seen = {}, path = [cur];
    seen[cur.join()] = 1;
    var len = 3 + Math.floor(R() * 3);
    for (var k = 0; k < 30 && path.length < len; k++) {
      var nx = cur[0] + Math.floor(R() * 3) - 1, ny = cur[1] + Math.floor(R() * 3) - 1;
      if (nx < 0 || nx > 2 || ny < 0 || ny > 2 || seen[nx + ',' + ny]) continue;
      cur = [nx, ny]; seen[cur.join()] = 1; path.push(cur);
    }
    var spec = [];
    path.forEach(function (p, i) {
      var x = G[p[0]], y = G[p[1]], last = i === path.length - 1;
      if (i > 0) {
        var q = path[i - 1], x0 = G[q[0]], y0 = G[q[1]];
        var dx = x - x0, dy = y - y0, L = Math.sqrt(dx * dx + dy * dy), g = 6;
        spec.push({ t: 'ar', x1: x0 + dx / L * g, y1: y0 + dy / L * g, x2: x - dx / L * g, y2: y - dy / L * g, L: 3 });
      }
      spec.push(R() < 0.5 ? { t: 'sq', x: x, y: y, s: 7, target: last } : { t: 'ci', x: x, y: y, r: 3.6, target: last });
    });
    draw(svg, spec, 0.12, 0.1);
    return svg;
  }


  /* ------------------------------------------------------------------------
     5. URL fragment: current page and dial settings (#p=research&b=0.4 ...).
        The fragment never reaches the server; nothing is stored on the device.
     ------------------------------------------------------------------------ */
  function readHash() {
    var o = {};
    location.hash.replace(/^#/, '').split('&').forEach(function (kv) {
      if (!kv) return;
      var p = kv.split('=');
      o[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '');
    });
    return o;
  }
  function hashFor(o) {
    var s = Object.keys(o).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(o[k]); }).join('&');
    return s ? '#' + s : '';
  }

  var V = { b: 1, z: 1, a: 1, k: 1 };   // dial positions in [0, 1]; 1 = ∞ (β, ζ), 1 (α), 8 tiles (K) // Change to original code required
  function readDials(h) {
    ['b', 'z', 'a', 'k'].forEach(function (k) { // Change to original code required
      var v = parseFloat(h[k]);
      V[k] = (v >= 0 && v <= 1) ? v : 1;
    });
  }
  var H = readHash();
  readDials(H);
  var cur = IDS.indexOf(H.p) >= 0 ? H.p : 'home';   // current state (centre tile)
  var nbr = null;                                    // neighbours: 'dr,dc' -> state id
  var act = null;                                    // active (shown) neighbour positions, K of the 8 // Change to original code required
  function nActions() { return Math.round(1 + 7 * V.k); }   // K in 1..8 // Change to original code required

  function params(page) {
    var o = { p: page || cur };
    if (V.b < 1) o.b = V.b;
    if (V.z < 1) o.z = V.z;
    if (V.a < 1) o.a = V.a;
    if (V.k < 1) o.k = V.k; // Change to original code required
    return o;
  }
  function replaceURL() { try { history.replaceState({ nbr: nbr, act: act }, '', location.pathname + location.search + hashFor(params())); } catch (e) {} }
  // Change to original code required (above and below: history also stores the active tiles)
  function pushURL()    { try { history.pushState({ nbr: nbr, act: act }, '', location.pathname + location.search + hashFor(params())); } catch (e) {} }

  /* ------------------------------------------------------------------------
     6. Dial mathematics
     ------------------------------------------------------------------------ */
  // knob position s in [0,1] -> precision in [0, ∞]
  function precOf(s) { return s >= 0.985 ? Infinity : 4 * s / (1 - s); }
  // a click has K + 1 outcomes: the clicked tile, the K − 1 other tiles, or staying put
  // Change to original code required (was: 9 outcomes)
  function pClicked() {
    var b = precOf(V.b);
    return b === Infinity ? 1 : 1 / (1 + nActions() * Math.exp(-b));
  }
  function blurPx() {
    var z = precOf(V.z);
    return z === Infinity ? 0 : MAX_BLUR_PX / Math.sqrt(1 + z);
  }
  function applyBlur() {
    var px = blurPx(), root = document.documentElement;
    root.style.setProperty('--blur', px.toFixed(2) + 'px');
    root.style.setProperty('--blur-dial', Math.min(MAX_DIAL_BLUR_PX, px * DIAL_BLUR_SHARE).toFixed(2) + 'px');
    root.classList.toggle('blurred', px > 0.05);
  }

  /* ------------------------------------------------------------------------
     7. Knobs (same drawing for tiles and dial pages; only the dial pages'
        knobs are interactive)
     ------------------------------------------------------------------------ */
  function polar(theta, r) {
    var a = theta * Math.PI / 180;
    return [32 + r * Math.sin(a), 32 - r * Math.cos(a)];
  }
  function arcPath(t0, t1, r) {
    var p0 = polar(t0, r), p1 = polar(t1, r);
    if (t1 - t0 < 0.5) return 'M' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2);
    return 'M' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) + ' A' + r + ' ' + r + ' 0 ' + (t1 - t0 > 180 ? 1 : 0) + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2);
  }
  function knobMarkup(key, interactive, label) {
    var ticks = '';
    var tickPos = key === 'k' ? [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return i / 7; }) : [0, 0.25, 0.5, 0.75, 1]; // Change to original code required
    tickPos.forEach(function (s) { // Change to original code required
      var th = -135 + 270 * s, a = polar(th, 27.5), b = polar(th, 30.5);
      ticks += '<line class="k-tick" x1="' + a[0].toFixed(2) + '" y1="' + a[1].toFixed(2) + '" x2="' + b[0].toFixed(2) + '" y2="' + b[1].toFixed(2) + '"/>';
    });
    var ends = key === 'a' ? ['0', '1'] : key === 'k' ? ['1', '8'] : ['0', '∞']; // Change to original code required
    return '<svg class="knob" data-k="' + key + '" viewBox="0 0 64 64"' +
      (interactive ? ' role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="1" aria-label="' + esc(label) + '"' : ' aria-hidden="true" focusable="false"') + '>' +
      '<path class="k-track" d="' + arcPath(-135, 135, 24) + '"/><path class="k-val"/>' + ticks +
      '<text class="k-end" x="8.5" y="60">' + ends[0] + '</text><text class="k-end" x="51" y="60">' + ends[1] + '</text>' + // Change to original code required
      '<line class="k-ptr" x1="32" y1="32" x2="32" y2="15"/><circle class="k-hub" cx="32" cy="32" r="2.6"/></svg>';
  }
  function bindKnob(svg) {
    var key = svg.getAttribute('data-k');
    function fromEvent(e) {
      var r = svg.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      var th = Math.max(-135, Math.min(135, Math.atan2(dx, -dy) * 180 / Math.PI));
      setDial(key, (th + 135) / 270);
    }
    var dragging = false;
    svg.addEventListener('pointerdown', function (e) { dragging = true; svg.setPointerCapture(e.pointerId); fromEvent(e); e.preventDefault(); });
    svg.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e); });
    svg.addEventListener('pointerup', function () { dragging = false; });
    svg.addEventListener('pointercancel', function () { dragging = false; });
    svg.addEventListener('keydown', function (e) {
      var k = e.key, d = 0;
      if (k === 'ArrowUp' || k === 'ArrowRight') d = 0.02;
      else if (k === 'ArrowDown' || k === 'ArrowLeft') d = -0.02;
      else if (k === 'PageUp') d = 0.1;
      else if (k === 'PageDown') d = -0.1;
      else if (k === 'Home') { setDial(key, 0); e.preventDefault(); return; }
      else if (k === 'End') { setDial(key, 1); e.preventDefault(); return; }
      else return;
      e.preventDefault(); setDial(key, V[key] + d);
    });
  }
  function setDial(key, s) {
    s = Math.max(0, Math.min(1, s));
    V[key] = s >= 0.985 ? 1 : s <= 0.015 ? 0 : Math.round(s * 1000) / 1000;
    if (key === 'k') { V.k = Math.round(Math.round(V.k * 7) / 7 * 1000) / 1000; applyK(); } // Change to original code required (K is discrete, applies at once)
    if (key === 'a') applyAlpha(); // Change to original code required (α = 0 applies at once)
    applyBlur();
    updateDials();
    replaceURL();
  }
  function fmtPrec(x) { return x === Infinity ? '∞' : x.toFixed(x < 10 ? 2 : 1); }
  var GAUSS_MIN_SD = 0.3;   // width of the curve just below ζ = ∞ (smaller = narrower) // Change to original code required
  function gaussPath(sd) {
    if (sd === 0) return 'M0 25 L50 25 L50 1 L50 25 L100 25';   // ζ = ∞: a stick (Dirac delta) // Change to original code required
    var peak = 24 * Math.min(1, 4 / sd), d = '';
    for (var i = 0; i <= 400; i++) {   // finer sampling so narrow curves stay smooth // Change to original code required
      var x = i * 100 / 400, y = 25 - peak * Math.exp(-0.5 * Math.pow((x - 50) / sd, 2)); // Change to original code required
      d += (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2); // Change to original code required
    }
    return d;
  }
  function reachable() {
    var seen = {};
    if (nbr && act) act.forEach(function (k) { var id = nbr[k]; if (id !== cur) seen[id] = 1; }); // Change to original code required (only shown tiles count)
    return seen;
  }

  // refresh every knob, read-out, bar chart, curve and mini grid on the page
  function updateDials() {
    document.querySelectorAll('svg.knob').forEach(function (svg) {
      var s = V[svg.getAttribute('data-k')], th = -135 + 270 * s, tip = polar(th, 17);
      svg.querySelector('.k-val').setAttribute('d', arcPath(-135, th, 24));
      var p = svg.querySelector('.k-ptr');
      p.setAttribute('x2', tip[0].toFixed(2)); p.setAttribute('y2', tip[1].toFixed(2));
      if (svg.hasAttribute('tabindex')) svg.setAttribute('aria-valuenow', s.toFixed(3));
    });
    var pc = pClicked(), px = blurPx(), seen = reachable(), nOther = IDS.length - 1;
    var R = {
      beta: fmtPrec(precOf(V.b)), pint: pc.toFixed(2),
      zeta: fmtPrec(precOf(V.z)), blur: px.toFixed(1) + ' px',
      alpha: V.a.toFixed(2), reach: Object.keys(seen).length + ' / ' + nOther,
      kact: String(nActions()) // Change to original code required
    };
    document.querySelectorAll('[data-read]').forEach(function (n) { n.textContent = R[n.getAttribute('data-read')]; });

    var K = nActions(); // Change to original code required (K + 1 bars)
    document.querySelectorAll('svg[data-bars] rect').forEach(function (r, i) {
      var p = i === 0 ? pc : (1 - pc) / K, h = i > K ? 0 : Math.max(0.6, p * 40); // Change to original code required
      r.setAttribute('y', (40 - h).toFixed(2)); r.setAttribute('height', h.toFixed(2));
    });
    document.querySelectorAll('svg[data-gauss] path').forEach(function (p) {
      p.setAttribute('d', gaussPath(px === 0 ? 0 : GAUSS_MIN_SD + (20 - GAUSS_MIN_SD) * px / Math.max(MAX_BLUR_PX, 0.001))); // Change to original code required
    });
    document.querySelectorAll('[data-minigrid]').forEach(function (g) {
      if (!nbr) return;
      var html = '';
      for (var r = -1; r <= 1; r++) for (var c = -1; c <= 1; c++) {
        if ((r || c) && act && act.indexOf(key([r, c])) < 0) { html += '<span class="off"></span>'; continue; } // Change to original code required (hidden tiles)
        var id = (r || c) ? nbr[key([r, c])] : cur;
        html += '<span class="' + ((r || c) ? '' : 'here') + '" title="' + esc(S(id).label) + '">' + esc(S(id).num) + '</span>';
      }
      g.innerHTML = html;
    });
    // Change to original code required: little 3 x 3 icon on the K tile
    document.querySelectorAll('[data-kgrid]').forEach(function (g) {
      var h = '';
      for (var r = -1; r <= 1; r++) for (var c = -1; c <= 1; c++)
        h += '<i class="' + (!r && !c ? 'c' : (act && act.indexOf(key([r, c])) >= 0 ? 'on' : '')) + '"></i>';
      g.innerHTML = h;
    });
    document.querySelectorAll('[data-missing]').forEach(function (n) {
      var miss = IDS.filter(function (id) { return id !== cur && !seen[id]; }).map(function (id) { return S(id).label; });
      n.textContent = miss.length ? 'Not reachable in one move from here: ' + miss.join(', ') + '.' : 'Every page is reachable in one move from here.';
    });
  }

  function setupDialPages() {
    document.querySelectorAll('.big-dial[data-dial]').forEach(function (box) {
      var st = S(box.getAttribute('data-dial'));
      box.innerHTML = knobMarkup(st.key, true, st.label);
      bindKnob(box.querySelector('svg'));
    });
    document.querySelectorAll('svg[data-bars]').forEach(function (svg) {
      var w = 100 / 9;
      for (var i = 0; i < 9; i++) {
        var r = el('rect', { x: (i * w + 0.8).toFixed(2), width: (w - 1.6).toFixed(2), y: 40, height: 0 });
        if (i === 0) r.setAttribute('class', 't');
        svg.appendChild(r);
      }
    });
    document.querySelectorAll('svg[data-gauss]').forEach(function (svg) {
      svg.appendChild(el('line', { x1: 0, y1: 25.5, x2: 100, y2: 25.5 }));
      svg.appendChild(el('path', {}));
    });
  }

  /* ------------------------------------------------------------------------
     8. Content rendering: publications and outreach
     ------------------------------------------------------------------------ */
  function renderPublications() {
    var list = document.getElementById('pub-list');
    if (!list || !window.PUBLICATIONS) return;
    var hl = (list.getAttribute('data-highlight') || '').toLowerCase().split('|').filter(Boolean);
    var pubs = window.PUBLICATIONS.filter(function (p) { return p && (p.title || p.doi); }).slice();
    pubs.sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); });
    list.innerHTML = '';
    pubs.forEach(function (p) {
      var url = p.url || (p.doi ? 'https://doi.org/' + p.doi : '#');
      var authors = (p.authors || []).map(function (a) {
        var lo = String(a).toLowerCase();
        var mine = hl.some(function (h) { return lo.indexOf(h) >= 0; });
        return mine ? '<b>' + esc(a) + '</b>' : esc(a);
      }).join(', ');
      var li = document.createElement('li');
      li.className = 'pub reveal';
      li.innerHTML =
        '<div class="pub-year">' + esc(String(p.date || '').slice(0, 4)) + '</div>' +
        '<a class="pub-thumb" href="' + esc(url) + '" target="_blank" rel="noopener" aria-label="Open article"></a>' +
        '<div class="pub-body">' +
          '<a class="pub-title" href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(p.title || p.doi) + '</a>' +
          (authors ? '<div class="pub-authors">' + authors + '</div>' : '') +
          '<div class="pub-venue">' + (p.venue ? '<i>' + esc(p.venue) + '</i>' : '') +
            (p.doi ? (p.venue ? ' · ' : '') + 'doi:' + esc(p.doi) : '') + '</div>' +
          (p.summary ? '<p class="pub-summary">' + esc(p.summary) + '</p>' : '') +
        '</div>';
      var thumb = li.querySelector('.pub-thumb');
      if (p.image) {
        var img = document.createElement('img');
        img.src = p.image; img.alt = ''; img.loading = 'lazy';
        thumb.appendChild(img);
      } else {
        thumb.appendChild(trajectoryGlyph(p.doi || p.title));
      }
      list.appendChild(li);
    });
  }

  function renderOutreach() {
    var list = document.getElementById('outreach-list');
    if (!list || !window.OUTREACH) return;
    var items = window.OUTREACH.slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); });
    list.innerHTML = '';
    items.forEach(function (o) {
      var li = document.createElement('li');
      li.className = 'row reveal';
      var d = String(o.date || '');
      var title = o.url ? '<a href="' + esc(o.url) + '" target="_blank" rel="noopener">' + esc(o.title) + '</a>' : '<strong>' + esc(o.title) + '</strong>';
      li.innerHTML =
        '<div class="when">' + esc(d.slice(0, 4)) + (d.length >= 7 ? '.' + esc(d.slice(5, 7)) : '') + '</div>' +
        '<div class="type">' + esc(o.type || '') + '</div>' +
        '<div class="what">' + title + (o.outlet ? '<span>' + esc(o.outlet) + '</span>' : '') + '</div>';
      list.appendChild(li);
    });
  }

  function renderGlyphs() {
    document.querySelectorAll('[data-glyph]').forEach(function (n) {
      n.appendChild(trajectoryGlyph(n.getAttribute('data-glyph')));
    });
  }


  /* ------------------------------------------------------------------------
     9. The navigation grid.
        A 7 x 7 lattice of cells; the visible window shows the centre 3 x 3
        plus half a ring of empty "ghost" cells. Cell (3,3) is the current
        state; its 8 neighbours are the actions. A move shifts the lattice by
        one tile; the row/column that leaves re-enters on the opposite side.
     ------------------------------------------------------------------------ */
  var OFFS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  var ARROW = { '-1,-1': '↖', '-1,0': '↑', '-1,1': '↗', '0,-1': '←', '0,1': '→', '1,-1': '↙', '1,0': '↓', '1,1': '↘' };
  function key(o) { return o[0] + ',' + o[1]; }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* Change to original code required: neighbourhood code rewritten for the
     K dial. nbr holds a state for all 8 positions; only the K positions in
     `act` are shown as tiles (the others are empty grid cells). */
  var ALLKEYS = OFFS.map(key);

  // Decide the content of the "fresh" tiles (tiles that just became visible).
  // With probability α a fresh tile is used to make missing states reachable,
  // otherwise it shows a random state. α = 1: as many different states as the
  // K visible tiles allow (all states, if K ≥ number of other states).
  function fillFresh(nb, active, fresh, center, pool, one) { // Change to original code required (new optional argument "one")
    // Change to original code required: α = 0 -> exactly one achievable state.
    // Every position (shown or hidden) gets the same state; it is drawn from all
    // states, so it may be the current one. "one" keeps an existing state.
    if (V.a <= 0) {
      one = one || pick(IDS);
      ALLKEYS.forEach(function (k) { nb[k] = one; });
      return;
    }
    var others = IDS.filter(function (i) { return i !== center; });
    var structured = [];
    shuffle(fresh.slice()).forEach(function (k) {
      if (Math.random() < V.a) structured.push(k); else nb[k] = pick(IDS);
    });
    var present = {};
    active.forEach(function (k) { if (structured.indexOf(k) < 0) present[nb[k]] = 1; });
    var missing = shuffle(others.filter(function (i) { return !present[i]; }));
    pool = (pool || []).slice();
    structured.forEach(function (k) {
      nb[k] = missing.length ? missing.shift() : (pool.length ? pool.shift() : pick(others));
    });
    if (V.a >= 1 && missing.length) {           // α = 1: replace duplicates
      var seen = {};
      active.forEach(function (k) {
        var id = nb[k];
        if (id === center || seen[id]) { if (missing.length) nb[k] = missing.shift(); }
        else seen[id] = 1;
      });
    }
  }

  // Neighbourhood for a fresh visit: K random positions are shown.
  function freshNeighbours(center) {
    var others = IDS.filter(function (i) { return i !== center; });
    var nb = {};
    ALLKEYS.forEach(function (k) { nb[k] = pick(others); });
    var active = shuffle(ALLKEYS.slice()).slice(0, nActions());
    fillFresh(nb, active, active.slice(), center, []);
    return { nb: nb, act: active };
  }

  // Neighbourhood after moving to offset (dr, dc).
  // Tiles that stay in view keep their content; the tiles that leave re-enter
  // on the opposite side in a new order. Which K positions are shown is drawn
  // anew, preferring tiles that were already visible (except the tile you came
  // from, which is just one candidate among the rest — otherwise small K would
  // trap you between two pages).
  function nextNeighbours(old, oldAct, oldCenter, dr, dc) {
    var nb = {}, exiting = [], wasVisible = {};
    var newCenter = old[key([dr, dc])];
    OFFS.forEach(function (o) {
      if ((Math.abs(o[0] - dr) > 1 || Math.abs(o[1] - dc) > 1) && oldAct.indexOf(key(o)) >= 0) exiting.push(old[key(o)]);
    });
    OFFS.forEach(function (o) {
      var k = key(o), pr = o[0] + dr, pc = o[1] + dc;   // where this cell was, relative to the old centre
      if (Math.abs(pr) <= 1 && Math.abs(pc) <= 1) {
        var isOldCenter = pr === 0 && pc === 0;
        nb[k] = isOldCenter ? oldCenter : old[key([pr, pc])];
        if (isOldCenter) wasVisible[k] = 'back';
        else if (oldAct.indexOf(key([pr, pc])) >= 0) wasVisible[k] = 'kept';
      } else {
        nb[k] = pick(IDS);                            // placeholder, see fillFresh
      }
    });
    var K = nActions();
    var kept = shuffle(ALLKEYS.filter(function (k) { return wasVisible[k] === 'kept'; }));
    var rest = shuffle(ALLKEYS.filter(function (k) { return wasVisible[k] !== 'kept'; }));
    var active = kept.slice(0, K);
    if (active.length < K) active = active.concat(rest.slice(0, K - active.length));
    var fresh = active.filter(function (k) { return !wasVisible[k]; });
    fillFresh(nb, active, fresh, newCenter, shuffle(exiting.filter(function (i) { return i !== newCenter; })));
    return { nb: nb, act: active };
  }

  // K dial turned: show more or fewer tiles right away.
  function applyK() {
    if (!act || !nbr || moving) return;
    var K = nActions(), added = [];
    if (act.length === K) return;
    if (act.length > K) act = shuffle(act.slice()).slice(0, K);
    else {
      added = shuffle(ALLKEYS.filter(function (k) { return act.indexOf(k) < 0; })).slice(0, K - act.length);
      act = act.concat(added);
      fillFresh(nbr, act, added, cur, [], nbr[act[0]]); // Change to original code required (α = 0: new tiles show the existing single state)
    }
    renderGrid(added);
  }

  // Change to original code required: α turned to 0 -> collapse to one state at once
  function applyAlpha() {
    if (!act || !nbr || moving || V.a > 0) return;
    fillFresh(nbr, act, [], cur, [], nbr[act[0]]);
    renderGrid();
  }

  var gridEl, contentEl, locEl, pages = [], cells = [], moving = false;
  function cellAt(r, c) { return cells[r * 7 + c]; }

  function tileInner(id) {
    var s = S(id);
    var top = '<span class="t-label"><span class="l-long">' + esc(s.label) + '</span><span class="l-short">' + esc(s.short || s.label) + '</span></span>' + // Change to original code required (short label for small tiles)
      '<span class="t-num">' + esc(s.num) + '</span>';
    if (s.kind === 'dial') {
      return (id === 'perception' ? '<span class="t-blurdisc"></span>' : '') +
        (id === 'actions' ? '<span class="t-kgrid" data-kgrid></span>' : '') + // Change to original code required
        '<span class="t-knob">' + knobMarkup(s.key, false) + '</span>' + top +
        '<span class="t-val"><i>' + esc(s.num) + '</i> = <span data-read="' + s.read + '"></span></span>';
    }
    switch (id) {
      case 'home':
        return '<span class="t-ring"></span><span class="t-big">00</span>' +
          '<img class="t-img" src="assets/portrait.jpg" alt="" onerror="this.remove()">' + top;
      case 'research':
        return '<span class="t-big">01</span><svg class="t-fig fig" data-fig="chain" aria-hidden="true"></svg>' + top;
      case 'outreach':
        return '<span class="t-disc"></span><span class="t-big">02</span>' + top;
      case 'links':
        return '<span class="t-squares"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="t-big">03</span>' + top;
    }
    return top;
  }

  function setCell(r, c, id, cls) {
    var cell = cellAt(r, c);
    if (!id) { cell.className = 'cell ghost'; cell.innerHTML = ''; return; }
    var dr = r - 3, dc = c - 3;
    cell.className = 'cell';
    cell.innerHTML = '<a class="tile k-' + id + (cls ? ' ' + cls : '') + '" href="' + hashFor(params(id)) + '" data-off="' + dr + ',' + dc + '" data-id="' + id + '"' + // Change to original code required (data-id)
      ' aria-label="' + esc(S(id).label) + ((dr || dc) ? ' ' + ARROW[dr + ',' + dc] : ' (you are here)') + '">' + tileInner(id) + '</a>';
    cell.querySelectorAll('svg[data-fig]').forEach(function (svg) { buildFig(svg); svg.classList.add('play'); });
  }

  function renderGrid(added) { // Change to original code required (only the K active positions get tiles)
    for (var r = 0; r < 7; r++) for (var c = 0; c < 7; c++) setCell(r, c, null);
    setCell(3, 3, cur, 'is-center');
    OFFS.forEach(function (o) {
      if (act.indexOf(key(o)) >= 0) setCell(3 + o[0], 3 + o[1], nbr[key(o)], added && added.indexOf(key(o)) >= 0 ? 'incoming' : '');
    });
    updateDials();
  }

  // Show the page of a state in the content half; (dr, dc) = direction of the move
  function showPage(id, dr, dc) {
    var pg = null;
    pages.forEach(function (p) {
      var on = p.getAttribute('data-page') === id;
      p.classList.toggle('active', on);
      if (on) pg = p;
    });
    contentEl.scrollTop = 0;
    var s = S(id);
    if (locEl) locEl.innerHTML = '<span class="sym">' + esc(s.num) + '</span> — ' + esc(s.label);
    document.title = (id === 'home' ? '' : s.label + ' — ') + (document.body.getAttribute('data-name') || '');
    if (!pg) return;
    if (!reduce && (dr || dc)) {
      pg.style.setProperty('--fx', (dc * 36) + 'px');
      pg.style.setProperty('--fy', (dr * 36) + 'px');
      pg.classList.remove('enter'); void pg.offsetWidth; pg.classList.add('enter');
    }
    replayReveal(pg);
  }

  function onGridClick(e) {
    var t = e.target.closest && e.target.closest('a.tile');
    if (!t) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;  // new tab etc.
    e.preventDefault();
    if (moving) return;
    document.querySelectorAll('.toast').forEach(function (o) { o.remove(); });
    var off = t.getAttribute('data-off').split(',').map(Number);
    if (!off[0] && !off[1]) { contentEl.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); return; }

    var intended = nbr[key(off)], pc = pClicked(), out = off;
    if (Math.random() >= pc) {   // the world does something else
      out = pick(OFFS.filter(function (o) { return key(o) !== key(off) && act.indexOf(key(o)) >= 0; }).concat([[0, 0]])); // Change to original code required (only shown tiles)
    }
    var p = out === off ? pc : (1 - pc) / nActions(); // Change to original code required
    if (!out[0] && !out[1]) {     // stayed put
      t.classList.remove('nudge'); void t.offsetWidth; t.classList.add('nudge');
      toast(intended, off, null, null, p);
      return;
    }
    move(out[0], out[1], out === off ? null : { intended: intended, off: off, p: p });
  }

  function move(dr, dc, detour) {
    moving = true;
    var newCenter = nbr[key([dr, dc])];
    var res = nextNeighbours(nbr, act, cur, dr, dc), newNb = res.nb, newAct = res.act; // Change to original code required
    // Change to original code required: fill cells that slide into view or
    // change content; fade out tiles that will no longer be shown
    OFFS.forEach(function (o) {
      var r = 3 + dr + o[0], c = 3 + dc + o[1], k = key(o);
      var t = cellAt(r, c).querySelector('.tile');
      if (newAct.indexOf(k) >= 0) {
        if (!t || t.getAttribute('data-id') !== newNb[k]) setCell(r, c, newNb[k], 'incoming');
      } else if (t) t.classList.add('leaving');
    });
    var oldT = cellAt(3, 3).querySelector('.tile'), newT = cellAt(3 + dr, 3 + dc).querySelector('.tile');
    if (oldT) oldT.classList.remove('is-center');
    if (newT) newT.classList.add('is-center');
    showPage(newCenter, dr, dc);
    cur = newCenter; nbr = newNb; act = newAct; // Change to original code required
    updateDials();

    function finish() {
      gridEl.style.transition = 'none';
      gridEl.style.transform = 'none';
      renderGrid();
      void gridEl.offsetWidth;
      pushURL();
      moving = false;
      if (detour) toast(detour.intended, detour.off, cur, [dr, dc], detour.p);
    }
    if (reduce) { finish(); return; }
    gridEl.style.transition = 'transform ' + MOVE_MS + 'ms cubic-bezier(.65, 0, .35, 1)';
    gridEl.style.transform = 'translate(calc(var(--t) * ' + (-dc) + '), calc(var(--t) * ' + (-dr) + '))';
    setTimeout(finish, MOVE_MS + 30);
  }

  function toast(intended, off, got, goff, p) {
    document.querySelectorAll('.toast').forEach(function (o) { o.remove(); });
    var t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status');
    var fig = el('svg', { 'class': 'fig', 'data-fig': 'detour', 'aria-hidden': 'true' });
    t.appendChild(fig); buildFig(fig);
    var msg = document.createElement('div');
    msg.innerHTML = 'Stochastic transition. You chose <b>' + esc(S(intended).label) + '</b> ' + ARROW[key(off)] + '; ' +
      (got ? 'the world moved you ' + ARROW[key(goff)] + ' to <b>' + esc(S(got).label) + '</b>'
           : 'the world kept you on <b>' + esc(S(cur).label) + '</b>') +
      ' (p = ' + p.toFixed(3) + ').';
    t.appendChild(msg);
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('show'); setTimeout(function () { fig.classList.add('play'); }, 200); });
    setTimeout(function () { t.classList.remove('show'); }, 6500);
    setTimeout(function () { t.remove(); }, 7200);
  }

  /* ------------------------------------------------------------------------
     10. Scroll-triggered unfolding inside the content half
     ------------------------------------------------------------------------ */
  var io = null;
  function revealTargets(root) { return root.querySelectorAll('.reveal, svg.fig[data-fig], .pub-thumb svg, [data-glyph] svg'); }
  function show(n) {
    if (n.classList.contains('reveal')) n.classList.add('in');
    if (n.tagName.toLowerCase() === 'svg') n.classList.add('play');
  }
  function replayReveal(root) {
    var ts = revealTargets(root);
    if (!io) { ts.forEach(show); return; }
    ts.forEach(function (n) { n.classList.remove('in', 'play'); io.unobserve(n); io.observe(n); });
  }
  function setupReveal() {
    if (!('IntersectionObserver' in window) || reduce) return;
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { show(en.target); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.12 });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  contentEl = document.getElementById('content');
  gridEl = document.getElementById('grid');
  locEl = document.getElementById('c-loc');
  pages = [].slice.call(document.querySelectorAll('.page[data-page]'));

  contentEl.querySelectorAll('svg.fig[data-fig]').forEach(buildFig);
  renderPublications();
  renderOutreach();
  renderGlyphs();
  setupDialPages();

  for (var i = 0; i < 49; i++) { var c = document.createElement('div'); c.className = 'cell ghost'; gridEl.appendChild(c); cells.push(c); }
  // Change to original code required (active tiles restored or drawn)
  if (history.state && history.state.nbr && history.state.act && history.state.act.length === nActions()) {
    nbr = history.state.nbr; act = history.state.act;
  } else { var fn = freshNeighbours(cur); nbr = fn.nb; act = fn.act; }

  setupReveal();
  applyBlur();
  showPage(cur, 0, 0);
  renderGrid();
  try { history.replaceState({ nbr: nbr, act: act }, '', location.href); } catch (e) {} // Change to original code required
  gridEl.addEventListener('click', onGridClick);

  // back / forward buttons, or a hand-edited fragment
  window.addEventListener('popstate', function (e) {
    var h = readHash();
    readDials(h);
    cur = IDS.indexOf(h.p) >= 0 ? h.p : 'home';
    // Change to original code required (active tiles restored or drawn)
    if (e.state && e.state.nbr && e.state.act && e.state.act.length === nActions()) { nbr = e.state.nbr; act = e.state.act; }
    else { var fn = freshNeighbours(cur); nbr = fn.nb; act = fn.act; }
    applyBlur();
    showPage(cur, 0, 0);
    renderGrid();
  });

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
