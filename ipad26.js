// iPadOS 26 uygulamasi: ekranlar, ders akisi, ses, yazi ve cizim.
'use strict';
(() => {
  const NB = window.NB, S = NB.SVGS, $ = (id) => document.getElementById(id), { randInt, pickOne, shuffle } = NB;
  const KEY = 'unicorn_zelda_meb_v4', NAME = 'Nil Burçe', ROUND = 8;
  const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2l3 6.600 7.200.800-5.400 4.800 1.600 7.100L12 17.600l-6.400 3.700 1.600-7.100L1.800 9.400 9 8.600z"/></svg>';

  // ---------- Bu surumun kendi kadrosu ve dili ----------
  S.triforce = S.n_crystal;
  const own = (s) => String(s || '').replace(/Hyrule saati/g, 'Duvar saati').replace(/ in Hyrule/g, '').replace(/Link/g, 'Fındık').replace(/Triforce/g, 'Ay Kristali').replace(/Rupi/g, 'Mücevher').replace(/rupiye/g, 'mücevhere');
  const CAST = [
    { id: 'findik', name: 'Fındık', hi: 'Ben Fındık! Fenerim hazır, gidelim mi?' }, { id: 'aydin', name: 'Kral Aydın', hi: 'Ben Kral Aydın! Işığım yolunu aydınlatsın!' },
    { id: 'unicorn', name: 'Unicorn', hi: 'Ben Unicorn! Kanatlarıma tutun!' }, { id: 'link', name: 'Cesur Şövalye', hi: 'Ben Cesur Şövalye! Maceraya hazırım!' },
    { id: 'zelda', name: 'Prenses', hi: 'Ben Prenses! Birlikte keşfedelim!' }, { id: 'navi', name: 'Orman Perisi', hi: 'Ben Orman Perisi! Beni takip et!' }
  ];
  const photo = (id) => NB.PORTRAITS[id] || `<img src="${NB.BUDDY_IMGS[id] || 'hero-unicorn.jpg'}" alt="">`;
  const SNAME = { s_triforce: 'Büyük Kristal', s_link: 'Cesur Şövalye', s_zelda: 'Prenses', s_navi: 'Orman Perisi', s_korok: 'Yaprak Ruhu', s_rupee_g: 'Yeşil Mücevher', s_rupee_p: 'Pembe Mücevher', s_rainbow: 'Gökkuşağı' };
  const sticker = (c) => ({ name: SNAME[c.id] || c.name, art: NB.BUDDY_IMGS[c.svg] ? `<img src="${NB.BUDDY_IMGS[c.svg]}" alt="">` : S[c.svg] });
  const story = NB.STORY_CHAPTERS.slice(5).map((c) => ({ ...c, need: 0 }));
  NB.STORY_CHAPTERS.length = 0; NB.STORY_CHAPTERS.push(...story);

  // ---------- Dersler ----------
  const B = (id, world, icon, title, desc) => ({ id, world, icon, title, desc, base: true });
  const BASE = [
    B('m_count', 'math', 'rupee_green', 'Sayma', 'Sayılar, ritmik sayma'), B('m_add', 'math', 'unicorn', 'Toplama', 'Birlikte kaç eder?'), B('m_sub', 'math', 'heart', 'Uçan Kalpler', 'Çıkarma'), B('m_compare', 'math', 'n_crystal', 'Karşılaştırma', 'Az mı, çok mu?'),
    B('m_pattern', 'math', 'rainbow', 'Örüntü', 'Kuralı bul'), B('m_missing', 'math', 'star', 'Sayı Köprüsü', 'Kayıp sayı'), B('m_shapes', 'math', 'shape_triangle', 'Şekiller ve Saat', 'Geometri'), B('m_data', 'math', 'chart_icon', 'Hazine Grafiği', 'Veri okuma'),
    B('e_t1', 'eng', 'w_school', '1. School Life', 'Okul'), B('e_t2', 'eng', 'w_pencil', '2. Classroom', 'Renk ve sayı'), B('e_t3', 'eng', 'w_sun', '3. Personal Life', 'Vücut ve hava'), B('e_t4', 'eng', 'f_mother', '4. Family Life', 'Aile'), B('e_t5', 'eng', 'an_cat', '5. Homes & Pets', 'Ev ve hayvan'), B('e_t6', 'eng', 'fd_apple', '6. Food & Phonics', 'Yiyecek ve harf')
  ];
  const PRO = [
    { id: 'p_num', world: 'math', icon: 'w_pencil', title: 'Rakam Yaz', desc: 'Kalemle çiz' }, { id: 'p_rain', world: 'math', icon: 'rupee_pink', title: 'Kristal Yağmuru', desc: 'Hızlı topla, patlat' }, { id: 'p_trace', world: 'tr', icon: 'n_flower', title: 'Harf Bahçesi', desc: 'Harfleri yaz' }
  ];
  const ALL = [...PRO, ...NB.LESSONS, ...BASE], lessonOf = (id) => ALL.find((l) => l.id === id);
  const QUEST = [...NB.QUEST, ...BASE.map((l) => l.id), 'p_rain'];

  // ---------- Kayit ----------
  const st = { stars: 0, mathRight: 0, engRight: 0, newRight: 0, streak: 0, buddy: 'findik', level: 'kolay', world: 'math', music: true, voice: true, recorded: false, stickers: [], skillHits: {}, skillMiss: {}, tiers: {}, tierStreak: {}, storySeen: 0, seen: -1, mocks: [] };
  try { Object.assign(st, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const tierOf = (id) => Math.min(5, Math.max(1, st.tiers[id] || 1));

  // ---------- Ses ----------
  let ac, out, wet, recs = {}, src, mtimer;
  function audio() {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createDynamicsCompressor(); out.connect(ac.destination);
      const n = ac.sampleRate * 2.2, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; }
      const rv = ac.createConvolver(); rv.buffer = b; wet = ac.createGain(); wet.gain.value = .35; wet.connect(rv); rv.connect(out);
    }
    if (ac.state !== 'running') ac.resume().catch(() => {});
    return ac;
  }
  function tone(f, at = 0, len = .5, vol = .14, type = 'sine') {
    const c = audio(), t = c.currentTime + at, o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), g2 = c.createGain();
    o.type = type; o.frequency.value = f; o2.frequency.value = f * 3; g2.gain.value = .12; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g); o2.connect(g2).connect(g); g.connect(out); g.connect(wet); o.start(t); o2.start(t); o.stop(t + len + .05); o2.stop(t + len + .05);
  }
  const PENTA = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784, 880, 1046.5], note = (n) => tone(PENTA[(n + 4) % PENTA.length], 0, .6, .16, 'triangle');
  const good = () => [5, 7, 8, 10].forEach((n, i) => tone(PENTA[n], i * .07, .5, .13, 'triangle')), oops = () => { tone(311, 0, .25, .09); tone(277, .12, .35, .08); }, tap = () => tone(660, 0, .12, .06, 'triangle');
  const SHIFT = { math: 1, eng: 1.122, tr: .891, kesif: .749, zeka: .944, bilsem: .841 }; let walk = 5;
  function music(on) {
    clearInterval(mtimer); if (!on) return;
    mtimer = setInterval(() => { if (document.hidden || !st.music || speaking()) return; walk = Math.max(0, Math.min(9, walk + randInt(-2, 2))); const k = SHIFT[st.world] || 1; tone(PENTA[walk] * k, 0, 2.4, .028); if (Math.random() < .3) tone(PENTA[walk % 5] * k / 2, 0, 4, .03); }, 720);
  }
  const synth = window.speechSynthesis; let voices = [], sayT;
  const loadV = () => { voices = synth ? synth.getVoices() : []; }; if (synth) { loadV(); synth.onvoiceschanged = loadV; }
  const voiceFor = (l) => { const v = voices.filter((x) => x.lang.toLowerCase().startsWith(l.slice(0, 2))); return v.find((x) => /premium|enhanced|siri|geliş/i.test(x.name)) || v.find((x) => x.lang.replace('_', '-') === l) || v[0]; };
  const speaking = () => !!src || !!(synth && synth.speaking);
  function hush() { clearTimeout(sayT); if (src) { try { src.stop(); } catch (e) {} src = null; } if (synth && (synth.speaking || synth.pending)) synth.cancel(); }
  // Kayitli ses: mp3 icinden sadece gereken parca calinir.
  async function rec(text, tk) {
    for (const f of ['yeni', 'sayilar']) {
      const seg = (NB.REC_CLIPS[f] || {})[text]; if (!seg) continue;
      recs[f] ||= fetch(NB.VOICE_FILES[f]).then((r) => r.arrayBuffer()).then((b) => audio().decodeAudioData(b)).catch(() => { recs[f] = null; });
      const buf = await recs[f]; if (!buf || tk !== token) return true;
      src = ac.createBufferSource(); src.buffer = buf; src.connect(out); const me = src; src.onended = () => { if (src === me) src = null; }; src.start(0, seg[0], seg[1] - seg[0] + .05); return true;
    }
    return false;
  }
  let token = 0;
  async function say(text, lang = 'tr-TR') {
    const tk = ++token; hush(); if (!st.voice || !text) return;
    const v = voiceFor(lang);
    if ((st.recorded || !v) && await rec(text, tk)) return;
    if (!synth || tk !== token) return;
    sayT = setTimeout(() => { const u = new SpeechSynthesisUtterance(text); if (v) u.voice = v; u.lang = v ? v.lang : lang; u.rate = lang === 'en-US' ? .85 : .95; u.pitch = 1.08; say.keep = u; synth.speak(u); }, 60);
  }

  // ---------- Ana ekran ----------
  const swap = (fn) => { if (!document.startViewTransition || document.hidden) return fn(); const v = document.startViewTransition(fn); v.ready.catch(() => {}); v.finished.catch(() => {}); };
  const LAND = { math: ['#7fd6d0', '#3f8fa8'], eng: ['#9be08f', '#a8764a'], tr: ['#6fcf7c', '#7a5a3a'], kesif: ['#a99bea', '#5a4a94'], zeka: ['#ffcf7a', '#a8583f'], bilsem: ['#8fe6c0', '#2f7478'] };
  const land = (w) => `<svg viewBox="0 0 190 108"><path d="M14 34 Q40 78 78 96 Q96 112 112 94 Q152 78 176 34 Z" fill="${LAND[w][1]}"/><path d="M58 52 L80 92 M118 50 L104 88" stroke="#0002" stroke-width="6" stroke-linecap="round"/><ellipse cx="95" cy="32" rx="90" ry="27" fill="${LAND[w][0]}"/><ellipse cx="95" cy="26" rx="74" ry="17" fill="#ffffff55"/></svg>`;
  function home() {
    $('starN').textContent = st.stars; $('meArt').innerHTML = photo(st.buddy);
    $('tabs').innerHTML = NB.WORLDS.map((w) => `<button data-w="${w.id}" aria-current="${w.id === st.world}"><span>${S[w.icon]}</span>${w.name}</button>`).join('');
    const p = NB.story(st);
    $('pages').innerHTML = NB.WORLDS.map((w) => {
      const bil = w.id === 'bilsem', hero = bil
        ? `<div class="art">${photo('aydin')}</div><div><h2>Düşünme Kampı</h2><p>Örüntü, döndürme, hafıza ve mantık çalışmaları. Deneme turunda 12 karışık soru var, acele yok.</p></div><div class="hero-btns"><button class="cta" data-mock>Deneme turu</button></div>`
        : `<div class="art">${photo(p.ch.portrait)}</div><div><h2>${p.ch.title}</h2><p>${p.ch.shortDesc}</p><div class="meter"><i style="width:${p.pct}%"></i></div><small>${p.foot}</small></div><div class="hero-btns"><button class="cta" data-story>Hikâyeyi dinle</button><button class="cta alt" data-go="quest">Karışık görev</button></div>`;
      return `<div class="page" data-page="${w.id}"><div class="in"><div class="glass hero">${hero}</div><div class="isles">${ALL.filter((l) => l.world === w.id).map((l, i) => `<button class="isle" style="--i:${i}" data-go="${l.id}">${!l.base && !st.tiers[l.id] && !st.tierStreak[l.id] ? '<span class="new">Yeni</span>' : ''}<span class="land">${land(w.id)}<span class="ico">${S[l.icon]}</span></span><span class="glass tag"><b>${l.title}</b><small>${l.desc}</small><span class="dots">${[1, 2, 3, 4, 5].map((k) => `<i class="${k <= tierOf(l.id) ? 'on' : ''}"></i>`).join('')}</span></span></button>`).join('')}</div></div></div>`;
    }).join('');
    goPage(st.world, false);
  }
  const goPage = (w, smooth = true) => { const pg = $('pages'); pg.scrollTo({ left: NB.WORLDS.findIndex((x) => x.id === w) * pg.clientWidth, behavior: smooth ? 'smooth' : 'instant' }); mark(w); };
  function mark(w) { st.world = w; document.querySelectorAll('#tabs button').forEach((b) => { const on = b.dataset.w === w; b.setAttribute('aria-current', on); if (on && b.parentNode.scrollWidth > b.parentNode.clientWidth) b.parentNode.scrollTo({ left: b.offsetLeft - 120, behavior: 'smooth' }); }); Sahne.set(w); }
  let scT; $('pages').addEventListener('scroll', () => { const pg = $('pages'); if (!pg.clientWidth) return; Sahne.scroll((pg.scrollLeft % pg.clientWidth) / pg.clientWidth); clearTimeout(scT); scT = setTimeout(() => { const w = NB.WORLDS[Math.round(pg.scrollLeft / pg.clientWidth)]; if (w && w.id !== st.world) { mark(w.id); save(); } }, 90); }, { passive: true });
  addEventListener('resize', () => { if (!$('home').hidden) goPage(st.world, false); });
  $('home').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; tap(); const d = b.dataset;
    if (d.w) goPage(d.w); else if (d.go) start(d.go); else if ('story' in d) openStory(NB.story(st).index); else if ('mock' in d) start('mock'); else if (b.id === 'meBtn') openCast(); else if (d.open) ({ album: openAlbum, paint: openPaint, parent: openParent })[d.open]();
  });

  // ---------- Ders akisi ----------
  let run = null, q = null, locked = false, counted = {}, nCount = 0, misses = 0;
  const ENC = ['Çok yaklaştın, bir daha dene!', 'Sorun değil, birlikte bulalım!', 'Hadi bir kez daha bakalım!'], BRAVO = [`Harikasın ${NAME}!`, `Süper düşündün ${NAME}!`, 'Fındık sevinçten zıplıyor!', 'Kral Aydın gökkuşağı çiziyor!', `Aferin ${NAME}!`], BRAVO_EN = [`Great job, ${NAME}!`, 'Well done!', 'Wonderful!'];
  function make(id, t) {
    if (id === 'p_trace' || id === 'p_num') {
      const ch = id === 'p_num' ? String(t < 3 ? randInt(0, 9) : randInt(10, 20)) : pickOne([['İ', 'L', 'T', 'E', 'N', 'A'], ['O', 'K', 'U', 'R', 'M', 'I'], ['Ç', 'D', 'B', 'G', 'S', 'Y'], ['a', 'n', 'e', 't', 'i', 'l', 'k'], ['el', 'at', 'ay', 'ev', 'su']][t - 1]);
      return { type: 'x', custom: 'pen', ch, theme: id === 'p_num' ? 'Rakam Yazma' : 'Harf Yazma', skill: id === 'p_num' ? 'Mat: Rakam Yazma' : 'Türkçe: Harf Yazma', prompt: `Kaleminle “${ch}” yaz!`, speak: id === 'p_num' ? `${ch} yaz!` : 'Çizginin üstünden giderek yaz!', stage: '', choices: [], answer: 'ok' };
    }
    if (id === 'p_rain') { const sum = randInt(t + 3, 4 + t * 3); return { type: 'x', custom: 'rain', sum, theme: 'Kristal Yağmuru', skill: 'Mat Tema 4: İşlemler ve Cebirsel Düşünme', prompt: `Sonucu ${sum} olan 3 kristali patlat!`, speak: `Sonucu ${sum} olan üç kristali patlat!`, stage: '', choices: [], answer: 'ok' }; }
    return lessonOf(id).base ? NB.makeBase(id, t) : NB.make(id, t);
  }
  function start(mode) { audio(); run = { mode, i: 0, clean: 0, total: mode === 'mock' ? 12 : ROUND, rows: {}, t0: Date.now() }; swap(() => { $('home').hidden = true; $('lesson').hidden = false; }); next(); }
  function next() {
    if (!run) return; if (run.i >= run.total) return finish();
    const mock = run.mode === 'mock', id = run.mode === 'quest' ? pickOne(QUEST) : (mock ? NB.BILSEM.filter((x) => x !== 'b_recall')[run.i % 7] : run.mode), t = mock ? Math.min(4, 1 + Math.floor(run.i / 3)) : tierOf(id);
    q = make(id, t); q.id = id; q.tier = t; locked = false; counted = {}; nCount = 0; misses = 0;
    for (const k of ['prompt', 'speak', 'subTr', 'theme']) if (q[k]) q[k] = own(q[k]);
    const r = NB.render(q), sg = $('stage'), an = $('answers');
    sg.innerHTML = /^<div[^>]*class="[^"]*"[^>]*>.*<\/div>$/s.test(r.stage) && !/item-chip|compare-side|stone|coin|seesaw/.test(r.stage) ? r.stage : `<div class="flow">${own(r.stage)}</div>`; an.innerHTML = r.ans; sg.scrollTop = 0;
    for (const x of [sg, an]) { x.classList.remove('enter'); void x.offsetWidth; x.classList.add('enter'); }
    $('theme').textContent = mock ? `Deneme turu, soru ${run.i + 1} / ${run.total}` : q.theme; $('prompt').textContent = q.prompt; $('sub').textContent = q.subTr || ''; $('buddy').innerHTML = photo(st.buddy); $('buddy').className = 'buddy';
    $('tier').innerHTML = [1, 2, 3, 4, 5].map((k) => `<i class="${k <= t ? 'on' : ''}"></i>`).join(''); $('tier').hidden = mock; $('trackFill').style.width = `${run.i / run.total * 100}%`;
    if (q.custom) { const me = q; NB.GAMES[q.custom]($('gameBox'), q, { alive: () => q === me && !locked && !!run, win: () => check('ok'), miss: () => check('hata'), say: (s) => say(s), note }); }
    say(q.speak || q.prompt, q.isEng ? 'en-US' : 'tr-TR');
  }
  const later = (ms) => { const r = run; setTimeout(() => { if (run === r) next(); }, ms); };
  function toast(s, bad) { const t = $('toast'); t.textContent = s; t.className = bad ? 'on try' : 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => { t.className = ''; }, 1700); }
  function check(val, bid) {
    if (locked || !run) return; const b = bid && $(bid), ok = val === q.answer, id = q.id, mock = run.mode === 'mock';
    if (mock) { locked = true; tap(); if (b) b.style.scale = '.9'; const r = run.rows[q.skill] ||= [0, 0]; r[1]++; if (ok) { r[0]++; run.clean++; } run.i++; return void later(450); }
    if (!ok) {
      misses++; oops(); if (b) { b.classList.remove('wrong-shake'); void b.offsetWidth; b.classList.add('wrong-shake'); }
      st.skillMiss[q.skill] = (st.skillMiss[q.skill] || 0) + 1; st.tierStreak[id] = 0;
      if (misses === 2 && tierOf(id) > 1) st.tiers[id] = tierOf(id) - 1;
      if (misses >= 2 && typeof q.answer === 'number' && q.type === 'x') $('ans_' + q.answer)?.classList.add('hint');
      const m = q.isEng ? 'Try again! You can do it!' : pickOne(ENC); toast(m, true); if (!q.custom) say(m, q.isEng ? 'en-US' : 'tr-TR'); save(); return;
    }
    locked = true; st.stars++; if (!misses) run.clean++; if (!lessonOf(id).base) st.newRight++; q.isEng ? st.engRight++ : st.mathRight++; st.skillHits[q.skill] = (st.skillHits[q.skill] || 0) + 1;
    let up = false; if (!misses) { st.tierStreak[id] = (st.tierStreak[id] || 0) + 1; if (st.tierStreak[id] >= 3 && tierOf(id) < 5) { st.tiers[id] = tierOf(id) + 1; st.tierStreak[id] = 0; up = true; } }
    if (b) b.classList.add('correct-pop'); const r = b?.getBoundingClientRect(); Sahne.burst(up ? 110 : 55, r && r.x + r.width / 2, r && r.y); good(); $('buddy').classList.add('hop');
    const m = up ? 'Muhteşem! Bir üst seviyeye çıktın!' : pickOne(q.isEng ? BRAVO_EN : BRAVO); toast(m); say(m, q.isEng && !up ? 'en-US' : 'tr-TR'); run.i++; $('trackFill').style.width = `${run.i / run.total * 100}%`; save(); later(1900);
  }
  window.UZM = {
    checkAnswer: check,
    tapItem(i) { const c = $('item_' + i), t = $('tag_' + i); if (locked || !c) return; if (!counted[i]) { counted[i] = ++nCount; c.classList.add('counted'); t.className = 'count-num-tag'; t.textContent = nCount; say((q.isEng ? NB.EN_NUMS : NB.TR_NUMS)[nCount], q.isEng ? 'en-US' : 'tr-TR'); } note(counted[i]); }
  };
  function leave() { hush(); token++; run = null; q = null; swap(() => { $('lesson').hidden = true; $('home').hidden = false; home(); }); }
  $('quit').onclick = () => { tap(); leave(); }; $('again').onclick = () => q && say(q.speak || q.prompt, q.isEng ? 'en-US' : 'tr-TR'); $('buddy').onclick = () => { note(randInt(1, 6)); $('buddy').classList.remove('hop'); void $('buddy').offsetWidth; $('buddy').classList.add('hop'); };
  function finish() {
    const r = run, min = Math.max(1, Math.round((Date.now() - r.t0) / 60000));
    if (r.mode === 'mock') {
      st.mocks = [...(st.mocks || []), { d: new Date().toISOString().slice(0, 10), ok: r.clean, n: r.total }].slice(-20); st.stars += r.clean; st.newRight += r.clean; save(); Sahne.burst(90); good(); say(`Deneme turunu bitirdin ${NAME}! Çok güzel düşündün!`);
      return sheet(`<h2>Deneme turu bitti!</h2><p>${r.total} sorudan ${r.clean} doğru, yaklaşık ${min} dakika.</p>${Object.entries(r.rows).map(([k, v]) => `<div class="rep"><span>${k.replace('BİLSEM: ', '')}</span><div class="meter"><i style="width:${v[0] / v[1] * 100}%"></i></div><span>${v[0]} / ${v[1]}</span></div>`).join('')}<div class="row"><button class="cta" data-x>Tamam</button></div>`, leave);
    }
    const n = r.clean >= r.total - 1 ? 3 : (r.clean >= r.total / 2 ? 2 : 1), lock = NB.STICKER_CATALOG.filter((c) => !st.stickers.includes(c.id)); let gift = '';
    if (n >= 2 && lock.length) { const c = pickOne(lock), k = sticker(c); st.stickers.push(c.id); gift = `<p><b>Yeni çıkartma: ${k.name}</b></p><div class="pick" style="max-width:170px;margin:0 auto 12px"><div class="stk"><div class="pic">${k.art}</div></div></div>`; }
    save(); Sahne.burst(130); good(); say(['Turu bitirdin, aferin!', 'Çok güzel bir turdu!', 'Mükemmel! Üç yıldız!'][n - 1]);
    sheet(`<h2>${['Turu bitirdin!', 'Çok güzel!', 'Mükemmel!'][n - 1]}</h2><div class="win-stars">${[1, 2, 3].map((k) => STAR.replace('<svg', `<svg class="${k <= n ? 'on' : ''}"`)).join('')}</div><p>${r.total} sorunun ${r.clean} tanesini ilk denemede bildin.</p>${gift}<div class="row"><button class="cta" data-again>Bir tur daha</button><button class="cta alt" data-x>Adalara dön</button></div>`, (b) => { if (b && 'again' in b.dataset) { start(r.mode); } else { leave(); const s = NB.story(st).index; if (s > st.seen) setTimeout(() => openStory(s), 500); } });
  }

  // ---------- Kalemle yazma ve kristal yagmuru ----------
  const moves = (e) => { const l = e.getCoalescedEvents ? e.getCoalescedEvents() : []; return l.length ? l : [e]; };
  NB.GAMES.pen = (box, q, api) => {
    box.innerHTML = '<div class="pen"><canvas width="1120" height="680"></canvas></div><div class="pen-row"><button class="pill-btn">Temizle</button></div>';
    const c = box.querySelector('canvas'), x = c.getContext('2d'), mk = () => Object.assign(document.createElement('canvas'), { width: 1120, height: 680 }), ink = mk(), ix = ink.getContext('2d'), m = mk().getContext('2d', { willReadFrequently: true }), w = mk().getContext('2d', { willReadFrequently: true });
    const font = `700 ${q.ch.length > 1 ? 470 : 560}px ui-rounded, "SF Pro Rounded", "Nunito", "Segoe UI", sans-serif`; let pts = null, pen = false;
    for (const k of [m, w]) { k.font = font; k.textAlign = 'center'; k.textBaseline = 'middle'; k.lineJoin = 'round'; } m.fillText(q.ch, 560, 360); w.lineWidth = 84; w.strokeText(q.ch, 560, 360); w.fillText(q.ch, 560, 360);
    ix.lineCap = ix.lineJoin = 'round'; ix.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--ac') || '#1d6f97';
    const draw = () => { x.clearRect(0, 0, 1120, 680); x.strokeStyle = '#e1e4f2'; x.lineWidth = 4; [140, 360, 580].forEach((y) => { x.beginPath(); x.moveTo(40, y); x.lineTo(1080, y); x.stroke(); }); x.globalAlpha = .2; x.drawImage(m.canvas, 0, 0); x.globalAlpha = 1; x.drawImage(ink, 0, 0); };
    const at = (e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.x) * 1120 / r.width, (e.clientY - r.y) * 680 / r.height]; };
    c.onpointerdown = (e) => { if (e.pointerType === 'pen') pen = true; if (pen && e.pointerType === 'touch') return; c.setPointerCapture(e.pointerId); pts = at(e); stroke(e); };
    const stroke = (e) => { const p = at(e); ix.lineWidth = e.pointerType === 'pen' ? 56 + e.pressure * 30 : 72; ix.beginPath(); ix.moveTo(...pts); ix.lineTo(p[0] + .1, p[1]); ix.stroke(); pts = p; };
    c.onpointermove = (e) => { if (!pts) return; moves(e).forEach(stroke); draw(); };
    c.onpointerup = c.onpointercancel = () => {
      if (!pts) return; pts = null; draw(); const a = m.getImageData(0, 0, 1120, 680).data, b = w.getImageData(0, 0, 1120, 680).data, k = ix.getImageData(0, 0, 1120, 680).data; let all = 0, hit = 0, ou = 0, tot = 0;
      for (let y = 0; y < 680; y += 6) for (let u = 0; u < 1120; u += 6) { const i = (y * 1120 + u) * 4 + 3, on = k[i] > 60; if (a[i] > 120) { all++; if (on) hit++; } if (on) { tot++; if (b[i] < 60) ou++; } }
      if (!api.alive() || !tot) return; if (ou / tot > .3) { api.miss(); clear(); } else if (hit / all > .84) api.win();
    };
    const clear = () => { ix.clearRect(0, 0, 1120, 680); draw(); }; box.querySelector('button').onclick = clear; draw();
  };
  NB.GAMES.rain = (box, q, api) => {
    box.innerHTML = '<div class="rain"></div>'; const f = box.firstChild, gems = []; let left = 3, prev = performance.now();
    const pair = (ok) => { const s = ok ? q.sum : Math.max(2, q.sum + pickOne([-3, -2, -1, 1, 2, 3])), t = s === q.sum || ok ? q.sum : s, a = randInt(1, t - 1); return [`${a} + ${t - a}`, t === q.sum]; };
    const add = (i) => { const b = document.createElement('button'); b.className = 'gem'; f.append(b); const g = { b, i, y: 0 }; reset(g, true); gems.push(g); b.onpointerdown = () => { if (!api.alive() || g.off) return; if (g.ok) { const r = b.getBoundingClientRect(); Sahne.burst(26, r.x + 59, r.y + 59); note(9 - left); g.off = true; b.style.opacity = 0; if (!--left) return api.win(); setTimeout(() => reset(g), 500); } else { api.miss(); g.off = true; b.style.opacity = .25; setTimeout(() => reset(g), 900); } }; };
    function reset(g, first) { const [t, ok] = pair(gems.filter((z) => z.ok && !z.off && z !== g).length < 2); g.ok = ok; g.off = false; g.v = .028 + Math.random() * .025 + q.tier * .006; g.x = (g.i + .15 + Math.random() * .5) / 6; g.y = first ? Math.random() * 1.1 : 1.15; g.b.style.opacity = 1; g.b.innerHTML = `${S[['rupee_pink', 'rupee_green', 'n_moon'][g.i % 2]]}<b>${t}</b>`; }
    for (let i = 0; i < 6; i++) add(i);
    (function step(n) { if (!f.isConnected) return; const d = Math.min(60, n - prev) / 1000; prev = n; const W = f.clientWidth, H = f.clientHeight; for (const g of gems) { g.y -= g.v * d * 3; if (g.y < -.3) reset(g); g.b.style.transform = `translate(${Math.min(W - 120, g.x * W)}px, ${g.y * H}px) rotate(${Math.sin(n / 900 + g.i) * 5}deg)`; } requestAnimationFrame(step); })(prev);
  };

  // ---------- Pencereler ----------
  function sheet(html, done) {
    const v = document.createElement('div'); v.className = 'veil'; v.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`; $('sheetRoot').replaceChildren(v); const s = v.firstChild; let y0 = null, over = false;
    const close = (b) => { if (over) return; over = true; s.style.transition = 'transform .25s'; s.style.transform = 'translateY(100%)'; setTimeout(() => { v.remove(); done?.(b); }, 220); };
    v.onclick = (e) => { const b = e.target.closest('[data-x],[data-again]'); if (b) { tap(); close(b); } else if (e.target === v) close(); };
    const g = s.firstChild; g.onpointerdown = (e) => { y0 = e.clientY; g.setPointerCapture(e.pointerId); s.style.transition = 'none'; }; g.onpointermove = (e) => { if (y0 !== null) s.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`; }; g.onpointerup = (e) => { if (e.clientY - y0 > 110) close(); else { s.style.transition = 'transform .3s'; s.style.transform = ''; } y0 = null; };
    return { el: s, close };
  }
  function openStory(i) {
    const now = NB.story(st).index, c = NB.STORY_CHAPTERS[i]; if (now > st.seen) { st.seen = now; save(); }
    const o = sheet(`<div class="story-art">${photo(c.portrait)}</div><h2>${c.title}</h2><p>${c.fullText}</p><div class="row">${i ? '<button class="cta alt" data-s="-1">Önceki</button>' : ''}<button class="cta" data-s="0">Dinle</button>${i < now ? '<button class="cta alt" data-s="1">Sonraki</button>' : ''}<button class="cta alt" data-x>Kapat</button></div>`, () => { token++; hush(); });
    const read = () => say(`${c.title}. ${c.fullText}`); o.el.addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (!b) return; const d = +b.dataset.s; if (d) openStory(i + d); else read(); }); read();
  }
  function openCast() { const o = sheet(`<h2>Yol arkadaşını seç</h2><div class="pick">${CAST.map((c) => `<button data-c="${c.id}" aria-pressed="${c.id === st.buddy}"><div class="pic">${photo(c.id)}</div>${c.name}</button>`).join('')}</div>`); o.el.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b) return; const c = CAST.find((k) => k.id === b.dataset.c); st.buddy = c.id; save(); $('meArt').innerHTML = photo(c.id); o.el.querySelectorAll('[data-c]').forEach((k) => k.setAttribute('aria-pressed', k === b)); note(6); say(c.hi); }); }
  function openAlbum() { sheet(`<h2>Çıkartma defteri</h2><p>${st.stickers.length} / ${NB.STICKER_CATALOG.length} toplandı. Her güzel turda yenisi gelir.</p><div class="pick">${NB.STICKER_CATALOG.map((c) => { const has = st.stickers.includes(c.id), k = sticker(c); return `<div class="stk ${has ? '' : 'no'}"><div class="pic">${has ? k.art : S.chest}</div>${has ? k.name : '?'}</div>`; }).join('')}</div><div class="row"><button class="cta" data-x>Kapat</button></div>`); }
  function openParent() {
    const a = randInt(6, 9), b = randInt(6, 9), ans = prompt(`Ebeveyn bölümü. ${a} × ${b} kaç eder?`); if (Number(ans) !== a * b) return;
    const ks = Object.keys(st.skillHits).sort(), tog = (k, t) => `<div class="set"><span>${t}</span><button data-t="${k}" class="${st[k] ? 'on' : ''}">${st[k] ? 'Açık' : 'Kapalı'}</button></div>`, mk = (st.mocks || []).slice(-3).map((m) => `${m.d}: ${m.ok} / ${m.n}`).join(', ');
    const o = sheet(`<h2>Gelişim ve ayarlar</h2><p>${st.stars} yıldız. Yüzdeler, cevapların ne kadarının doğru olduğunu gösterir.</p>${ks.map((k) => { const h = st.skillHits[k], t = h + (st.skillMiss[k] || 0), p = Math.round(h / t * 100); return `<div class="rep"><span>${k}</span><div class="meter"><i style="width:${p}%"></i></div><span>%${p}</span></div>`; }).join('') || '<p>Henüz soru çözülmedi.</p>'}${mk ? `<p class="note" style="margin-top:12px">Son deneme turları: ${mk}</p>` : ''}
      <p class="note" style="margin-top:14px">BİLSEM bölümündeki sorular özgün alıştırmalardır, gerçek uygulama soruları değildir. Seçilmeyi garanti etmez.</p>
      ${tog('music', 'Müzik')}${tog('voice', 'Sesli okuma')}${tog('recorded', 'Kayıtlı sesi kullan (iPad sesi yerine)')}
      <div class="set"><span>Eski iPad’deki ilerlemeyi getir</span><button data-in>Kod gir</button></div><div class="set"><span>Bu iPad’in aktarım kodu</span></div><div class="code">${NB.encode(st)}</div>
      <div class="set"><span>iPad mini 1 sürümünü aç</span><button data-mini>Aç</button></div><p class="note" style="margin-top:12px">Ana ekrana eklemek için Safari’de Paylaş düğmesine, sonra “Ana Ekrana Ekle”ye dokunun. Uygulama tam ekran açılır ve internetsiz de çalışır.</p><div class="row"><button class="cta" data-x>Kapat</button></div>`, home);
    o.el.addEventListener('click', (e) => { const d = e.target.closest('button')?.dataset; if (!d) return; if (d.t) { st[d.t] = !st[d.t]; e.target.className = st[d.t] ? 'on' : ''; e.target.textContent = st[d.t] ? 'Açık' : 'Kapalı'; if (d.t === 'music') music(st.music); if (!st.voice) hush(); save(); } else if ('in' in d) { const c = prompt('Aktarım kodu:'); if (c) { if (NB.decode(c, st)) { save(); o.close(); } else alert('Kod hatalı, kontrol edip yeniden deneyin.'); } } else if ('mini' in d) location.href = 'index.html?mini'; });
  }

  // ---------- Resim atolyesi ----------
  let art = null;
  function openPaint() {
    const p = $('paint'), COL = ['#1c2145', '#e0483c', '#ff9a1f', '#ffd34d', '#2f9a5a', '#2f86d6', '#8a5be0', '#ff8fb8', '#8a5a34'], ST = ['findik', 'aydin', 'n_flower', 'star', 'n_butterfly'];
    p.innerHTML = `<canvas></canvas><div class="p-top"><button class="glass" data-p="x">Bitir</button><span class="sp"></span><button class="glass" data-p="undo">Geri al</button><button class="glass" data-p="new">Yeni sayfa</button><button class="glass" data-p="save">Kaydet</button></div><div class="glass p-bar">${COL.map((c, i) => `<button data-c="${c}" style="background:${c}" aria-label="Renk ${i + 1}"></button>`).join('')}<button class="rb" data-c="rb" aria-label="Gökkuşağı"></button><button data-c="#ffffff" style="background:#fff" aria-label="Silgi"><svg viewBox="0 0 24 24" fill="#565c85"><path d="M15 3l6 6-9 11H7l-4-4z"/></svg></button>${ST.map((k) => `<button data-s="${k}" style="background:#fff" aria-label="Damga">${S[k]}</button>`).join('')}</div>`; p.hidden = false;
    const c = p.querySelector('canvas'), x = c.getContext('2d'), D = Math.min(2, devicePixelRatio || 1); c.width = innerWidth * D; c.height = innerHeight * D; const wipe = () => { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }; wipe(); if (art) x.drawImage(art, 0, 0); x.lineCap = x.lineJoin = 'round';
    let col = COL[1], stamp = null, last = null, hue = 0, pen = false; const hist = [], sel = (b) => p.querySelectorAll('.p-bar button').forEach((k) => k.setAttribute('aria-pressed', k === b)), snap = () => { const k = document.createElement('canvas'); k.width = c.width; k.height = c.height; k.getContext('2d').drawImage(c, 0, 0); return k; }; sel(p.querySelector('[data-c="#e0483c"]'));
    const line = (e) => { const a = [e.clientX * D, e.clientY * D], w = (col === '#ffffff' ? 46 : (e.pointerType === 'pen' ? 4 + e.pressure * 26 : 14)) * D; x.strokeStyle = col === 'rb' ? `hsl(${hue = (hue + 3) % 360} 85% 58%)` : col; x.lineWidth = w; x.beginPath(); x.moveTo(...last); x.lineTo(a[0] + .1, a[1]); x.stroke(); last = a; };
    c.onpointerdown = (e) => { if (e.pointerType === 'pen') pen = true; if (pen && e.pointerType === 'touch') return; hist.push(snap()); if (hist.length > 6) hist.shift(); if (stamp) { const im = new Image(); im.onload = () => x.drawImage(im, (e.clientX - 75) * D, (e.clientY - 75) * D, 150 * D, 150 * D); im.src = 'data:image/svg+xml,' + encodeURIComponent(S[stamp].replace(/<svg([^>]*)>/, `<svg$1 width="300" height="300"><defs>${NB.DEFS}</defs>`)); note(randInt(1, 8)); return; } c.setPointerCapture(e.pointerId); last = [e.clientX * D, e.clientY * D]; line(e); };
    c.onpointermove = (e) => { if (last) moves(e).forEach(line); }; c.onpointerup = c.onpointercancel = () => { last = null; };
    p.onclick = async (e) => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset; tap(); if (d.c) { col = d.c; stamp = null; sel(b); } else if (d.s) { stamp = d.s; sel(b); } else if (d.p === 'undo') { const h = hist.pop(); if (h) x.drawImage(h, 0, 0); } else if (d.p === 'new') { hist.push(snap()); wipe(); } else if (d.p === 'x') { art = snap(); p.hidden = true; p.innerHTML = ''; }
      else if (d.p === 'save') c.toBlob(async (bl) => { const f = new File([bl], 'resmim.png', { type: 'image/png' }); if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] }).catch(() => {}); else { const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = f.name; a.click(); } });
    };
  }

  // ---------- Acilis ----------
  $('defs').innerHTML = `<svg width="0" height="0"><defs>${NB.DEFS}<linearGradient id="uHorn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff59d"/><stop offset="1" stop-color="#f59e0b"/></linearGradient><linearGradient id="uMane" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f472b6"/><stop offset=".5" stop-color="#c084fc"/><stop offset="1" stop-color="#38bdf8"/></linearGradient><radialGradient id="uFace" cx="50%" cy="42%" r="55%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fce7f3"/></radialGradient></defs></svg>`;
  $('cast').innerHTML = S.findik + S.aydin; Sahne.set(st.world);
  $('start').onclick = () => { audio(); good(); music(st.music); $('intro').classList.add('off'); $('home').hidden = false; home(); setTimeout(() => $('intro').remove(), 700); const s = NB.story(st).index; if (s > st.seen) setTimeout(() => openStory(s), 900); else say(`Hoş geldin ${NAME}!`); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); else if (ac) ac.resume().catch(() => {}); });
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  if ('serviceWorker' in navigator && location.hostname !== 'localhost') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
