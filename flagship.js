// Nate's Timepieces · behaviour shared by every page.
(function () {
  'use strict';

  // Links still waiting for a page (Terms, Privacy) stay where they are.
  document.querySelectorAll('a[href="#"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); }); });
  // Forms are not connected to a service yet: keep the page where it is and say so.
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

  // Menu on phones: the button shows and hides the main links.
  var hdr = document.querySelector('.hdr'), menu = hdr && hdr.querySelector('.menu'), nav = hdr && hdr.querySelector('nav');
  if (menu && nav) {
    var setOpen = function (open) {
      hdr.classList.toggle('open', open);
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.textContent = open ? 'Close' : 'Menu';
    };
    menu.addEventListener('click', function () { setOpen(!hdr.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hdr.classList.contains('open')) { setOpen(false); menu.focus(); } });
  }

  // A link to one question or week opens it.
  function openTarget() {
    var t = location.hash && document.getElementById(location.hash.slice(1));
    if (t && t.tagName === 'DETAILS') t.open = true;
  }
  window.addEventListener('hashchange', openTarget);
  openTarget();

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
