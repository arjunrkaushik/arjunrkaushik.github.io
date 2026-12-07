// Animated {7,3} tiling of the Poincaré disk for the home page hero.
(function () {
  var canvas = document.getElementById('hero-disk');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var P = 7, Q = 3, MAX_TILES = 900, EDGE = 0.985;

  // ---- complex helpers (as [x, y]) ----
  function abs2(z) { return z[0] * z[0] + z[1] * z[1]; }

  // Geodesic through a, b: circle orthogonal to the unit circle. Returns [cx, cy, R] or null for a diameter.
  function geo(a, b) {
    var det = a[0] * b[1] - a[1] * b[0];
    if (Math.abs(det) < 1e-9) return null;
    var ra = (1 + abs2(a)) / 2, rb = (1 + abs2(b)) / 2;
    var cx = (ra * b[1] - rb * a[1]) / det;
    var cy = (a[0] * rb - b[0] * ra) / det;
    return [cx, cy, Math.sqrt(cx * cx + cy * cy - 1)];
  }
  function reflect(z, a, b) {
    var g = geo(a, b);
    if (!g) { // reflect across the line through the origin and a
      var ux = a[0], uy = a[1], n = Math.hypot(ux, uy) || 1; ux /= n; uy /= n;
      var d = z[0] * ux + z[1] * uy;
      return [2 * d * ux - z[0], 2 * d * uy - z[1]];
    }
    var dx = z[0] - g[0], dy = z[1] - g[1], k = (g[2] * g[2]) / (dx * dx + dy * dy);
    return [g[0] + dx * k, g[1] + dy * k];
  }

  // ---- build the tiling once ----
  var r0 = Math.sqrt(Math.cos(Math.PI / P + Math.PI / Q) / Math.cos(Math.PI / P - Math.PI / Q));
  var first = [];
  for (var i = 0; i < P; i++) {
    var t = (2 * Math.PI * i) / P + Math.PI / 2;
    first.push([r0 * Math.cos(t), r0 * Math.sin(t)]);
  }
  function key(poly) {
    var x = 0, y = 0;
    for (var i = 0; i < poly.length; i++) { x += poly[i][0]; y += poly[i][1]; }
    return Math.round((x / poly.length) * 2e4) + ',' + Math.round((y / poly.length) * 2e4);
  }
  var tiles = [{ v: first, depth: 0 }], seen = {}, queue = [tiles[0]];
  seen[key(first)] = true;
  while (queue.length && tiles.length < MAX_TILES) {
    var cur = queue.shift();
    for (var e = 0; e < P && tiles.length < MAX_TILES; e++) {
      var a = cur.v[e], b = cur.v[(e + 1) % P];
      var nv = cur.v.map(function (z) { return reflect(z, a, b); });
      var k = key(nv);
      if (seen[k]) continue;
      seen[k] = true;
      var far = 0;
      for (var j = 0; j < P; j++) far = Math.max(far, abs2(nv[j]));
      if (far > EDGE * EDGE) continue;
      var tile = { v: nv, depth: cur.depth + 1 };
      tiles.push(tile);
      queue.push(tile);
    }
  }
  tiles.forEach(function (tl) {
    var x = 0, y = 0;
    tl.v.forEach(function (z) { x += z[0]; y += z[1]; });
    var ang = Math.atan2(y, x);
    // blue (hue ~212) to violet (hue ~270), varying around the disk and by ring
    tl.hue = 212 + 58 * (0.5 + 0.5 * Math.sin(ang * 2 + tl.depth * 0.6));
    tl.shade = tl.depth % 2;
  });

  // ---- drawing ----
  var size = 0, dpr = 1, w = [0.18, 0], wTarget = [0, 0], mouse = [0, 0], theta = 0, last = 0;
  function resize() {
    var rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    size = rect.width;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
  }
  // z -> e^{i theta} (z - w) / (1 - conj(w) z)
  function mob(z) {
    var nx = z[0] - w[0], ny = z[1] - w[1];
    var dx = 1 - (w[0] * z[0] + w[1] * z[1]), dy = -(w[0] * z[1] - w[1] * z[0]);
    var d = dx * dx + dy * dy;
    var rx = (nx * dx + ny * dy) / d, ry = (ny * dx - nx * dy) / d;
    var c = Math.cos(theta), s = Math.sin(theta);
    return [rx * c - ry * s, rx * s + ry * c];
  }
  function draw() {
    var dark = document.body.classList.contains('dark');
    var R = (size / 2) * 0.96, cx = size / 2, cy = size / 2;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    // disk base
    var g = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
    g.addColorStop(0, dark ? 'rgba(40,70,140,0.55)' : 'rgba(255,255,255,0.75)');
    g.addColorStop(1, dark ? 'rgba(70,40,150,0.55)' : 'rgba(200,190,255,0.55)');
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fillStyle = g; ctx.fill();

    ctx.lineWidth = 1;
    ctx.strokeStyle = dark ? 'rgba(12,16,32,0.85)' : 'rgba(255,255,255,0.9)';
    for (var i = 0; i < tiles.length; i++) {
      var tl = tiles[i], pts = [], far = 0;
      for (var j = 0; j < P; j++) { var p = mob(tl.v[j]); pts.push(p); far = Math.max(far, abs2(p)); }
      if (far > 0.9985) continue;
      ctx.beginPath();
      for (j = 0; j < P; j++) {
        var a = pts[j], b = pts[(j + 1) % P];
        if (j === 0) ctx.moveTo(cx + a[0] * R, cy + a[1] * R);
        var gg = geo(a, b);
        if (!gg || gg[2] > 60) { ctx.lineTo(cx + b[0] * R, cy + b[1] * R); continue; }
        var a1 = Math.atan2(a[1] - gg[1], a[0] - gg[0]);
        var a2 = Math.atan2(b[1] - gg[1], b[0] - gg[0]);
        var diff = a2 - a1;
        while (diff > Math.PI) diff -= 2 * Math.PI;
        while (diff < -Math.PI) diff += 2 * Math.PI;
        ctx.arc(cx + gg[0] * R, cy + gg[1] * R, gg[2] * R, a1, a2, diff < 0);
      }
      ctx.closePath();
      var light = dark ? (tl.shade ? 52 : 40) : (tl.shade ? 58 : 66);
      var alpha = dark ? (tl.shade ? 0.85 : 0.6) : (tl.shade ? 0.8 : 0.5);
      ctx.fillStyle = 'hsla(' + tl.hue.toFixed(1) + ',78%,' + light + '%,' + alpha + ')';
      ctx.fill();
      ctx.stroke();
    }
    // rim
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI);
    ctx.lineWidth = 2;
    ctx.strokeStyle = dark ? 'rgba(150,170,255,0.55)' : 'rgba(0,91,187,0.45)';
    ctx.stroke();
  }

  var running = false, visible = true, raf = 0, start = performance.now();
  function frame(now) {
    raf = 0;
    if (!running) return;
    if (now - last >= 33) { // ~30 fps is plenty for a slow drift
      last = now;
      var t = (now - start) / 1000;
      theta = t * 0.04;
      // slow Möbius drift in a small loop, nudged by the mouse
      wTarget[0] = 0.18 * Math.cos(t * 0.11) + mouse[0] * 0.22;
      wTarget[1] = 0.12 * Math.sin(t * 0.13) + mouse[1] * 0.22;
      w[0] += (wTarget[0] - w[0]) * 0.06;
      w[1] += (wTarget[1] - w[1]) * 0.06;
      draw();
    }
    raf = requestAnimationFrame(frame);
  }
  function update() {
    var should = !reduce.matches && visible && !document.hidden;
    if (should && !running) { running = true; if (!raf) raf = requestAnimationFrame(frame); }
    if (!should) { running = false; draw(); }
  }

  resize(); draw();
  window.addEventListener('resize', function () { resize(); draw(); });
  new MutationObserver(function () { if (!running) draw(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', update);
  if (reduce.addEventListener) reduce.addEventListener('change', update);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; update(); }).observe(canvas);
  }
  var hero = document.getElementById('hero') || canvas;
  hero.addEventListener('pointermove', function (ev) {
    if (reduce.matches) return;
    var r = canvas.getBoundingClientRect();
    var mx = (ev.clientX - (r.left + r.width / 2)) / (r.width / 2);
    var my = (ev.clientY - (r.top + r.height / 2)) / (r.height / 2);
    mouse = [Math.max(-1, Math.min(1, mx)), Math.max(-1, Math.min(1, my))];
  });
  hero.addEventListener('pointerleave', function () { mouse = [0, 0]; });
  update();
})();
