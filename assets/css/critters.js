/* Paws for Perspective: storybook animals that pop out from behind cards */
(function () {
  var INK = '#1d2a5a';
  var S = 'stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  function eyes(y, dx) {
    return '<circle cx="' + (40 - dx) + '" cy="' + y + '" r="2.8" fill="' + INK + '"/>' +
           '<circle cx="' + (40 + dx) + '" cy="' + y + '" r="2.8" fill="' + INK + '"/>';
  }
  var ANIMALS = {
    bear: '<circle cx="18" cy="17" r="9" fill="#d9531e" ' + S + '/><circle cx="62" cy="17" r="9" fill="#d9531e" ' + S + '/>' +
          '<circle cx="40" cy="40" r="25" fill="#d9531e" ' + S + '/><ellipse cx="40" cy="48" rx="11" ry="8" fill="#fff8b3" ' + S + '/>' +
          eyes(36, 9) + '<ellipse cx="40" cy="44" rx="4" ry="3" fill="' + INK + '"/>',
    cat: '<polygon points="15,28 19,4 37,21" fill="#ff52b4" ' + S + '/><polygon points="65,28 61,4 43,21" fill="#ff52b4" ' + S + '/>' +
         '<ellipse cx="40" cy="42" rx="26" ry="22" fill="#ff52b4" ' + S + '/>' + eyes(38, 10) +
         '<polygon points="37,45 43,45 40,49" fill="#d00074"/>' +
         '<path d="M10 46 L24 47 M10 53 L24 51 M70 46 L56 47 M70 53 L56 51" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>',
    duck: '<path d="M40 20 Q35 8 45 5" fill="none" ' + S + '/><circle cx="40" cy="42" r="24" fill="#ffe800" ' + S + '/>' +
          eyes(36, 10) + '<ellipse cx="40" cy="49" rx="13" ry="7" fill="#d9531e" ' + S + '/>',
    rabbit: '<ellipse cx="28" cy="18" rx="8" ry="17" fill="#fff" ' + S + '/><ellipse cx="52" cy="18" rx="8" ry="17" fill="#fff" ' + S + '/>' +
            '<ellipse cx="28" cy="20" rx="3.5" ry="10" fill="#ff52b4"/><ellipse cx="52" cy="20" rx="3.5" ry="10" fill="#ff52b4"/>' +
            '<circle cx="40" cy="44" r="22" fill="#fff" ' + S + '/>' + eyes(40, 9) +
            '<ellipse cx="40" cy="48" rx="3.5" ry="2.5" fill="#ff52b4"/>',
    fox: '<polygon points="8,6 32,24 48,24 72,6 66,46 40,62 14,46" fill="#d9531e" ' + S + '/>' +
         '<polygon points="14,46 40,62 66,46 52,38 28,38" fill="#fff" ' + S + '/>' + eyes(34, 11) +
         '<ellipse cx="40" cy="55" rx="4" ry="3" fill="' + INK + '"/>',
    mouse: '<circle cx="17" cy="22" r="12" fill="#b4b8cc" ' + S + '/><circle cx="17" cy="22" r="6" fill="#ff52b4"/>' +
           '<circle cx="63" cy="22" r="12" fill="#b4b8cc" ' + S + '/><circle cx="63" cy="22" r="6" fill="#ff52b4"/>' +
           '<ellipse cx="40" cy="44" rx="25" ry="20" fill="#b4b8cc" ' + S + '/>' + eyes(40, 9) +
           '<circle cx="40" cy="49" r="3.5" fill="#ff52b4" ' + S + '/>' +
           '<path d="M8 48 L22 49 M72 48 L58 49" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>'
  };
  var NAMES = Object.keys(ANIMALS);
  var SAYS = ['He? She? They?', 'Hi there!', 'Who decides?', 'Is a bear a he?', 'Pick a pronoun!', 'Keep reading!', 'Peekaboo!'];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var counter = 0;
  var sides = [];

  function nextName() { return NAMES[counter++ % NAMES.length]; }
  function svg(name, feet) {
    var f = feet ? '<ellipse class="foot f1" cx="28" cy="69" rx="9" ry="4.5" fill="' + INK + '"/>' +
                   '<ellipse class="foot f2" cx="52" cy="69" rx="9" ry="4.5" fill="' + INK + '"/>' : '';
    return '<svg viewBox="0 0 80 ' + (feet ? 74 : 64) + '" width="84" height="' + (feet ? 78 : 67) + '">' + ANIMALS[name] + f + '</svg>';
  }
  function talk(el) {
    var b = el.querySelector('.critter-bubble');
    b.textContent = SAYS[Math.floor(Math.random() * SAYS.length)];
    el.classList.remove('wiggle'); void el.offsetWidth;
    el.classList.add('wiggle', 'is-talking');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('is-talking'); }, 1800);
  }

  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        var el = e.target;
        setTimeout(function () { el.classList.add('is-popped'); }, el._delay || 0);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.1 }) : null;

  function make(name, left, delay, extraClass) {
    var el = document.createElement('span');
    el.className = 'critter' + (extraClass ? ' ' + extraClass : '');
    el.setAttribute('aria-hidden', 'true');
    if (left) el.style.left = left;
    el._delay = delay || 0;
    el.innerHTML = svg(name, false) + '<span class="critter-bubble"></span>';
    el.addEventListener('click', function () { talk(el); });
    if (io && !reduce) { io.observe(el); } else { el.classList.add('is-popped'); }
    return el;
  }

  /* Walkers: follow the scroll along the bottom of the screen */
  var walkers = [];
  function makeWalker(name, cls, dir, offset) {
    var el = document.createElement('span');
    el.className = 'walker ' + cls;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<span class="walker-inner">' + svg(name, true) + '<span class="critter-bubble"></span></span>';
    el.addEventListener('click', function () { talk(el.querySelector('.walker-inner')); el.classList.remove('wiggle'); void el.offsetWidth; el.classList.add('wiggle'); });
    document.body.appendChild(el);
    walkers.push({ el: el, dir: dir, off: offset });
  }
  function moveWalkers() {
    var doc = document.documentElement;
    var max = Math.max(1, doc.scrollHeight - window.innerHeight);
    var p = Math.min(1, Math.max(0, (window.pageYOffset || doc.scrollTop) / max));
    var room = Math.max(0, window.innerWidth - 100);
    walkers.forEach(function (w, i) {
      var phase = (p + w.off) % 1;
      var x = (w.dir > 0 ? phase : 1 - phase) * room;
      w.el.style.transform = 'translateX(' + Math.round(x) + 'px)';
    });
  }
  var walkTimer, ticking = false;
  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () { moveWalkers(); ticking = false; });
    }
    walkers.forEach(function (w) { w.el.classList.add('is-walking'); });
    clearTimeout(walkTimer);
    walkTimer = setTimeout(function () { walkers.forEach(function (w) { w.el.classList.remove('is-walking'); }); }, 220);
  }

  /* Side peekers: sit just behind the left/right edge of the content box */
  function placeSides() {
    var pg = document.querySelector('.page-grid'), main = document.querySelector('.main-content');
    if (!pg || !main) return;
    var pr = pg.getBoundingClientRect(), mr = main.getBoundingClientRect();
    sides.forEach(function (s) {
      var y = s.target.getBoundingClientRect().top - pr.top;
      var cx = s.side === 'l' ? (mr.left - pr.left) - 21 : (mr.right - pr.left) + 21;
      s.el.style.left = (cx - 42) + 'px';
      s.el.style.top = (y - 6) + 'px';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Menu bar
    var nav = document.querySelector('.site-navigation');
    if (nav) {
      ['6%', '27%', '50%', '72%', '90%'].forEach(function (x, i) {
        nav.appendChild(make(nextName(), x, 250 + i * 160));
      });
    }
    // 2. Explore cards
    document.querySelectorAll('.explore-card').forEach(function (card, i) {
      card.appendChild(make(nextName(), i % 2 ? '16%' : '66%', 0));
    });
    // 3. Charts and maps
    document.querySelectorAll('.main-content iframe').forEach(function (frame, i) {
      var slot = document.createElement('div');
      slot.className = 'chart-critter';
      slot.appendChild(make(nextName(), i % 2 ? '12%' : '72%', 0));
      frame.parentNode.insertBefore(slot, frame);
    });
    // 4. Peeking out from behind the sides of the content box, at each section heading
    var pg = document.querySelector('.page-grid');
    var heads = document.querySelectorAll('.main-content > h2, .main-content > h1');
    if (pg) {
      Array.prototype.slice.call(heads, 0, 6).forEach(function (h, i) {
        var side = i % 2 ? 'r' : 'l';
        var el = make(nextName(), null, 0, 'side-' + side);
        pg.appendChild(el);
        sides.push({ el: el, target: h, side: side });
      });
      placeSides();
      window.addEventListener('load', placeSides);
      window.addEventListener('resize', placeSides);
      if ('ResizeObserver' in window) { new ResizeObserver(placeSides).observe(document.querySelector('.main-content')); }
    }
    // 5. Walkers
    makeWalker('duck', 'w1', 1, 0);
    makeWalker('fox', 'w2', -1, 0.5);
    makeWalker('rabbit', 'w3', 1, 0.25);
    moveWalkers();
    if (!reduce) { window.addEventListener('scroll', onScroll, { passive: true }); }
    window.addEventListener('resize', moveWalkers);
  });
})();
