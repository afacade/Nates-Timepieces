// Nate's Timepieces · flagship boutique system: behaviour shared by every layout.
(function () {
  'use strict';

  // Mockup only: keep placeholder links from jumping to the top of the page.
  document.querySelectorAll('a[href="#"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); }); });
  // mockup forms go nowhere: keep the page where it is
  document.querySelectorAll('form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = f.querySelector('.form-note');
      if (note) note.textContent = note.getAttribute('data-msg');
    });
  });

  // A house or a piece the visitor picks is chosen in the request form for them.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-brand]');
    if (!a) return;
    var brand = document.getElementById('brand'), intent = document.getElementById('intent'), model = document.getElementById('model');
    if (brand) brand.value = a.getAttribute('data-brand');
    if (intent && !intent.value) intent.value = 'buy';
    if (model && a.hasAttribute('data-model')) model.value = a.getAttribute('data-model');
  });

  // Any piece or house you choose starts the request with it already written in.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-watch]');
    var field = document.getElementById('watch');
    if (a && field) field.value = a.getAttribute('data-watch');
  });

  // A header laid over a night opening turns solid as soon as the page moves,
  // or, over a tall night stage marked data-hdr-night, once that stage has scrolled past.
  var over = document.querySelector('.hdr.over');
  if (over) {
    var night = document.querySelector('[data-hdr-night]');
    var setSolid = function () {
      var at = night ? night.offsetTop + night.offsetHeight - over.offsetHeight : 24;
      over.classList.toggle('solid', window.scrollY > at);
    };
    window.addEventListener('scroll', setSolid, { passive: true });
    setSolid();
  }

  // Rails: the arrows move one piece at a time and rest at either end.
  document.querySelectorAll('[data-rail]').forEach(function (wrap) {
    var rail = wrap.querySelector('.rail'), prev = wrap.querySelector('[data-dir="-1"]'), next = wrap.querySelector('[data-dir="1"]');
    if (!rail || !prev || !next) return;
    function step() { var first = rail.firstElementChild; return first ? first.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 0) : rail.clientWidth; }
    function sync() {
      prev.disabled = rail.scrollLeft < 4;
      next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4;
    }
    [prev, next].forEach(function (b) {
      b.addEventListener('click', function () { rail.scrollBy({ left: step() * Number(b.getAttribute('data-dir')), behavior: 'smooth' }); });
    });
    rail.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  });
})();
