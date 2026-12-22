/* How many paddocks: rest days divided by grazing days, plus one for the paddock the herd is in. Rounded up. */
(function () {
  var r = document.getElementById("rest"), g = document.getElementById("graze"), n = document.getElementById("calc-n"), w = document.getElementById("calc-w");
  if (!r || !g || !n || !w) return;
  function run() {
    var a = parseFloat(r.value), b = parseFloat(g.value);
    if (!(a > 0 && a <= 365 && b > 0 && b <= 60)) { n.textContent = ""; w.textContent = "Type your rest days and grazing days."; return; }
    n.textContent = Math.ceil(a / b - 1e-9) + 1; w.textContent = "paddocks";
  }
  r.addEventListener("input", run); g.addEventListener("input", run); run();
})();
