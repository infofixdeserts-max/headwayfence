/* The fence map: a herd grazes, one cow walks to the virtual line, hears the tone and turns back.
   Runs only while it is on screen, and the button stops it. */
(function () {
  var stage = document.querySelector(".stage"), herd = document.getElementById("herd"), cue = document.getElementById("cue"), cap = document.getElementById("cap"), btn = document.getElementById("stage-btn");
  if (!stage || !herd || !cue || !cap || !btn) return;
  var ART = {"stand":{"d":"M2.5 44.5L4.0 42.1L4.7 42.3L6.7 45.9L9.6 49.1L15.0 85.5L16.2 87.4L19.2 88.3L21.4 88.0L24.0 88.3L25.5 87.7L26.5 86.3L26.5 84.2L24.8 81.8L23.6 67.5L27.3 56.1L28.7 55.2L38.0 57.5L41.2 57.4L50.7 55.6L51.7 56.0L52.3 57.2L51.4 84.8L51.8 86.4L53.3 87.7L56.0 88.3L57.8 87.8L58.9 86.5L59.1 84.6L58.0 82.0L59.6 67.8L60.1 66.2L61.4 65.7L62.4 66.3L63.0 67.7L64.1 85.9L65.8 87.7L69.3 88.2L71.0 87.1L71.7 85.2L71.4 83.9L70.2 81.9L70.3 67.0L69.4 51.3L73.3 47.4L76.1 42.2L81.1 38.5L83.4 36.2L93.0 41.1L95.8 41.1L98.3 39.7L99.7 37.0L99.8 35.2L99.3 33.5L90.7 23.8L93.9 21.3L98.4 21.2L98.9 20.4L98.4 19.8L93.5 18.7L87.1 20.6L84.0 19.3L81.5 14.0L80.6 13.5L76.6 15.7L77.5 21.2L74.4 22.2L63.2 22.0L38.1 24.5L16.1 25.0L11.2 26.4L5.4 30.9L-0.5 43.7L-0.5 61.9L-1.6 69.2L-0.8 70.8L0.8 71.6L2.7 71.0L3.6 69.2L2.5 61.8Z"},"walk":{"d":"M2.4 44.6L4.1 42.1L4.7 42.3L6.2 45.2L8.1 47.6L8.3 48.5L6.5 66.2L-0.0 84.3L0.2 86.1L1.4 87.6L5.0 88.3L6.2 87.9L7.2 86.9L7.7 85.3L7.3 82.8L13.4 68.8L17.5 61.9L18.8 61.3L20.0 62.0L22.5 68.1L26.2 86.3L28.3 87.9L30.7 88.3L32.3 87.8L33.4 86.6L33.7 85.0L33.3 83.6L31.7 81.7L29.8 67.1L30.5 56.9L31.9 56.1L36.8 57.3L40.0 57.5L50.6 55.7L51.5 56.0L52.1 57.0L51.9 66.0L42.2 83.7L41.9 85.4L42.7 87.0L44.0 87.8L46.6 88.3L48.0 88.0L49.1 87.0L49.7 85.7L49.7 83.3L58.8 68.8L61.2 60.4L61.7 59.7L62.7 59.4L63.8 60.1L68.4 68.3L74.3 86.4L76.0 87.8L79.2 88.2L81.2 86.9L81.6 84.6L81.1 83.3L79.3 81.5L71.1 50.0L73.9 46.6L75.7 43.3L82.6 38.7L93.0 44.1L95.8 44.1L98.2 42.8L99.7 40.0L99.8 38.2L99.3 36.5L90.7 26.8L93.9 24.3L98.4 24.2L98.9 23.4L98.4 22.8L93.5 21.7L87.1 23.6L84.0 22.3L81.6 17.0L80.7 16.5L76.5 18.8L77.3 23.0L76.7 23.7L63.2 22.0L38.1 24.5L16.1 25.0L11.3 26.3L9.1 27.7L5.4 30.9L-0.4 43.6L-3.6 68.8L-3.1 70.6L-1.5 71.6L0.5 71.2L1.6 69.5L0.5 61.9Z"},"graze":{"d":"M2.5 44.5L4.0 42.1L4.7 42.3L6.2 45.3L9.3 49.0L10.7 67.1L10.9 85.3L11.6 86.9L13.2 87.9L16.5 88.2L17.8 87.4L18.5 86.2L18.6 84.4L17.3 81.7L17.8 72.5L18.2 71.7L19.2 71.3L20.6 72.1L26.7 87.0L28.0 87.8L30.8 88.3L32.3 87.8L33.4 86.6L33.5 84.2L31.2 81.7L26.5 66.8L28.5 56.6L29.7 55.6L35.7 57.2L38.9 57.5L50.5 55.7L51.8 56.3L52.1 57.3L51.9 66.7L49.9 85.1L51.1 87.4L54.0 88.2L56.2 87.9L57.6 86.0L57.6 84.5L56.7 81.9L59.2 67.7L60.3 63.7L61.2 62.8L62.2 62.8L62.9 63.4L64.8 68.0L69.2 86.2L70.6 87.7L73.1 88.3L75.6 87.6L76.4 86.4L76.7 85.1L76.3 83.6L74.6 81.5L72.0 65.9L72.6 64.3L73.7 64.1L74.7 64.8L77.3 68.6L78.7 72.7L87.7 84.9L89.1 86.0L91.1 86.7L93.2 86.5L95.1 85.6L96.5 84.0L97.2 82.0L97.0 79.9L93.4 68.6L97.2 67.8L101.4 69.4L102.2 68.9L102.0 68.2L98.1 65.2L91.7 64.5L89.9 62.7L89.0 60.1L88.9 55.8L87.3 54.8L84.3 46.1L74.8 30.8L72.7 27.8L70.5 25.7L67.9 24.1L65.1 23.0L60.0 22.5L38.1 24.5L16.1 25.0L12.1 26.0L9.1 27.7L5.4 31.0L-0.5 43.7L-0.5 61.9L-1.6 69.2L-0.8 70.8L0.8 71.6L2.7 71.0L3.6 69.2L2.5 61.8Z"}}, NS = "http://www.w3.org/2000/svg", cows = [], LEN = 15;
  var lines = ["Draw the line in the app. Every tag gets it.", "One animal walks toward the line.", "Its tag plays a tone. It stops.", "It turns back. The tone was enough."];
  function spot() { return { x: 285 + Math.random() * 130, y: 125 + Math.random() * 175 }; }
  function pose(c, k) { if (c.p !== k) { c.p = k; c.el.firstChild.setAttribute("d", ART[k].d); } }
  function far(s) { return cows.every(function (o) { return Math.hypot(o.tx - s.x, o.ty - s.y) > 27; }); }
  for (var i = 0; i < 15; i++) {
    var c = document.createElementNS(NS, "g"), b = document.createElementNS(NS, "path"), s = spot(), k = 0;
    while (i && !far(s) && k++ < 60) s = spot();
    b.setAttribute("fill-rule", "evenodd");
    b.setAttribute("fill", i ? "#FFFFFF" : "#A8452A");
    b.setAttribute("stroke", i ? "#1D2214" : "#FFFFFF");
    b.setAttribute("stroke-width", i ? 9 : 11);
    b.setAttribute("paint-order", "stroke");
    b.setAttribute("stroke-linejoin", "round");
    c.appendChild(b);
    cows.push({ el: c, x: s.x, y: s.y, tx: s.x, ty: s.y, size: i ? .26 : .36, left: i % 3 === 0 });
    pose(cows[i], "graze");
  }
  for (i = cows.length - 1; i >= 0; i--) herd.appendChild(cows[i].el);
  var w = cows[0], clock = 0, last = 0, on = false, seen = false, raf = 0;
  function draw() {
    var t = clock % LEN, p, s, i, c;
    if (t < 3) { p = 0; s = 0; } else if (t < 7) { p = (t - 3) / 4; s = 1; } else if (t < 9.5) { p = 1; s = 2; } else { p = 1 - Math.min(1, (t - 9.5) / 4); s = 3; }
    var e = p * p * (3 - 2 * p);
    w.x = 400 + e * 74; w.y = 235 - e * 22;
    w.left = s === 3 && p > .02;
    pose(w, s === 0 || (s === 3 && p < .02) ? "graze" : s === 2 ? "stand" : "walk");
    if (s === 2) {
      var k = ((t - 7) / 2.5 * 3) % 1;
      cue.setAttribute("cx", w.x); cue.setAttribute("cy", w.y); cue.setAttribute("r", 12 + k * 46); cue.setAttribute("opacity", 1 - k);
    } else cue.setAttribute("opacity", 0);
    if (cap.getAttribute("data-s") !== String(s)) { cap.setAttribute("data-s", s); cap.textContent = lines[s]; }
    for (i = 0; i < cows.length; i++) { c = cows[i]; c.el.setAttribute("transform", "translate(" + c.x.toFixed(1) + " " + c.y.toFixed(1) + ") scale(" + (c.left ? -c.size : c.size) + " " + c.size + ") translate(-52 -56)"); }
  }
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000), i, c, d, g;
    last = now; clock += dt;
    for (i = 1; i < cows.length; i++) {
      c = cows[i]; d = Math.hypot(c.tx - c.x, c.ty - c.y);
      if (d < 2) { pose(c, "graze"); if (Math.random() < 0.004) { g = spot(); if (far(g)) { c.tx = g.x; c.ty = g.y; } } }
      else { pose(c, "walk"); c.left = c.tx < c.x; c.x += (c.tx - c.x) / d * 9 * dt; c.y += (c.ty - c.y) / d * 9 * dt; }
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
