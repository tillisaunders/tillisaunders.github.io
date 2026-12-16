// Carousels: two cards visible at a time (one on small screens), moved by the arrow buttons.
document.querySelectorAll('[data-carousel]').forEach(function (root) {
  var track = root.querySelector('.track');
  var nav = root.querySelector('.car-nav');
  var prev = root.querySelector('[data-dir="-1"]');
  var next = root.querySelector('[data-dir="1"]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function step() {
    var card = track.querySelector('.pcard');
    if (!card) return track.clientWidth;
    var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.offsetWidth + gap;
  }
  function update() {
    var overflow = track.scrollWidth > track.clientWidth + 2;
    nav.hidden = !overflow;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }
  function go(dir) {
    track.scrollBy({ left: dir * step(), behavior: reduce.matches ? 'auto' : 'smooth' });
  }
  prev.addEventListener('click', function () { go(-1); });
  next.addEventListener('click', function () { go(1); });
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});
