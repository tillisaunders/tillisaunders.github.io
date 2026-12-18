// Step-by-step selector: shows one step panel at a time. Without JavaScript all steps stay visible.
document.querySelectorAll('[data-stepper]').forEach(function (root) {
  var btns = root.querySelectorAll('.step-btn');
  var panels = root.querySelectorAll('.step-panel');
  function pick(i) {
    btns.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
    panels.forEach(function (p, j) { p.hidden = j !== i; });
  }
  btns.forEach(function (b, i) { b.addEventListener('click', function () { pick(i); }); });
  pick(3);
});
