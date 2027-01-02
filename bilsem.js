// BILSEM'e hazirlik: ozgun dusunme becerisi sorulari + MEB 1. sinif tartma ve konum dersleri. (ES5)
// Sorular gercek BILSEM sorusu degildir; MEB uygulama icerigini yayimlamiyor.
(function() {
  'use strict';
  var NB = window.NB, H = NB.H, SVGS = NB.SVGS, randInt = NB.randInt, pickOne = NB.pickOne, shuffle = NB.shuffle;
  var svg = H.svg, mk = H.mk;

  NB.WORLDS.push({ id: 'bilsem', name: 'BİLSEM', icon: 'crown' });
  function L(id, world, icon, title, desc, color) { NB.LESSONS.push({ id: id, world: world, icon: icon, title: title, desc: desc, color: color }); }
  L('m_mass', 'math', 'n_rock', 'Fındık\'ın Terazisi', 'Ağır ve hafif', 't-orange');
  L('m_pos', 'math', 'findik', 'Fındık Nerede?', 'Konum ve yön', 't-purple');
  L('b_series', 'bilsem', 'star', 'Şekil Dizisi', 'Kuralı bul, devam et', 't-pink');
  L('b_matrix', 'bilsem', 'shape_square', 'Kayıp Parça', 'Tabloyu tamamla', 't-blue');
  L('b_analogy', 'bilsem', 'n_crystal', 'Eşini Kur', 'O böyleyse bu nasıl?', 't-teal');
  L('b_rotate', 'bilsem', 'n_rocket', 'Dönen Şekil', 'Zihninde döndür', 't-orange');
  L('b_mirror', 'bilsem', 'n_butterfly', 'Ayna Sarayı', 'Simetriyi bul', 't-purple');
  L('b_recall', 'bilsem', 'n_lamp', 'Aklında Tut', 'Bak ve hatırla', 't-gold');
  L('b_focus', 'bilsem', 'b_eye', 'Kartal Gözü', 'Dikkatle say', 't-green');
  L('b_logic', 'bilsem', 'n_rock', 'Denge Bilmecesi', 'Mantık yürüt', 't-rose');
  NB.QUEST.push('m_mass', 'm_pos', 'b_series', 'b_matrix', 'b_analogy', 'b_mirror');
  NB.BILSEM = ['b_series', 'b_matrix', 'b_analogy', 'b_rotate', 'b_mirror', 'b_recall', 'b_focus', 'b_logic'];

  var COL = ['#ff6b5e', '#2fb3a0', '#ffc02e', '#6f5ae0', '#3f8fe0'];
  var PATH = {
    circle: '<circle cx="50" cy="50" r="36"/>', square: '<rect x="17" y="17" width="66" height="66" rx="5"/>', tri: '<path d="M50 12 L88 84 H12 Z"/>',
    star: '<path d="M50 8 L62 37 L93 39 L69 59 L77 90 L50 73 L23 90 L31 59 L7 39 L38 37 Z"/>', drop: '<path d="M50 6 Q84 50 78 68 A29 29 0 0 1 22 68 Q16 50 50 6 Z"/>',
    flag: '<path d="M24 8 H34 V16 L82 32 L34 52 V94 H24 Z"/>', ell: '<path d="M22 10 H48 V64 H82 V90 H22 Z"/>'
  };
  var PLAIN = ['circle', 'square', 'tri', 'star', 'drop'];
  // f: {s: sekil, c: renk, r: donus, n: adet, z: boyut}
  function F(s, c, r, n, z) { return { s: s, c: c, r: r || 0, n: n || 1, z: z || 1 }; }
  function one(f) { return '<g transform="rotate(' + f.r + ' 50 50)" fill="' + COL[f.c] + '" stroke="#2a2358" stroke-width="4" stroke-linejoin="round">' + PATH[f.s] + '</g>'; }
  function fig(f) {
    var P = [null, [[0, 0, 1]], [[2, 26, 0.48], [50, 26, 0.48]], [[26, 2, 0.48], [2, 50, 0.48], [50, 50, 0.48]], [[2, 2, 0.48], [50, 2, 0.48], [2, 50, 0.48], [50, 50, 0.48]], [[2, 2, 0.38], [60, 2, 0.38], [31, 31, 0.38], [2, 60, 0.38], [60, 60, 0.38]]][f.n], h = '', i, k;
    for (i = 0; i < P.length; i++) { k = P[i][2] * f.z; h += '<g transform="translate(' + (P[i][0] + P[i][2] * 50 * (1 - f.z)) + ' ' + (P[i][1] + P[i][2] * 50 * (1 - f.z)) + ') scale(' + k + ')">' + one(f) + '</g>'; }
    return svg(h);
  }
  function key(f) { var turn = f.s === 'circle' ? 0 : (f.s === 'square' ? f.r % 90 : f.r % 360); return [f.s, f.c, turn, f.n, f.z].join('|'); }
  function opts(right, cand, want) {
    var out = [{ html: fig(right), cls: 'icon-ans' }], seen = {}, i, guard = 0, f; seen[key(right)] = 1;
    function put(x) { if (out.length < want && !seen[key(x)]) { seen[key(x)] = 1; out.push({ html: fig(x), cls: 'icon-ans' }); } }
    for (i = 0; i < cand.length; i++) put(cand[i]);
    while (out.length < want && guard++ < 60) { f = F(right.s, randInt(0, 4), right.r, right.n, right.z); if (guard > 20) f.s = pickOne(PLAIN); put(f); }
    return out;
  }
  function cell(h, cls) { return '<div class="stone fig ' + (cls || '') + '">' + h + '</div>'; }
  function row(list) { var h = '<div class="stone-row">', i; for (i = 0; i < list.length; i++) h += cell(fig(list[i])); return h + cell('?', 'mystery') + '</div>'; }
  function two(a, n) { return shuffle(a).slice(0, n); }

  // Kareli sekiller (donus / ayna)
  var POLY = [[[0, 0], [0, 1], [0, 2], [1, 2]], [[0, 0], [0, 1], [1, 1], [1, 2]], [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]], [[0, 0], [1, 0], [0, 1], [0, 2], [0, 3]], [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]], [[0, 0], [0, 1], [0, 2], [0, 3], [1, 2]]];
  function poly(p, flip, rot, color) {
    var q = [], i, x, y, k, mx = 0, my = 0, nx = 99, ny = 99, u, h = '';
    for (i = 0; i < p.length; i++) { x = flip ? -p[i][0] : p[i][0]; y = p[i][1]; for (k = 0; k < rot; k++) { u = x; x = -y; y = u; } q.push([x, y]); nx = Math.min(nx, x); ny = Math.min(ny, y); }
    for (i = 0; i < q.length; i++) { q[i][0] -= nx; q[i][1] -= ny; mx = Math.max(mx, q[i][0]); my = Math.max(my, q[i][1]); }
    for (i = 0; i < q.length; i++) h += '<rect x="' + (50 - (mx + 1) * 11 + q[i][0] * 22) + '" y="' + (50 - (my + 1) * 11 + q[i][1] * 22) + '" width="22" height="22" rx="3" fill="' + color + '" stroke="#2a2358" stroke-width="3"/>';
    return svg(h);
  }
  function gridArt(g, c) { var h = '', x, y; for (y = 0; y < 4; y++) for (x = 0; x < 3; x++) h += '<rect x="' + (17 + x * 22) + '" y="' + (6 + y * 22) + '" width="22" height="22" fill="' + (g[y][x] ? c : '#ffffff') + '" stroke="#8a84a8" stroke-width="2"/>'; return svg(h); }
  function flipH(g) { var o = [], y; for (y = 0; y < 4; y++) o.push([g[y][2], g[y][1], g[y][0]]); return o; }
  function gkey(g) { return g[0].join('') + g[1].join('') + g[2].join('') + g[3].join(''); }

  function seesaw(a, b, tilt) {
    return '<svg class="seesaw" viewBox="0 0 300 170" xmlns="http://www.w3.org/2000/svg"><path d="M150 92 L176 160 H124 Z" fill="#8f6bea" stroke="#4a2f9e" stroke-width="4"/><g transform="rotate(' + tilt + ' 150 92)"><rect x="20" y="86" width="260" height="12" rx="6" fill="#c28a45" stroke="#7a4f1e" stroke-width="3"/><g transform="translate(26 18) scale(0.68)">' + inner(a) + '</g><g transform="translate(206 18) scale(0.68)">' + inner(b) + '</g></g></svg>';
  }
  function inner(id) { return SVGS[id].replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''); }
  var TABLE = '<rect x="48" y="104" width="104" height="14" rx="5" fill="#c28a45" stroke="#7a4f1e" stroke-width="4"/><path d="M60 118 V184 M140 118 V184" stroke="#7a4f1e" stroke-width="9" stroke-linecap="round"/>';
  var POS = [['üstünde', 66, 36], ['altında', 66, 120], ['sağında', 152, 120], ['solunda', -20, 120]];
  function place(p) { return svg('<rect x="-22" y="0" width="244" height="200" fill="none"/>' + '<g transform="scale(0.86) translate(16 14)">' + TABLE + '<g transform="translate(' + p[1] + ' ' + p[2] + ') scale(0.34)">' + inner('findik') + '</g></g>', 200); }

  var PAIRS = [['w_rain', 'n_umbrella'], ['n_moon', 'n_lamp'], ['b_eye', 'rainbow'], ['n_ear', 'n_drum'], ['n_bee', 'n_flower'], ['w_pencil', 'w_book'], ['an_fish', 'fd_water']];
  var SK = { b_series: 'BİLSEM: Örüntü', b_matrix: 'BİLSEM: Matris', b_analogy: 'BİLSEM: Benzerlik Kurma', b_rotate: 'BİLSEM: Döndürme', b_mirror: 'BİLSEM: Simetri', b_recall: 'BİLSEM: Görsel Hafıza', b_focus: 'BİLSEM: Dikkat', b_logic: 'BİLSEM: Mantık' };

  NB.makeExtra = function(id, t) {
    var a, b, c, i, n, s, r, list, g, u, h, seen;
    if (id === 'm_mass') {
      list = shuffle([['n_rock', 9], ['w_book', 5], ['n_leaf', 1], ['n_ball', 4], ['n_car', 12], ['n_drum', 7]]); a = list[0]; b = list[1];
      if (t <= 2) { c = t === 1 ? 1 : randInt(0, 1); r = (a[1] > b[1]) === (c === 1) ? [a[0], b[0]] : [b[0], a[0]]; return mk('Tema 2: Tartma', 'Mat: Ağır ve Hafif', c ? 'Hangisi daha AĞIR?' : 'Hangisi daha HAFİF?', c ? 'Hangisi daha ağır?' : 'Hangisi daha hafif?', seesaw(a[0], b[0], a[1] > b[1] ? -12 : 12), H.pics(r)); }
      c = list[2]; u = [a, b, c].sort(function(x, y) { return y[1] - x[1]; }); i = t === 3 ? 0 : randInt(0, 1) * 2;
      return mk('Tema 2: Tartma', 'Mat: Ağır ve Hafif', i ? 'Üçünün en HAFİFİ hangisi?' : 'Üçünün en AĞIRI hangisi?', i ? 'Üçünün en hafifi hangisi?' : 'Üçünün en ağırı hangisi?', seesaw(u[0][0], u[1][0], -12) + seesaw(u[2][0], u[1][0], 12), H.pics(i ? [u[2][0], u[0][0], u[1][0]] : [u[0][0], u[1][0], u[2][0]]));
    }
    if (id === 'm_pos') {
      list = t === 1 ? POS.slice(0, 2) : shuffle(POS); a = t === 1 ? list[randInt(0, 1)] : list[0]; r = [{ html: place(a), cls: 'icon-ans scene-ans' }];
      u = t === 1 ? POS.slice(0, 3) : list; for (i = 0; i < u.length; i++) if (u[i] !== a) r.push({ html: place(u[i]), cls: 'icon-ans scene-ans' });
      return mk('Tema 5: Konum ve Yön', 'Mat: Konum ve Yön', 'Hangi resimde Fındık masanın ' + a[0].toUpperCase().replace('ALTINDA', 'ALTINDA') + '?', 'Hangi resimde Fındık masanın ' + a[0] + '?', H.bigPic('findik'), r);
    }
    if (id === 'b_series') {
      s = pickOne(PLAIN); c = two([0, 1, 2, 3, 4], 2);
      if (t === 1) { a = F(s, c[0]); b = F(s, c[1]); return mk('Şekil Dizisi', SK[id], 'Sırada hangisi var?', null, row([a, b, a, b]), opts(a, [b, F(pickOne(PLAIN), c[0])], 3)); }
      if (t === 2) return mk('Şekil Dizisi', SK[id], 'Sırada hangisi var?', null, row([F(s, c[0], 0, 1), F(s, c[0], 0, 2), F(s, c[0], 0, 3)]), opts(F(s, c[0], 0, 4), [F(s, c[0], 0, 3), F(s, c[0], 0, 2), F(s, c[1], 0, 4)], 4));
      s = pickOne(['flag', 'ell']); n = t === 3 ? 90 : 45; u = randInt(0, 3) * 90; list = [];
      for (i = 0; i < 5; i++) list.push(F(s, t === 3 ? c[0] : c[i % 2], u + i * n, t === 5 ? 1 + i % 2 : 1));
      a = list[4]; return mk('Şekil Dizisi', SK[id], 'Sırada hangisi var?', null, row(list.slice(0, 4)), opts(a, [F(s, a.c, a.r + 180, a.n), F(s, a.c === c[0] ? c[1] : c[0], a.r, a.n), F(s, a.c, a.r + n, a.n), F(s, a.c, a.r + 90, a.n)], 4));
    }
    if (id === 'b_matrix') {
      n = t <= 3 ? 2 : 3; s = two(PLAIN, n); c = two([0, 1, 2, 3, 4], n); h = '<div class="matrix mx-' + n + '">';
      function at(y, x) { return t === 3 ? F(s[y], c[0], 0, x + 1) : (t === 5 ? F(s[(x + y) % 3], c[y], 0, x + 1) : F(s[y], c[x])); }
      for (a = 0; a < n; a++) { for (b = 0; b < n; b++) h += (a === n - 1 && b === n - 1) ? cell('?', 'mystery') : cell(fig(at(a, b))); h += '<br/>'; }
      u = at(n - 1, n - 1); return mk('Kayıp Parça', SK[id], 'Tablodaki kayıp parça hangisi?', null, h + '</div>', opts(u, [at(n - 1, n - 2), at(n - 2, n - 1), at(n - 2, n - 2)], t === 1 ? 3 : 4));
    }
    if (id === 'b_analogy') {
      if (t >= 3 && randInt(0, 1)) {
        list = shuffle(PAIRS); a = list[0]; b = list[1];
        return mk('Eşini Kur', SK[id], 'Üsttekiler nasıl eşleşmiş? Alttakinin eşini bul!', null, '<div class="stone-row">' + cell(SVGS[a[0]]) + '<span class="math-op">&rarr;</span>' + cell(SVGS[a[1]]) + '<br/>' + cell(SVGS[b[0]]) + '<span class="math-op">&rarr;</span>' + cell('?', 'mystery') + '</div>', H.pics([b[1], list[2][1], list[3][1], list[4][1]]));
      }
      s = two(PLAIN.slice(1), 2); c = two([0, 1, 2, 3, 4], 2); i = t === 1 ? 0 : randInt(0, 3);
      function tr(f) { return i === 0 ? F(f.s, c[1], f.r, f.n) : (i === 1 ? F(f.s, f.c, 0, 1, 0.5) : (i === 2 ? F(f.s, f.c, 0, 2) : F(f.s, f.c, t >= 4 ? 90 : 180))); }
      if (i === 3) s = two(['tri', 'drop', 'flag', 'ell'], 2);
      a = F(s[0], c[0]); b = F(s[1], c[0]); u = tr(b);
      return mk('Eşini Kur', SK[id], 'Üsttekiler nasıl eşleşmiş? Alttakinin eşini bul!', null, '<div class="stone-row">' + cell(fig(a)) + '<span class="math-op">&rarr;</span>' + cell(fig(tr(a))) + '<br/>' + cell(fig(b)) + '<span class="math-op">&rarr;</span>' + cell('?', 'mystery') + '</div>', opts(u, [tr(a), b, a, F(s[1], c[1], 0, 3)], t === 1 ? 3 : 4));
    }
    if (id === 'b_rotate') {
      list = shuffle(t <= 2 ? POLY.slice(0, 4) : POLY); a = list[0]; c = pickOne(COL); n = randInt(1, 3); r = [poly(a, 0, n, c)];
      if (t <= 2) { r.push(poly(list[1], 0, randInt(0, 3), c), poly(list[2], 0, randInt(0, 3), c)); if (t === 2) r.push(poly(list[3], 0, randInt(0, 3), c)); }
      else { u = randInt(0, 3); r.push(poly(a, 1, u, c), poly(a, 1, (u + 1) % 4, c), t === 3 ? poly(list[1], 0, 1, c) : poly(a, 1, (u + 2) % 4, c)); }
      for (i = 0; i < r.length; i++) r[i] = { html: r[i], cls: 'icon-ans' };
      return mk('Dönen Şekil', SK[id], 'Bu şekil dönerse hangisi olur?', null, '<div class="big-pic">' + poly(a, 0, 0, c) + '</div>', r);
    }
    if (id === 'b_mirror') {
      c = pickOne(COL); n = t + 2;
      do { g = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]]; i = 0; while (i < n) { a = randInt(0, 3); b = randInt(0, 2); if (!g[a][b]) { g[a][b] = 1; i++; } } u = flipH(g); } while (gkey(u) === gkey(g));
      r = [{ html: gridArt(u, c), cls: 'icon-ans' }]; seen = {}; seen[gkey(u)] = 1; list = [g, g.slice(0).reverse(), u.slice(0).reverse()];
      function add(x) { if (r.length < (t === 1 ? 3 : 4) && !seen[gkey(x)]) { seen[gkey(x)] = 1; r.push({ html: gridArt(x, c), cls: 'icon-ans' }); } }
      for (i = 0; i < 3; i++) add(list[i]);
      while (r.length < (t === 1 ? 3 : 4)) { h = [u[0].slice(0), u[1].slice(0), u[2].slice(0), u[3].slice(0)]; a = randInt(0, 3); b = randInt(0, 2); h[a][b] = h[a][b] ? 0 : 1; add(h); }
      return mk('Ayna Sarayı', SK[id], 'Aynada hangisi görünür?', null, '<div class="mirror"><div class="big-pic">' + gridArt(g, c) + '</div><span class="mirror-line"></span><div class="big-pic mystery-pic">?</div></div>', r);
    }
    if (id === 'b_recall') return H.game('recall', 'Aklında Tut', SK[id], 'Resimlere iyi bak, aklında tut!', { len: t + 2, t: t });
    if (id === 'b_focus') {
      s = pickOne(PLAIN.slice(1)); c = two([0, 1, 2, 3, 4], 2); a = F(s, c[0]); n = randInt(3, 4 + t); list = [];
      for (i = 0; i < n; i++) list.push(a);
      for (i = 0; i < 6 + t * 3; i++) list.push(t === 1 ? F('circle', c[1]) : (i % 2 ? F(s, c[1]) : F(pickOne(two(PLAIN, 5)) === s ? 'circle' : 'circle', c[0])));
      list = shuffle(list); h = '<div class="count-hint">Aranan: <span class="tiny-fig">' + fig(a) + '</span></div><div class="focus">';
      for (i = 0; i < list.length; i++) h += '<span class="tiny-fig">' + fig(list[i]) + '</span>';
      return mk('Kartal Gözü', SK[id], 'Sadece aranan şekli say! Kaç tane var?', null, h + '</div>', H.nums(n, 1, n + 5));
    }
    if (id === 'b_logic') {
      a = randInt(2, t <= 2 ? 3 : 4); n = t === 1 ? 2 : randInt(2, t <= 3 ? 3 : 4); u = t >= 4 ? 1 : 0;
      function rep(f, k) { var o = '', j; for (j = 0; j < k; j++) o += '<span class="tiny-fig">' + fig(f) + '</span>'; return o; }
      s = F('star', 2); b = F('circle', 4);
      return mk('Denge Bilmecesi', SK[id], 'Kaç top gelirse eşit olur?', null, '<div class="balance">' + rep(s, 1) + '<b>=</b>' + rep(b, a) + '</div><div class="balance">' + rep(s, n) + (u ? '<b>+</b>' + rep(b, 1) : '') + '<b>=</b><b class="qm">?</b></div>', H.nums(a * n + u, 1, 20));
    }
    return null;
  };

  NB.GAMES.recall = function(box, q, api) {
    var pool = shuffle(['an_cat', 'an_dog', 'an_fish', 'n_bee', 'n_turtle', 'n_car', 'n_ball', 'n_rocket', 'n_umbrella', 'fd_apple', 'fd_banana', 'n_flower', 'n_drum', 'n_ship', 'findik', 'aydin']);
    var shown = pool.slice(0, q.len), rest = pool.slice(q.len), absent = q.t >= 2 && randInt(0, 1), right = absent ? rest[0] : shown[0], wrong = absent ? shown.slice(0, 3) : rest.slice(0, 3);
    function look() { var h = '', i; for (i = 0; i < shown.length; i++) h += '<div class="stone fig">' + SVGS[shown[i]] + '</div>'; box.innerHTML = h; window.setTimeout(ask, 2600 + q.len * 700); }
    function ask() {
      if (!api.alive()) return;
      box.innerHTML = '<p class="recall-q">' + (absent ? 'Hangisi YOKTU?' : 'Hangisi VARDI?') + '</p>'; api.say(absent ? 'Hangisi yoktu?' : 'Hangisi vardı?');
      var list = shuffle([right].concat(wrong)), i;
      function add(id) { H.btn('ans-btn icon-ans', SVGS[id], box, function() { if (!api.alive()) return; if (id === right) { this.className += ' correct-pop'; api.win(); } else { api.miss(); shown = shuffle(shown); window.setTimeout(function() { if (api.alive()) look(); }, 1100); } }); }
      for (i = 0; i < list.length; i++) add(list[i]);
    }
    look();
  };
})();
