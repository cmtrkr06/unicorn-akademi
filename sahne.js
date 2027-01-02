// Canli arka plan: her dunyanin kendi manzarasi, katmanli derinlik ve parcaciklar.
'use strict';
window.Sahne = (() => {
  const cv = document.getElementById('scene'), g = cv.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P = {
    math: { sky: ['#1b3a6b', '#4f93c4', '#f8dcc6'], hill: ['#7fb3cc', '#4787ab', '#245a82'], deco: 'crystal', dust: '#dffbff', ac: ['#1d6f97', '#0f4a68'] },
    eng: { sky: ['#3f9fe0', '#a6dcf2', '#fff0cc'], hill: ['#a9dca2', '#68b877', '#388f59'], deco: 'rainbow', dust: '#ffffff', ac: ['#c2396f', '#861f49'] },
    tr: { sky: ['#175c50', '#74bd8c', '#f5edac'], hill: ['#5aa679', '#2f7d5b', '#144d3b'], deco: 'trees', dust: '#fff6a8', ac: ['#17765a', '#0c4f3b'] },
    kesif: { sky: ['#080c30', '#2a2e76', '#8f5398'], hill: ['#4d3d8a', '#342868', '#1d1644'], deco: 'space', dust: '#ffffff', ac: ['#5b45b8', '#38277f'] },
    zeka: { sky: ['#4c2466', '#d15c6e', '#ffc774'], hill: ['#dc9160', '#b25d4e', '#763150'], deco: 'dunes', dust: '#ffe2a8', ac: ['#a8403f', '#702428'] },
    bilsem: { sky: ['#05222f', '#0e5860', '#6fc79b'], hill: ['#2d6f74', '#184c56', '#0a2c37'], deco: 'aurora', dust: '#c9ffe6', ac: ['#0f6b72', '#084449'] }
  };
  let W = 0, H = 0, D = 1, cur = 'math', prev = null, mix = 1, tiltX = 0, aimX = 0, cache = {}, motes = [], last = 0;
  const rnd = (s) => { let x = s; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
  const layer = (fn) => { const c = document.createElement('canvas'); c.width = Math.ceil((W + 120) * D); c.height = Math.ceil(H * D); const x = c.getContext('2d'); x.scale(D, D); fn(x, W + 120); return c; };

  const ridge = (x, w, base, amp, seed, flat) => {
    x.beginPath(); x.moveTo(0, H);
    for (let i = 0; i <= w; i += 8) x.lineTo(i, base - amp * (Math.sin(i * .0042 + seed) * .6 + Math.sin(i * .0095 + seed * 2.3) * .3 + (flat ? 0 : Math.sin(i * .021 + seed * 5) * .12)));
    x.lineTo(w, H); x.closePath();
  };
  const fillGrad = (x, c, y0) => { const q = x.createLinearGradient(0, y0, 0, H); q.addColorStop(0, c); q.addColorStop(1, '#0c1538'); x.globalAlpha = 1; x.fillStyle = c; x.fill(); x.globalAlpha = .35; x.fillStyle = q; x.fill(); x.globalAlpha = 1; };

  function back(id) {
    const p = P[id];
    return layer((x, w) => {
      const s = x.createLinearGradient(0, 0, 0, H * .82); p.sky.forEach((c, i) => s.addColorStop(i / 2, c)); x.fillStyle = s; x.fillRect(0, 0, w, H);
      const r = rnd(id.length * 977 + 13);
      const sun = (cx, cy, rad, c) => { const q = x.createRadialGradient(cx, cy, 0, cx, cy, rad * 5); q.addColorStop(0, c); q.addColorStop(.2, c + 'aa'); q.addColorStop(1, c + '00'); x.fillStyle = q; x.fillRect(0, 0, w, H); };
      if (p.deco === 'space' || p.deco === 'aurora') for (let i = 0; i < 190; i++) { x.globalAlpha = .25 + r() * .75; x.fillStyle = '#fff'; x.beginPath(); x.arc(r() * w, r() * H * .75, r() * 1.7 + .3, 0, 7); x.fill(); }
      x.globalAlpha = 1;
      if (p.deco === 'space') {
        const cx = w * .8, cy = H * .27, R = Math.min(w, H) * .13; x.save(); x.translate(cx, cy); x.rotate(-.35);
        const ring = (a, b) => { x.beginPath(); x.ellipse(0, 0, R * 1.95, R * .46, 0, a, b); x.lineWidth = R * .2; x.strokeStyle = '#f0d9b5cc'; x.stroke(); };
        ring(Math.PI, 7 - .72); const q = x.createRadialGradient(-R * .4, -R * .4, R * .1, 0, 0, R * 1.1); q.addColorStop(0, '#ffe9bd'); q.addColorStop(1, '#c9704f'); x.fillStyle = q; x.beginPath(); x.arc(0, 0, R, 0, 7); x.fill(); ring(0, Math.PI); x.restore();
        sun(w * .18, H * .2, 26, '#cdbbff');
      } else if (p.deco === 'rainbow') {
        sun(w * .16, H * .2, 46, '#fff6c8');
        ['#ff6b6b', '#ffb03a', '#ffe066', '#5ecf87', '#4fa8ec', '#9a78e8'].forEach((c, i) => { x.globalAlpha = .42; x.strokeStyle = c; x.lineWidth = 15; x.beginPath(); x.arc(w * .6, H * .86, H * .62 - i * 15, Math.PI, 7); x.stroke(); }); x.globalAlpha = 1;
      } else if (p.deco === 'aurora') {
        for (let k = 0; k < 3; k++) { for (let i = 0; i < w; i += 5) { const y = H * (.16 + k * .09) + Math.sin(i * .006 + k * 2) * 42 + Math.sin(i * .017 + k) * 14, q = x.createLinearGradient(0, y - 120, 0, y + 40), c = ['#7affc4', '#63d7ff', '#c69bff'][k]; q.addColorStop(0, c + '00'); q.addColorStop(.8, c + '33'); q.addColorStop(1, c + '00'); x.fillStyle = q; x.fillRect(i, y - 120, 5, 160); } }
      } else sun(w * (p.deco === 'dunes' ? .74 : .24), H * (p.deco === 'dunes' ? .5 : .26), p.deco === 'dunes' ? 64 : 40, p.deco === 'dunes' ? '#fff0c0' : '#fffbe0');
      if (p.deco !== 'space' && p.deco !== 'aurora') for (let i = 0; i < 9; i++) { const cx = r() * w, cy = H * (.08 + r() * .34), z = 26 + r() * 40; x.fillStyle = p.deco === 'dunes' ? '#ffd9c455' : '#ffffff88'; x.beginPath(); for (let k = 0; k < 6; k++) { const a = cx + (k - 2.5) * z * .62, b = z * (k === 0 || k === 5 ? .36 : .5 + r() * .3); x.moveTo(a + b, cy); x.arc(a, cy, b, Math.PI, 0); } x.fill(); }
    });
  }
  function hill(id, k) {
    const p = P[id], base = H * [.62, .74, .88][k], amp = [70, 54, 40][k], seed = id.length * 1.7 + k * 2.1, r = rnd(id.length * 311 + k * 71 + 5), flat = p.deco === 'dunes';
    const yAt = (i) => base - amp * (Math.sin(i * .0042 + seed) * .6 + Math.sin(i * .0095 + seed * 2.3) * .3);
    return layer((x, w) => {
      const n = [9, 8, 7][k], z = [.55, .85, 1.35][k];
      const deco = () => { for (let i = 0; i < n; i++) {
        const a = (i + .2 + r() * .6) * w / n, y = yAt(a) + 8; x.save(); x.translate(a, y); x.scale(z, z);
        if (p.deco === 'trees' || (p.deco === 'rainbow' && k > 0)) { x.fillStyle = '#3d2a1e'; x.fillRect(-5, -34, 10, 40); ['#0f4a38', '#1b6a4c', '#2f8f62'].forEach((c, j) => { x.fillStyle = p.deco === 'trees' ? c : ['#3f8f55', '#58ab66', '#7cc77c'][j]; x.beginPath(); if (p.deco === 'trees') { x.moveTo(-42 + j * 9, -24 - j * 32); x.quadraticCurveTo(0, -40 - j * 32, 42 - j * 9, -24 - j * 32); x.lineTo(0, -94 - j * 26); } else x.arc([-16, 16, 0][j], [-50, -48, -68][j], 25, 0, 7); x.fill(); }); }
        else if (p.deco === 'crystal' || p.deco === 'aurora') { [[-22, 52, -.35], [20, 64, .3], [0, 104, 0]].forEach(([dx, h, rot], j) => { x.save(); x.translate(dx, 6); x.rotate(rot); const q = x.createLinearGradient(0, -h, 0, 0); q.addColorStop(0, p.deco === 'crystal' ? '#e9ffff' : '#d8fff0'); q.addColorStop(1, p.deco === 'crystal' ? ['#8f7be0', '#4f9fd0', '#3fbcc8'][j] : '#2c8f8f'); x.globalAlpha = .9; x.fillStyle = q; x.beginPath(); x.moveTo(-13, 0); x.lineTo(-15, -h * .7); x.lineTo(0, -h); x.lineTo(15, -h * .7); x.lineTo(13, 0); x.fill(); x.globalAlpha = .4; x.fillStyle = '#fff'; x.beginPath(); x.moveTo(-15, -h * .7); x.lineTo(0, -h); x.lineTo(-2, 0); x.lineTo(-13, 0); x.fill(); x.restore(); }); }
        else if (p.deco === 'space') { x.fillStyle = '#ffffff14'; x.beginPath(); x.ellipse(0, 26, 46, 13, 0, 0, 7); x.fill(); x.fillStyle = '#00000030'; x.beginPath(); x.ellipse(4, 29, 36, 9, 0, 0, 7); x.fill(); }
        else if (p.deco === 'dunes' && i % 2) { x.fillStyle = ['#a85848', '#843a4c', '#54213e'][k]; x.beginPath(); x.moveTo(-34, 8); x.lineTo(-26, -58); x.quadraticCurveTo(-8, -76, 10, -60); x.lineTo(16, -30); x.lineTo(30, -26); x.lineTo(36, 8); x.fill(); }
        x.restore(); } };
      if (p.deco !== 'space') deco();
      ridge(x, w, base, amp, seed, flat); fillGrad(x, p.hill[k], base - amp);
      if (p.deco === 'space') deco();
    });
  }
  const get = (id) => cache[id] || (cache[id] = [back(id), hill(id, 0), hill(id, 1), hill(id, 2)]);

  function size() { W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 2); cv.width = W * D; cv.height = H * D; cache = {}; motes = Array.from({ length: 46 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.6, s: .2 + Math.random() * .7, p: Math.random() * 7 })); draw(0, true); }
  function paint(id, a) { g.globalAlpha = a; get(id).forEach((c, i) => g.drawImage(c, (-60 + tiltX * [6, 16, 32, 56][i]) * D, 0)); g.globalAlpha = 1; }
  function draw(t, still) {
    tiltX += (aimX - tiltX) * .06; if (mix < 1) mix = Math.min(1, mix + .035);
    if (mix < 1 && prev) paint(prev, 1); paint(cur, mix);
    g.fillStyle = P[cur].dust;
    for (const m of motes) { if (!still) { m.y -= m.s * .5; m.x += Math.sin(t / 1400 + m.p) * .3; if (m.y < -8) { m.y = H + 8; m.x = Math.random() * W; } } g.globalAlpha = .25 + .55 * Math.abs(Math.sin(t / 1100 + m.p)); g.beginPath(); g.arc(m.x * D, m.y * D, m.r * D, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  }
  function loop(t) { requestAnimationFrame(loop); if (document.hidden || t - last < 30) return; if (calm && mix === 1) return; last = t; draw(t); }
  function set(id) { if (!P[id] || id === cur) return; prev = cur; cur = id; mix = 0; apply(); setTimeout(() => { for (const k in cache) if (k !== cur && k !== prev) delete cache[k]; }, 1200); }
  function apply() { const s = document.documentElement.style; s.setProperty('--ac', P[cur].ac[0]); s.setProperty('--ac2', P[cur].ac[1]); document.querySelector('meta[name=theme-color]').content = P[cur].sky[0]; }

  // Kutlama: konfeti
  const fx = document.getElementById('fx'), f = fx.getContext('2d'); let bits = [], on = false;
  function burst(n, x, y) {
    if (calm) return; fx.width = W; fx.height = H; x = x ?? W / 2; y = y ?? H * .55;
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 4 + Math.random() * 12; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 7, r: Math.random() * 6, w: 7 + Math.random() * 10, c: ['#ffc02e', '#ff6b8f', '#4fd0b0', '#5fa8ff', '#b58cff', '#ffffff'][i % 6], l: 1, k: i % 3 }); }
    if (!on) { on = true; requestAnimationFrame(tick); }
  }
  function tick() {
    f.clearRect(0, 0, W, H); bits = bits.filter((b) => b.l > 0 && b.y < H + 30);
    for (const b of bits) { b.x += b.vx; b.y += b.vy; b.vy += .36; b.vx *= .985; b.r += .12; b.l -= .011; f.save(); f.globalAlpha = Math.max(0, Math.min(1, b.l * 2)); f.translate(b.x, b.y); f.rotate(b.r); f.fillStyle = b.c; if (b.k === 0) f.fillRect(-b.w / 2, -b.w / 4, b.w, b.w / 2); else if (b.k === 1) { f.beginPath(); f.arc(0, 0, b.w / 2.6, 0, 7); f.fill(); } else { f.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? b.w * .32 : b.w * .75, a = i * .628; f.lineTo(Math.cos(a) * q, Math.sin(a) * q); } f.fill(); } f.restore(); }
    if (bits.length) requestAnimationFrame(tick); else { on = false; f.clearRect(0, 0, W, H); }
  }
  addEventListener('resize', size); addEventListener('pointermove', (e) => { aimX = -(e.clientX / W - .5) * 1.4; }, { passive: true });
  size(); apply(); requestAnimationFrame(loop);
  return { set, burst, scroll: (v) => { aimX = -v; } };
})();
