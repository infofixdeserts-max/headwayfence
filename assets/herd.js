/* The living map: one ranch day on a real farm photo. The herd is seen from above in its real coat colours.
   It grazes today's strip, walks to the pond, rests by the hedge, and at 4 pm the virtual line opens onto fresh grass.
   Every position is worked out once from a fixed seed, so the animals, the counts and the heat map always agree.
   Runs only while it is on screen. With reduced motion it stands still and the slider still works. */
(function () {
  var RANCH = {"x":400,"y":450,"w":1000,"h":770,"today":[[460.7,809.1],[479.9,871.5],[472.0,868.0],[508.0,884.0],[522.0,930.0],[528.0,990.0],[574.0,1072.0],[659.7,1163.0],[764.0,1172.4],[804.0,1171.4],[852.2,1180.2],[866.0,1121.4],[865.8,1079.4],[878.0,1066.2],[893.6,1020.4],[959.8,889.9],[970.7,877.7],[973.5,859.8],[989.9,836.3]],"next":[[452.8,492.7],[448.0,535.4],[448.0,640.2],[454.0,680.0],[453.6,752.2],[458.0,800.3],[460.7,809.1],[989.9,836.3],[1010.8,806.5],[1022.8,796.5],[1043.1,728.5],[1071.3,668.8],[1085.6,655.8],[1103.0,583.2],[1102.7,562.3],[1085.8,552.2],[1061.1,551.6],[1054.2,544.2],[1014.6,534.7],[909.5,521.1],[892.4,524.0],[836.2,514.8],[811.7,523.6],[748.1,512.4],[530.8,500.8],[474.9,486.8]],"whole":[[452.8,492.7],[448.0,535.4],[448.0,640.2],[454.0,680.0],[453.6,752.2],[458.0,800.3],[479.9,871.5],[472.0,868.0],[508.0,884.0],[522.0,930.0],[528.0,990.0],[574.0,1072.0],[659.7,1163.0],[764.0,1172.4],[804.0,1171.4],[852.2,1180.2],[866.0,1121.4],[865.8,1079.4],[878.0,1066.2],[893.6,1020.4],[959.8,889.9],[970.7,877.7],[973.5,859.8],[1010.8,806.5],[1022.8,796.5],[1043.1,728.5],[1071.3,668.8],[1085.6,655.8],[1103.0,583.2],[1102.7,562.3],[1085.8,552.2],[1061.1,551.6],[1054.2,544.2],[1014.6,534.7],[909.5,521.1],[892.4,524.0],[836.2,514.8],[811.7,523.6],[748.1,512.4],[530.8,500.8],[474.9,486.8]],"shade":[[989.9,836.3],[973.5,859.8],[970.7,877.7],[959.8,889.9],[893.6,1020.4],[878.0,1066.2],[865.8,1079.4],[866.0,1121.4],[859.1,1150.8000000000002]],"shore":[[508,884],[522,930],[528,990],[574,1072]],"alone":[705,1138],"core":{"today":[745,980],"next":[745,680]}}, AT = {"size":96,"poses":["stand","walk","graze","lie","cud"],"rows":{"cattle":{"black":0,"red":1,"baldy":2,"hereford":3,"cream":4,"holstein":5,"jersey":6,"roan":7},"sheep":{"white":8,"blackface":9,"brown":10},"goats":{"boer":11,"brown":12,"black":13,"pied":14},"pigs":{"pink":15,"duroc":16,"belt":17,"spot":18}},"w":480,"h":1824,"src":"/img/herd-atlas.webp?v=ea4378d4"}, NS = "http://www.w3.org/2000/svg";
  var T0 = 6, T1 = 20, STEP = 1 / 15, N = Math.round((T1 - T0) / STEP) + 1, OPEN = 16, VW = RANCH.w, VH = RANCH.h; // hours, 4 minute steps
  var LATE = "Fence tag: not tested on ";
  var KINDS = {
    cattle: { art: "cattle", n: 22, young: 6, size: 50, one: "Cow", kid: "Calf", id: 214, still: true, coats: ["black", "black", "red", "black", "baldy", "black", "hereford", "black", "baldy", "red", "cream"], line: "Fence tag: in testing, for beef and dairy." },
    dairy: { art: "cattle", n: 22, young: 0, size: 50, one: "Cow", kid: "Calf", id: 88, still: true, coats: ["holstein", "holstein", "jersey", "holstein", "holstein"], line: "Fence tag: in testing, for beef and dairy." },
    sheep: { art: "sheep", n: 30, young: 10, size: 40, one: "Ewe", kid: "Lamb", id: 58, coats: ["white", "blackface", "white", "white", "blackface"], line: LATE + "sheep yet. This shows how a flock will look." },
    goats: { art: "goats", n: 27, young: 8, size: 40, one: "Doe", kid: "Kid", id: 31, coats: ["boer", "boer", "brown", "pied", "boer", "black"], line: LATE + "goats yet. This shows how a herd will look." },
    pigs: { art: "pigs", n: 20, young: 6, size: 44, one: "Sow", kid: "Pig", id: 12, coats: ["pink", "duroc", "belt", "pink", "spot"], line: LATE + "pigs yet. This shows how a herd will look." }
  };
  var COAT = { black: "black", red: "red", baldy: "black with a white face", hereford: "Hereford", cream: "Charolais", holstein: "Holstein", jersey: "Jersey", roan: "roan", white: "white", blackface: "black face", brown: "brown", boer: "Boer", pied: "pied", pink: "pink", duroc: "Duroc", belt: "Hampshire", spot: "spotted" };
  var WORDS = { graze: "Grazing", walk: "Walking", lie: "Resting", cud: "Chewing cud" }, COL = { stand: 0, walk: 1, graze: 2, lie: 3, cud: 4 };
  function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function clock(h) { var m = Math.round(h * 60 / 4) * 4, H = Math.floor(m / 60), M = m % 60; return ((H + 11) % 12 + 1) + ":" + (M < 10 ? "0" : "") + M + (H < 12 ? " am" : " pm"); }
  function compass(d) { return ["north", "north east", "east", "south east", "south", "south west", "west", "north west"][Math.round(d / 45) % 8]; }
  function inside(P, x, y) { for (var c = false, i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > y !== P[j][1] > y && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
  function edge(P, x, y) { for (var m = 1e9, i = 0, j = P.length - 1; i < P.length; j = i++) { var a = P[j], b = P[i], dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); m = Math.min(m, Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t)); } return m; }
  function keep(P, core, x, y, gap) { for (var i = 0; i < 60 && (!inside(P, x, y) || edge(P, x, y) < gap); i++) { x += (core[0] - x) * .06; y += (core[1] - y) * .06; } return [x, y]; }

  // ---- the day
  function makeDay(kind) {
    var K = KINDS[kind], R = rng(kind.length * 977 + 5), n = K.n, S = K.size / 50, herd = [], pig = kind === "pigs", gap = 13 * S + 5;
    // from this hour: where the group is centred and what it does
    var plan = [[6, "today", 742, 1060, "graze"], [7.3, "today", 790, 985, "graze"], [8.5, "today", 720, 925, "graze"], [9.6, "today", 0, 0, "water"], [10.9, "today", 0, 0, "rest"],
      [14.2, "today", 0, 0, "water"], [15.1, "today", 760, 930, "graze"], [OPEN + .06, "next", 742, 715, "graze"], [17.4, "next", 690, 640, "graze"], [18.6, "next", 770, 665, "graze"], [19.5, "next", 770, 665, "rest2"]];
    var core = { today: RANCH.core.today, next: RANCH.core.next }, spots = [], i, k;
    function along(L, f) { for (var t = 0, i = 1; i < L.length; i++) t += Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); var d = f * t; for (i = 1; i < L.length; i++) { var s = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); if (d <= s || i === L.length - 1) { var u = s ? Math.min(1, d / s) : 0; return [L[i - 1][0] + (L[i][0] - L[i - 1][0]) * u, L[i - 1][1] + (L[i][1] - L[i - 1][1]) * u]; } d -= s; } }
    plan.forEach(function (p, k) {
      var P = RANCH[p[1]], c = core[p[1]], out = [], per, rows, q, a;
      for (i = 0; i < n; i++) {
        q = (i * 7 + k * 5) % n;
        if (p[4] === "water") { per = Math.floor(7 / S); a = along(RANCH.shore, ((q % per) + .5) / per); out.push([a[0] + (24 + Math.floor(q / per) * 50) * S + 4, a[1] + (Math.floor(q / per) % 2 ? 9 : 0)]); }
        else if (p[4] === "rest") { per = Math.floor(8 / S); a = along(RANCH.shade, ((q % per) + .5 + (Math.floor(q / per) % 2) * .4) / (per + .4)); out.push([a[0] - (30 + Math.floor(q / per) * 46) * S, a[1] + R() * 12 - 6]); }
        else { var rr = 27 * S * Math.sqrt(q + .6), th = q * 2.39996 + k; out.push([p[2] + Math.cos(th) * rr * 1.22 + R() * 10 - 5, p[3] + Math.sin(th) * rr * .86 + R() * 10 - 5]); }
      }
      // nobody on top of anybody, nobody over the line
      for (var it = 0; it < 40; it++) {
        for (i = 0; i < n; i++) for (var j = i + 1; j < n; j++) { var dx = out[j][0] - out[i][0], dy = out[j][1] - out[i][1], d = Math.hypot(dx, dy) || 1, min = (p[4] === "water" ? 30 : 40) * S; if (d < min) { var m = (min - d) / 2 / d; out[i][0] -= dx * m; out[i][1] -= dy * m; out[j][0] += dx * m; out[j][1] += dy * m; } }
        for (i = 0; i < n; i++) out[i] = keep(P, c, out[i][0], out[i][1], gap);
      }
      spots.push(out);
    });
    for (i = 0; i < n; i++) {
      var young = i >= n - K.young, mum = i - (n - K.young), lag = R(), keys = [], cud = !pig && R() < .62, turn = R() * 360, still = K.still && i === 3;
      plan.forEach(function (p, k) {
        var at = spots[k][i], P = RANCH[p[1]], w = p[4];
        if (young) { var m = spots[k][mum]; at = keep(P, core[p[1]], m[0] + (mum % 2 ? 25 : -25) * S, m[1] + 13 * S, gap - 4); }
        var t = p[0] + (young ? herd[mum].lag : lag) * (w === "graze" ? .3 : .55);
        keys.push([t, at[0], at[1], w, p[1]]);
        if (w === "graze") for (var g = 1; g < 3; g++) { var b = keep(P, core[p[1]], at[0] + (R() - .4) * 16, at[1] + (R() - .6) * 14, gap - 4); keys.push([t + g * .36, b[0], b[1], w, p[1]]); }
      });
      if (still) { keys = keys.filter(function (q) { return q[0] < 9; }); keys.push([10.4, RANCH.alone[0], RANCH.alone[1], "alone", "today"], [24, RANCH.alone[0], RANCH.alone[1], "alone", "today"]); }
      keys.sort(function (a, b) { return a[0] - b[0]; });
      var tr = [], h = turn, kk = 0;
      for (var s = 0; s < N; s++) {
        var t = T0 + s * STEP;
        while (kk < keys.length - 2 && t >= keys[kk + 1][0]) kk++;
        var a = keys[kk], b = keys[kk + 1] || a, dx = b[1] - a[1], dy = b[2] - a[2], d = Math.hypot(dx, dy);
        // one unit is 0.65 m: a walk to water, shade or new grass is 1.4 km an hour with stops, grazing drifts
        var trek = b[3] !== a[3] || b[4] !== a[4], need = d / (trek ? 2100 : 110), go = b[4] !== a[4] ? Math.max(b[0] - need, OPEN) : b[0] - need;
        var u = need ? clamp((t - go) / need, 0, 1) : 1; if (t < a[0]) u = 0;
        var moving = u > 0 && u < 1 && d > 1, act, to = h;
        if (moving && (trek || d > 6)) to = Math.atan2(dx, -dy) * 180 / Math.PI;
        else if (a[3] === "water") to = 272 + (i % 5 - 2) * 9;
        else if (a[3] === "rest" || a[3] === "rest2" || a[3] === "alone") to = turn;
        else to = turn * .22 + 20 + Math.sin(t * 1.1 + i) * 26;
        h = moving && trek ? to : h + ((to - h + 540) % 360 - 180) * .3; h = (h + 360) % 360;
        if (moving && trek) act = "walk";
        else if (a[3] === "alone") act = "lie";
        else if (a[3] === "rest" || a[3] === "rest2") act = cud ? "cud" : (i * 13 + Math.floor(t * 1.5)) % 9 < 7 ? "lie" : "stand";
        else if (a[3] === "water") act = "stand";
        else act = "graze";
        tr.push([a[1] + dx * u, a[2] + dy * u, h, act]);
      }
      herd.push({ i: i, lag: lag, young: young, alone: still, coat: young && R() < .7 ? herd[mum].coat : K.coats[(i * 7 + (i / K.coats.length | 0)) % K.coats.length], name: (young ? K.kid : K.one) + " " + (i === 3 ? K.id : K.id + 7 + i * 6), tr: tr });
    }
    return herd;
  }

  // ---- heat: time spent, added up over the day on a coarse grid and drawn smooth
  function heat(herd, cv) {
    var C = 8, W = Math.ceil(VW / C), H = Math.ceil(VH / C), g = new Float32Array(W * H), max = 0, i, x, y;
    herd.forEach(function (a) { a.tr.forEach(function (p) { var cx = (p[0] - RANCH.x) / C - .5, cy = (p[1] - RANCH.y) / C - .5; for (y = Math.max(0, cy - 5 | 0); y < Math.min(H, cy + 6); y++) for (x = Math.max(0, cx - 5 | 0); x < Math.min(W, cx + 6); x++) g[y * W + x] += Math.exp(-((x - cx) * (x - cx) + (y - cy) * (y - cy)) / 5); }); });
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) { var X = RANCH.x + (x + .5) * C, Y = RANCH.y + (y + .5) * C; if (!inside(RANCH.whole, X, Y)) g[y * W + x] = 0; max = Math.max(max, g[y * W + x]); }
    var stops = [[38, 78, 190], [32, 150, 200], [70, 190, 110], [250, 214, 60], [244, 130, 40], [208, 40, 32]];
    cv.width = W; cv.height = H;
    var c = cv.getContext("2d"), im = c.createImageData(W, H);
    for (i = 0; i < g.length; i++) { var v = Math.pow(g[i] / max, .55), k = Math.min(4.999, v * 5), a = Math.floor(k), f = k - a; for (x = 0; x < 3; x++) im.data[i * 4 + x] = stops[a][x] + (stops[a + 1][x] - stops[a][x]) * f; im.data[i * 4 + 3] = v < .1 ? 0 : Math.min(205, (v - .1) * 900); }
    c.putImageData(im, 0, 0);
  }

  function pic(kind, coat, pose, w) { // the same picture for the list beside the map
    var r = AT.rows[KINDS[kind].art][coat], k = w / AT.size;
    return '<span class="hm-pic" style="width:' + w + "px;height:" + w + "px;background:url(" + AT.src + ") " + -COL[pose] * w + "px " + -r * w + "px/" + (AT.w * k) + "px " + (AT.h * k) + 'px"></span>';
  }

  document.querySelectorAll(".herdmap").forEach(function (box) {
    var svg = box.querySelector(".hm-svg"), cv = box.querySelector("canvas"), q = function (s) { return box.querySelector(s); };
    var layer = el("g", {}, svg), kind = "", herd = [], t = 8.9, on = false, seen = false, raf = 0, last = 0, pick = null, only = "", days = {}, big = 1;
    var play = q(".hm-play"), range = q(".hm-range"), time = q(".hm-time"), rows = q(".hm-rows"), card = q(".hm-card"), hot = q(".hm-heat"), note = q(".hm-kind-note"), say = q(".hm-say");
    var la = q(".hm-la"), lb = q(".hm-lb");
    range.min = 0; range.max = N - 1; range.step = 1;

    function setKind(k) {
      kind = k; big = q(".hm-map").clientWidth < 500 ? 1.24 : 1;
      box.querySelectorAll(".hm-kinds button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.k === k)); });
      herd = days[k] = days[k] || makeDay(k);
      heat(herd, cv);
      note.textContent = KINDS[k].line;
      layer.textContent = "";
      herd.forEach(function (a) {
        var s = KINDS[k].size * big * (a.young ? .68 : 1), r = AT.rows[KINDS[k].art][a.coat] * AT.size;
        a.g = el("g", { "class": "hm-a" + (a.young ? " young" : "") }, layer);
        el("circle", { "class": "ring", r: s * .5 }, a.g);
        a.shade = el("g", {}, a.g); el("ellipse", { "class": "sh", cx: s * .05, cy: s * .08, rx: s * .2, ry: s * .43 }, a.shade);
        a.turn = el("g", {}, a.g);
        a.win = el("svg", { x: -s / 2, y: -s / 2, width: s, height: s, viewBox: "0 " + r + " " + AT.size + " " + AT.size }, a.turn);
        el("image", { href: AT.src, width: AT.w, height: AT.h }, a.win); a.row = r;
        a.cud = el("path", { "class": "cu", d: "M-5.5 " + (-s * .5 - 1).toFixed(1) + "q5.5 -4.4 11 0M-9 " + (-s * .5 - 6).toFixed(1) + "q9 -7 18 0" }, a.turn);
        a.arrow = el("path", { "class": "hm-arrow", d: "M0 " + (-s * .5 - 17).toFixed(1) + "l8.4 12.4l-8.4 -3.6l-8.4 3.6Z" }, a.turn);
        el("circle", { r: Math.max(19, s * .42), fill: "transparent" }, a.g);
        a.pose = ""; a.bad = null;
        a.g.addEventListener("click", function () { pick = pick === a ? null : a; draw(); });
      });
      pick = null; only = "";
      draw();
    }
    function draw() {
      var f = clamp((t - T0) / STEP, 0, N - 1.001), i = Math.floor(f), u = f - i, n = { graze: 0, walk: 0, lie: 0, cud: 0 }, still = null, open = t >= OPEN;
      herd.forEach(function (a) {
        var p = a.tr[i], r = a.tr[i + 1], x = p[0] + (r[0] - p[0]) * u, y = p[1] + (r[1] - p[1]) * u, act = p[3], h = p[2] + ((r[2] - p[2] + 540) % 360 - 180) * u;
        var sum = act === "stand" ? "lie" : act, bad = a.alone && t > 12.4;
        n[sum] += 1; a.now = [sum, (h + 360) % 360, act, x, y];
        if (bad) still = a;
        if (a.pose !== act) { a.pose = act; a.win.setAttribute("viewBox", COL[act] * AT.size + " " + a.row + " " + AT.size + " " + AT.size); a.cud.style.display = act === "cud" ? "" : "none"; }
        if (a.bad !== bad) { a.bad = bad; if (a.flag) a.flag.remove(); a.flag = null; if (bad) { a.flag = el("g", { transform: "translate(19 -19)" }, a.g); el("circle", { r: 10, "class": "al" }, a.flag); el("path", { d: "M0 -5.4v6M0 4.6v.4", "class": "ai" }, a.flag); } }
        a.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")");
        a.turn.setAttribute("transform", "rotate(" + h.toFixed(0) + ")");
        a.shade.setAttribute("transform", "translate(3 4) rotate(" + h.toFixed(0) + ")");
        a.g.setAttribute("class", "hm-a" + (act === "walk" ? " go" : "") + (bad ? " bad" : "") + (pick === a ? " on" : "") + (only && only !== sum ? " dim" : ""));
      });
      box.classList.toggle("open", open);
      la.textContent = open ? "Fresh grass" : "Tomorrow"; lb.textContent = open ? "Grazed today" : "Today";
      var s = open ? "The line opened at 4 pm. The herd walked to fresh grass." : "The virtual fence holds them on today's strip.";
      if (say.textContent !== s) say.textContent = s;
      time.textContent = clock(t);
      range.value = Math.round(f);
      range.setAttribute("aria-valuetext", clock(t));
      Object.keys(n).forEach(function (k) { var r = rows.querySelector('[data-a="' + k + '"]'); r.querySelector("b").textContent = n[k]; r.hidden = k === "cud" && kind === "pigs"; r.setAttribute("aria-pressed", String(only === k)); });
      var a = pick || still, w;
      if (!a) w = "<p>Tap an animal on the map.</p>";
      else {
        w = pic(kind, a.coat, a.now[2], 64) + '<div><p class="nm">' + a.name + "</p><p>" + COAT[a.coat].charAt(0).toUpperCase() + COAT[a.coat].slice(1) + ". ";
        if (a.alone && t > 12.4) w += "Has not moved since 10:24 am. Off alone. Go and look.";
        else if (a.now[2] === "stand") w += t > 9.5 && t < 15.3 && a.now[3] < 720 ? "At the water." : "Standing.";
        else w += WORDS[a.now[0]] + (a.now[0] === "walk" ? " " + compass(a.now[1]) : "") + ".";
        w += "</p></div>";
      }
      if (card.dataset.w !== w) { card.dataset.w = w; card.innerHTML = w; card.className = "hm-card" + (a && a.alone && t > 12.4 ? " bad" : ""); }
    }
    function setIcons() { Object.keys(WORDS).forEach(function (k) { rows.querySelector('[data-a="' + k + '"] i').innerHTML = pic(kind, KINDS[kind].coats[2], k === "cud" && kind === "pigs" ? "lie" : k, 46); }); }
    function frame(now) {
      var dt = Math.min(.05, (now - last) / 1000);
      last = now; t += dt * .24; // a ranch day in about a minute
      if (t > T1 - STEP) t = T0;
      draw();
      raf = requestAnimationFrame(frame);
    }
    function sync() {
      cancelAnimationFrame(raf);
      if (on && seen) { last = performance.now(); raf = requestAnimationFrame(frame); }
      play.textContent = on ? "Pause" : "Play the day";
    }
    box.querySelectorAll(".hm-kinds button").forEach(function (b) { b.addEventListener("click", function () { setKind(b.dataset.k); setIcons(); }); });
    rows.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { only = only === b.dataset.a ? "" : b.dataset.a; draw(); } });
    hot.addEventListener("click", function () { var v = !box.classList.contains("hot"); box.classList.toggle("hot", v); hot.setAttribute("aria-pressed", String(v)); });
    play.addEventListener("click", function () { on = !on; sync(); });
    range.addEventListener("input", function () { t = T0 + range.value * STEP; draw(); });
    on = !(window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches);
    if (box.dataset.at) t = +box.dataset.at;
    if (box.dataset.heat) { box.classList.add("hot"); hot.setAttribute("aria-pressed", "true"); }
    setKind(box.dataset.kind || "cattle"); setIcons();
    box.classList.add("ready");
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; sync(); }, { threshold: .2 }).observe(box);
    else { seen = true; sync(); }
    box.herdmap = { set: function (h) { on = false; sync(); t = h; draw(); }, herd: function () { return herd; }, inside: inside, edge: edge, ranch: RANCH };
  });
})();
