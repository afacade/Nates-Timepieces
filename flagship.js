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

  // A piece picked on another page arrives in the address, and the request form starts with it filled in.
  document.querySelectorAll('form[data-prefill]').forEach(function (f) {
    var asked = new URLSearchParams(location.search);
    ['brand', 'model'].forEach(function (n) {
      var v = asked.get(n), el = f.elements[n];
      if (!v || !el) return;
      if (el.tagName !== 'SELECT' || Array.prototype.some.call(el.options, function (o) { return o.value === v; })) el.value = v;
    });
    var kinds = f.querySelectorAll('[name="kind"]');
    // the brand list is for watches only
    function sync() {
      var on = f.querySelector('[name="kind"]:checked');
      f.querySelectorAll('[data-only]').forEach(function (el) {
        var off = !!on && el.getAttribute('data-only') !== on.value;
        el.hidden = off;
        el.querySelectorAll('input,select').forEach(function (i) { i.disabled = off; });
      });
    }
    kinds.forEach(function (k) {
      if (k.value === asked.get('kind')) k.checked = true;
      k.addEventListener('change', sync);
    });
    sync();
  });

  // Catalog: show one kind, one brand, or both. Without scripts the filters stay hidden and every piece shows.
  document.querySelectorAll('[data-catalog]').forEach(function (cat) {
    var bar = cat.querySelector('.filters'), pick = cat.querySelector('select'), count = cat.querySelector('.count');
    var buttons = Array.prototype.slice.call(cat.querySelectorAll('[data-show]')), items = Array.prototype.slice.call(cat.querySelectorAll('[data-kind]'));
    var kind = 'all';
    function fits(li) { return kind === 'all' || li.getAttribute('data-kind') === kind; }
    function draw() {
      // only offer brands that have a piece of this kind
      var had = pick.value, names = [];
      items.forEach(function (li) { var b = li.getAttribute('data-brand'); if (b && fits(li) && names.indexOf(b) < 0) names.push(b); });
      pick.length = 1;
      names.sort().forEach(function (b) { pick.add(new Option(b, b)); });
      pick.value = names.indexOf(had) < 0 ? '' : had;
      var n = 0;
      items.forEach(function (li) {
        var on = fits(li) && (!pick.value || li.getAttribute('data-brand') === pick.value);
        li.hidden = !on;
        if (on) n++;
      });
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-show') === kind ? 'true' : 'false'); });
      count.textContent = n + (n === 1 ? ' piece' : ' pieces');
    }
    function fromHash() {
      var h = location.hash;
      if (h === '#watches') kind = 'watch'; else if (h === '#jewelry') kind = 'jewelry'; else return;
      draw();
    }
    buttons.forEach(function (b) { b.addEventListener('click', function () { kind = b.getAttribute('data-show'); draw(); }); });
    pick.addEventListener('change', draw);
    window.addEventListener('hashchange', fromHash);
    bar.hidden = false;
    draw();
    fromHash();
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
})();
