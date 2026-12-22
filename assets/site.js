/* Headway site script. Loaded with defer on every page. No inline scripts, so the page CSP can block them. */
(function () {
  // Clickjacking guard: GitHub Pages cannot send frame-ancestors, so refuse to run inside a frame.
  if (window.self !== window.top) { try { window.top.location = window.self.location; } catch (e) { document.documentElement.style.display = "none"; } }

  // Cookieless counting config, read by /assets/seo.js (loaded after this file).
  window.SEO_OPS = { ns: "headwayfence.com", goatcounter: "https://headwayfence.goatcounter.com/count", privacy: "/privacy.html", brand: "#556B2F" };

  // Menu: the whole tree on a computer, one branch at a time on a phone.
  var b = document.querySelector(".menu-btn"), p = document.getElementById("menu-panel");
  if (b && p) {
    var narrow = window.matchMedia("(max-width:700px)"), branches = p.querySelectorAll("details");
    var fold = function () { branches.forEach(function (d) { d.open = !narrow.matches || !!d.querySelector('[aria-current="page"]'); }); };
    var set = function (o) { if (o) fold(); b.setAttribute("aria-expanded", o ? "true" : "false"); p.hidden = !o; };
    b.addEventListener("click", function () { set(p.hidden); });
    document.addEventListener("click", function (e) { if (!p.hidden && !p.contains(e.target) && !b.contains(e.target)) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !p.hidden) { set(false); b.focus(); } });
    if (narrow.addEventListener) narrow.addEventListener("change", fold);
  }

  // Section links on a phone: bring the current one into view.
  var row = document.querySelector(".sub"), cur = row && row.querySelector("[aria-current]");
  if (cur && row.scrollWidth > row.clientWidth) row.scrollLeft = cur.offsetLeft - 20;

  // App screens: tabs. Without this script every screen simply shows, one under the other.
  document.querySelectorAll(".show").forEach(function (box) {
    var tabs = [].slice.call(box.querySelectorAll('[role="tab"]')), panes = [].slice.call(box.querySelectorAll('[role="tabpanel"]'));
    var pick = function (i, focus) {
      tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; panes[k].hidden = k !== i; panes[k].classList.toggle("pane-in", k === i && focus); });
      if (focus) tabs[i].focus({ preventScroll: true });
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { pick(i, true); });
      t.addEventListener("keydown", function (e) {
        var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); pick((i + d + tabs.length) % tabs.length, true); }
        else if (e.key === "Home") { e.preventDefault(); pick(0, true); }
        else if (e.key === "End") { e.preventDefault(); pick(tabs.length - 1, true); }
      });
    });
    box.querySelector('[role="tablist"]').hidden = false;
    pick(0, false);
  });

  var els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
  }, { rootMargin: "0px 0px -6% 0px" });
  els.forEach(function (el) { io.observe(el); });
})();
