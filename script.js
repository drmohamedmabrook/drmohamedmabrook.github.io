(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); }
    });
  }

  var cards = Array.prototype.slice.call(document.querySelectorAll('.filterable'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var input = document.getElementById('globalSearch');
  var count = document.getElementById('resultCount');
  var activeCat = 'all';

  function norm(s) {
    return (s || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase();
  }

  function apply() {
    var q = norm(input ? input.value.trim() : '');
    var shown = 0;
    cards.forEach(function (c) {
      var cat = c.getAttribute('data-cat') || '';
      var text = norm(c.getAttribute('data-text') || '');
      var okCat = activeCat === 'all' || cat.indexOf(activeCat) !== -1;
      var okQ = !q || text.indexOf(q) !== -1;
      var show = okCat && okQ;
      c.hidden = !show;
      if (show) { shown++; }
    });
    if (count) {
      count.textContent = (q || activeCat !== 'all')
        ? ('الظاهر الآن: ' + shown + ' من ' + cards.length)
        : '';
    }
  }

  chips.forEach(function (b) {
    b.addEventListener('click', function () {
      chips.forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      activeCat = b.getAttribute('data-cat') || 'all';
      apply();
    });
  });
  if (input) { input.addEventListener('input', apply); }
})();
