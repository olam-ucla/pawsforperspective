/* Paws for Perspective: storybook animals that pop in and out as you scroll.
   All characters are original drawings inspired by classic picture-book animals. */
(function () {
  var INK = '#1d2a5a';
  var S = 'stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  var L = 'fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"';
  function eyes(y, dx, r) {
    r = r || 2.8;
    return '<circle cx="' + (40 - dx) + '" cy="' + y + '" r="' + r + '" fill="' + INK + '"/>' +
           '<circle cx="' + (40 + dx) + '" cy="' + y + '" r="' + r + '" fill="' + INK + '"/>';
  }
  function mouse(fill, bow) {
    return '<circle cx="17" cy="22" r="12" fill="' + fill + '" ' + S + '/><circle cx="17" cy="22" r="6" fill="#ff52b4"/>' +
           '<circle cx="63" cy="22" r="12" fill="' + fill + '" ' + S + '/><circle cx="63" cy="22" r="6" fill="#ff52b4"/>' +
           '<ellipse cx="40" cy="44" rx="25" ry="20" fill="' + fill + '" ' + S + '/>' + eyes(40, 9) +
           '<circle cx="40" cy="49" r="3.5" fill="#ff52b4" ' + S + '/>' +
           '<path d="M8 48 L22 49 M72 48 L58 49" ' + L + ' stroke-width="2"/>' + (bow || '');
  }
  var ANIMALS = {
    puss: '<polygon points="12,34 12,10 30,24" fill="#f08a24" ' + S + '/><polygon points="68,34 68,10 50,24" fill="#f08a24" ' + S + '/>' +
      '<ellipse cx="40" cy="44" rx="26" ry="20" fill="#f08a24" ' + S + '/><path d="M32 30 v6 M40 29 v7 M48 30 v6" ' + L + ' stroke-width="2.2" opacity=".5"/>' + eyes(42, 10) +
      '<polygon points="37,48 43,48 40,52" fill="#d00074"/><path d="M10 50 L24 50 M10 57 L24 54 M70 50 L56 50 M70 57 L56 54" ' + L + ' stroke-width="2"/>' +
      '<path d="M24 26 Q26 4 52 8 Q58 16 56 26 Z" fill="#d00074" ' + S + '/><ellipse cx="40" cy="26" rx="20" ry="4" fill="#d00074" ' + S + '/>' +
      '<path d="M54 10 Q70 -2 78 10 Q68 8 58 18 Z" fill="#ffe800" ' + S + '/>' +
      '<path d="M2 48 h11 v15 h-14 v-4 q0-4 3-4 Z" fill="#8a4b24" ' + S + '/><rect x="2" y="48" width="11" height="4" fill="#ffe800"/>' +
      '<path d="M78 48 h-11 v15 h14 v-4 q0-4 -3-4 Z" fill="#8a4b24" ' + S + '/><rect x="67" y="48" width="11" height="4" fill="#ffe800"/>',
    duckling: '<path d="M36 18 Q31 6 41 4 M45 18 Q49 8 56 10 M30 20 Q24 10 30 6" ' + L + '/><circle cx="40" cy="42" r="24" fill="#b4b8cc" ' + S + '/>' +
      '<circle cx="22" cy="48" r="4" fill="#ff52b4" opacity=".6"/><circle cx="58" cy="48" r="4" fill="#ff52b4" opacity=".6"/>' + eyes(37, 10) +
      '<path d="M32 31 L36 33 M48 31 L44 33" ' + L + ' stroke-width="2"/><ellipse cx="40" cy="49" rx="10" ry="6" fill="#ffc21a" ' + S + '/>' +
      '<ellipse cx="70" cy="12" rx="4" ry="9" transform="rotate(30 70 12)" fill="#fff" ' + S + '/>',
    wolf: '<polygon points="10,34 14,4 32,22" fill="#7c849c" ' + S + '/><polygon points="70,34 66,4 48,22" fill="#7c849c" ' + S + '/>' +
      '<ellipse cx="40" cy="42" rx="26" ry="22" fill="#7c849c" ' + S + '/><ellipse cx="40" cy="52" rx="14" ry="10" fill="#c3c6d9" ' + S + '/>' +
      '<circle cx="29" cy="36" r="4.5" fill="#ffe800" ' + S + '/><circle cx="51" cy="36" r="4.5" fill="#ffe800" ' + S + '/><circle cx="29" cy="36" r="1.8" fill="' + INK + '"/><circle cx="51" cy="36" r="1.8" fill="' + INK + '"/>' +
      '<path d="M22 28 L34 32 M58 28 L46 32" ' + L + ' stroke-width="2.4"/><ellipse cx="40" cy="46" rx="4.5" ry="3.2" fill="' + INK + '"/>' +
      '<path d="M28 54 Q40 64 52 54 Z" fill="#fff" ' + S + '/><path d="M33 55 l2 4 l2 -4 M43 55 l2 4 l2 -4" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<path d="M68 44 q7 -2 12 1 M68 50 q8 0 12 5" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" opacity=".5"/>',
    goldibear: '<circle cx="18" cy="17" r="9" fill="#b0602c" ' + S + '/><circle cx="62" cy="17" r="9" fill="#b0602c" ' + S + '/>' +
      '<circle cx="40" cy="38" r="24" fill="#b0602c" ' + S + '/><ellipse cx="40" cy="45" rx="11" ry="8" fill="#f2c9a0" ' + S + '/>' + eyes(33, 9) +
      '<ellipse cx="40" cy="42" rx="4" ry="3" fill="' + INK + '"/>' +
      '<path d="M22 52 h36 q0 14 -18 14 q-18 0 -18 -14 Z" fill="#fff" ' + S + '/><ellipse cx="40" cy="52" rx="18" ry="4" fill="#ffe0a0" ' + S + '/>' +
      '<path d="M62 46 L76 40" ' + L + ' stroke-width="3"/><ellipse cx="62" cy="47" rx="4" ry="2.5" fill="#fff" ' + S + '/>',
    gingerbread: '<ellipse cx="10" cy="54" rx="9" ry="6" transform="rotate(-25 10 54)" fill="#c98a4b" ' + S + '/><ellipse cx="70" cy="54" rx="9" ry="6" transform="rotate(25 70 54)" fill="#c98a4b" ' + S + '/>' +
      '<circle cx="40" cy="38" r="25" fill="#c98a4b" ' + S + '/><path d="M18 28 Q20 14 32 12 Q40 8 48 12 Q60 14 62 28" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/>' +
      eyes(34, 9, 3) + '<circle cx="24" cy="42" r="4" fill="#ff52b4" opacity=".7"/><circle cx="56" cy="42" r="4" fill="#ff52b4" opacity=".7"/>' +
      '<path d="M28 46 Q40 58 52 46" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="62" r="3.5" fill="#d00074" ' + S + '/>',
    grincat: '<polygon points="14,30 16,4 38,22" fill="#8a5cd0" ' + S + '/><polygon points="66,30 64,4 42,22" fill="#8a5cd0" ' + S + '/>' +
      '<ellipse cx="40" cy="42" rx="28" ry="22" fill="#8a5cd0" ' + S + '/><path d="M32 22 v7 M40 20 v8 M48 22 v7" ' + L + ' stroke-width="2.2" opacity=".6"/>' +
      '<circle cx="29" cy="37" r="5.5" fill="#ffe800" ' + S + '/><circle cx="51" cy="37" r="5.5" fill="#ffe800" ' + S + '/>' +
      '<ellipse cx="29" cy="37" rx="1.6" ry="4.2" fill="' + INK + '"/><ellipse cx="51" cy="37" rx="1.6" ry="4.2" fill="' + INK + '"/>' +
      '<path d="M14 48 Q40 72 66 48 Q40 56 14 48 Z" fill="#fff" ' + S + '/>',
    pig3: '<polygon points="12,24 18,4 36,18" fill="#ff8fcb" ' + S + '/><polygon points="68,24 62,4 44,18" fill="#ff8fcb" ' + S + '/>' +
      '<circle cx="40" cy="40" r="24" fill="#ff8fcb" ' + S + '/>' + eyes(33, 11) +
      '<ellipse cx="40" cy="47" rx="12" ry="9" fill="#ff52b4" ' + S + '/><ellipse cx="35.5" cy="47" rx="2" ry="3" fill="' + INK + '"/><ellipse cx="44.5" cy="47" rx="2" ry="3" fill="' + INK + '"/>' +
      '<rect x="56" y="50" width="22" height="14" fill="#d9531e" ' + S + '/><path d="M56 57 H78 M64 50 V57 M72 57 V64 M60 57 V64" fill="none" stroke="#fff" stroke-width="1.5"/>',
    hen: '<circle cx="30" cy="12" r="7" fill="#d9531e" ' + S + '/><circle cx="42" cy="8" r="8" fill="#d9531e" ' + S + '/><circle cx="53" cy="13" r="7" fill="#d9531e" ' + S + '/>' +
      '<circle cx="40" cy="38" r="25" fill="#fff8b3" ' + S + '/><circle cx="20" cy="42" r="4" fill="#ff52b4" opacity=".6"/><circle cx="60" cy="42" r="4" fill="#ff52b4" opacity=".6"/>' + eyes(33, 10) +
      '<polygon points="34,41 46,41 40,50" fill="#ffc21a" ' + S + '/><ellipse cx="40" cy="54" rx="4" ry="6" fill="#d9531e" ' + S + '/>' +
      '<ellipse cx="10" cy="56" rx="12" ry="8" fill="#e8b04a" ' + S + '/><path d="M4 52 l5 6 M10 50 l5 6" ' + L + ' stroke-width="1.8"/>',
    frogprince: '<ellipse cx="40" cy="44" rx="28" ry="20" fill="#2aa876" ' + S + '/><circle cx="23" cy="22" r="11" fill="#2aa876" ' + S + '/><circle cx="57" cy="22" r="11" fill="#2aa876" ' + S + '/>' +
      '<circle cx="23" cy="22" r="6.5" fill="#fff"/><circle cx="57" cy="22" r="6.5" fill="#fff"/><circle cx="24" cy="23" r="3.2" fill="' + INK + '"/><circle cx="56" cy="23" r="3.2" fill="' + INK + '"/>' +
      '<path d="M17 48 Q40 66 63 48" ' + L + '/><path d="M31 18 L31 6 L36 12 L40 2 L44 12 L49 6 L49 18 Z" fill="#ffe800" ' + S + '/>' +
      '<circle cx="20" cy="50" r="4" fill="#ff52b4" opacity=".7"/><circle cx="60" cy="50" r="4" fill="#ff52b4" opacity=".7"/>',
    cricket: '<path d="M32 28 Q14 18 8 2 M48 28 Q66 18 72 2" ' + L + ' stroke-width="2"/><ellipse cx="40" cy="46" rx="22" ry="19" fill="#7ac142" ' + S + '/>' +
      '<circle cx="31" cy="42" r="7" fill="#fff" ' + S + '/><circle cx="49" cy="42" r="7" fill="#fff" ' + S + '/><circle cx="32" cy="43" r="3" fill="' + INK + '"/><circle cx="48" cy="43" r="3" fill="' + INK + '"/>' +
      '<path d="M30 54 Q40 62 50 54" ' + L + ' stroke-width="2.2"/><rect x="29" y="6" width="22" height="18" fill="#1d2a5a" ' + S + '/><rect x="29" y="16" width="22" height="4" fill="#ff52b4"/>' +
      '<ellipse cx="40" cy="26" rx="19" ry="4" fill="#1d2a5a" ' + S + '/>',
    goat: '<ellipse cx="14" cy="38" rx="11" ry="5" transform="rotate(-20 14 38)" fill="#e6e8f2" ' + S + '/><ellipse cx="66" cy="38" rx="11" ry="5" transform="rotate(20 66 38)" fill="#e6e8f2" ' + S + '/>' +
      '<path d="M32 24 Q14 24 18 4 Q24 16 36 18 Z" fill="#e8b04a" ' + S + '/><path d="M48 24 Q66 24 62 4 Q56 16 44 18 Z" fill="#e8b04a" ' + S + '/>' +
      '<ellipse cx="40" cy="42" rx="19" ry="22" fill="#fff" ' + S + '/><circle cx="31" cy="37" r="5" fill="#ffe800" ' + S + '/><circle cx="49" cy="37" r="5" fill="#ffe800" ' + S + '/>' +
      '<ellipse cx="31" cy="37" rx="3.5" ry="1.6" fill="' + INK + '"/><ellipse cx="49" cy="37" rx="3.5" ry="1.6" fill="' + INK + '"/>' +
      '<circle cx="36" cy="50" r="1.6" fill="' + INK + '"/><circle cx="44" cy="50" r="1.6" fill="' + INK + '"/><path d="M33 56 Q40 60 47 56" ' + L + ' stroke-width="2"/>' +
      '<polygon points="34,58 46,58 40,70" fill="#fff" ' + S + '/>',
    tortoise: '<ellipse cx="40" cy="52" rx="37" ry="26" fill="#2aa876" ' + S + '/><path d="M14 52 Q40 30 66 52 M40 30 V64 M24 38 L28 60 M56 38 L52 60" fill="none" stroke="' + INK + '" stroke-width="1.8" opacity=".5"/>' +
      '<circle cx="40" cy="36" r="16" fill="#a8c256" ' + S + '/>' + eyes(33, 6) + '<path d="M33 41 Q40 47 47 41" ' + L + ' stroke-width="2"/>' +
      '<path d="M25 28 Q40 20 55 28" fill="none" stroke="#d00074" stroke-width="5" stroke-linecap="round"/>'
  };
  var NAMES = ['puss', 'duckling', 'wolf', 'goldibear', 'gingerbread', 'grincat', 'pig3', 'hen', 'frogprince', 'cricket', 'goat', 'tortoise'];
  /* Real counts from our dataset: [he/him, she/her, it] for the ten most frequent species */
  var DATA = {
    bear: [59, 36, 0], rabbit: [47, 22, 1], mouse: [35, 22, 0], cat: [28, 26, 3], pig: [28, 17, 0],
    dog: [33, 8, 0], bird: [16, 19, 2], fox: [17, 2, 0], elephant: [15, 3, 1], dinosaur: [13, 6, 0]
  };
  var SPECIES = { puss: 'cat', duckling: 'bird', goldibear: 'bear', pig3: 'pig' };
  function stat(name) {
    var sp = SPECIES[name]; if (!sp) return null;
    var d = DATA[sp], t = d[0] + d[1] + d[2];
    function pc(n) { return Math.round(100 * n / t) + '%'; }
    return 'In our data, ' + sp + 's: ' + pc(d[0]) + ' he/him · ' + pc(d[1]) + ' she/her' + (d[2] ? ' · ' + pc(d[2]) + ' it' : '');
  }
  var LINES = {
    puss: 'Puss in Boots: clever and well-heeled.', duckling: 'The Ugly Duckling: just wait.', wolf: 'Big Bad Wolf: huff, puff, pronoun.',
    goldibear: 'Goldilocks’ bear: just right!', gingerbread: 'Run, run, as fast as you can!', grincat: 'Wonderland grin: we’re all mad here.',
    pig3: 'Three Little Pigs: brick by brick.', hen: 'Little Red Hen: who will help?', frogprince: 'The Frog Prince: a royal ribbit.',
    cricket: 'Pinocchio’s cricket: listen up!', goat: 'Billy Goats Gruff: trip-trap!', tortoise: 'Slow and steady wins.'
  };
  var GENERIC = ['He? She? They?', 'Who decides?', 'Keep reading!'];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var counter = 0;
  var sides = [];

  function nextName() { return NAMES[counter++ % NAMES.length]; }
  function svg(name) { return '<svg viewBox="0 0 80 64" width="84" height="67">' + ANIMALS[name] + '</svg>'; }
  function talk(el, name) {
    var st = stat(name);
    var pool = [LINES[name], LINES[name]].concat(st ? [st, st] : [], GENERIC);
    el.querySelector('.critter-bubble').textContent = pool[Math.floor(Math.random() * pool.length)];
    el.classList.remove('wiggle'); void el.offsetWidth;
    el.classList.add('wiggle', 'is-talking');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('is-talking'); }, 1800);
  }

  /* Pop in when scrolled into view, tuck back behind the box when scrolled away */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var el = e.target;
      clearTimeout(el._p);
      if (e.isIntersecting) {
        el._p = setTimeout(function () { el.classList.add('is-popped'); }, el._delay || 0);
      } else {
        el.classList.remove('is-popped');
      }
    });
  }, { threshold: 0.15, rootMargin: '-6% 0px -6% 0px' }) : null;

  function make(name, left, delay, extraClass) {
    var el = document.createElement('span');
    el.className = 'critter' + (extraClass ? ' ' + extraClass : '');
    el.setAttribute('aria-hidden', 'true');
    if (left) el.style.left = left;
    el._delay = delay || 0;
    el.innerHTML = svg(name) + '<span class="critter-bubble"></span>';
    el.addEventListener('click', function () { talk(el, name); });
    if (io && !reduce) { io.observe(el); } else { el.classList.add('is-popped'); }
    return el;
  }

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
    var nav = document.querySelector('.site-navigation');
    if (nav) {
      ['8%', '32%', '58%', '84%'].forEach(function (x, i) { nav.appendChild(make(nextName(), x, 200 + i * 140)); });
    }
    document.querySelectorAll('.explore-card').forEach(function (card, i) {
      card.appendChild(make(nextName(), i % 2 ? '16%' : '66%', 0));
    });
    document.querySelectorAll('.main-content iframe').forEach(function (frame, i) {
      var slot = document.createElement('div');
      slot.className = 'chart-critter';
      slot.appendChild(make(nextName(), i % 2 ? '12%' : '72%', 0));
      frame.parentNode.insertBefore(slot, frame);
    });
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
  });
})();
