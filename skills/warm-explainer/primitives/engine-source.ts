/**
 * Pure-function-of-time deterministic animation runtime embedded inside <WarmPage>.
 * Runs offline in WildCrane Preview iframes, standard browsers, and headless Chrome export.
 */

export const WARM_ENGINE_SCRIPT = String.raw`(function () {
  var cfgEl = document.getElementById("warm-scene-config");
  if (!cfgEl) return;
  var CFG = JSON.parse(cfgEl.textContent || "{}");
  var W = CFG.width || 1080;
  var H = CFG.height || 1350;
  var LOOP = typeof CFG.loop === "number" ? CFG.loop : 8;
  var STILL = typeof CFG.stillAt === "number" ? CFG.stillAt : LOOP * 0.5;
  var SANS = CFG.sansFont || "Inter, 'PingFang SC', 'Noto Sans SC', sans-serif";
  var SERIF = CFG.serifFont || "'Source Serif 4', 'Songti SC', 'Noto Serif SC', Georgia, serif";
  var INK = CFG.inkColor || "#1C1B19";
  var MUTED = CFG.mutedColor || "#77746D";

  window.__WARM_META = { width: W, height: H, loop: LOOP, stillAt: STILL };

  function rng(seed) {
    var s = seed | 0;
    return function () {
      s = (s + 0x6d2b79f5) | 0;
      var x = Math.imul(s ^ (s >>> 15), 1 | s);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function span(x, a, b) { return b <= a ? (x >= a ? 1 : 0) : ease(clamp((x - a) / (b - a))); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function rgba(hex, a) {
    if (!hex || hex[0] !== "#") return hex || "rgba(28,27,25," + a + ")";
    var n = parseInt(hex.slice(1), 16);
    return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  }
  function $(id) { return document.getElementById(id); }

  var tileSprites = new Map();
  function tileSprite(color, v) {
    var key = color + ":" + v;
    if (tileSprites.has(key)) return tileSprites.get(key);
    var s = 96;
    var c = document.createElement("canvas");
    c.width = c.height = s;
    var g = c.getContext("2d");
    var r = rng(v * 977 + parseInt((color || "#D3CCBD").slice(1), 16));
    var j = function () { return (r() - 0.5) * 3; };
    g.fillStyle = rgba(color, 0.78);
    g.beginPath();
    g.moveTo(3 + j(), 3 + j());
    g.lineTo(s - 3 + j(), 3 + j());
    g.lineTo(s - 3 + j(), s - 3 + j());
    g.lineTo(3 + j(), s - 3 + j());
    g.fill();
    for (var i = 0; i < 900; i++) {
      g.fillStyle = r() < 0.5 ? "rgba(255,255,255," + (r() * 0.16) + ")" : rgba(color, r() * 0.22);
      g.fillRect(3 + r() * (s - 6), 3 + r() * (s - 6), 1 + r() * 3, 1 + r() * 3);
    }
    g.strokeStyle = rgba(color, 0.55);
    g.lineWidth = 2;
    g.strokeRect(4, 4, s - 8, s - 8);
    tileSprites.set(key, c);
    return c;
  }

  var barSprites = new Map();
  function barSprite(color, v) {
    var key = color + ":" + v;
    if (barSprites.has(key)) return barSprites.get(key);
    var bw = 360, bh = 72;
    var c = document.createElement("canvas");
    c.width = bw;
    c.height = bh;
    var g = c.getContext("2d");
    var r = rng(v * 1319 + parseInt((color || "#D3CCBD").slice(1), 16));
    var j = function () { return (r() - 0.5) * 2.6; };
    g.fillStyle = rgba(color, 0.78);
    g.beginPath();
    g.moveTo(3 + j(), 3 + j());
    g.lineTo(bw - 3 + j(), 3 + j());
    g.lineTo(bw - 3 + j(), bh - 3 + j());
    g.lineTo(3 + j(), bh - 3 + j());
    g.closePath();
    g.fill();
    for (var i = 0; i < 1800; i++) {
      g.fillStyle = r() < 0.5 ? "rgba(255,255,255," + (r() * 0.15) + ")" : rgba(color, r() * 0.22);
      g.fillRect(3 + r() * (bw - 6), 3 + r() * (bh - 6), 1 + r() * 3.5, 1 + r() * 2.5);
    }
    g.strokeStyle = rgba(color, 0.55);
    g.lineWidth = 2;
    g.strokeRect(4, 4, bw - 8, bh - 8);
    barSprites.set(key, c);
    return c;
  }

  function drawTile(g, x, y, size, color, v, a) {
    if (a <= 0.002 || size <= 0.5) return;
    g.globalAlpha = a;
    g.drawImage(tileSprite(color, v % 6), x - size / 2, y - size / 2, size, size);
    g.globalAlpha = 1;
  }

  function drawWatercolorRect(g, x, y, w, h, color, v, a) {
    if (a <= 0.002 || w <= 1 || h <= 1) return;
    var spr = barSprite(color, v % 6);
    g.save();
    g.globalAlpha = a;
    g.beginPath();
    g.rect(x, y, w, h);
    g.clip();
    g.drawImage(spr, x, y, Math.max(w, 80), h);
    g.strokeStyle = rgba(color, 0.55);
    g.lineWidth = 2;
    g.strokeRect(x + 1, y + 1, Math.max(0, w - 2), Math.max(0, h - 2));
    g.restore();
  }

  function strokePolyline(g, pts, k, dy) {
    var n = Math.floor(clamp(k) * (pts.length - 1));
    if (n < 1) return;
    g.beginPath();
    g.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i <= n; i++) {
      g.lineTo(pts[i][0], pts[i][1] + (dy || 0) * (i / pts.length));
    }
    g.stroke();
  }

  function catmullRom(pts, seg) {
    var out = [];
    var steps = seg || 14;
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[Math.max(0, i - 1)];
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (var j = 0; j < steps; j++) {
        var u = j / steps, u2 = u * u, u3 = u2 * u;
        var fx = 0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3);
        var fy = 0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3);
        out.push([fx, fy]);
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }

  function drawInk(g, pts, k, w, color, seed) {
    var n = Math.floor(clamp(k) * (pts.length - 1));
    if (n < 2) return;
    var r = rng(seed || 7);
    var wob = pts.map(function () { return 0.8 + r() * 0.35; });
    var left = [], right = [];
    for (var i = 0; i <= n; i++) {
      var a = pts[Math.max(0, i - 1)];
      var b = pts[Math.min(pts.length - 1, i + 1)];
      var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
      var u = i / (pts.length - 1);
      var half = (w / 2) * wob[i] * Math.min(1, u / 0.05 + 0.25, (1 - u) / 0.08 + 0.3);
      left.push([pts[i][0] - (dy / len) * half, pts[i][1] + (dx / len) * half]);
      right.push([pts[i][0] + (dy / len) * half, pts[i][1] - (dx / len) * half]);
    }
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(left[0][0], left[0][1]);
    for (var i2 = 0; i2 < left.length; i2++) g.lineTo(left[i2][0], left[i2][1]);
    for (var i3 = right.length - 1; i3 >= 0; i3--) g.lineTo(right[i3][0], right[i3][1]);
    g.closePath();
    g.fill();
    g.beginPath();
    g.arc(pts[n][0], pts[n][1], (w / 2) * 0.9, 0, Math.PI * 2);
    g.fill();
  }

  function drawArrowhead(g, pts, size, color, a) {
    if (a <= 0 || !size || pts.length < 7) return;
    var tip = pts[pts.length - 1];
    var back = pts[pts.length - 6];
    var ang = Math.atan2(tip[1] - back[1], tip[0] - back[0]);
    function pt(d, off) { return [tip[0] - Math.cos(ang + off) * d, tip[1] - Math.sin(ang + off) * d]; }
    var l = pt(size, 0.42);
    var rr = pt(size * 0.92, -0.36);
    g.globalAlpha = a;
    g.strokeStyle = color;
    g.lineWidth = 6;
    g.lineJoin = "round";
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(l[0], l[1]);
    g.lineTo(tip[0], tip[1]);
    g.lineTo(rr[0], rr[1]);
    g.quadraticCurveTo(mix(l[0], rr[0], 0.5) + Math.cos(ang) * 8, mix(l[1], rr[1], 0.5) + Math.sin(ang) * 8, l[0], l[1]);
    g.stroke();
    g.globalAlpha = 1;
  }

  function place(id, x, y, a, sc) {
    var el = $(id);
    if (!el) return;
    el.style.transform = "translate(" + x + "px, " + y + "px) scale(" + (sc === undefined ? 1 : sc) + ")";
    el.style.opacity = String(a === undefined ? 1 : a);
  }

  var precomputed = (CFG.layers || []).map(function (layer) {
    if (layer.type === "markerInk") {
      return { def: layer, pts: catmullRom(layer.points, layer.segments || 14) };
    }
    if (layer.type === "dashedFan") {
      var r = rng(layer.seed || 7);
      var ox = layer.originX !== undefined ? layer.originX : -20;
      var oy = layer.originY !== undefined ? layer.originY : 470;
      var sy = layer.spreadY !== undefined ? layer.spreadY : 470;
      var spanX = layer.endX !== undefined ? layer.endX - ox : (layer.direction === "left" ? -(ox + 20) : W - ox + 20);
      var paths = [];
      (layer.bands || []).forEach(function (band) {
        for (var i = 0; i < band.count; i++) {
          var spread = mix(band.lo, band.hi, r()) * (r() < 0.5 ? -1 : 1);
          var bend = 1.6 + r() * 1.4;
          var wob = r() * 6;
          var pts = [];
          for (var k = 0; k <= 60; k++) {
            var u = k / 60;
            pts.push([ox + u * spanX, oy + spread * sy * Math.pow(u, bend) + Math.sin(u * 9 + wob) * 3 * u]);
          }
          paths.push({ color: band.color, pts: pts, delay: r() * 1.2, alpha: 0.3 + r() * 0.4, ph: r() * Math.PI * 2 });
        }
      });
      return { def: layer, paths: paths };
    }
    if (layer.type === "prunedFunnel") {
      var rf = rng(layer.seed || 42);
      var fx = layer.axisX || [90, 400, 700, 990];
      var fy = layer.centerY !== undefined ? layer.centerY : 860;
      var fsy = layer.spreadY !== undefined ? layer.spreadY : 520;
      var lastIdx = fx.length - 1;
      var fpaths = [];
      (layer.groups || []).forEach(function (grp) {
        for (var i = 0; i < grp.count; i++) {
          var y0 = fy + (rf() - 0.5) * fsy;
          var isFinal = grp.endStage === lastIdx;
          var xEnd = isFinal ? fx[lastIdx] : fx[grp.endStage] + (rf() - 0.3) * 90;
          var pts = [];
          for (var k = 0; k <= 50; k++) {
            var u = k / 50;
            var pull = isFinal ? Math.pow(u, 1.3) : u * 0.35;
            pts.push([mix(fx[0], xEnd, u), mix(y0, fy + (y0 - fy) * 0.15, pull) + Math.sin(u * 7 + i) * 4]);
          }
          fpaths.push({ pts: pts, end: grp.endStage, color: grp.color, alpha: 0.35 + rf() * 0.35, delay: rf() * 0.8 });
        }
      });
      return { def: layer, paths: fpaths };
    }
    if (layer.type === "tileMosaic") {
      var rm = rng(layer.seed || 5);
      var rows = layer.pattern || [];
      var cx = layer.cx !== undefined ? layer.cx : W / 2;
      var cy = layer.cy !== undefined ? layer.cy : 640;
      var cell = layer.cellSize || 56;
      var rowMid = (rows.length - 1) / 2;
      var bits = [];
      rows.forEach(function (row, ry) {
        var colMid = (row.length - 1) / 2;
        for (var rx = 0; rx < row.length; rx++) {
          if (row[rx] === "#") {
            bits.push({
              tx: cx + (rx - colMid) * cell,
              ty: cy + (ry - rowMid) * cell,
              sx: rm() * W,
              sy: rm() * H,
              d: rm() * 0.9,
              v: Math.floor(rm() * 6),
            });
          }
        }
      });
      return { def: layer, bits: bits };
    }
    return { def: layer };
  });

  var underCanvas = document.getElementById("warm-canvas-under");
  var overCanvas = document.getElementById("warm-canvas-over");
  var gUnder = underCanvas ? underCanvas.getContext("2d") : null;
  var gOver = overCanvas ? overCanvas.getContext("2d") : null;

  function drawLayer(item, g, x) {
    var d = item.def;
    if (d.type === "markerInk") {
      var outStart = d.fadeOutStart !== undefined ? d.fadeOutStart : Math.max((d.end || 1.4) + 0.5, LOOP - 0.8);
      var outEnd = d.fadeOutEnd !== undefined ? d.fadeOutEnd : LOOP;
      var out = LOOP > 0 ? 1 - span(x, outStart, outEnd) : 1;
      var k = LOOP > 0 ? span(x, d.start || 0, d.end || 1.4) : 1;
      g.globalAlpha = out;
      drawInk(g, item.pts, k, d.width || 5.5, d.color || "#D9775A", d.seed || 3);
      g.globalAlpha = 1;
      if (d.arrowSize) drawArrowhead(g, item.pts, d.arrowSize, d.color || "#D9775A", (k >= 1 ? 1 : 0) * out);
    } else if (d.type === "dashedFan") {
      var fOut = d.fadeOutStart !== undefined ? d.fadeOutStart : LOOP - 0.8;
      var fade = LOOP > 0 ? 1 - span(x, fOut, LOOP) : 1;
      var dur = d.enterDuration || 2.6;
      g.setLineDash(d.dash || [7, 6]);
      g.lineWidth = d.lineWidth || 1.6;
      g.lineDashOffset = -x * (d.driftSpeed || 14);
      for (var i = 0; i < item.paths.length; i++) {
        var l = item.paths[i];
        g.strokeStyle = rgba(l.color, l.alpha * fade);
        var dy = LOOP > 0 ? Math.sin((x / LOOP) * Math.PI * 2 + l.ph) * 10 : 0;
        strokePolyline(g, l.pts, LOOP > 0 ? span(x, l.delay, l.delay + dur) : 1, dy);
      }
      g.setLineDash([]);
    } else if (d.type === "tileGrid") {
      var items = d.items || [];
      var cols = d.cols || 4;
      var ox = d.originX !== undefined ? d.originX : 150;
      var oy = d.originY !== undefined ? d.originY : 430;
      var sx = d.stepX !== undefined ? d.stepX : 260;
      var sy = d.stepY !== undefined ? d.stepY : 175;
      var size = d.tileSize || 74;
      var neutral = d.neutralColor || "#D3CCBD";
      var fSize = d.fontSize || 21;
      var baseDy = d.labelOffsetY !== undefined ? d.labelOffsetY : Math.round(size * 0.73);
      var focusScale = d.focusScale || 2.05;
      var ghostScale = d.ghostScale || 0.72;
      var ghostAlpha = d.ghostAlpha !== undefined ? d.ghostAlpha : 0.35;
      var focusDy = d.focusLabelOffsetY !== undefined ? d.focusLabelOffsetY : Math.round((size * focusScale) / 2 + 18);
      var ghostDy = Math.round((size * ghostScale) / 2 + 13);
      var mode = d.mode || "appear";
      var outStartG = d.fadeOutStart !== undefined ? d.fadeOutStart : LOOP - 0.8;

      function pos(idx) { return [ox + (idx % cols) * sx, oy + Math.floor(idx / cols) * sy]; }
      function drawLabels(alphaFn, dyFn, boldFn) {
        g.textAlign = "center";
        g.textBaseline = "top";
        items.forEach(function (it, idx) {
          var a = alphaFn(idx);
          if (a <= 0.01) return;
          var p = pos(idx);
          var b = boldFn ? boldFn(idx) : false;
          g.font = (b ? "600 " : "400 ") + fSize + "px " + SANS;
          g.fillStyle = rgba(b ? INK : MUTED, a);
          g.fillText(it.label, p[0], p[1] + dyFn(idx));
        });
      }

      if (mode === "appear") {
        var outA = LOOP > 0 ? 1 - span(x, outStartG, LOOP) : 1;
        items.forEach(function (it, idx) {
          var k = LOOP > 0 ? span(x, 0.2 + idx * 0.12, 0.9 + idx * 0.12) : 1;
          var p = pos(idx);
          drawTile(g, p[0], p[1], size * mix(0.4, 1, k), neutral, idx, k * outA);
        });
        drawLabels(function (idx) { return (LOOP > 0 ? span(x, 0.5 + idx * 0.12, 1.2 + idx * 0.12) : 1) * outA; }, function () { return baseDy; });
      } else if (mode === "classify") {
        items.forEach(function (it, idx) {
          var k = LOOP > 0 ? span(x, 0.6 + idx * 0.14, 1.1 + idx * 0.14) * (1 - span(x, outStartG, LOOP)) : 1;
          var p = pos(idx);
          drawTile(g, p[0], p[1], size, neutral, idx, 1 - k);
          drawTile(g, p[0], p[1] - k * 4, size, it.color, idx, k);
        });
        drawLabels(function () { return 1; }, function () { return baseDy; });
      } else if (mode === "focus") {
        var kf = LOOP > 0 ? span(x, 0.8, 2.2) * (1 - span(x, outStartG, LOOP)) : 1;
        var pulse = LOOP > 0 ? 1 + 0.03 * Math.sin((x / LOOP) * Math.PI * 6) * kf : 1;
        items.forEach(function (it, idx) {
          var p = pos(idx);
          var isF = !!it.focus;
          var sz = size * (isF ? mix(1, focusScale, kf) * pulse : mix(1, ghostScale, kf));
          var al = isF ? 1 : mix(1, ghostAlpha, kf);
          drawTile(g, p[0], p[1], sz, it.color, idx, al);
        });
        drawLabels(
          function (idx) { return items[idx].focus ? 1 : mix(1, ghostAlpha * 0.85, kf); },
          function (idx) { return items[idx].focus ? mix(baseDy, focusDy, kf) : mix(baseDy, ghostDy, kf); },
          function (idx) { return !!items[idx].focus && kf > 0.5; }
        );
      }
    } else if (d.type === "watercolorBars") {
      var bars = d.items || [];
      var bx = d.x !== undefined ? d.x : 72;
      var by = d.y !== undefined ? d.y : 420;
      var maxW = d.maxWidth !== undefined ? d.maxWidth : 660;
      var barH = d.barHeight !== undefined ? d.barHeight : 54;
      var rowStep = d.rowStep !== undefined ? d.rowStep : 148;
      var maxVal = d.maxValue || Math.max.apply(null, bars.map(function (b) { return b.value || 1; }).concat([1]));
      var hasFocus = bars.some(function (b) { return !!b.focus; });
      var ghostA = d.ghostAlpha !== undefined ? d.ghostAlpha : 0.42;
      var outB = LOOP > 0 ? 1 - span(x, d.fadeOutStart !== undefined ? d.fadeOutStart : LOOP - 0.8, LOOP) : 1;
      var kfB = hasFocus ? (LOOP > 0 ? span(x, 1.8, 2.8) * outB : 1) : 0;

      // Subtle vertical baseline axis
      g.strokeStyle = rgba(INK, 0.12 * outB);
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(bx, by - 18);
      g.lineTo(bx, by + (bars.length - 1) * rowStep + barH + 22);
      g.stroke();

      bars.forEach(function (bar, idx) {
        var rowY = by + idx * rowStep;
        var kGrow = LOOP > 0 ? span(x, 0.35 + idx * 0.25, 1.35 + idx * 0.25) : 1;
        var isF = !!bar.focus;
        var alpha = hasFocus ? (isF ? 1 : mix(1, ghostA, kfB)) * outB : outB;
        var w = Math.max(8, (clamp((bar.value || 0) / maxVal) * maxW) * kGrow);

        // Label above bar
        g.textAlign = "left";
        g.textBaseline = "bottom";
        g.font = (isF ? "600 " : "400 ") + (d.labelSize || 24) + "px " + SANS;
        g.fillStyle = rgba(isF || !hasFocus ? INK : MUTED, alpha);
        g.fillText(bar.label, bx + 4, rowY - 12);

        if (bar.note) {
          g.textAlign = "right";
          g.font = "400 20px " + SANS;
          g.fillStyle = rgba(MUTED, alpha * 0.9);
          g.fillText(bar.note, bx + maxW + 170, rowY - 12);
        }

        // Watercolor wash bar
        drawWatercolorRect(g, bx + 2, rowY, w, barH, bar.color || "#D3CCBD", idx + 2, alpha);

        // Value text beside bar end
        if (bar.valueLabel) {
          var vIn = LOOP > 0 ? span(x, 0.9 + idx * 0.25, 1.45 + idx * 0.25) : 1;
          g.textAlign = "left";
          g.textBaseline = "middle";
          g.font = (isF ? "600 " : "400 ") + (isF ? 32 : 26) + "px " + (isF ? SERIF : SANS);
          g.fillStyle = rgba(isF || !hasFocus ? INK : MUTED, alpha * vIn);
          g.fillText(bar.valueLabel, bx + w + 22, rowY + barH / 2 + 1);
        }
      });
    } else if (d.type === "prunedFunnel") {
      var fx = d.axisX || [90, 400, 700, 990];
      var topY = d.topY !== undefined ? d.topY : 560;
      var botY = d.bottomY !== undefined ? d.bottomY : 1170;
      var phases = d.phases || [];
      var outF = LOOP > 0 ? 1 - span(x, d.fadeOutStart !== undefined ? d.fadeOutStart : LOOP - 0.8, LOOP) : 1;
      var activePhase = -1;
      for (var pi = 0; pi < phases.length; pi++) {
        if (x >= phases[pi].start && x < phases[pi].end) { activePhase = pi; break; }
      }
      g.setLineDash([6, 5]);
      g.lineWidth = 1.5;
      var lastStage = fx.length - 1;
      for (var fi = 0; fi < item.paths.length; fi++) {
        var pl = item.paths[fi];
        var focus = activePhase < 0 || pl.end === activePhase + 1 ? 1 : 0.18;
        var kp = LOOP > 0 ? span(x, pl.delay, pl.delay + 1.6) : 1;
        g.strokeStyle = rgba(pl.color, pl.alpha * focus * outF);
        strokePolyline(g, pl.pts, kp, 0);
        if (kp >= 1 && pl.end < lastStage) {
          var ep = pl.pts[pl.pts.length - 1];
          g.fillStyle = rgba(pl.color, Math.min(1, pl.alpha * 1.6) * focus * outF);
          g.beginPath();
          g.arc(ep[0], ep[1], 3.5, 0, Math.PI * 2);
          g.fill();
        }
      }
      g.setLineDash([]);
      g.textAlign = "center";
      g.textBaseline = "top";
      fx.forEach(function (ax, idx) {
        g.strokeStyle = rgba(INK, 0.12 * outF);
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(ax, topY);
        g.lineTo(ax, botY);
        g.stroke();
        g.font = "400 20px " + SANS;
        g.fillStyle = rgba(MUTED, outF);
        if (d.axisLabels && d.axisLabels[idx]) g.fillText(d.axisLabels[idx], ax, botY + 16);
        g.font = "600 22px " + SANS;
        var cIn = LOOP > 0 ? span(x, 0.6 + idx * 0.4, 1.0 + idx * 0.4) : 1;
        g.fillStyle = rgba(INK, (activePhase < 0 || idx === activePhase + 1 ? 1 : 0.4) * outF * cIn);
        if (d.counts && d.counts[idx]) g.fillText(d.counts[idx], ax, topY - 36);
      });
      var card = $(d.calloutId || "warm-callout");
      if (card) {
        var ca = 0;
        if (activePhase >= 0) {
          var ph = phases[activePhase];
          ca = span(x, ph.start, ph.start + 0.4) * (1 - span(x, ph.end - 0.4, ph.end));
          var headEl = $((d.calloutId || "warm-callout") + "-head");
          var bodyEl = $((d.calloutId || "warm-callout") + "-body");
          if (headEl) headEl.textContent = ph.head;
          if (bodyEl) bodyEl.textContent = ph.body;
        }
        card.style.opacity = String(ca);
        card.style.transform = "translateY(" + ((1 - ca) * 12) + "px)";
      }
    } else if (d.type === "tileMosaic") {
      var enterStart = d.enterStart !== undefined ? d.enterStart : 0.3;
      var exitStart = d.exitStart !== undefined ? d.exitStart : Math.max(enterStart + 3.0, LOOP - 1.6);
      var tSize = d.tileSize || 46;
      var col = d.color || "#8DAF6E";
      for (var mi = 0; mi < item.bits.length; mi++) {
        var b = item.bits[mi];
        var km = LOOP > 0 ? span(x, enterStart + b.d, enterStart + 1.6 + b.d) : 1;
        var om = LOOP > 0 ? span(x, exitStart + b.d * 0.4, Math.min(LOOP, exitStart + 1.2 + b.d * 0.4)) : 0;
        var bx2 = mix(mix(b.sx, b.tx, km), b.sx, om);
        var by2 = mix(mix(b.sy, b.ty, km), b.sy, om);
        drawTile(g, bx2, by2, tSize, col, b.v, km * (1 - om));
      }
    }
  }

  function updateDom(x) {
    var u = LOOP > 0 ? (x / LOOP) * Math.PI * 2 : 0;

    (CFG.floatMarks || []).forEach(function (fm, i) {
      var outStart = fm.fadeOutStart !== undefined ? fm.fadeOutStart : LOOP - 0.7;
      var out = LOOP > 0 ? 1 - span(x, outStart, LOOP) : 1;
      var inA = LOOP > 0 ? span(x, fm.enterStart !== undefined ? fm.enterStart : 0.25 + i * 0.3, fm.enterEnd !== undefined ? fm.enterEnd : 0.9 + i * 0.3) * out : 1;
      var dx = fm.driftX !== undefined ? fm.driftX : 12;
      var dy = fm.driftY !== undefined ? fm.driftY : 6;
      var ox = LOOP > 0 ? Math.sin(u + i * 2.1) * dx : 0;
      var oy = LOOP > 0 ? Math.sin(u * 2 + i) * dy + (1 - inA) * 14 : 0;
      place(fm.id, (fm.x || 0) + ox, (fm.y || 0) + oy, inA, 1);
    });

    (CFG.typeText || []).forEach(function (tt) {
      var root = $(tt.containerId);
      if (!root) return;
      var chars = root.querySelectorAll("span[data-warm-ch]");
      var outStart = tt.fadeOutStart !== undefined ? tt.fadeOutStart : LOOP - 0.8;
      var out = LOOP > 0 ? 1 - span(x, outStart, LOOP) : 1;
      var start = tt.start !== undefined ? tt.start : 0.3;
      var end = tt.end !== undefined ? tt.end : 2.6;
      var typed = LOOP > 0 ? Math.floor(clamp((x - start) / Math.max(0.05, end - start)) * chars.length) : chars.length;
      for (var i = 0; i < chars.length; i++) {
        chars[i].style.opacity = String(i < typed ? out : 0);
      }
    });

    (CFG.revealCards || []).forEach(function (rc) {
      var outStart = rc.fadeOutStart !== undefined ? rc.fadeOutStart : LOOP - 0.8;
      var out = LOOP > 0 ? 1 - span(x, outStart, LOOP) : 1;
      var a = LOOP > 0 ? span(x, rc.start, rc.end) * out : 1;
      place(rc.id, 0, (1 - a) * 18, a, mix(0.94, 1, a));
    });
  }

  window.seek = function (sec) {
    var x = LOOP > 0 ? ((sec % LOOP) + LOOP) % LOOP : 0;
    if (gUnder) gUnder.clearRect(0, 0, W, H);
    if (gOver) gOver.clearRect(0, 0, W, H);
    for (var i = 0; i < precomputed.length; i++) {
      var item = precomputed[i];
      var g = item.def.layer === "over" ? gOver : gUnder;
      if (g) drawLayer(item, g, x);
    }
    updateDom(x);
  };

  var params = new URLSearchParams(location.search);
  var frozen = params.get("t");
  var stillMode = params.has("still");
  var t0 = performance.now();

  function tick(now) {
    if (frozen !== null) {
      window.seek(Number(frozen));
      return;
    }
    if (stillMode || LOOP <= 0) {
      window.seek(STILL);
      return;
    }
    window.seek(STILL + (now - t0) / 1000);
    requestAnimationFrame(tick);
  }

  function start() {
    window.seek(frozen !== null ? Number(frozen) : STILL);
    window.__WARM_READY = true;
    if (frozen === null && !stillMode && LOOP > 0) {
      t0 = performance.now();
      requestAnimationFrame(tick);
    }
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(start);
  } else {
    start();
  }
})();`;
