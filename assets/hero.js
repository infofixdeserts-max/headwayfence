/* The fence map: a herd grazes, one cow walks to the virtual line, hears the tone and turns back.
   Runs only while it is on screen, and the button stops it. */
(function () {
  var stage = document.querySelector(".stage"), herd = document.getElementById("herd"), cue = document.getElementById("cue"), cap = document.getElementById("cap"), btn = document.getElementById("stage-btn");
  if (!stage || !herd || !cue || !cap || !btn) return;
  var RANCH = {"x":400,"y":450,"w":1000,"h":770,"today":[[460.7,809.1],[479.9,871.5],[472.0,868.0],[508.0,884.0],[522.0,930.0],[528.0,990.0],[574.0,1072.0],[659.7,1163.0],[764.0,1172.4],[804.0,1171.4],[852.2,1180.2],[866.0,1121.4],[865.8,1079.4],[878.0,1066.2],[893.6,1020.4],[959.8,889.9],[970.7,877.7],[973.5,859.8],[989.9,836.3]],"next":[[452.8,492.7],[448.0,535.4],[448.0,640.2],[454.0,680.0],[453.6,752.2],[458.0,800.3],[460.7,809.1],[989.9,836.3],[1010.8,806.5],[1022.8,796.5],[1043.1,728.5],[1071.3,668.8],[1085.6,655.8],[1103.0,583.2],[1102.7,562.3],[1085.8,552.2],[1061.1,551.6],[1054.2,544.2],[1014.6,534.7],[909.5,521.1],[892.4,524.0],[836.2,514.8],[811.7,523.6],[748.1,512.4],[530.8,500.8],[474.9,486.8]],"whole":[[452.8,492.7],[448.0,535.4],[448.0,640.2],[454.0,680.0],[453.6,752.2],[458.0,800.3],[479.9,871.5],[472.0,868.0],[508.0,884.0],[522.0,930.0],[528.0,990.0],[574.0,1072.0],[659.7,1163.0],[764.0,1172.4],[804.0,1171.4],[852.2,1180.2],[866.0,1121.4],[865.8,1079.4],[878.0,1066.2],[893.6,1020.4],[959.8,889.9],[970.7,877.7],[973.5,859.8],[1010.8,806.5],[1022.8,796.5],[1043.1,728.5],[1071.3,668.8],[1085.6,655.8],[1103.0,583.2],[1102.7,562.3],[1085.8,552.2],[1061.1,551.6],[1054.2,544.2],[1014.6,534.7],[909.5,521.1],[892.4,524.0],[836.2,514.8],[811.7,523.6],[748.1,512.4],[530.8,500.8],[474.9,486.8]],"shade":[[989.9,836.3],[973.5,859.8],[970.7,877.7],[959.8,889.9],[893.6,1020.4],[878.0,1066.2],[865.8,1079.4],[866.0,1121.4],[859.1,1150.8000000000002]],"shore":[[508,884],[522,930],[528,990],[574,1072]],"alone":[705,1138],"core":{"today":[745,980],"next":[745,680]}}, AT = {"size":96,"poses":["stand","walk","graze","lie","cud"],"rows":{"cattle":{"black":0,"red":1,"baldy":2,"hereford":3,"cream":4,"holstein":5,"jersey":6,"roan":7},"sheep":{"white":8,"blackface":9,"brown":10},"goats":{"boer":11,"brown":12,"black":13,"pied":14},"pigs":{"pink":15,"duroc":16,"belt":17,"spot":18}},"w":480,"h":1824,"src":"/img/herd-atlas.webp?v=ea4378d4"}, COL = { stand: 0, walk: 1, graze: 2 }, COATS = ["red", "black", "black", "baldy", "black", "hereford", "black", "black", "cream", "baldy", "black"], NS = "http://www.w3.org/2000/svg", cows = [], LEN = 15;
  var lines = ["Draw the line in the app. Every tag gets it.", "One animal walks toward the line.", "Its tag plays a tone. It stops.", "It turns back. The tone was enough."];
  function make(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function clear(x, y, g) { for (var P = RANCH.today, c = false, m = 1e9, i = 0, j = P.length - 1; i < P.length; j = i++) { var a = P[j], b = P[i], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); m = Math.min(m, Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t)); if (b[1] > y !== a[1] > y && x < (a[0] - b[0]) * (y - b[1]) / (a[1] - b[1]) + b[0]) c = !c; } return c && m > g; }
  function spot() { for (var n = 0; n < 40; n++) { var x = 590 + Math.random() * 330, y = 905 + Math.random() * 215; if (clear(x, y, 26)) break; } return { x: x, y: y }; }
  function pose(c, k) { if (c.p !== k) { c.p = k; c.win.setAttribute("viewBox", COL[k] * AT.size + " " + c.row + " " + AT.size + " " + AT.size); } }
  function far(s) { return cows.every(function (o) { return Math.hypot(o.tx - s.x, o.ty - s.y) > 58; }); }
  for (var i = 0; i < 14; i++) {
    var c = make("g", {}), s = spot(), k = 0, z = i ? 60 : 74, row = AT.rows.cattle[COATS[i % COATS.length]] * AT.size;
    while (i && !far(s) && k++ < 90) s = spot();
    var sh = make("ellipse", { rx: z * .2, ry: z * .43, fill: "#000", opacity: .3 }, c), tu = make("g", {}, c), win = make("svg", { x: -z / 2, y: -z / 2, width: z, height: z }, tu);
    make("image", { href: AT.src, width: AT.w, height: AT.h }, win);
    cows.push({ el: c, sh: sh, tu: tu, win: win, row: row, x: s.x, y: s.y, tx: s.x, ty: s.y, h: i * 67 % 360 });
    pose(cows[i], "graze");
  }
  for (i = cows.length - 1; i >= 0; i--) herd.appendChild(cows[i].el);
  var w = cows[0], clock = 0, last = 0, on = false, seen = false, raf = 0;
  function draw() {
    var t = clock % LEN, p, s, i, c;
    if (t < 3) { p = 0; s = 0; } else if (t < 7) { p = (t - 3) / 4; s = 1; } else if (t < 9.5) { p = 1; s = 2; } else { p = 1 - Math.min(1, (t - 9.5) / 4); s = 3; }
    var e = p * p * (3 - 2 * p);
    w.x = 742 + e * 8; w.y = 962 - e * 100;
    var to = s === 3 && p > .02 ? 184 : 4; w.h += (to - w.h) * .12;
    pose(w, s === 0 || (s === 3 && p < .02) ? "graze" : s === 2 ? "stand" : "walk");
    if (s === 2) {
      var k = ((t - 7) / 2.5 * 3) % 1;
      cue.setAttribute("cx", w.x); cue.setAttribute("cy", w.y); cue.setAttribute("r", 26 + k * 70); cue.setAttribute("opacity", 1 - k);
    } else cue.setAttribute("opacity", 0);
    if (cap.getAttribute("data-s") !== String(s)) { cap.setAttribute("data-s", s); cap.textContent = lines[s]; }
    for (i = 0; i < cows.length; i++) { c = cows[i]; c.el.setAttribute("transform", "translate(" + c.x.toFixed(1) + " " + c.y.toFixed(1) + ")"); c.tu.setAttribute("transform", "rotate(" + c.h.toFixed(0) + ")"); c.sh.setAttribute("transform", "translate(4 5) rotate(" + c.h.toFixed(0) + ")"); }
  }
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000), i, c, d, g;
    last = now; clock += dt;
    for (i = 1; i < cows.length; i++) {
      c = cows[i]; d = Math.hypot(c.tx - c.x, c.ty - c.y);
      if (d < 2) { pose(c, "graze"); if (Math.random() < 0.004) { g = spot(); if (far(g)) { c.tx = g.x; c.ty = g.y; } } }
      else { pose(c, "walk"); g = Math.atan2(c.tx - c.x, c.y - c.ty) * 180 / Math.PI; c.h += ((g - c.h + 540) % 360 - 180) * .06; c.x += (c.tx - c.x) / d * 16 * dt; c.y += (c.ty - c.y) / d * 16 * dt; }
    }
    draw();
    raf = requestAnimationFrame(frame);
  }
  function sync() {
    cancelAnimationFrame(raf);
    if (on && seen) { last = performance.now(); raf = requestAnimationFrame(frame); }
    btn.textContent = on ? "Pause" : "Play";
  }
  on = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  btn.hidden = false;
  btn.addEventListener("click", function () { on = !on; sync(); });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; sync(); }).observe(stage);
  else seen = true;
  draw(); sync();
})();
