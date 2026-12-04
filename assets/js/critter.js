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
    bear: '<circle cx="18" cy="17" r="9" fill="#d9531e" ' + S + '/><circle cx="62" cy="17" r="9" fill="#d9531e" ' + S + '/>' +
      '<circle cx="40" cy="40" r="25" fill="#d9531e" ' + S + '/><ellipse cx="40" cy="48" rx="11" ry="8" fill="#fff8b3" ' + S + '/>' +
      eyes(36, 9) + '<ellipse cx="40" cy="44" rx="4" ry="3" fill="' + INK + '"/>' +
      '<ellipse cx="73" cy="8" rx="6" ry="4.5" fill="#ffe800" ' + S + '/><path d="M70 5 v6 M75 4 v7" ' + L + ' stroke-width="1.8"/>' +
      '<ellipse cx="70" cy="2" rx="3.5" ry="2" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<path d="M2 50 h18 l-2 14 h-14 Z" fill="#c98a4b" ' + S + '/><path d="M2 50 Q11 44 20 50 Q18 56 11 54 Q6 56 2 50 Z" fill="#ffc21a" ' + S + '/>',
    rabbit: '<ellipse cx="28" cy="18" rx="8" ry="17" fill="#fff" ' + S + '/><ellipse cx="52" cy="18" rx="8" ry="17" fill="#fff" ' + S + '/>' +
      '<ellipse cx="28" cy="20" rx="3.5" ry="10" fill="#ff52b4"/><ellipse cx="52" cy="20" rx="3.5" ry="10" fill="#ff52b4"/>' +
      '<circle cx="40" cy="44" r="22" fill="#fff" ' + S + '/>' + eyes(40, 9) + '<ellipse cx="40" cy="48" rx="3.5" ry="2.5" fill="#ff52b4"/>' +
      '<path d="M40 50 V54" ' + L + ' stroke-width="2"/>' +
      '<polygon points="62,54 79,50 70,64" fill="#d9531e" ' + S + '/><path d="M78 50 L76 44 M78 50 L83 46" ' + L + ' stroke="#2aa876" stroke-width="2"/>',
    mouse: '<circle cx="17" cy="22" r="12" fill="#b4b8cc" ' + S + '/><circle cx="17" cy="22" r="6" fill="#ff52b4"/>' +
      '<circle cx="63" cy="22" r="12" fill="#b4b8cc" ' + S + '/><circle cx="63" cy="22" r="6" fill="#ff52b4"/>' +
      '<ellipse cx="40" cy="44" rx="25" ry="20" fill="#b4b8cc" ' + S + '/>' + eyes(40, 9) +
      '<circle cx="40" cy="49" r="3.5" fill="#ff52b4" ' + S + '/><path d="M8 48 L22 49 M72 48 L58 49" ' + L + ' stroke-width="2"/>' +
      '<circle cx="66" cy="54" r="12" fill="#e8b04a" ' + S + '/><circle cx="62" cy="50" r="2" fill="#6b3a1a"/><circle cx="71" cy="55" r="2" fill="#6b3a1a"/><circle cx="63" cy="58" r="1.8" fill="#6b3a1a"/>',
    cat: '<polygon points="12,34 12,10 30,24" fill="#f08a24" ' + S + '/><polygon points="68,34 68,10 50,24" fill="#f08a24" ' + S + '/>' +
      '<ellipse cx="40" cy="44" rx="26" ry="20" fill="#f08a24" ' + S + '/>' +
      '<path d="M32 30 v6 M40 29 v7 M48 30 v6" ' + L + ' stroke-width="2.2" opacity=".5"/>' + eyes(42, 10) +
      '<polygon points="37,48 43,48 40,52" fill="#d00074"/>' +
      '<path d="M10 50 L24 50 M10 57 L24 54 M70 50 L56 50 M70 57 L56 54" ' + L + ' stroke-width="2"/>' +
      '<path d="M24 26 Q26 4 52 8 Q58 16 56 26 Z" fill="#d00074" ' + S + '/><ellipse cx="40" cy="26" rx="20" ry="4" fill="#d00074" ' + S + '/>' +
      '<path d="M54 10 Q70 -2 78 10 Q68 8 58 18 Z" fill="#ffe800" ' + S + '/>',
    pig: '<polygon points="12,24 18,4 36,18" fill="#ff8fcb" ' + S + '/><polygon points="68,24 62,4 44,18" fill="#ff8fcb" ' + S + '/>' +
      '<circle cx="40" cy="40" r="24" fill="#ff8fcb" ' + S + '/>' + eyes(33, 11) +
      '<ellipse cx="40" cy="47" rx="12" ry="9" fill="#ff52b4" ' + S + '/><ellipse cx="35.5" cy="47" rx="2" ry="3" fill="' + INK + '"/><ellipse cx="44.5" cy="47" rx="2" ry="3" fill="' + INK + '"/>',
    dog: '<ellipse cx="15" cy="36" rx="9" ry="17" transform="rotate(12 15 36)" fill="#8a4b24" ' + S + '/><ellipse cx="65" cy="36" rx="9" ry="17" transform="rotate(-12 65 36)" fill="#8a4b24" ' + S + '/>' +
      '<circle cx="40" cy="40" r="23" fill="#e8b04a" ' + S + '/><circle cx="51" cy="33" r="8" fill="#8a4b24"/>' + eyes(36, 9) +
      '<ellipse cx="40" cy="50" rx="12" ry="9" fill="#fff8b3" ' + S + '/><ellipse cx="40" cy="46" rx="4.5" ry="3.2" fill="' + INK + '"/>' +
      '<path d="M37 54 Q40 64 43 54 Z" fill="#ff52b4" ' + S + '/>',
    bird: '<path d="M36 18 Q31 6 41 4 M45 18 Q49 8 56 10" ' + L + '/><circle cx="40" cy="42" r="24" fill="#b4b8cc" ' + S + '/>' +
      '<circle cx="22" cy="48" r="4" fill="#ff52b4" opacity=".6"/><circle cx="58" cy="48" r="4" fill="#ff52b4" opacity=".6"/>' + eyes(37, 10) +
      '<ellipse cx="40" cy="49" rx="10" ry="6" fill="#ffc21a" ' + S + '/>',
    fox: '<polygon points="8,6 32,24 48,24 72,6 66,46 40,62 14,46" fill="#d9531e" ' + S + '/>' +
      '<polygon points="14,46 40,62 66,46 52,38 28,38" fill="#fff" ' + S + '/>' + eyes(34, 11) +
      '<ellipse cx="40" cy="55" rx="4" ry="3" fill="' + INK + '"/>',
    elephant: '<circle cx="12" cy="38" r="16" fill="#b4b8cc" ' + S + '/><circle cx="12" cy="38" r="9" fill="#ff52b4" opacity=".5"/>' +
      '<circle cx="68" cy="38" r="16" fill="#b4b8cc" ' + S + '/><circle cx="68" cy="38" r="9" fill="#ff52b4" opacity=".5"/>' +
      '<circle cx="40" cy="36" r="22" fill="#b4b8cc" ' + S + '/>' + eyes(32, 9) +
      '<path d="M40 42 Q40 62 50 62 Q56 62 54 54" fill="none" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M40 42 Q40 62 50 62 Q56 62 54 54" fill="none" stroke="#b4b8cc" stroke-width="5.5" stroke-linecap="round"/>',
    dinosaur: '<polygon points="22,24 26,8 33,22" fill="#ffe800" ' + S + '/><polygon points="34,20 40,2 46,20" fill="#ffe800" ' + S + '/><polygon points="47,22 54,8 58,24" fill="#ffe800" ' + S + '/>' +
      '<ellipse cx="40" cy="42" rx="27" ry="21" fill="#2aa876" ' + S + '/>' + eyes(35, 11) +
      '<circle cx="34" cy="46" r="1.6" fill="' + INK + '"/><circle cx="46" cy="46" r="1.6" fill="' + INK + '"/>' +
      '<path d="M22 54 Q40 64 58 54" ' + L + ' stroke-width="2.2"/><path d="M30 57 v3 M37 59 v3 M43 59 v3 M50 57 v3" ' + L + ' stroke-width="2"/>' +
      '<circle cx="15" cy="46" r="3.5" fill="#ff52b4" opacity=".6"/><circle cx="65" cy="46" r="3.5" fill="#ff52b4" opacity=".6"/>'
  };
  var NAMES = ['bear', 'rabbit', 'mouse', 'cat', 'pig', 'dog', 'bird', 'fox', 'elephant', 'dinosaur'];
  /* Real counts from our dataset: [he/him, she/her, it] for the ten most frequent species */
  var DATA = {
    bear: [59, 36, 0], rabbit: [47, 22, 1], mouse: [35, 22, 0], cat: [28, 26, 3], pig: [28, 17, 0],
    dog: [33, 8, 0], bird: [16, 19, 2], fox: [17, 2, 0], elephant: [15, 3, 1], dinosaur: [13, 6, 0]
  };
  function stat(name) {
    var d = DATA[name], t = d[0] + d[1] + d[2];
    function pc(n) { return Math.round(100 * n / t) + '%'; }
    return name + ': ' + pc(d[0]) + ' he/him · ' + pc(d[1]) + ' she/her' + (d[2] ? ' · ' + pc(d[2]) + ' it' : '') + ' (' + t + ' records)';
  }
  var LINES = {
    bear: 'Honey, anyone?', rabbit: 'Hop to it!', mouse: 'Got a cookie?', cat: 'Fancy hat, no boots.', pig: 'Oink! Who am I?',
    dog: 'Woof! Good question.', bird: 'Tweet! A close call.', fox: 'Sly stats ahead.', elephant: 'Never forgets a pronoun.', dinosaur: 'Roar! Still counting.'
  };
  var GENERIC = ['He? She? They?', 'Who decides?', 'Keep reading!', 'Peekaboo!'];
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var counter = 0;
  var sides = [];

  function nextName() { return NAMES[counter++ % NAMES.length]; }
  function svg(name) { return '<svg viewBox="0 0 80 64" width="84" height="67">' + ANIMALS[name] + '</svg>'; }
  function talk(el, name) {
    var pool = [stat(name), stat(name), stat(name), LINES[name]].concat(GENERIC);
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
