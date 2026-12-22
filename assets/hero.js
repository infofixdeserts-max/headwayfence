/* The fence map: a herd grazes, one cow walks to the virtual line, hears the tone and turns back.
   Runs only while it is on screen, and the button stops it. */
(function () {
  var stage = document.querySelector(".stage"), herd = document.getElementById("herd"), cue = document.getElementById("cue"), cap = document.getElementById("cap"), btn = document.getElementById("stage-btn");
  if (!stage || !herd || !cue || !cap || !btn) return;
  var NS = "http://www.w3.org/2000/svg", cows = [], LEN = 15;
  var lines = ["Draw the line in the app. Every tag gets it.", "One animal walks toward the line.", "Its tag plays a tone. It stops.", "It turns back. The tone was enough."];
  function spot() { return { x: 285 + Math.random() * 130, y: 125 + Math.random() * 175 }; }
  for (var i = 0; i < 20; i++) {
    var c = document.createElementNS(NS, "circle"), s = spot(), g = spot();
    c.setAttribute("r", i ? 7 : 10);
    c.setAttribute("fill", i ? "#FFFFFF" : "#8B3A22");
    c.setAttribute("stroke", i ? "#1D2214" : "#FFFFFF");
    c.setAttribute("stroke-width", i ? 2 : 4);
    cows.push({ el: c, x: s.x, y: s.y, tx: g.x, ty: g.y });
  }
  for (i = cows.length - 1; i >= 0; i--) herd.appendChild(cows[i].el);
  var w = cows[0], clock = 0, last = 0, on = false, seen = false, raf = 0;
  function draw() {
    var t = clock % LEN, p, s, i, c;
    if (t < 3) { p = 0; s = 0; } else if (t < 7) { p = (t - 3) / 4; s = 1; } else if (t < 9.5) { p = 1; s = 2; } else { p = 1 - Math.min(1, (t - 9.5) / 4); s = 3; }
    var e = p * p * (3 - 2 * p);
    w.x = 400 + e * 78; w.y = 235 - e * 22;
    if (s === 2) {
      var k = ((t - 7) / 2.5 * 3) % 1;
      cue.setAttribute("cx", w.x); cue.setAttribute("cy", w.y); cue.setAttribute("r", 12 + k * 46); cue.setAttribute("opacity", 1 - k);
    } else cue.setAttribute("opacity", 0);
    if (cap.getAttribute("data-s") !== String(s)) { cap.setAttribute("data-s", s); cap.textContent = lines[s]; }
    for (i = 0; i < cows.length; i++) { c = cows[i]; c.el.setAttribute("cx", c.x.toFixed(1)); c.el.setAttribute("cy", c.y.toFixed(1)); }
  }
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000), i, c, d, g;
    last = now; clock += dt;
    for (i = 1; i < cows.length; i++) {
      c = cows[i]; d = Math.hypot(c.tx - c.x, c.ty - c.y);
      if (d < 2) { if (Math.random() < 0.01) { g = spot(); c.tx = g.x; c.ty = g.y; } }
      else { c.x += (c.tx - c.x) / d * 7 * dt; c.y += (c.ty - c.y) / d * 7 * dt; }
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
