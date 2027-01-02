// Canli macera dunyasi: krallik resmi gunun farkli saatlerinde, onunde kalintilar, agaclar ve ruzgarda sallanan cimen.
'use strict';
window.Sahne = (() => {
  const cv = document.getElementById('scene'), g = cv.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P = {
    math: { top: '#5d93b8', wash: [['soft-light', ['#ffffff22', '#ffe7ae55']]], grass: ['#3f6b2c', '#6f9a3c', '#b4c65a'], deco: ['arch', 'oak'], mote: 'seed', rays: .2, birds: 1, ac: ['#2f6f4c', '#1a4630'] },
    eng: { top: '#b08aa6', wash: [['multiply', ['#ffdbe6', '#fff0e0', '#f3e3c8']], ['soft-light', ['#ffb9d055', '#ffd9a055']]], grass: ['#47702f', '#7ca145', '#c5cd72'], deco: ['blossom', 'stones'], mote: 'petal', rays: .16, birds: 1, ac: ['#a33a62', '#6c1f3e'] },
    tr: { top: '#34604a', wash: [['multiply', ['#6f9c80', '#a9c890', '#57834e']]], grass: ['#1f4526', '#3a6b34', '#7d9f48'], deco: ['oak', 'pine'], mote: 'seed', rays: .3, birds: 1, ac: ['#24664a', '#123d2b'] },
    kesif: { top: '#131c46', wash: [['multiply', ['#1a2560', '#3d5196', '#2c3c68']]], grass: ['#0d1c2c', '#1b3546', '#35596a'], deco: ['camp', 'pine'], mote: 'fire', stars: 1, ac: ['#3d4f9a', '#232f66'] },
    zeka: { top: '#9c4f3c', wash: [['multiply', ['#dc7650', '#ffc482', '#a8664a']]], grass: ['#4b2f1c', '#875a28', '#d0974a'], deco: ['tower', 'arch'], mote: 'ember', rays: .32, birds: 1, ac: ['#98482a', '#612a17'] },
    bilsem: { top: '#1f4a5c', wash: [['multiply', ['#2f6178', '#86b0a8', '#3c6c5e']]], grass: ['#10332f', '#245a48', '#5d9468'], deco: ['stones', 'arch'], mote: 'fire', stars: .5, ac: ['#14626a', '#0a3d44'] }
  };
  const M = 60, pic = new Image(); let W = 0, H = 0, D = 1, cur = 'math', prev = null, mix = 1, tiltX = 0, aimX = 0, cache = {}, motes = [], blades = [], last = 0;
  const rnd = (s) => { let x = s; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
  const layer = (fn) => { const c = document.createElement('canvas'); c.width = Math.ceil((W + M * 2) * D); c.height = Math.ceil(H * D); const x = c.getContext('2d'); x.scale(D, D); x.lineCap = 'round'; fn(x, W + M * 2); return c; };
  const shade = (x, cs) => { const q = x.createLinearGradient(0, 0, 0, H); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };
  const glow = (x, a, b, r, c, al = 1) => { const q = x.createRadialGradient(a, b, 0, a, b, r); q.addColorStop(0, c); q.addColorStop(1, c.slice(0, 7) + '00'); x.globalAlpha = al; x.fillStyle = q; x.fillRect(a - r, b - r, r * 2, r * 2); x.globalAlpha = 1; };

  function back(id) {
    const p = P[id], r = rnd(id.length * 977 + 13);
    return layer((x, w) => {
      x.fillStyle = shade(x, ['#8fc3e0', '#dbe7c9', '#6f9a4c']); x.fillRect(0, 0, w, H);
      if (pic.naturalWidth) { const z = Math.max(w / 640, H / 360), iw = 640 * z, ih = 360 * z; x.imageSmoothingQuality = 'high'; x.drawImage(pic, (w - iw) * .62, (H - ih) * .5, iw, ih); }
      for (const [mode, cs] of p.wash) { x.globalCompositeOperation = mode; x.fillStyle = shade(x, cs); x.fillRect(0, 0, w, H); }
      x.globalCompositeOperation = 'source-over';
      if (p.stars) {
        for (let i = 0; i < 170 * p.stars; i++) { x.globalAlpha = .3 + r() * .7; x.fillStyle = '#fffbe6'; x.beginPath(); x.arc(r() * w, r() * r() * H * .5, r() * 1.6 + .4, 0, 7); x.fill(); } x.globalAlpha = 1;
        const a = w * .2, b = H * .2, R = Math.min(w, H) * .055; glow(x, a, b, R * 6, '#dfe8ff', .5); x.fillStyle = '#fdf6dc'; x.beginPath(); x.arc(a, b, R, 0, 7); x.fill(); x.fillStyle = '#e6dcbc'; [[-.3, -.2, .2], [.3, .25, .26], [.15, -.45, .12]].forEach(([i, j, k]) => { x.beginPath(); x.arc(a + i * R, b + j * R, k * R, 0, 7); x.fill(); });
      }
      if (p.rays) { x.save(); x.globalCompositeOperation = 'screen'; x.translate(w * .12, -H * .1); for (let i = 0; i < 7; i++) { x.save(); x.rotate(-.95 + i * .13 + r() * .05); const q = x.createLinearGradient(0, 0, 0, H * 1.2); q.addColorStop(0, '#fff0b8'); q.addColorStop(1, '#fff0b800'); x.globalAlpha = p.rays * (.4 + r() * .6); x.fillStyle = q; x.beginPath(); x.moveTo(-8, 0); x.lineTo(8, 0); x.lineTo(50 + r() * 40, H * 1.3); x.lineTo(-40, H * 1.3); x.fill(); x.restore(); } x.restore(); }
    });
  }

  // ---------- Resim gibi kucuk fircalarla cizilen parcalar (0,0 = zemin) ----------
  const tint = { math: '', eng: '', tr: '#16382a66', kesif: '#0b1438b0', zeka: '#6a2a1455', bilsem: '#0b2f3c88' };
  const block = (x, r, a, b, w, h) => { const l = 50 + r() * 16; x.fillStyle = `hsl(${38 + r() * 14} 13% ${l}%)`; x.beginPath(); x.roundRect(a, b, w - 1.5, h - 1.5, 4); x.fill(); x.fillStyle = '#ffffff30'; x.fillRect(a + 3, b + 2, w - 9, 2.5); x.fillStyle = '#2a261c38'; x.fillRect(a + 2, b + h - 6, w - 6, 4); if (r() < .3) { x.fillStyle = `hsl(88 34% ${30 + r() * 14}% / .8)`; x.beginPath(); x.ellipse(a + w * r(), b + 3, 9 + r() * 9, 4 + r() * 4, 0, 0, 7); x.fill(); } };
  const leaves = (x, r, a, b, R, n, hue, sat, lo) => { for (let i = 0; i < n; i++) { const t = r() * 6.28, d = Math.sqrt(r()) * R, u = a + Math.cos(t) * d, v = b + Math.sin(t) * d * .72, up = 1 - (v - b + R) / (2 * R); x.fillStyle = `hsl(${hue + r() * 18 - 9} ${sat}% ${lo + up * 30 * (i / n) + r() * 6}%)`; x.beginPath(); x.ellipse(u, v, R * (.1 + r() * .1), R * (.06 + r() * .07), r() * 3, 0, 7); x.fill(); } };
  const ivy = (x, r, a, b, len) => { for (let i = 0; i < len; i += 5) { x.fillStyle = `hsl(${92 + r() * 24} 38% ${25 + r() * 18}%)`; x.beginPath(); x.ellipse(a + Math.sin(i * .12) * 6 + r() * 6, b + i, 5, 3.4, r() * 3, 0, 7); x.fill(); } };
  const DECO = {
    arch(x, r) { for (const s of [-78, 42]) for (let j = 0; j < (s < 0 ? 8 : 6); j++) block(x, r, s + r() * 3, -22 * (j + 1), 38, 22); for (let i = 0; i < 9; i++) { if (i > 6) continue; const a = Math.PI + i * Math.PI / 10; x.save(); x.translate(-1 + Math.cos(a) * 62, -172 + Math.sin(a) * 58); x.rotate(a + Math.PI / 2); block(x, r, -13, -16, 26, 32); x.restore(); } block(x, r, 92, -22, 44, 24); block(x, r, 104, -42, 30, 20); ivy(x, r, -66, -176, 110); ivy(x, r, 54, -128, 60); },
    tower(x, r) { for (let j = 0; j < 13; j++) for (let i = 0; i < 4; i++) { if (j > 10 && (i + j) % 2) continue; block(x, r, -60 + i * 30 + (j % 2 ? 6 : 0), -22 * (j + 1), 30, 22); } x.fillStyle = '#2b1c16'; x.beginPath(); x.roundRect(-12, -200, 26, 48, [13, 13, 2, 2]); x.fill(); glow(x, 1, -172, 46, '#ffc35c', .8); x.fillStyle = '#2b1c16'; x.beginPath(); x.roundRect(-16, -54, 36, 54, [18, 18, 0, 0]); x.fill(); ivy(x, r, -52, -230, 140); },
    stones(x, r) { [[-74, 96, -.08], [-16, 138, .03], [48, 84, .12]].forEach(([a, h, t]) => { x.save(); x.translate(a, 6); x.rotate(t); const q = x.createLinearGradient(-22, 0, 26, 0); q.addColorStop(0, '#a39c86'); q.addColorStop(1, '#5d5a4e'); x.fillStyle = q; x.beginPath(); x.moveTo(-24, 0); x.quadraticCurveTo(-26, -h, -4, -h - 8); x.quadraticCurveTo(24, -h, 26, 0); x.fill(); x.strokeStyle = '#ffe9a8'; x.lineWidth = 3; x.globalAlpha = .75; x.beginPath(); for (let i = 0; i < 40; i++) { const k = i * .32, d = i * .28; x.lineTo(Math.cos(k) * d, -h * .62 + Math.sin(k) * d); } x.stroke(); x.globalAlpha = 1; x.restore(); leaves(x, r, a, 0, 24, 26, 96, 36, 22); }); },
    tree(x, r, hue, sat, lo) { x.strokeStyle = '#4a3524'; x.lineWidth = 24; x.beginPath(); x.moveTo(0, 6); x.quadraticCurveTo(-8, -60, 4, -120); x.stroke(); x.lineWidth = 11; [[-52, -150], [56, -158], [10, -190]].forEach(([a, b]) => { x.beginPath(); x.moveTo(0, -88); x.quadraticCurveTo(a * .3, -120, a, b); x.stroke(); }); x.strokeStyle = '#7d5c3c'; x.lineWidth = 4; x.beginPath(); x.moveTo(-5, 0); x.quadraticCurveTo(-12, -60, -2, -112); x.stroke(); [[-56, -158, 52], [58, -164, 54], [0, -206, 64], [0, -150, 54]].forEach(([a, b, R]) => leaves(x, r, a, b, R, 190, hue, sat, lo)); },
    oak(x, r) { DECO.tree(x, r, 92, 42, 20); }, blossom(x, r) { DECO.tree(x, r, 342, 66, 60); },
    pine(x, r) { [[-50, .8], [44, 1]].forEach(([a, z]) => { x.fillStyle = '#4a3524'; x.fillRect(a - 6, -40 * z, 12, 46 * z); for (let j = 0; j < 9; j++) { const y = -28 - j * 24 * z, w = (64 - j * 6.4) * z; for (let i = 0; i < 24; i++) { const u = r() * 2 - 1; x.strokeStyle = `hsl(${120 + r() * 26} 34% ${15 + r() * 14 + j}%)`; x.lineWidth = 6 * z; x.beginPath(); x.moveTo(a + u * w * .3, y - 26 * z); x.lineTo(a + u * w, y + Math.abs(u) * 8 + r() * 7); x.stroke(); } } }); },
    camp(x, r) { x.fillStyle = '#b5713f'; x.beginPath(); x.moveTo(-120, 4); x.lineTo(-62, -96); x.lineTo(-4, 4); x.fill(); x.fillStyle = '#7f4a2a'; x.beginPath(); x.moveTo(-62, -96); x.lineTo(-4, 4); x.lineTo(20, -8); x.fill(); x.fillStyle = '#2b1a14'; x.beginPath(); x.moveTo(-84, 4); x.lineTo(-62, -66); x.lineTo(-40, 4); x.fill(); x.strokeStyle = '#4a3020'; x.lineWidth = 9; [[52, 2, 98, -10], [52, -10, 98, 2]].forEach((l) => { x.beginPath(); x.moveTo(l[0], l[1]); x.lineTo(l[2], l[3]); x.stroke(); }); }
  };
  const fires = {};
  function ground(id, k) {
    const p = P[id], r = rnd(id.length * 311 + k * 71 + 5), base = H * [.84, .95][k], amp = [26, 16][k], sd = id.length * 1.7 + k * 2.1, yAt = (i) => base - amp * (Math.sin(i * .004 + sd) * .7 + Math.sin(i * .011 + sd * 2) * .3);
    return layer((x, w) => {
      const put = (name, a, z) => { const c = document.createElement('canvas'), n = 420; c.width = c.height = n * z * D; const y = c.getContext('2d'); y.scale(z * D, z * D); y.translate(n / 2, n - 70); y.lineCap = 'round'; DECO[name](y, r); if (tint[id]) { y.globalCompositeOperation = 'source-atop'; y.fillStyle = tint[id]; y.fillRect(-n, -n, n * 2, n * 2); } x.drawImage(c, a - n * z / 2, yAt(a) + 10 - (n - 70) * z, n * z, n * z); if (name === 'camp') { fires[id] = [a + 75 * z, yAt(a) + 4]; glow(x, a + 75 * z, yAt(a) - 10, 190 * z, '#ffae4a', .7); } };
      const s = Math.min(1.25, H / 760); if (k === 0) { put(p.deco[1], w * .8, s * .72); put(p.deco[1], w * .34, s * .5); } else { put(p.deco[0], w * .115, s * 1.15); put(p.deco[1], w * .93, s * 1.1); }
      x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= w; i += 8) x.lineTo(i, yAt(i)); x.lineTo(w, H); const q = x.createLinearGradient(0, base - amp, 0, H); q.addColorStop(0, p.grass[1]); q.addColorStop(1, p.grass[0]); x.fillStyle = q; x.fill();
      for (let i = 0; i < w * (k ? 1.5 : 1.1); i++) { const a = r() * w, y = yAt(a) + r() * r() * (H - base + amp), h = (7 + r() * 13) * (k ? 1.3 : .8); x.strokeStyle = p.grass[r() < .25 ? 2 : (r() < .6 ? 1 : 0)]; x.globalAlpha = .75; x.lineWidth = 1.6; x.beginPath(); x.moveTo(a, y + 3); x.quadraticCurveTo(a, y - h * .6, a + (r() - .3) * 9, y - h); x.stroke(); }
      x.globalAlpha = 1; for (let i = 0; i < w / 26; i++) { const a = r() * w, y = yAt(a) + 4 + r() * (H - base), c = ['#f7f3e2', '#e2503f', '#8d7be0', '#f6c64a'][Math.floor(r() * 4)], z = k ? 3.4 : 2.3; x.globalAlpha = p.stars ? .55 : .95; x.fillStyle = c; for (let j = 0; j < 5; j++) { x.beginPath(); x.arc(a + Math.cos(j * 1.257) * z, y - 9 + Math.sin(j * 1.257) * z, z * .8, 0, 7); x.fill(); } x.fillStyle = '#ffe28a'; x.beginPath(); x.arc(a, y - 9, z * .6, 0, 7); x.fill(); }
    });
  }
  const get = (id) => cache[id] || (cache[id] = [back(id), ground(id, 0), ground(id, 1)]);

  function size() {
    W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 2); cv.width = W * D; cv.height = H * D; cache = {};
    motes = Array.from({ length: 34 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 1.4 + Math.random() * 2.2, s: .3 + Math.random() * .7, p: Math.random() * 7 }));
    blades = Array.from({ length: Math.round(W / 8) }, (_, i) => ({ x: i * 8 + Math.random() * 8, h: 22 + Math.random() * 40, c: Math.floor(Math.random() * 3), w: 2 + Math.random() * 2.6, p: Math.random() * .8 })); draw(0, true);
  }
  function paint(id, a) { g.globalAlpha = a; get(id).forEach((c, i) => g.drawImage(c, (-M + tiltX * [8, 24, 48][i]) * D, 0)); g.globalAlpha = 1; }
  function mote(m, kind, t) {
    const tw = Math.abs(Math.sin(t / 1100 + m.p));
    if (kind === 'petal') { g.save(); g.translate(m.x, m.y); g.rotate(t / 900 + m.p); g.globalAlpha = .9; g.fillStyle = '#ffc4d6'; g.beginPath(); g.ellipse(0, 0, m.r * 2.4, m.r * 1.3, 0, 0, 7); g.fill(); g.restore(); return; }
    const c = { seed: '#fffbe0', fire: '#e8ff8a', ember: '#ffb45a' }[kind]; g.fillStyle = c; if (kind !== 'seed') { g.globalAlpha = tw * .22; g.beginPath(); g.arc(m.x, m.y, m.r * 5, 0, 7); g.fill(); } g.globalAlpha = .25 + tw * .7; g.beginPath(); g.arc(m.x, m.y, m.r, 0, 7); g.fill();
  }
  function draw(t, still) {
    tiltX += (aimX - tiltX) * .06; if (mix < 1) mix = Math.min(1, mix + .035);
    if (mix < 1 && prev) paint(prev, 1); paint(cur, mix); const p = P[cur]; g.save(); g.scale(D, D);
    if (p.birds) { g.strokeStyle = '#3a3a3aaa'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { const a = ((t * .022 + i * 46) % (W + 500)) - 100, b = H * .2 + i % 2 * 20 + Math.sin(t / 2600 + i) * 12, f = Math.sin(t / 170 + i * 1.7) * 5; g.globalAlpha = .7; g.beginPath(); g.moveTo(a - 9, b - f); g.quadraticCurveTo(a - 3, b - 3, a, b); g.quadraticCurveTo(a + 3, b - 3, a + 9, b - f); g.stroke(); } }
    const fr = fires[cur]; if (fr && p.deco[0] === 'camp') { const a = fr[0] - M + tiltX * 48, b = fr[1]; [['#ff7a2a', 1], ['#ffc04a', .66], ['#fff0b0', .34]].forEach(([c, z], i) => { const h = (46 + Math.sin(t / 90 + i) * 7) * z; g.globalAlpha = .92; g.fillStyle = c; g.beginPath(); g.moveTo(a - 17 * z, b); g.quadraticCurveTo(a - 16 * z, b - h * .6, a + Math.sin(t / 130) * 5, b - h); g.quadraticCurveTo(a + 18 * z, b - h * .5, a + 17 * z, b); g.fill(); }); }
    for (const m of motes) { if (!still) { const dn = p.mote === 'petal' ? 1 : -.6; m.y += m.s * dn; m.x += Math.sin(t / 1400 + m.p) * .4 + .35; if (m.y < -8) m.y = H + 8; if (m.y > H + 9) m.y = -6; if (m.x > W + 8) m.x = -6; } mote(m, p.mote, t); }
    g.globalAlpha = 1; g.lineCap = 'round'; for (const b of blades) { const s = (Math.sin(t / 900 - b.x * .007 + b.p) * .6 + Math.sin(t / 2300 - b.x * .003) * .8 + .5) * b.h * .24; g.strokeStyle = p.grass[b.c]; g.lineWidth = b.w; g.beginPath(); g.moveTo(b.x, H + 4); g.quadraticCurveTo(b.x, H - b.h * .55, b.x + s, H - b.h); g.stroke(); }
    g.restore();
  }
  function loop(t) { requestAnimationFrame(loop); if (document.hidden || t - last < 30) return; if (calm && mix === 1) return; last = t; draw(t); }
  function set(id) { if (!P[id] || id === cur) return; prev = cur; cur = id; mix = 0; apply(); setTimeout(() => { for (const k in cache) if (k !== cur && k !== prev) delete cache[k]; }, 1200); }
  function apply() { const s = document.documentElement.style; s.setProperty('--ac', P[cur].ac[0]); s.setProperty('--ac2', P[cur].ac[1]); document.querySelector('meta[name=theme-color]').content = P[cur].top; }

  // Kutlama: konfeti
  const fx = document.getElementById('fx'), f = fx.getContext('2d'); let bits = [], on = false;
  function burst(n, x, y) {
    if (calm) return; fx.width = W; fx.height = H; x = x ?? W / 2; y = y ?? H * .55;
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = 4 + Math.random() * 12; bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 7, r: Math.random() * 6, w: 7 + Math.random() * 10, c: ['#ffd76a', '#fff3c4', '#8fd07a', '#f2a7c0', '#9fd8e6', '#ffffff'][i % 6], l: 1, k: i % 3 }); }
    if (!on) { on = true; requestAnimationFrame(tick); }
  }
  function tick() {
    f.clearRect(0, 0, W, H); bits = bits.filter((b) => b.l > 0 && b.y < H + 30);
    for (const b of bits) { b.x += b.vx; b.y += b.vy; b.vy += .36; b.vx *= .985; b.r += .12; b.l -= .011; f.save(); f.globalAlpha = Math.max(0, Math.min(1, b.l * 2)); f.translate(b.x, b.y); f.rotate(b.r); f.fillStyle = b.c; if (b.k === 0) { f.beginPath(); f.ellipse(0, 0, b.w * .7, b.w * .3, 0, 0, 7); f.fill(); } else if (b.k === 1) { f.beginPath(); f.arc(0, 0, b.w / 2.6, 0, 7); f.fill(); } else { f.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? b.w * .32 : b.w * .75, a = i * .628; f.lineTo(Math.cos(a) * q, Math.sin(a) * q); } f.fill(); } f.restore(); }
    if (bits.length) requestAnimationFrame(tick); else { on = false; f.clearRect(0, 0, W, H); }
  }
  addEventListener('resize', size); addEventListener('pointermove', (e) => { aimX = -(e.clientX / W - .5) * 1.4; }, { passive: true });
  pic.onload = () => { cache = {}; draw(0, true); }; pic.src = 'bg-kingdom.jpg';
  size(); apply(); requestAnimationFrame(loop);
  return { set, burst, scroll: (v) => { aimX = -v; }, night: () => !!P[cur].stars };
})();
