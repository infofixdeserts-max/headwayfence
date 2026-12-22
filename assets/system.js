// The system strip: pick something that happens and a message travels along the five parts, one step at a time.
// With no script the strip is a plain list of the parts. With reduced motion the whole path lights up at once.
(function () {
  var S = {
    move: { path: [0, 1, 2, 3, 4], say: ["You OK a move in the app.", "It goes out over the phone network.", "The lead tag picks it up.", "It passes the new line to every herd tag.", "Your animals hear the tone at the new line and turn back."] },
    still: { path: [4, 3, 2, 1, 0], say: ["An animal stops moving.", "Its herd tag sends word to the lead tag.", "The lead tag passes it on.", "The news goes out over the phone network.", "That animal goes to the top of your list."] },
    storm: { path: [2, 1, 0], say: ["The lead tag hears lightning.", "The warning goes out over the phone network.", "You see it in the app and can move the herd with one tap."] },
    dark: { path: [2, 3, 4], off: [1], say: ["No phone signal here. The tags keep talking to each other.", "Each herd tag keeps the fence on its own.", "Your animals still hear the tone at the line."] }
  };
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
  document.querySelectorAll(".sys").forEach(function (box) {
    var tabs = box.querySelector(".sys-tabs"), cap = box.querySelector(".sys-cap"), nodes = [].slice.call(box.querySelectorAll(".node")), timer = 0;
    function clear() { nodes.forEach(function (n) { n.classList.remove("on", "seen", "off", "lit", "back"); }); }
    function mark(a, b) { // the link between two parts belongs to the later one in the row
      var n = nodes[Math.max(a, b)];
      n.classList.add("lit");
      if (b < a) n.classList.add("back");
    }
    function run(key) {
      var s = S[key], i = 0;
      clearTimeout(timer);
      clear();
      tabs.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.s === key)); });
      (s.off || []).forEach(function (k) { nodes[k].classList.add("off"); });
      if (calm) {
        s.path.forEach(function (k, j) { nodes[k].classList.add("seen"); if (j) mark(s.path[j - 1], k); });
        cap.textContent = s.say.join(" ");
        return;
      }
      (function step() {
        if (i) { nodes[s.path[i - 1]].classList.remove("on"); mark(s.path[i - 1], s.path[i]); }
        nodes[s.path[i]].classList.add("on", "seen");
        cap.textContent = s.say[i];
        i += 1;
        if (i < s.path.length) timer = setTimeout(step, 1900);
      })();
    }
    tabs.hidden = false;
    cap.hidden = false;
    tabs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) run(b.dataset.s); });
    cap.textContent = "Pick one to follow it through.";
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { io.disconnect(); if (!tabs.querySelector("[aria-pressed=true]")) run("move"); }
    }, { threshold: 0.45 });
    io.observe(box);
  });
})();
