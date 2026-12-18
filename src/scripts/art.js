/* Original poster art for each work, painted on canvas. Nothing is loaded or copied:
   every poster is built here from shapes, gradients and noise.

   The series look ("case plates"): a layered city sinking into fog, one central motif
   drawn from the story's own themes in neon line, rain and lens bokeh, film grain,
   and a catalogue frame (case number, story year, the banner's Japanese word, title block).
   Motifs are abstract on purpose. They don't recreate any shot, poster, logo or
   character from the films, shows, comics or game. */
(function () {
  var C = { amber: '#ffb347', cyan: '#22e5ff', pink: '#ff2e88', rust: '#ff5a4d', ink: '#e6eaf4', dim: '#95a2c4', night: '#070910', mass: '#0a0e1a', violet: '#a67cff', bone: '#efe3cf' };
  var JP = '"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP",sans-serif', MONO = '"Share Tech Mono", monospace', SANS = '"Jost", sans-serif';
  function seeded(s) { var x = 0; for (var i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) >>> 0; return function () { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }
  function rgba(hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }

  // ---------- shared brushes ----------
  function grad(g, x0, y0, x1, y1, stops) { var gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(function (s) { gr.addColorStop(s[0], s[1]); }); return gr; }
  function sky(g, w, h, stops) { g.fillStyle = grad(g, 0, 0, 0, h, stops); g.fillRect(0, 0, w, h); }
  function glow(g, x, y, r, col, a) { var gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
  function fog(g, w, y, depth, col, a) { g.fillStyle = grad(g, 0, y - depth, 0, y + depth, [[0, rgba(col, 0)], [0.5, rgba(col, a)], [1, rgba(col, 0)]]); g.fillRect(0, y - depth, w, depth * 2); }
  // one row of towers: stepped tops, antennas with warning lights, and lit windows
  function towers(g, w, R, o) {
    var x = -6 + R() * 6;
    while (x < w) {
      var bw = o.wMin + R() * (o.wMax - o.wMin), bh = o.min + R() * (o.max - o.min), top = o.base - bh;
      g.fillStyle = o.fill; g.fillRect(x, top, bw, bh + 400);
      if (R() < 0.45 && bw > 14) { var sw = bw * (0.4 + R() * 0.3), sh = 6 + R() * bh * 0.18; g.fillRect(x + (bw - sw) / 2, top - sh, sw, sh); top -= sh; }
      if (R() < 0.35) { var ax = x + bw * (0.3 + R() * 0.4), ah = 8 + R() * 22; g.fillRect(ax, top - ah, 1.2, ah); if (o.beacon) { g.fillStyle = rgba(C.rust, 0.95); g.fillRect(ax - 0.6, top - ah - 1.5, 2.4, 2.4); glow(g, ax, top - ah, 6, C.rust, 0.6); } }
      if (o.edge) { g.fillStyle = rgba(o.edge, 0.55); g.fillRect(x, o.base - bh, bw, 1); }
      if (o.lit) for (var yy = o.base - bh + 5; yy < o.base - 3; yy += o.pitch || 5) for (var xx = x + 2; xx < x + bw - 2; xx += 3.5) if (R() < o.lit) {
        g.fillStyle = rgba(R() < 0.82 ? o.litCol : (R() < 0.5 ? C.cyan : C.pink), 0.3 + R() * 0.6); g.fillRect(xx, yy, 1.6, 2.2); }
      x += bw + (o.gap || 1) + R() * 3;
    }
  }
  // a city in layers, far to near, with fog between them
  function city(g, w, h, R, layers, fogCol) {
    layers.forEach(function (L) { towers(g, w, R, L); if (L.fog) fog(g, w, L.base - L.min * 0.5, L.fog * 0.9 + 18, fogCol, L.fog); });
  }
  function rain(g, w, h, R, n, a, slant, col) { g.save(); g.strokeStyle = rgba(col || '#a0beff', a); g.lineWidth = 0.8; g.beginPath(); for (var i = 0; i < n; i++) { var x = R() * w, y = R() * h, l = 5 + R() * 14; g.moveTo(x, y); g.lineTo(x - (slant || 2), y + l); } g.stroke(); g.restore(); }
  function bokeh(g, w, R, n, cols, y0, y1) {
    g.save(); g.globalCompositeOperation = 'lighter';
    for (var i = 0; i < n; i++) { var x = R() * w, y = y0 + R() * (y1 - y0), r = 2 + R() * 7, c = cols[Math.floor(R() * cols.length)];
      g.fillStyle = rgba(c, 0.06 + R() * 0.12); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = rgba(c, 0.12); g.lineWidth = 0.6; g.stroke(); }
    g.restore();
  }
  function stars(g, w, R, n, y1, a) { for (var i = 0; i < n; i++) { g.fillStyle = rgba('#ffffff', (a || 0.5) * (0.3 + R() * 0.7)); g.fillRect(R() * w, R() * y1, R() < 0.9 ? 1 : 1.6, R() < 0.9 ? 1 : 1.6); } }
  function grain(g, w, h, R, a) { for (var i = 0; i < 2600; i++) { g.fillStyle = R() < 0.5 ? 'rgba(255,255,255,' + a + ')' : 'rgba(0,0,0,' + a * 1.6 + ')'; g.fillRect(R() * w, R() * h, 1, 1); } }
  // halftone dots whose size follows f(x, y) in 0..1
  function halftone(g, x0, y0, x1, y1, step, col, f) { g.fillStyle = col; for (var y = y0; y < y1; y += step) for (var x = x0 + ((y / step) % 2 ? step / 2 : 0); x < x1; x += step) { var r = f(x, y) * step * 0.5; if (r > 0.25) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } } }
  // a neon line: wide soft glow, a bright core, and a faint red/blue split like a cheap lens
  function neon(g, col, lw, path, split) {
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    if (split !== false) { g.globalCompositeOperation = 'lighter'; g.lineWidth = lw; [[-1.4, C.rust], [1.4, C.cyan]].forEach(function (s) { g.save(); g.translate(s[0], 0); g.strokeStyle = rgba(s[1], 0.22); path(g); g.stroke(); g.restore(); }); g.globalCompositeOperation = 'source-over'; }
    g.strokeStyle = rgba(col, 0.28); g.lineWidth = lw * 4; g.shadowColor = col; g.shadowBlur = 18; path(g); g.stroke();
    g.shadowBlur = 8; g.strokeStyle = col; g.lineWidth = lw; path(g); g.stroke();
    g.shadowBlur = 0; g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = Math.max(0.5, lw * 0.35); path(g); g.stroke();
    g.restore();
  }
  function mono(g, text, x, y, col, size, align) { g.font = '400 ' + (size || 9) + 'px ' + MONO; g.textAlign = align || 'left'; g.fillStyle = col; g.fillText(text, x, y); g.textAlign = 'left'; }

  // ---------- the catalogue frame shared by every poster ----------
  function frame(g, w, h, a, n) {
    var col = a.col;
    var v = g.createRadialGradient(w / 2, h * 0.42, h * 0.2, w / 2, h * 0.5, h * 0.75); v.addColorStop(0, 'rgba(7,9,16,0)'); v.addColorStop(1, 'rgba(7,9,16,0.55)'); g.fillStyle = v; g.fillRect(0, 0, w, h);
    g.fillStyle = grad(g, 0, h * 0.6, 0, h, [[0, 'rgba(7,9,16,0)'], [0.55, 'rgba(7,9,16,0.82)'], [1, 'rgba(7,9,16,0.96)']]); g.fillRect(0, h * 0.6, w, h * 0.4);
    g.fillStyle = grad(g, 0, 0, 0, 52, [[0, 'rgba(7,9,16,0.75)'], [1, 'rgba(7,9,16,0)']]); g.fillRect(0, 0, w, 52);
    // hairline border with corner ticks in the story's colour
    g.strokeStyle = 'rgba(230,234,244,0.16)'; g.lineWidth = 1; g.strokeRect(10.5, 10.5, w - 21, h - 21);
    g.strokeStyle = col; g.lineWidth = 2; g.shadowColor = col; g.shadowBlur = 8;
    [[10, 10, 1, 1], [w - 10, 10, -1, 1], [10, h - 10, 1, -1], [w - 10, h - 10, -1, -1]].forEach(function (c) { g.beginPath(); g.moveTo(c[0], c[1] + 16 * c[3]); g.lineTo(c[0], c[1]); g.lineTo(c[0] + 16 * c[2], c[1]); g.stroke(); });
    g.shadowBlur = 0;
    // top strip: case number, rule, story year
    mono(g, 'CASE ' + (n < 10 ? '0' : '') + n, 22, 30, col, 10);
    mono(g, a.year, w - 22, 30, rgba(C.ink, 0.75), 10, 'right');
    g.fillStyle = 'rgba(230,234,244,0.14)'; g.fillRect(70, 26.5, w - 140, 1); g.fillStyle = col; g.fillRect(70, 26.5, 18, 1);
    // the banner's Japanese word, set vertically down the right edge
    if (a.jp) { g.font = '700 12px ' + JP; g.textAlign = 'center'; g.fillStyle = rgba(col, 0.9); g.shadowColor = col; g.shadowBlur = 8;
      a.jp.split('').forEach(function (ch, i) { g.fillText(ch, w - 26, 56 + i * 15); }); g.shadowBlur = 0; g.textAlign = 'left'; }
    // title block
    var lines = a.title.split('\n'), longest = Math.max.apply(null, lines.map(function (l) { return l.length; }));
    var size = /^\d+$/.test(a.title) ? 54 : longest > 8 ? 27 : 31, lead = size * 0.98, last = h - 44, first = last - (lines.length - 1) * lead;
    g.fillStyle = col; g.shadowColor = col; g.shadowBlur = 10; g.fillRect(22, first - size * 0.74, 3, last - first + size * 0.74 + 18); g.shadowBlur = 0;
    g.font = '700 ' + size + 'px ' + SANS; if ('letterSpacing' in g) g.letterSpacing = (size > 40 ? 4 : 2) + 'px';
    g.shadowColor = col; g.shadowBlur = 14; g.fillStyle = col;
    lines.forEach(function (l, i) { g.fillText(l, 34, first + i * lead); });
    g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,0.18)'; lines.forEach(function (l, i) { g.fillText(l, 34, first + i * lead); });
    if ('letterSpacing' in g) g.letterSpacing = '0px';
    mono(g, a.sub, 34, h - 24, C.dim, 10);
    // a small serial strip, bottom right
    var R = seeded(a.title), bx = w - 22;
    for (var i = 0; i < 22; i++) { var bwid = R() < 0.3 ? 2 : 1; bx -= bwid + 1.2; g.fillStyle = rgba(C.ink, 0.5); g.fillRect(bx, h - 33, bwid, 11); }
  }

  // ---------- one poster per story ----------
  var ART = {
    // a burnt-out detective, a sister's mind in a borrowed body: a head in profile with the burning slums inside, and its copy drawn a step behind
    origins: { col: C.amber, jp: '起源', title: 'ORIGINS', sub: 'COMIC · 12 ISSUES', year: '2009', draw: function (g, w, h, R) {
      sky(g, w, h, [[0, '#0b0a14'], [0.6, '#1d1012'], [1, '#331509']]);
      city(g, w, h, R, [{ base: h * 0.9, min: 60, max: 150, wMin: 10, wMax: 26, fill: '#16121a', lit: 0.05, litCol: C.amber, fog: 0.25 }], '#5a2a14');
      function head(g) { g.beginPath(); g.moveTo(96, 330); g.bezierCurveTo(88, 290, 70, 250, 74, 200); g.bezierCurveTo(78, 130, 120, 88, 168, 92); g.bezierCurveTo(200, 95, 214, 120, 212, 150);
        g.lineTo(226, 182); g.quadraticCurveTo(228, 190, 216, 192); g.lineTo(219, 204); g.lineTo(212, 210); g.lineTo(216, 218); g.quadraticCurveTo(212, 232, 196, 234);
        g.quadraticCurveTo(186, 250, 172, 252); g.lineTo(176, 330); g.closePath(); }
      g.save(); head(g); g.clip();
      sky(g, w, h, [[0, '#120708'], [0.5, '#4a1a08'], [1, '#c2540f']]); glow(g, 150, 250, 150, C.amber, 0.55);
      for (var f = 0; f < 18; f++) { var fx = 70 + R() * 160, fh = 30 + R() * 90; g.fillStyle = grad(g, 0, 270 - fh, 0, 270, [[0, rgba('#ffd27a', 0)], [0.6, rgba(C.amber, 0.5)], [1, rgba(C.rust, 0.8)]]);
        g.beginPath(); g.moveTo(fx - 10, 270); g.quadraticCurveTo(fx - 4 + R() * 8, 270 - fh * 0.6, fx, 270 - fh); g.quadraticCurveTo(fx + 6, 270 - fh * 0.5, fx + 10, 270); g.fill(); }
      towers(g, w, R, { base: 300, min: 20, max: 80, wMin: 8, wMax: 18, fill: '#120806', lit: 0.12, litCol: '#ffd27a' });
      rain(g, w, h, R, 70, 0.25, 2, '#ffd2a0'); g.restore();
      g.save(); g.translate(14, -6); g.setLineDash([3, 4]); neon(g, C.cyan, 1, head, false); g.restore();
      neon(g, C.amber, 1.6, head);
      g.strokeStyle = rgba(C.cyan, 0.5); g.lineWidth = 1; g.beginPath(); g.moveTo(204, 145); g.lineTo(256, 120); g.lineTo(276, 120); g.stroke(); mono(g, 'NEXUS 5 · COPY', 236, 115, rgba(C.cyan, 0.8), 8);
      rain(g, w, h, R, 90, 0.18); } },

    // two partners in a Tokyo crowd, seen from straight above: a scramble crossing of umbrellas
    tokyo: { col: C.pink, jp: '東京', title: 'TOKYO\nNEXUS', sub: 'COMIC · 4 ISSUES', year: '2015', draw: function (g, w, h, R) {
      g.fillStyle = '#0b0910'; g.fillRect(0, 0, w, h);
      for (var p = 0; p < 26; p++) { var px = R() * w, py = R() * h, c = [C.pink, C.cyan, C.amber][p % 3]; g.fillStyle = grad(g, px, py, px, py + 70, [[0, rgba(c, 0.16)], [1, rgba(c, 0)]]); g.fillRect(px - 3, py, 6 + R() * 6, 70); }
      g.save(); g.translate(w / 2, h * 0.42); [0.62, -0.62].forEach(function (r) { g.save(); g.rotate(r); for (var s = -9; s <= 9; s++) { g.fillStyle = 'rgba(230,234,244,0.09)'; g.fillRect(s * 22 - 7, -40, 13, 80); } g.restore(); }); g.restore();
      function brolly(x, y, r, col, a, k) { g.save(); g.translate(x, y); g.rotate(R() * 6.28);
        g.fillStyle = rgba(col, a); g.beginPath(); for (var i = 0; i <= 8; i++) { var t = i / 8 * Math.PI * 2, m = t + Math.PI / 8; g.lineTo(Math.cos(t) * r, Math.sin(t) * r); if (i < 8) g.quadraticCurveTo(Math.cos(m) * r * 0.86, Math.sin(m) * r * 0.86, Math.cos(t + Math.PI / 4) * r, Math.sin(t + Math.PI / 4) * r); } g.fill();
        g.strokeStyle = rgba(k ? col : '#ffffff', k ? 0.9 : 0.12); g.lineWidth = k ? 1.4 : 0.6; if (k) { g.shadowColor = col; g.shadowBlur = 12; } g.stroke();
        g.beginPath(); for (var j = 0; j < 8; j++) { var tt = j / 8 * Math.PI * 2; g.moveTo(0, 0); g.lineTo(Math.cos(tt) * r, Math.sin(tt) * r); } g.lineWidth = 0.5; g.strokeStyle = rgba('#ffffff', k ? 0.5 : 0.1); g.stroke(); g.restore(); }
      for (var u = 0; u < 70; u++) { var ux = R() * w, uy = R() * h * 0.92, ur = 9 + R() * 7; brolly(ux, uy, ur, R() < 0.8 ? '#1b1a26' : (R() < 0.5 ? '#3a1630' : '#123038'), 0.92, false); }
      brolly(w * 0.43, h * 0.38, 20, C.pink, 0.85, true); brolly(w * 0.58, h * 0.44, 18, C.cyan, 0.8, true);
      g.strokeStyle = rgba(C.ink, 0.4); g.lineWidth = 0.8; g.setLineDash([2, 3]); g.beginPath(); g.arc(w * 0.505, h * 0.41, 46, 0, 7); g.stroke(); g.setLineDash([]);
      mono(g, 'MISSING PERSON · 00:41', w - 40, h * 0.41 - 52, rgba(C.ink, 0.6), 8, 'right');
      rain(g, w, h, R, 160, 0.22, 1); } },

    // an aurora over the rooftops, and a sight settling on one figure: the hunt for the man who left them for dead
    tokyo2: { col: C.pink, jp: '負けるが勝ち', title: 'TO LOSE\nIS TO WIN', sub: 'COMIC · 4 ISSUES', year: '2015', draw: function (g, w, h, R) {
      sky(g, w, h, [[0, '#05060f'], [0.55, '#140b24'], [1, '#2a0d22']]); stars(g, w, R, 120, h * 0.6, 0.6);
      g.save(); g.globalCompositeOperation = 'lighter';
      for (var x = 0; x < w; x += 1.5) { var y = 70 + Math.sin(x / 38) * 22 + Math.sin(x / 13 + 1) * 6, len = 70 + Math.sin(x / 21) * 30 + R() * 10, k = x / w;
        [[C.cyan, 1 - k], [C.pink, k]].forEach(function (c) { g.fillStyle = grad(g, 0, y, 0, y + len, [[0, rgba(c[0], 0)], [0.25, rgba(c[0], 0.3 * c[1])], [1, rgba(c[0], 0)]]); g.fillRect(x, y, 1.5, len); }); }
      g.restore();
      towers(g, w, R, { base: h * 0.7, min: 30, max: 90, wMin: 16, wMax: 40, fill: '#0e0a16', lit: 0.1, litCol: C.pink, beacon: true, edge: C.pink });
      g.fillStyle = '#07060c'; g.fillRect(0, h * 0.62, w, h);
      for (var t = 0; t < 5; t++) { var tx = 20 + t * 60 + R() * 20, ty = h * 0.62; g.fillRect(tx, ty - 18, 16, 14); g.fillRect(tx + 2, ty - 4, 2, 4); g.fillRect(tx + 12, ty - 4, 2, 4); }
      var fx = w * 0.62, fy = h * 0.62 - 12; g.fillStyle = '#000'; g.beginPath(); g.arc(fx, fy - 9, 2.6, 0, 7); g.fill(); g.fillRect(fx - 2.2, fy - 6, 4.4, 10);
      neon(g, C.pink, 1, function (g) { g.beginPath(); g.arc(fx, fy - 6, 22, 0, 7); g.moveTo(fx - 34, fy - 6); g.lineTo(fx - 10, fy - 6); g.moveTo(fx + 10, fy - 6); g.lineTo(fx + 34, fy - 6); g.moveTo(fx, fy - 40); g.lineTo(fx, fy - 16); g.moveTo(fx, fy + 4); g.lineTo(fx, fy + 28); });
      mono(g, 'RNG 412 M', fx + 26, fy - 30, rgba(C.pink, 0.9), 8); mono(g, 'ID ??-KAL', fx + 26, fy - 20, rgba(C.pink, 0.6), 8);
      rain(g, w, h, R, 70, 0.14); } },

    // a bootleg replicant line: rows of identical pods, and one that has cracked
    tokyo3: { col: C.pink, jp: '名誉', title: 'DIE WITH\nHONOR', sub: 'COMIC · 4 ISSUES', year: '2015', draw: function (g, w, h, R) {
      sky(g, w, h, [[0, '#060a10'], [1, '#0d1620']]);
      g.fillStyle = grad(g, 0, h * 0.55, 0, h, [[0, '#0a1018'], [1, '#04060a']]); g.fillRect(0, h * 0.55, w, h);
      function pod(x, y, s, lit) {
        var pw = 26 * s, ph = 74 * s; g.fillStyle = lit ? 'rgba(60,10,16,0.9)' : 'rgba(18,40,52,0.85)'; g.beginPath(); g.roundRect ? g.roundRect(x - pw / 2, y - ph, pw, ph, pw / 2) : g.rect(x - pw / 2, y - ph, pw, ph); g.fill();
        var c = lit ? C.rust : C.cyan; g.strokeStyle = rgba(c, lit ? 0.95 : 0.35 + s * 0.2); g.lineWidth = lit ? 1.6 : 1; if (lit) { g.shadowColor = c; g.shadowBlur = 16; } g.stroke(); g.shadowBlur = 0;
        g.fillStyle = lit ? '#120406' : 'rgba(4,10,14,0.9)'; g.beginPath(); g.arc(x, y - ph * 0.78, 4.2 * s, 0, 7); g.fill(); g.fillRect(x - 5 * s, y - ph * 0.7, 10 * s, ph * 0.5);
        g.fillStyle = rgba(c, 0.8); g.fillRect(x - pw * 0.3, y - 4 * s, pw * 0.6, 1.5 * s);
        if (lit) { glow(g, x, y - ph / 2, 60, C.rust, 0.25); neon(g, '#ffd0d0', 0.7, function (g) { g.beginPath(); g.moveTo(x - 4, y - ph * 0.95); g.lineTo(x + 2, y - ph * 0.72); g.lineTo(x - 3, y - ph * 0.6); g.lineTo(x + 6, y - ph * 0.42); g.moveTo(x + 2, y - ph * 0.72); g.lineTo(x + 10, y - ph * 0.78); }, false); }
      }
      [[0.42, 0.45, 12], [0.55, 0.65, 9], [0.74, 0.95, 6]].forEach(function (row, ri) {
        var y = h * row[0], s = row[1], n = row[2], gap = w / (n - 0.5);
        g.fillStyle = 'rgba(34,229,255,0.12)'; g.fillRect(0, y + 1, w, 1.5 * s);
        for (var i = 0; i < n; i++) { var x = gap * (i + 0.25) + (ri % 2 ? gap / 2 : 0); pod(x, y, s, ri === 2 && i === 2); }
        fog(g, w, y - 8, 22, '#0d1a24', 0.6);
      });
      for (var k = 0; k < 12; k++) { var lx = 18 + k * 24; glow(g, lx, 16, 16, C.cyan, 0.16); }
      mono(g, 'CHESHIRE · LOT 7 · UNLICENSED', 22, 52, rgba(C.cyan, 0.55), 8);
      bokeh(g, w, R, 16, [C.cyan, C.pink], 40, h * 0.6); } },

    // four came home looking for more life: a lifespan ring, almost spent, over the rain-soaked city
    film82: { col: C.amber, jp: 'ブレードランナー', title: 'BLADE\nRUNNER', sub: 'FILM · 1982', year: '2019', draw: function (g, w, h, R) {
      sky(g, w, h, [[0, '#07070d'], [0.5, '#1a0f10'], [1, '#4a1f08']]);
      var cx = w * 0.5, cy = h * 0.33, r = 88;
      glow(g, cx, cy, 170, C.amber, 0.22);
      g.strokeStyle = 'rgba(230,234,244,0.12)'; g.lineWidth = 1; for (var m = 0; m < 48; m++) { var t = m / 48 * Math.PI * 2 - Math.PI / 2, l = m % 12 ? 5 : 12; g.beginPath(); g.moveTo(cx + Math.cos(t) * (r + 8), cy + Math.sin(t) * (r + 8)); g.lineTo(cx + Math.cos(t) * (r + 8 + l), cy + Math.sin(t) * (r + 8 + l)); g.stroke(); }
      var spent = Math.PI * 2 * 0.93;
      neon(g, C.amber, 2.2, function (g) { g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2 + spent, Math.PI * 1.5); });
      g.strokeStyle = 'rgba(255,179,71,0.55)'; g.lineWidth = 1.5; g.setLineDash([2, 4]); g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + spent); g.stroke(); g.setLineDash([]);
      [0.1, 0.36, 0.6, 0.82].forEach(function (p) { var t = -Math.PI / 2 + Math.PI * 2 * p; var x = cx + Math.cos(t) * r, y = cy + Math.sin(t) * r; glow(g, x, y, 14, C.rust, 0.6); g.fillStyle = '#ffe2b8'; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill(); });
      mono(g, '4 YR', cx, cy + 4, rgba(C.amber, 0.85), 12, 'center');
      city(g, w, h, R, [
        { base: h * 0.74, min: 40, max: 130, wMin: 12, wMax: 30, fill: '#1b1214', lit: 0.08, litCol: C.amber, fog: 0.3, beacon: true },
        { base: h * 0.86, min: 30, max: 120, wMin: 14, wMax: 36, fill: '#0f0a0c', lit: 0.14, litCol: C.amber, fog: 0.25 },
        { base: h * 1.0, min: 20, max: 90, wMin: 18, wMax: 44, fill: '#08060a', lit: 0.1, litCol: '#ffd27a' }], '#6a3010');
      for (var s = 0; s < 3; s++) { var sx = R() * w, sy = h * (0.18 + R() * 0.25); g.fillStyle = grad(g, sx, sy, sx - 60, sy, [[0, rgba('#fff1c4', 0.5)], [1, rgba('#fff1c4', 0)]]); g.fillRect(sx - 60, sy, 60, 1); g.fillStyle = C.rust; g.fillRect(sx, sy - 1, 2, 2); }
      rain(g, w, h, R, 180, 0.22, 3); bokeh(g, w, R, 18, [C.amber, C.rust], h * 0.55, h); } },

    // a rookie's case board: thirteen ways it can end, and which suspects are replicants changes every time
    game97: { col: C.cyan, jp: '捜査', title: 'THE GAME', sub: 'PC GAME · 1997', year: '2019', draw: function (g, w, h, R) {
      sky(g, w, h, [[0, '#04100f'], [1, '#07201d']]);
      g.strokeStyle = 'rgba(34,229,255,0.06)'; g.lineWidth = 1; for (var x = 0; x < w; x += 12) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (var y = 0; y < h; y += 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      var root = { x: w * 0.5, y: 62 }, rows = [[0.3, 0.7], [0.18, 0.42, 0.62, 0.84], [0.1, 0.24, 0.38, 0.52, 0.66, 0.8, 0.92]], ys = [112, 166, 226], nodes = [[root]];
      rows.forEach(function (row, i) { nodes.push(row.map(function (fx) { return { x: w * fx, y: ys[i] + (R() - 0.5) * 10 }; })); });
      var ends = []; for (var e = 0; e < 13; e++) ends.push({ x: 24 + e * (w - 48) / 12, y: 280 + (e % 2) * 10 });
      nodes.push(ends);
      var path = [0, 1, 1, 4, 7];
      for (var lv = 1; lv < nodes.length; lv++) nodes[lv].forEach(function (nd, j) {
        var parents = nodes[lv - 1], p = parents[Math.min(parents.length - 1, Math.floor(j * parents.length / nodes[lv].length))], hot = path[lv] === j && path[lv - 1] === parents.indexOf(p);
        g.strokeStyle = hot ? C.cyan : 'rgba(255,90,77,0.45)'; g.lineWidth = hot ? 2 : 0.8; if (hot) { g.shadowColor = C.cyan; g.shadowBlur = 10; }
        g.beginPath(); g.moveTo(p.x, p.y); g.quadraticCurveTo((p.x + nd.x) / 2, p.y + 6, nd.x, nd.y); g.stroke(); g.shadowBlur = 0; });
      nodes.forEach(function (row, lv) { row.forEach(function (nd, j) {
        var hot = path[lv] === j, card = lv < 4;
        if (card) { g.save(); g.translate(nd.x, nd.y); g.rotate((R() - 0.5) * 0.2); g.fillStyle = hot ? '#d8f6ff' : '#b9c4c0'; g.fillRect(-11, -13, 22, 26); g.fillStyle = '#0b1a1a'; g.fillRect(-8, -10, 16, 14);
          g.fillStyle = hot ? C.cyan : rgba(C.rust, 0.8); g.font = '700 10px ' + MONO; g.textAlign = 'center'; g.fillText(lv && R() < 0.6 ? '?' : '', 0, 1); g.textAlign = 'left';
          g.fillStyle = '#0b1a1a'; g.fillRect(-8, 6, 10, 1.5); g.restore(); }
        g.fillStyle = hot ? C.cyan : C.rust; g.beginPath(); g.arc(nd.x, nd.y - (card ? 13 : 0), card ? 2.2 : 3, 0, 7); g.fill();
        if (!card && hot) glow(g, nd.x, nd.y, 18, C.cyan, 0.7); }); });
      mono(g, 'ENDINGS 13 · SUSPECTS SHUFFLED', 22, 52, rgba(C.cyan, 0.7), 8);
      halftone(g, 0, 300, w, h, 6, 'rgba(34,229,255,0.07)', function (x, y) { return (y - 300) / 100; }); } },

    // a spine held together by a brace, standing like a tower in the cold city
    br2019: { col: C.cyan, jp: '二〇一九', title: '2019', sub: 'COMIC · 12 ISSUES', year: '2019', draw: function (g, w, h, R) {
      sky(g, w, h, [[0, '#04080f'], [0.6, '#0a1a2a'], [1, '#0d2736']]); glow(g, w * 0.5, h * 0.35, 160, C.cyan, 0.14);
      city(g, w, h, R, [
        { base: h * 0.78, min: 60, max: 200, wMin: 14, wMax: 34, fill: '#0c1826', lit: 0.06, litCol: C.cyan, fog: 0.35, beacon: true },
        { base: h * 0.95, min: 40, max: 150, wMin: 16, wMax: 40, fill: '#070e18', lit: 0.1, litCol: '#bff6ff', fog: 0.2 }], '#14344a');
      var cx = w * 0.5, top = 46, n = 15, step = 15;
      neon(g, C.cyan, 1, function (g) { g.beginPath(); g.moveTo(cx - 24, top - 6); g.lineTo(cx - 24, top + n * step + 6); g.moveTo(cx + 24, top - 6); g.lineTo(cx + 24, top + n * step + 6); }, false);
      for (var i = 0; i < n; i++) { var y = top + i * step, s = 0.8 + i * 0.02, bad = i === 9 || i === 10, c = bad ? C.amber : C.cyan;
        g.fillStyle = bad ? 'rgba(60,30,8,0.9)' : 'rgba(8,30,40,0.9)'; g.beginPath(); g.ellipse(cx, y, 11 * s, 5.5, 0, 0, 7); g.fill();
        neon(g, c, 1, function (g) { g.beginPath(); g.ellipse(cx, y, 11 * s, 5.5, 0, 0, 7); g.moveTo(cx - 11 * s, y); g.lineTo(cx - 20 * s, y + 3); g.moveTo(cx + 11 * s, y); g.lineTo(cx + 20 * s, y + 3); }, false);
        if (i % 3 === 1) { g.fillStyle = C.ink; g.fillRect(cx - 25.5, y - 1.5, 3, 3); g.fillRect(cx + 22.5, y - 1.5, 3, 3); }
        if (bad) glow(g, cx, y, 26, C.amber, 0.35); }
      g.strokeStyle = rgba(C.amber, 0.7); g.lineWidth = 0.8; g.beginPath(); g.moveTo(cx + 30, top + 9.5 * step); g.lineTo(cx + 70, top + 9.5 * step - 20); g.lineTo(w - 40, top + 9.5 * step - 20); g.stroke();
      mono(g, 'L4–L5 · FAULT', cx + 72, top + 9.5 * step - 24, rgba(C.amber, 0.9), 8);
      rain(g, w, h, R, 160, 0.2, 2); bokeh(g, w, R, 14, [C.cyan, '#ffffff'], h * 0.5, h); } },

    // the blackout: a pulse crosses the city and every record behind it falls apart
    blackout: { col: C.dim, jp: '停電', title: 'BLACK OUT\n2022', sub: 'ANIME SHORT · 2017', year: '2022', draw: function (g, w, h, R) {
      sky(g, w, h, [[0, '#0a0c14'], [1, '#05060a']]);
      var front = w * 0.56;
      g.save(); g.beginPath(); g.rect(0, 0, front, h); g.clip(); glow(g, front * 0.4, h * 0.7, 200, C.amber, 0.12);
      towers(g, w, R, { base: h * 0.96, min: 90, max: 260, wMin: 14, wMax: 30, fill: '#0e1422', lit: 0.4, litCol: C.amber, beacon: true });
      g.fillStyle = 'rgba(34,229,255,0.25)'; g.font = '400 8px ' + MONO; for (var c = 0; c < 9; c++) for (var r = 0; r < 26; r++) if (R() < 0.6) g.fillText(R() < 0.5 ? '0' : '1', 14 + c * 16, 50 + r * 11);
      g.restore();
      g.save(); g.beginPath(); g.rect(front, 0, w - front, h); g.clip();
      towers(g, w, R, { base: h * 0.96, min: 90, max: 260, wMin: 14, wMax: 30, fill: '#080a10' });
      for (var d = 0; d < 260; d++) { var dx = front + Math.pow(R(), 2) * (w - front), dy = R() * h; g.fillStyle = rgba(R() < 0.5 ? C.amber : C.cyan, 0.5 * (1 - (dx - front) / (w - front))); g.fillRect(dx, dy, 2, 2); }
      g.restore();
      g.save(); g.globalCompositeOperation = 'lighter';
      g.fillStyle = grad(g, front - 40, 0, front + 30, 0, [[0, 'rgba(255,255,255,0)'], [0.75, 'rgba(220,235,255,0.45)'], [0.85, 'rgba(255,255,255,0.9)'], [1, 'rgba(255,255,255,0)']]); g.fillRect(front - 40, 0, 70, h);
      g.restore();
      glow(g, front, h * 0.32, 120, '#ffffff', 0.25);
      for (var rr = 30; rr < 300; rr += 22) { g.strokeStyle = 'rgba(255,255,255,' + (0.22 - rr / 1600) + ')'; g.beginPath(); g.arc(front + 40, h * 0.32, rr, Math.PI * 0.62, Math.PI * 1.38); g.stroke(); }
      mono(g, 'RECORDS 0 %', front + 14, 60, rgba(C.ink, 0.75), 9);
      rain(g, w, h, R, 60, 0.12); } },

    // the escape route: under the city, a line of lights running to the sea
    br2029: { col: C.cyan, jp: '二〇二九', title: '2029', sub: 'COMIC · 12 ISSUES', year: '2029', draw: function (g, w, h, R) {
      var gl = h * 0.4;
      sky(g, w, h, [[0, '#050a14'], [0.4, '#12263a'], [0.41, '#0a0c12'], [1, '#05060a']]); glow(g, w * 0.8, gl, 120, C.cyan, 0.2);
      towers(g, w * 0.72, R, { base: gl, min: 30, max: 120, wMin: 12, wMax: 28, fill: '#0b1220', lit: 0.12, litCol: C.amber, beacon: true });
      g.fillStyle = '#0d1e2c'; g.fillRect(w * 0.72, gl - 3, w, 3);
      for (var wv = 0; wv < 9; wv++) { var wy = gl + 4 + wv * 6; g.strokeStyle = rgba(C.cyan, 0.35 - wv * 0.03); g.beginPath(); for (var x = w * 0.72; x < w; x += 4) g.lineTo(x, wy + Math.sin(x / 7 + wv) * 1.2); g.stroke(); }
      for (var s = 0; s < 7; s++) { g.fillStyle = 'rgba(40,36,44,' + (0.4 + s * 0.06) + ')'; g.fillRect(0, gl + s * 34, w * 0.72 - s * 6, 1); }
      halftone(g, 0, gl + 6, w * 0.7, h, 7, 'rgba(149,162,196,0.08)', function (x, y) { return 0.3 + 0.7 * ((y - gl) / (h - gl)); });
      var route = [[18, gl + 30], [80, gl + 30], [110, gl + 80], [170, gl + 80], [200, gl + 50], [w * 0.72 + 10, gl + 14]];
      neon(g, C.cyan, 2, function (g) { g.beginPath(); route.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); });
      route.forEach(function (p, i) { g.fillStyle = '#05060a'; g.beginPath(); g.arc(p[0], p[1], 4.5, 0, 7); g.fill(); g.strokeStyle = i === route.length - 1 ? C.amber : C.ink; g.lineWidth = 1.5; g.stroke(); });
      neon(g, C.ink, 0.8, function (g) { g.beginPath(); g.moveTo(40, gl + 120); g.lineTo(90, gl + 120); g.lineTo(130, gl + 150); g.lineTo(190, gl + 150); }, false);
      for (var d = 0; d < 6; d++) { var k = (d + 0.5) / 6, seg = Math.floor(k * (route.length - 1)), f = k * (route.length - 1) - seg, a = route[seg], b = route[seg + 1];
        glow(g, a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 10, C.amber, 0.9); }
      mono(g, 'UNDERGROUND · LINE 2', 22, gl + 18, rgba(C.cyan, 0.8), 8);
      rain(g, w, gl, R, 80, 0.2); } },

    // a lotus traced in circuitry, and a memory that won't stay in one piece
    lotus: { col: C.pink, jp: '黒蓮', title: 'BLACK\nLOTUS', sub: 'ANIME · 13 EPISODES', year: '2032', draw: function (g, w, h, R) {
      sky(g, w, h, [[0, '#0b0510'], [0.6, '#1d0a1c'], [1, '#2a0f1e']]); glow(g, w / 2, h * 0.38, 150, C.pink, 0.22);
      var cx = w / 2, cy = h * 0.5, petals = [[-1.3, 74], [-0.72, 92], [-0.25, 104], [0.25, 104], [0.72, 92], [1.3, 74], [0, 116]];
      function petal(g, p, k) { var a = p[0] - Math.PI / 2, L = p[1] * k, tx = cx + Math.cos(a) * L, ty = cy + Math.sin(a) * L, nx = -Math.sin(a) * L * 0.42, ny = Math.cos(a) * L * 0.42, mx = cx + Math.cos(a) * L * 0.5, my = cy + Math.sin(a) * L * 0.5;
        g.moveTo(cx, cy); g.quadraticCurveTo(mx + nx, my + ny, tx, ty); g.quadraticCurveTo(mx - nx, my - ny, cx, cy); }
      function outline(g) { g.beginPath(); petals.forEach(function (p) { petal(g, p, 1); }); }
      // the veins are circuit traces: they run in right-angled steps, like a printed board
      function trace(g) { g.beginPath(); petals.forEach(function (p) { var a = p[0] - Math.PI / 2, lx = cx, ly = cy; g.moveTo(cx, cy);
        for (var i = 1; i <= 5; i++) { var q = p[1] * 0.8 * i / 5, x = cx + Math.cos(a) * q, y = cy + Math.sin(a) * q; if (i % 2) g.lineTo(x, ly); else g.lineTo(lx, y); lx = x; ly = y; } }); }
      var slices = [[0, 120, 0], [120, 160, -9], [160, 178, 12], [178, 240, 0], [240, 252, -6], [252, 400, 0]];
      slices.forEach(function (s) { g.save(); g.beginPath(); g.rect(0, s[0], w, s[1] - s[0]); g.clip(); g.translate(s[2], 0);
        g.fillStyle = 'rgba(12,4,12,0.9)'; outline(g); g.fill();
        neon(g, C.pink, 1.4, outline); neon(g, C.cyan, 0.7, trace, false); g.restore(); });
      for (var v = 0; v < 26; v++) { var p = petals[v % 7], a = p[0] - Math.PI / 2, k = 0.2 + R() * 0.6, x = cx + Math.cos(a) * p[1] * k, y = cy + Math.sin(a) * p[1] * k; g.fillStyle = C.cyan; g.beginPath(); g.arc(x, y, 1.6, 0, 7); g.fill(); glow(g, x, y, 6, C.cyan, 0.5); }
      g.fillStyle = '#1a0b16'; for (var d = 0; d < 3; d++) { g.beginPath(); g.moveTo(0, cy + 22 + d * 26); g.quadraticCurveTo(w * (0.3 + d * 0.2), cy + 10 + d * 26, w, cy + 26 + d * 24); g.lineTo(w, h); g.lineTo(0, h); g.fill(); }
      for (var gl = 0; gl < 6; gl++) { var gy = 60 + R() * 260; g.fillStyle = rgba(R() < 0.5 ? C.cyan : C.pink, 0.25); g.fillRect(R() * w * 0.5, gy, 40 + R() * 120, 1 + R() * 2); }
      mono(g, 'MEMORY 23 % · LOCKED', 22, 52, rgba(C.pink, 0.75), 8);
      rain(g, w, h, R, 50, 0.12); } },

    // a hearing seen from the gallery roof: tiers of empty benches and one figure in the well
    dawn: { col: C.dim, jp: '夜明け', title: 'NEXUS\nDAWN', sub: 'SHORT FILM · 2017', year: '2036', draw: function (g, w, h, R) {
      sky(g, w, h, [[0, '#0d0f15'], [1, '#1c1a1c']]);
      var cx = w / 2, cy = h * 0.6;
      g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = grad(g, 0, 0, 0, cy, [[0, 'rgba(255,224,170,0)'], [1, 'rgba(255,224,170,0.22)']]); g.beginPath(); g.moveTo(cx - 18, 0); g.lineTo(cx + 18, 0); g.lineTo(cx + 46, cy + 10); g.lineTo(cx - 46, cy + 10); g.fill(); g.restore();
      for (var t = 0; t < 8; t++) { var r = 60 + t * 22; g.strokeStyle = 'rgba(200,205,220,' + (0.28 - t * 0.025) + ')'; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, r, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
        for (var s = 0; s < 10 + t * 3; s++) { var a = Math.PI * 1.1 + (s + 0.5) / (10 + t * 3) * Math.PI * 0.8; g.save(); g.translate(cx + Math.cos(a) * (r + 7), cy + Math.sin(a) * (r + 7)); g.rotate(a + Math.PI / 2);
          g.fillStyle = R() < 0.06 ? rgba(C.amber, 0.8) : 'rgba(60,62,72,0.9)'; g.fillRect(-3, -3, 6, 6); g.restore(); } }
      g.fillStyle = 'rgba(30,30,36,0.95)'; g.beginPath(); g.ellipse(cx, cy, 44, 14, 0, 0, 7); g.fill(); g.strokeStyle = rgba(C.bone, 0.3); g.stroke();
      glow(g, cx, cy, 40, '#ffe0aa', 0.4); g.fillStyle = 'rgba(0,0,0,0.6)'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 60, cy + 40); g.lineTo(cx + 56, cy + 44); g.fill();
      g.fillStyle = '#fff2d8'; g.beginPath(); g.arc(cx, cy, 3.2, 0, 7); g.fill(); glow(g, cx + 10, cy + 2, 8, C.bone, 0.5); g.fillStyle = '#d8d2c4'; g.beginPath(); g.arc(cx + 10, cy + 2, 2, 0, 7); g.fill();
      mono(g, 'PETITION · REPEAL', cx, cy + 32, rgba(C.bone, 0.6), 8, 'center');
      halftone(g, 0, 40, w, h, 6, 'rgba(255,224,170,0.05)', function (x, y) { return 1 - Math.min(1, Math.hypot(x - cx, y - cy) / 200); }); } },

    // research on replicant birth: a cell dividing under the lab's reticle
    br2039: { col: C.amber, jp: '二〇三九', title: '2039', sub: 'COMIC · 12 ISSUES', year: '2039', draw: function (g, w, h, R) {
      sky(g, w, h, [[0, '#0b0b12'], [1, '#1c130e']]);
      city(g, w, h, R, [{ base: h * 0.98, min: 40, max: 120, wMin: 14, wMax: 32, fill: '#120d0e', lit: 0.08, litCol: C.amber, fog: 0.2 }], '#3a2010');
      var cx = w / 2, cy = h * 0.38, r = 92;
      g.fillStyle = 'rgba(30,20,12,0.85)'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); glow(g, cx, cy, r * 1.3, C.amber, 0.25);
      halftone(g, cx - r, cy - r, cx + r, cy + r, 5, 'rgba(255,179,71,0.18)', function (x, y) { var d = Math.hypot(x - cx, y - cy) / r; return d > 1 ? 0 : 0.2 + 0.6 * d; });
      neon(g, C.amber, 1.6, function (g) { g.beginPath(); g.arc(cx, cy, r, 0, 7); });
      [[-18, C.amber], [18, C.cyan]].forEach(function (n) { g.fillStyle = rgba(n[1], 0.16); g.beginPath(); g.arc(cx + n[0], cy, 30, 0, 7); g.fill(); neon(g, n[1], 1.2, function (g) { g.beginPath(); g.arc(cx + n[0], cy, 30, 0, 7); }, false); g.fillStyle = n[1]; g.beginPath(); g.arc(cx + n[0] * 1.3, cy - 4, 4, 0, 7); g.fill(); });
      g.strokeStyle = 'rgba(230,234,244,0.35)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(cx - r - 20, cy); g.lineTo(cx + r + 20, cy); g.moveTo(cx, cy - r - 20); g.lineTo(cx, cy + r + 20); g.stroke();
      for (var t = -r; t <= r; t += 10) { g.beginPath(); g.moveTo(cx + t, cy - 3); g.lineTo(cx + t, cy + 3); g.moveTo(cx - 3, cy + t); g.lineTo(cx + 3, cy + t); g.stroke(); }
      mono(g, 'SELWYN · FILE 0', cx + r - 10, cy - r - 4, rgba(C.amber, 0.8), 8, 'right'); mono(g, '×4000', cx - r, cy + r + 14, rgba(C.ink, 0.5), 8);
      rain(g, w, h, R, 70, 0.14); } },

    // a protein farm in the fog outside the city: furrows to the horizon and one lit window
    nowhere: { col: C.dim, jp: '逃げ場なし', title: 'NOWHERE\nTO RUN', sub: 'SHORT FILM · 2017', year: '2048', draw: function (g, w, h, R) {
      sky(g, w, h, [[0, '#2a2d2e'], [0.5, '#8d918a'], [0.52, '#5e625c'], [1, '#22251f']]);
      var hz = h * 0.5, vx = w * 0.42;
      for (var x = -w; x < w * 2; x += 14) { g.strokeStyle = 'rgba(20,24,22,0.55)'; g.lineWidth = 1; g.beginPath(); g.moveTo(vx, hz); g.lineTo(x, h); g.stroke(); }
      for (var y = 0; y < 14; y++) { var yy = hz + Math.pow(y / 14, 2) * (h - hz); g.fillStyle = 'rgba(20,24,22,' + (0.1 + y * 0.02) + ')'; g.fillRect(0, yy, w, 1); }
      for (var gh = 0; gh < 6; gh++) { var gx = 20 + gh * 50 + R() * 10; g.fillStyle = 'rgba(220,226,214,0.35)'; g.fillRect(gx, hz - 12, 34, 12); g.fillStyle = 'rgba(240,244,232,0.25)'; g.beginPath(); g.ellipse(gx + 17, hz - 12, 17, 6, 0, Math.PI, 0); g.fill(); }
      var fx = w * 0.68, fy = hz + 6; g.fillStyle = '#2a2c28'; g.fillRect(fx - 26, fy - 24, 52, 24); g.beginPath(); g.moveTo(fx - 30, fy - 24); g.lineTo(fx, fy - 40); g.lineTo(fx + 30, fy - 24); g.fill();
      g.fillStyle = '#ffcf8a'; g.fillRect(fx + 8, fy - 16, 7, 7); glow(g, fx + 11, fy - 12, 34, C.amber, 0.55);
      g.fillStyle = '#2a2c28'; g.fillRect(w * 0.2, hz - 70, 2, 80); g.fillRect(w * 0.2 - 8, hz - 70, 18, 2);
      fog(g, w, hz - 6, 40, '#c8ccc2', 0.45); fog(g, w, hz + 50, 60, '#9a9e94', 0.25);
      for (var b = 0; b < 160; b++) { g.fillStyle = 'rgba(230,235,225,' + (0.08 + R() * 0.2) + ')'; g.fillRect(R() * w, R() * h, 1, 1); }
      mono(g, 'SECTOR 9 · PROTEIN', 22, 52, 'rgba(30,34,30,0.8)', 8); } },

    // the find under the farm: a dig section through the strata, a box at the bottom of the shaft
    film49: { col: C.amber, jp: '二〇四九', title: '2049', sub: 'FILM · 2017', year: '2049', draw: function (g, w, h, R) {
      var gl = h * 0.34;
      sky(g, w, h, [[0, '#3a1c08'], [0.34, '#d07a26'], [0.341, '#3a2410'], [1, '#140b05']]); glow(g, w * 0.7, gl - 30, 160, '#ffcf8a', 0.45);
      g.fillStyle = 'rgba(80,40,14,0.5)'; for (var t = 0; t < 8; t++) { var tx = R() * w, tw = 8 + R() * 22, th = 30 + R() * 80; g.fillRect(tx, gl - th, tw, th); }
      var bands = ['#4a2e14', '#3a2410', '#5a3818', '#2e1c0c', '#45290f', '#22150a', '#331f0d'], y = gl;
      bands.forEach(function (c, i) { var bh = 22 + R() * 20; g.fillStyle = c; g.beginPath(); g.moveTo(0, y); for (var x = 0; x <= w; x += 20) g.lineTo(x, y + Math.sin(x / 40 + i) * 3); g.lineTo(w, h); g.lineTo(0, h); g.fill(); y += bh; });
      halftone(g, 0, gl, w, h, 5, 'rgba(0,0,0,0.2)', function () { return 0.3 + R() * 0.5; });
      var sx = w * 0.46, by = gl + 150; g.fillStyle = 'rgba(10,6,3,0.75)'; g.fillRect(sx - 16, gl, 32, by - gl + 10);
      g.fillStyle = '#1a120a'; g.fillRect(sx - 22, by - 8, 44, 22); glow(g, sx, by + 3, 46, C.amber, 0.45);
      neon(g, C.amber, 1.2, function (g) { g.beginPath(); g.rect(sx - 22, by - 8, 44, 22); });
      g.strokeStyle = 'rgba(255,230,190,0.18)'; g.lineWidth = 0.8; for (var gx = 24; gx < w; gx += 36) { g.beginPath(); g.moveTo(gx, gl); g.lineTo(gx, h); g.stroke(); } for (var gy = gl; gy < h; gy += 36) { g.beginPath(); g.moveTo(0, gy); g.lineTo(w, gy); g.stroke(); }
      mono(g, 'DEPTH 4.2 M', sx + 30, by - 12, rgba(C.bone, 0.85), 8); mono(g, 'GRID C-7', 22, gl + 14, rgba(C.bone, 0.6), 8);
      for (var f = 0; f < 120; f++) { g.fillStyle = rgba('#ffe8c8', 0.15 + R() * 0.35); g.beginPath(); g.arc(R() * w, R() * gl, R() * 1.2 + 0.3, 0, 7); g.fill(); } } },

    // a city rebuilt from identical blocks, its reflection, and a blank mask: a human posing as a replicant
    br2099: { col: C.rust, jp: '二〇九九', title: '2099', sub: 'SERIES · 8 EPISODES', year: '2099', draw: function (g, w, h, R) {
      var wl = h * 0.56;
      sky(g, w, h, [[0, '#0d0408'], [0.56, '#4a120e'], [0.561, '#14060a'], [1, '#070305']]);
      glow(g, w / 2, wl, 200, C.rust, 0.35);
      var blocks = []; for (var x = 4; x < w; x += 22) { var n = 3 + Math.floor(R() * 9); blocks.push([x, n]); }
      blocks.forEach(function (b) { for (var i = 0; i < b[1]; i++) { var y = wl - (i + 1) * 15; g.fillStyle = '#16070b'; g.fillRect(b[0], y, 19, 13); g.fillStyle = rgba(C.rust, i === b[1] - 1 ? 0.9 : 0.35); g.fillRect(b[0] + 2, y + 5, 15, 1.2); } });
      g.save(); g.globalAlpha = 0.45; g.translate(0, wl * 2); g.scale(1, -1);
      blocks.forEach(function (b) { for (var i = 0; i < b[1]; i++) { var y = wl - (i + 1) * 15; g.fillStyle = '#2a0b10'; g.fillRect(b[0], y, 19, 13); g.fillStyle = rgba(C.rust, 0.5); g.fillRect(b[0] + 2, y + 5, 15, 1.2); } });
      g.restore();
      for (var r = 0; r < 40; r++) { var ry = wl + 4 + R() * (h - wl); g.fillStyle = rgba(C.rust, 0.12); g.fillRect(R() * w, ry, 10 + R() * 40, 1); }
      var mx = w / 2, my = h * 0.3;
      g.fillStyle = 'rgba(14,6,8,0.92)'; g.beginPath(); g.ellipse(mx, my, 34, 46, 0, 0, 7); g.fill();
      g.save(); g.beginPath(); g.rect(mx, 0, w, h); g.clip(); g.fillStyle = 'rgba(34,229,255,0.08)'; g.beginPath(); g.ellipse(mx, my, 34, 46, 0, 0, 7); g.fill(); g.restore();
      neon(g, C.rust, 1.4, function (g) { g.beginPath(); g.ellipse(mx, my, 34, 46, 0, Math.PI / 2, Math.PI * 1.5); });
      neon(g, C.cyan, 1.4, function (g) { g.beginPath(); g.ellipse(mx, my, 34, 46, 0, -Math.PI / 2, Math.PI / 2); });
      g.fillStyle = '#050203'; g.beginPath(); g.ellipse(mx - 13, my - 6, 8, 3, 0.1, 0, 7); g.ellipse(mx + 13, my - 6, 8, 3, -0.1, 0, 7); g.fill();
      g.strokeStyle = 'rgba(230,234,244,0.5)'; g.lineWidth = 0.8; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(mx, my - 62); g.lineTo(mx, my + 62); g.stroke(); g.setLineDash([]);
      mono(g, 'HUMAN', mx - 44, my + 62, rgba(C.rust, 0.85), 8, 'right'); mono(g, 'REPLICANT', mx + 44, my + 62, rgba(C.cyan, 0.85), 8);
      for (var t = 0; t < 4; t++) { var ty = h * (0.08 + R() * 0.3); g.fillStyle = grad(g, 0, ty, w, ty, [[0, rgba(C.cyan, 0)], [0.5, rgba(C.cyan, 0.35)], [1, rgba(C.cyan, 0)]]); g.fillRect(0, ty, w, 1); }
      rain(g, w, h, R, 90, 0.16); } }
  };
  var ORDER = ['origins', 'tokyo', 'tokyo2', 'tokyo3', 'film82', 'game97', 'br2019', 'blackout', 'br2029', 'lotus', 'dawn', 'br2039', 'nowhere', 'film49', 'br2099'];

  function label(a) { return 'Original poster art for ' + a.title.replace('\n', ' '); }
  function paint(cv) {
    var key = cv.getAttribute('data-art'), a = ART[key]; if (!a) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = 300, h = 400; cv.width = w * dpr; cv.height = h * dpr;
    var g = cv.getContext('2d'); g.scale(dpr, dpr); var R = seeded(key);
    g.fillStyle = C.night; g.fillRect(0, 0, w, h); g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); a.draw(g, w, h, R); grain(g, w, h, seeded(key + '~'), 0.05); g.restore();
    frame(g, w, h, a, ORDER.indexOf(key) + 1);
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', label(a)); cv.setAttribute('data-painted', '1');
  }
  // put a poster beside each work's banner
  Object.keys(ART).forEach(function (id) {
    var sec = document.getElementById(id); if (!sec) return; var b = sec.querySelector('.vol-banner'); if (!b || b.querySelector('canvas.cover')) return;
    var text = document.createElement('div'); text.className = 'bt';
    Array.prototype.slice.call(b.children).forEach(function (ch) { if (!ch.classList.contains('jp')) text.appendChild(ch); });
    var cv = document.createElement('canvas'); cv.className = 'cover'; cv.setAttribute('data-art', id);
    b.classList.add('has-cover'); b.appendChild(text); b.appendChild(cv);
  });
  // paint each poster only when it comes near the screen; until then it is a blank canvas of the right size
  var dpr = Math.min(window.devicePixelRatio || 1, 2), canvases = Array.prototype.slice.call(document.querySelectorAll('canvas[data-art]'));
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); paint(e.target); } });
  }, { rootMargin: '600px 0px' }) : null;
  canvases.forEach(function (cv) {
    cv.width = 300 * dpr; cv.height = 400 * dpr;
    var a = ART[cv.getAttribute('data-art')]; if (a) { cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', label(a)); }
    if (io) io.observe(cv); else paint(cv);
  });
  // repaint the ones already drawn once the web fonts arrive
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { canvases.forEach(function (cv) { if (cv.getAttribute('data-painted')) paint(cv); }); });
  window.BRArt = { paint: function (cv) { if (!cv.getAttribute('data-painted')) paint(cv); } };
})();
