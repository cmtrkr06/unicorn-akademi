// Yeni dersler, ozgun karakterler (Findik ve Kral Aydin) ve yeni hikaye.
// Iki surum de bu dosyayi kullanir; bu yuzden sadece ES5 (iPad mini 1 / iOS 8 uyumlu).
(function() {
  'use strict';
  var NB = window.NB, SVGS = NB.SVGS;
  var randInt = NB.randInt, pickOne = NB.pickOne, shuffle = NB.shuffle, arrayHas = NB.arrayHas;

  function svg(inner, box) { return '<svg viewBox="0 0 ' + (box || 100) + ' ' + (box || 100) + '" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>'; }

  // ---------- Ortak renk gecisleri ----------
  function lin(id, a, b) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + a + '"/><stop offset="100%" stop-color="' + b + '"/></linearGradient>'; }
  function rad(id, a, b) { return '<radialGradient id="' + id + '" cx="38%" cy="32%" r="75%"><stop offset="0%" stop-color="' + a + '"/><stop offset="100%" stop-color="' + b + '"/></radialGradient>'; }
  NB.DEFS = lin('nbForest', '#6e3a2a', '#e8b45c') + lin('nbDusk', '#2c3f8a', '#ffc98a') + rad('nbFur', '#ffd9c2', '#f0906a') +
    lin('nbCap', '#c98a4a', '#85501f') + lin('nbShroom', '#b07cf0', '#6332b8') + rad('nbLamp', '#fffbd0', '#ffb02e') + rad('nbSkin', '#d99a6c', '#a8643c') +
    lin('nbHood', '#3c56b0', '#1c2a66') + lin('nbHair', '#e88a3c', '#b8500f') + lin('nbScarf', '#ff8f7a', '#e0503f') + lin('nbGlass', '#d8f6ff', '#6fb7e8') +
    rad('nbEarth', '#7fd0ff', '#1f6fd0') + rad('nbMars', '#ff9f6e', '#c2431f') + rad('nbSat', '#ffe7a8', '#d99a3c') + rad('nbJup', '#ffe2c4', '#c98a5a') + rad('nbMoon', '#ffffff', '#b9c0d6') + rad('nbSunG', '#fff6b0', '#ff9a1f') + rad('nbNep', '#9ab8ff', '#3344c8');

  // ---------- Findik: palamut sapkali, sari yagmurluklu haylaz domuzcuk ----------
  var FINDIK = '' +
    '<path d="M150 140 Q176 132 172 148 Q166 160 160 148 Q160 136 184 136" fill="none" stroke="#e07f5c" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M62 168 H90 V186 Q76 194 58 188 Z M110 168 H138 L142 188 Q124 194 110 186 Z" fill="#1f8f8a" stroke="#0f5552" stroke-width="3"/>' +
    '<path d="M48 126 Q40 176 62 178 H138 Q160 176 152 126 Z" fill="#ffc93c" stroke="#b47a08" stroke-width="3.5"/><path d="M100 134 V176" stroke="#b47a08" stroke-width="3"/><circle cx="110" cy="146" r="4.5" fill="#1f8f8a"/><circle cx="110" cy="164" r="4.5" fill="#1f8f8a"/>' +
    '<path d="M44 66 Q16 66 22 104 Q44 106 58 86 Z M156 66 Q184 66 178 104 Q156 106 142 86 Z" fill="#f2946f" stroke="#a8503a" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<ellipse cx="100" cy="98" rx="58" ry="48" fill="url(#nbFur)" stroke="#a8503a" stroke-width="3.5"/><path d="M104 62 Q150 56 152 92 Q146 112 124 108 Q102 98 104 62 Z" fill="#9a5638" opacity="0.85"/>' +
    '<path d="M38 66 Q40 24 100 20 Q160 24 162 66 Q132 78 100 74 Q68 78 38 66 Z" fill="url(#nbCap)" stroke="#57310f" stroke-width="3.5"/><path d="M52 58 L74 30 M78 66 L104 26 M108 66 L132 32 M134 62 L150 44 M50 42 L78 68 M70 30 L110 68 M100 24 L140 64 M130 30 L156 56" stroke="#57310f" stroke-width="2.5" opacity="0.55"/><path d="M98 22 Q96 10 104 4" stroke="#57310f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M106 14 Q124 -2 142 10 Q126 24 106 14 Z" fill="#6cc24a" stroke="#2f7d2a" stroke-width="2.5"/>' +
    '<circle cx="76" cy="92" r="9.500" fill="#2b1710"/><circle cx="124" cy="92" r="9.500" fill="#2b1710"/><circle cx="73" cy="88" r="3.500" fill="#ffffff"/><circle cx="121" cy="88" r="3.500" fill="#ffffff"/><path d="M64 80 Q74 72 84 79" stroke="#7a3a22" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M116 76 Q128 70 137 80" stroke="#4a2414" stroke-width="3.500" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="100" cy="110" rx="21" ry="15" fill="#ffb39a" stroke="#a8503a" stroke-width="3"/><ellipse cx="92" cy="110" rx="4" ry="6" fill="#8f3f2c"/><ellipse cx="108" cy="110" rx="4" ry="6" fill="#8f3f2c"/><ellipse cx="58" cy="112" rx="9" ry="6" fill="#ff7f7f" opacity="0.5"/><ellipse cx="142" cy="112" rx="9" ry="6" fill="#ff7f7f" opacity="0.5"/>' +
    '<path d="M78 126 Q100 142 122 126" fill="none" stroke="#7a2a1c" stroke-width="3.500" stroke-linecap="round"/><path d="M104 134 Q106 148 115 144 Q120 138 114 130 Z" fill="#ff6f80" stroke="#7a2a1c" stroke-width="2"/>' +
    '<path d="M52 138 Q32 134 28 146" fill="none" stroke="#ffc93c" stroke-width="13" stroke-linecap="round"/><circle cx="25" cy="166" r="21" fill="#ffe27a" opacity="0.4"/><path d="M17 154 H33 L36 176 H14 Z" fill="url(#nbLamp)" stroke="#7a4a12" stroke-width="3"/><path d="M17 154 Q25 142 33 154" fill="none" stroke="#7a4a12" stroke-width="3"/>';

  // ---------- Kral Aydin: isik prizmasi tasiyan, kizil sakalli bilge kral ----------
  var AYDIN = '' +
    '<path d="M34 196 Q32 122 100 116 Q168 122 166 196 Z" fill="url(#nbHood)" stroke="#101c48" stroke-width="3.500"/><path d="M34 196 Q36 150 58 130 L70 196 Z M166 196 Q164 150 142 130 L130 196 Z" fill="#e9b93f" stroke="#8a6210" stroke-width="2.500"/><circle cx="52" cy="176" r="4" fill="#fff6c8"/><circle cx="148" cy="176" r="4" fill="#fff6c8"/><circle cx="58" cy="154" r="3" fill="#fff6c8"/><circle cx="142" cy="154" r="3" fill="#fff6c8"/>' +
    '<ellipse cx="100" cy="82" rx="38" ry="40" fill="url(#nbSkin)" stroke="#7a4526" stroke-width="2.500"/><circle cx="62" cy="86" r="8" fill="#c98658" stroke="#7a4526" stroke-width="2"/><circle cx="138" cy="86" r="8" fill="#c98658" stroke="#7a4526" stroke-width="2"/>' +
    '<path d="M60 84 Q58 168 100 176 Q142 168 140 84 Q134 104 118 101 Q100 92 82 101 Q66 104 60 84 Z" fill="url(#nbHair)" stroke="#6e2c0c" stroke-width="3" stroke-linejoin="round"/><path d="M78 118 Q82 146 94 162 M122 118 Q118 146 106 162 M100 120 V166" stroke="#6e2c0c" stroke-width="2.500" fill="none" opacity="0.55"/><rect x="90" y="164" width="20" height="8" rx="4" fill="#ffd34d" stroke="#8a6210" stroke-width="2"/><path d="M92 172 Q100 190 108 172 Z" fill="url(#nbHair)" stroke="#6e2c0c" stroke-width="2"/>' +
    '<path d="M100 96 Q84 88 70 104 Q86 112 100 102 Q114 112 130 104 Q116 88 100 96 Z" fill="#e88a3c" stroke="#6e2c0c" stroke-width="2.500"/><path d="M90 110 Q100 119 110 110 Z" fill="#ffffff" stroke="#6e2c0c" stroke-width="2"/><ellipse cx="100" cy="88" rx="8" ry="7" fill="#d08a5c" stroke="#7a4526" stroke-width="2"/>' +
    '<circle cx="84" cy="76" r="5" fill="#26160e"/><circle cx="116" cy="76" r="5" fill="#26160e"/><circle cx="82.500" cy="74" r="2" fill="#ffffff"/><circle cx="114.500" cy="74" r="2" fill="#ffffff"/><circle cx="84" cy="77" r="12" fill="#d8f6ff" fill-opacity="0.25" stroke="#5b6478" stroke-width="3"/><circle cx="116" cy="77" r="12" fill="#d8f6ff" fill-opacity="0.25" stroke="#5b6478" stroke-width="3"/><path d="M96 76 Q100 72 104 76" stroke="#5b6478" stroke-width="3" fill="none"/><path d="M70 62 Q82 54 93 61 M107 61 Q118 54 130 62" stroke="#c2601c" stroke-width="6" fill="none" stroke-linecap="round"/>' +
    '<path d="M60 52 L46 22 L72 36 L78 8 L100 30 L122 8 L128 36 L154 22 L140 52 Q100 38 60 52 Z" fill="url(#nbLamp)" stroke="#a86a08" stroke-width="3.500" stroke-linejoin="round"/><circle cx="100" cy="40" r="6" fill="#4fb8e8" stroke="#1c5f86" stroke-width="2"/><circle cx="76" cy="42" r="4" fill="#ff7f6b"/><circle cx="124" cy="42" r="4" fill="#6fd08a"/>' +
    '<path d="M170 72 V196" stroke="#8a5a2c" stroke-width="8" stroke-linecap="round"/><path d="M182 44 L195 33 M183 56 L195 61" stroke="#ff7f6b" stroke-width="4" stroke-linecap="round"/><path d="M184 50 L196 47" stroke="#ffd34d" stroke-width="4"/><path d="M183 56 L195 61" stroke="#5fc8f0" stroke-width="4"/><path d="M170 24 L190 66 H150 Z" fill="url(#nbGlass)" stroke="#2f6f96" stroke-width="3.500" stroke-linejoin="round"/><path d="M170 24 L166 66" stroke="#ffffff" stroke-width="3" opacity="0.8"/><circle cx="168" cy="134" r="10" fill="url(#nbSkin)" stroke="#7a4526" stroke-width="2.500"/>';

  var FINDIK_BG = '<rect width="200" height="200" fill="url(#nbForest)"/><path d="M0 0 H24 Q16 90 30 200 H0 Z M200 0 H172 Q184 100 168 200 H200 Z" fill="#4a2a1c"/><circle cx="30" cy="20" r="34" fill="#c9622a"/><circle cx="172" cy="16" r="38" fill="#d98a2c"/><circle cx="100" cy="-6" r="36" fill="#b04a24"/><path d="M62 0 L86 200 L122 200 L98 0 Z" fill="#fff3c4" opacity="0.18"/><path d="M0 166 Q50 150 100 164 T200 158 V200 H0 Z" fill="#7a4a24"/><path d="M34 178 q8 -10 16 0 q-8 8 -16 0 Z M150 182 q9 -10 18 0 q-9 8 -18 0 Z" fill="#f0a03c"/><circle cx="48" cy="92" r="3" fill="#fff6a8"/><circle cx="158" cy="86" r="2.500" fill="#fff6a8"/>';
  var AYDIN_BG = '<rect width="200" height="200" fill="url(#nbDusk)"/><path d="M100 110 L-10 30 V70 Z M100 110 L20 -10 H62 Z M100 110 L138 -10 H180 Z M100 110 L210 30 V70 Z" fill="#fff6c8" opacity="0.28"/><path d="M0 150 L36 96 L64 136 L98 84 L140 140 L166 104 L200 150 V200 H0 Z" fill="#4f5fa0"/><path d="M0 172 Q60 146 120 168 T200 162 V200 H0 Z" fill="#2c3a72"/>';  function portrait(bg, who) { return svg(bg + '<g transform="translate(18 20) scale(0.82)">' + who + '</g>', 200).replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" '); }
  SVGS.findik = svg(FINDIK, 200);
  SVGS.aydin = svg(AYDIN, 200);
  NB.PORTRAITS = { findik: portrait(FINDIK_BG, FINDIK), aydin: portrait(AYDIN_BG, AYDIN) };
  NB.BUDDIES.push({ id: 'findik', name: 'Fındık' }, { id: 'aydin', name: 'Kral Aydın' });
  var oldPhoto = NB.buddyPhoto;
  NB.buddyPhoto = function(id) { return NB.PORTRAITS[id] ? '<div class="hero-photo hero-svg">' + NB.PORTRAITS[id] + '</div>' : oldPhoto(id); };

  // ---------- Yeni resimler ----------
  var ART = {
    n_moon: '<circle cx="50" cy="50" r="44" fill="#26306e"/><path d="M62 16 A36 36 0 1 0 84 66 A30 30 0 0 1 62 16 Z" fill="#ffe9a0" stroke="#d9a93a" stroke-width="3"/><circle cx="76" cy="36" r="3" fill="#ffffff"/>',
    n_tree: '<path d="M44 58 H56 L60 92 H40 Z" fill="#9a5b2c" stroke="#663a18" stroke-width="3"/><circle cx="32" cy="48" r="20" fill="#3fae5a"/><circle cx="68" cy="48" r="20" fill="#3fae5a"/><circle cx="50" cy="32" r="25" fill="#58c96f"/><circle cx="42" cy="26" r="6" fill="#a8eeb0"/><circle cx="66" cy="44" r="5" fill="#ff6b5e"/><circle cx="36" cy="50" r="5" fill="#ff6b5e"/>',
    n_flower: '<path d="M50 52 V94" stroke="#2f9a4a" stroke-width="6"/><path d="M50 80 Q30 78 26 64 Q46 62 50 80 Z" fill="#4cc46a"/><circle cx="50" cy="18" r="14" fill="#ff8fb8"/><circle cx="72" cy="34" r="14" fill="#ff8fb8"/><circle cx="64" cy="58" r="14" fill="#ff8fb8"/><circle cx="36" cy="58" r="14" fill="#ff8fb8"/><circle cx="28" cy="34" r="14" fill="#ff8fb8"/><circle cx="50" cy="40" r="13" fill="#ffd34d" stroke="#d99a1c" stroke-width="2.5"/>',
    n_butterfly: '<path d="M48 48 Q16 4 8 36 Q8 56 46 54 Z M52 48 Q84 4 92 36 Q92 56 54 54 Z" fill="#ff9a4d" stroke="#a8481c" stroke-width="3"/><path d="M47 54 Q16 58 24 82 Q38 92 49 60 Z M53 54 Q84 58 76 82 Q62 92 51 60 Z" fill="#ffc65c" stroke="#a8481c" stroke-width="3"/><circle cx="24" cy="36" r="6" fill="#ffffff"/><circle cx="76" cy="36" r="6" fill="#ffffff"/><ellipse cx="50" cy="54" rx="5" ry="24" fill="#40261a"/><path d="M48 32 Q42 18 34 18 M52 32 Q58 18 66 18" stroke="#40261a" stroke-width="3" fill="none" stroke-linecap="round"/>',
    n_bee: '<ellipse cx="38" cy="30" rx="13" ry="20" fill="#dff4ff" stroke="#7fb2d6" stroke-width="2.5" transform="rotate(-24 38 30)"/><ellipse cx="62" cy="30" rx="13" ry="20" fill="#dff4ff" stroke="#7fb2d6" stroke-width="2.5" transform="rotate(24 62 30)"/><ellipse cx="50" cy="60" rx="34" ry="24" fill="#ffcf3a" stroke="#40261a" stroke-width="3"/><path d="M44 37 V83 M60 38 V82" stroke="#40261a" stroke-width="8"/><circle cx="28" cy="56" r="4" fill="#40261a"/><path d="M22 66 Q28 72 34 67" stroke="#40261a" stroke-width="2.5" fill="none"/><path d="M84 60 L96 60" stroke="#40261a" stroke-width="5" stroke-linecap="round"/>',
    n_turtle: '<ellipse cx="26" cy="78" rx="10" ry="8" fill="#6cc24a"/><ellipse cx="66" cy="78" rx="10" ry="8" fill="#6cc24a"/><circle cx="86" cy="56" r="13" fill="#7fd45c" stroke="#3f7d2a" stroke-width="3"/><circle cx="90" cy="52" r="3" fill="#20301a"/><path d="M10 72 Q12 26 46 26 Q80 26 80 72 Z" fill="#c28a45" stroke="#7a4f1e" stroke-width="3.5"/><path d="M46 28 L34 48 L46 70 L60 48 Z M34 48 H14 M60 48 H78" stroke="#7a4f1e" stroke-width="3" fill="#e0ab62"/>',
    n_car: '<path d="M26 46 L36 24 H64 L76 46 Z" fill="#cfeeff" stroke="#235a96" stroke-width="3.5"/><rect x="8" y="44" width="84" height="28" rx="11" fill="#3f8fe0" stroke="#235a96" stroke-width="3.5"/><path d="M50 24 V46" stroke="#235a96" stroke-width="3"/><circle cx="28" cy="74" r="12" fill="#2a2f3e"/><circle cx="72" cy="74" r="12" fill="#2a2f3e"/><circle cx="28" cy="74" r="5" fill="#dfe5ee"/><circle cx="72" cy="74" r="5" fill="#dfe5ee"/><circle cx="86" cy="56" r="4" fill="#fff0a0"/>',
    n_ball: '<circle cx="50" cy="50" r="40" fill="#ffffff" stroke="#3a3350" stroke-width="3.5"/><path d="M50 50 Q36 20 50 10 A40 40 0 0 1 88 40 Q68 36 50 50 Z" fill="#ff6b5e"/><path d="M50 50 Q80 52 82 74 A40 40 0 0 1 46 90 Q58 70 50 50 Z" fill="#35b8a6"/><path d="M50 50 Q28 66 18 74 A40 40 0 0 1 16 30 Q30 48 50 50 Z" fill="#ffc53d"/><circle cx="50" cy="50" r="6" fill="#3a3350"/>',
    n_ship: '<path d="M50 10 V60" stroke="#7a4a22" stroke-width="5"/><path d="M54 14 Q86 32 82 54 H54 Z" fill="#ffffff" stroke="#9aa6bd" stroke-width="3"/><path d="M46 20 Q24 36 24 54 H46 Z" fill="#ff8f7a" stroke="#b84a38" stroke-width="3"/><path d="M12 60 H88 L76 82 H24 Z" fill="#a8622e" stroke="#6b3a16" stroke-width="3.5"/><path d="M4 88 Q16 80 28 88 T52 88 T76 88 T98 88" stroke="#3f9fe0" stroke-width="6" fill="none" stroke-linecap="round"/>',
    n_umbrella: '<path d="M50 12 V78 Q50 90 62 90 Q72 90 72 80" stroke="#6b3a16" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M8 54 Q12 14 50 12 Q88 14 92 54 Q82 44 71 54 Q61 44 50 54 Q39 44 29 54 Q18 44 8 54 Z" fill="#35b8a6" stroke="#17695e" stroke-width="3.5"/><path d="M29 54 Q32 24 50 12 Q68 24 71 54 Q61 44 50 54 Q39 44 29 54 Z" fill="#ffd34d" stroke="#17695e" stroke-width="3"/>',
    n_rocket: '<path d="M36 74 L50 98 L64 74 Z" fill="#ff9a1f"/><path d="M42 74 L50 88 L58 74 Z" fill="#fff0a0"/><path d="M32 52 L16 76 L34 72 Z M68 52 L84 76 L66 72 Z" fill="#e0503f" stroke="#8f2a1e" stroke-width="3"/><path d="M50 4 Q72 26 68 74 H32 Q28 26 50 4 Z" fill="#f2f5fb" stroke="#5b6478" stroke-width="3.5"/><path d="M50 4 Q62 15 66 32 H34 Q38 15 50 4 Z" fill="#e0503f"/><circle cx="50" cy="48" r="10" fill="#6fb7e8" stroke="#5b6478" stroke-width="3.5"/>',
    n_snow: '<circle cx="50" cy="50" r="44" fill="#3f86c9"/><g stroke="#ffffff" stroke-width="5" stroke-linecap="round"><path d="M50 14 V86 M19 32 L81 68 M19 68 L81 32"/><path d="M42 20 L50 28 L58 20 M42 80 L50 72 L58 80 M20 44 L30 39 L28 28 M80 56 L70 61 L72 72 M20 56 L30 61 L28 72 M80 44 L70 39 L72 28" stroke-width="3.5" fill="none"/></g>',
    n_snowman: '<circle cx="50" cy="68" r="26" fill="#f6fbff" stroke="#8aa6cc" stroke-width="3"/><circle cx="50" cy="34" r="18" fill="#f6fbff" stroke="#8aa6cc" stroke-width="3"/><rect x="36" y="4" width="28" height="14" fill="#3a3350"/><rect x="28" y="16" width="44" height="6" rx="2" fill="#3a3350"/><circle cx="44" cy="32" r="2.5" fill="#222"/><circle cx="56" cy="32" r="2.5" fill="#222"/><path d="M50 36 L66 40 L50 42 Z" fill="#ff8a2a"/><path d="M34 48 Q50 58 66 48" stroke="#e0503f" stroke-width="7" fill="none"/><circle cx="50" cy="66" r="3" fill="#222"/><circle cx="50" cy="78" r="3" fill="#222"/><path d="M26 62 L8 50 M74 62 L92 50" stroke="#7a4a22" stroke-width="4" stroke-linecap="round"/>',
    n_leaf: '<path d="M18 82 Q8 30 84 12 Q92 78 30 76 Z" fill="#f08a2c" stroke="#a04a10" stroke-width="3.5"/><path d="M14 92 Q36 58 70 28 M38 62 L36 42 M50 50 L68 54" stroke="#a04a10" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    n_ice: '<path d="M30 46 L50 96 L70 46 Z" fill="#e0a458" stroke="#96622a" stroke-width="3"/><path d="M38 50 L58 76 M62 50 L42 76" stroke="#96622a" stroke-width="2"/><circle cx="36" cy="38" r="17" fill="#ff9fc0"/><circle cx="64" cy="38" r="17" fill="#a8e6c8"/><circle cx="50" cy="24" r="18" fill="#fff3c4"/><circle cx="54" cy="8" r="6" fill="#e0304a"/>',
    n_ear: '<path d="M30 62 Q14 20 50 12 Q86 16 78 50 Q72 66 62 72 Q60 92 44 90 Q32 86 36 72 Z" fill="#f2b88c" stroke="#a8643c" stroke-width="3.5"/><path d="M38 46 Q38 26 54 28 Q68 32 62 48 Q52 54 54 66" stroke="#a8643c" stroke-width="4" fill="none" stroke-linecap="round"/>',
    n_rock: '<path d="M8 78 L20 44 L42 26 L70 32 L90 60 L92 78 Z" fill="#a3a9b8" stroke="#5b6478" stroke-width="3.5" stroke-linejoin="round"/><path d="M42 26 L48 54 L20 44 M48 54 L90 60 M48 54 L40 78" stroke="#5b6478" stroke-width="2.5" fill="none"/>',
    n_mushroom: '<path d="M38 52 H62 L66 88 Q50 96 34 88 Z" fill="#fff3d6" stroke="#b08a4a" stroke-width="3"/><path d="M8 56 Q12 12 50 10 Q88 12 92 56 Q50 66 8 56 Z" fill="url(#nbShroom)" stroke="#3f1d80" stroke-width="3.5"/><circle cx="34" cy="34" r="7" fill="#fff3d6"/><circle cx="62" cy="26" r="6" fill="#fff3d6"/><circle cx="72" cy="46" r="5" fill="#fff3d6"/>',
    n_lamp: '<circle cx="50" cy="58" r="42" fill="#ffe27a" opacity="0.35"/><path d="M34 34 Q50 4 66 34" fill="none" stroke="#7a4a12" stroke-width="5"/><rect x="28" y="32" width="44" height="9" rx="4" fill="#a8622e"/><path d="M32 41 H68 L74 82 H26 Z" fill="url(#nbLamp)" stroke="#7a4a12" stroke-width="3.5"/><rect x="22" y="80" width="56" height="10" rx="4" fill="#a8622e"/><path d="M50 50 Q62 66 50 76 Q38 66 50 50 Z" fill="#ff8a1f"/>',
    n_drum: '<path d="M12 36 L20 84 Q50 98 80 84 L88 36 Z" fill="#3f7fc4" stroke="#234a7a" stroke-width="3.5"/><path d="M14 44 L30 88 L44 52 L58 92 L70 52 L82 78" stroke="#ffd34d" stroke-width="3.5" fill="none"/><ellipse cx="50" cy="36" rx="38" ry="15" fill="#f5efe0" stroke="#5b6478" stroke-width="3.5"/><path d="M40 36 Q50 26 60 35 Q58 43 50 40" stroke="#4a2f9e" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    n_crystal: '<path d="M50 4 L72 34 L62 92 H38 L28 34 Z" fill="#6fe0e8" stroke="#1f7f90" stroke-width="3.5" stroke-linejoin="round"/><path d="M50 4 L46 38 L28 34 M46 38 L72 34 M46 38 L50 92" stroke="#1f7f90" stroke-width="2.5" fill="none"/><path d="M50 4 L46 38 L28 34 Z" fill="#e6feff"/><path d="M20 58 L32 70 L30 92 H14 Z M80 52 L88 68 L84 92 H68 Z" fill="#b07cf0" stroke="#5a2fa8" stroke-width="3"/>',
    p_earth: '<circle cx="50" cy="50" r="42" fill="url(#nbEarth)"/><path d="M22 28 Q40 14 52 26 Q50 42 36 44 Q24 46 18 38 Z M56 52 Q76 44 86 58 Q80 80 62 84 Q50 70 56 52 Z M28 62 Q40 60 38 74 Q30 78 24 72 Z" fill="#5cc46a"/>',
    p_mars: '<circle cx="50" cy="50" r="38" fill="url(#nbMars)"/><ellipse cx="36" cy="40" rx="9" ry="6" fill="#a8371a" opacity="0.6"/><ellipse cx="62" cy="62" rx="12" ry="8" fill="#a8371a" opacity="0.6"/><ellipse cx="64" cy="32" rx="5" ry="4" fill="#a8371a" opacity="0.6"/>',
    p_saturn: '<ellipse cx="50" cy="52" rx="48" ry="13" fill="none" stroke="#c9a46a" stroke-width="7" transform="rotate(-16 50 52)"/><circle cx="50" cy="50" r="28" fill="url(#nbSat)"/><path d="M4 66 Q40 74 96 38" fill="none" stroke="#f2dcae" stroke-width="7" stroke-linecap="round"/>',
    p_jupiter: '<circle cx="50" cy="50" r="46" fill="url(#nbJup)"/><path d="M8 34 Q50 42 92 34 M4 50 Q50 58 96 50 M9 66 Q50 74 91 66" stroke="#a8643c" stroke-width="7" fill="none" opacity="0.6"/><ellipse cx="66" cy="62" rx="11" ry="7" fill="#c2431f" opacity="0.8"/>',
    p_moon: '<circle cx="50" cy="50" r="34" fill="url(#nbMoon)"/><circle cx="40" cy="38" r="7" fill="#9aa3bd"/><circle cx="62" cy="54" r="9" fill="#9aa3bd"/><circle cx="42" cy="66" r="5" fill="#9aa3bd"/>',
    p_sun: '<g stroke="#ffb02e" stroke-width="6" stroke-linecap="round"><path d="M50 4 V14 M50 86 V96 M4 50 H14 M86 50 H96 M17 17 L25 25 M75 75 L83 83 M83 17 L75 25 M25 75 L17 83"/></g><circle cx="50" cy="50" r="30" fill="url(#nbSunG)"/>',
    p_neptune: '<circle cx="50" cy="50" r="38" fill="url(#nbNep)"/><path d="M14 40 Q50 50 86 38 M14 62 Q50 70 86 60" stroke="#dfe8ff" stroke-width="4" fill="none" opacity="0.5"/>'
  };
  for (var ak in ART) if (ART.hasOwnProperty(ak)) SVGS[ak] = svg(ART[ak]);

  // ---------- Kelimeler ----------
  function W(id, w, syl, en) { return { id: id, w: w, syl: syl, en: en }; }
  var WORDS = [
    W('an_cat', 'KEDİ', ['ke', 'di']), W('an_dog', 'KÖPEK', ['kö', 'pek']), W('an_bird', 'KUŞ', ['kuş']), W('an_fish', 'BALIK', ['ba', 'lık']), W('an_rabbit', 'TAVŞAN', ['tav', 'şan']),
    W('w_house', 'EV', ['ev']), W('w_book', 'KİTAP', ['ki', 'tap']), W('w_pencil', 'KALEM', ['ka', 'lem']), W('fd_apple', 'ELMA', ['el', 'ma']), W('fd_banana', 'MUZ', ['muz']),
    W('fd_milk', 'SÜT', ['süt']), W('fd_bread', 'EKMEK', ['ek', 'mek']), W('fd_egg', 'YUMURTA', ['yu', 'mur', 'ta']), W('w_sun', 'GÜNEŞ', ['gü', 'neş']), W('n_moon', 'AY', ['ay']),
    W('n_tree', 'AĞAÇ', ['a', 'ğaç']), W('n_flower', 'ÇİÇEK', ['çi', 'çek']), W('n_butterfly', 'KELEBEK', ['ke', 'le', 'bek']), W('n_turtle', 'KAPLUMBAĞA', ['kap', 'lum', 'ba', 'ğa']), W('n_car', 'ARABA', ['a', 'ra', 'ba']),
    W('n_ball', 'TOP', ['top']), W('n_bee', 'ARI', ['a', 'rı']), W('n_ship', 'GEMİ', ['ge', 'mi']), W('n_umbrella', 'ŞEMSİYE', ['şem', 'si', 'ye']), W('n_rocket', 'ROKET', ['ro', 'ket']), W('n_mushroom', 'MANTAR', ['man', 'tar']), W('n_drum', 'DAVUL', ['da', 'vul'])
  ];
  function low(w) { return w.syl.join(''); }
  function cap(s) { var c = s.charAt(0); return (c === 'i' ? 'İ' : (c === 'ş' ? 'Ş' : (c === 'ç' ? 'Ç' : c.toUpperCase()))) + s.substring(1); }
  NB.WORDS = WORDS;

  var EN_GO = [{ id: 'n_car', en: 'Car', tr: 'Araba' }, { id: 'n_ship', en: 'Ship', tr: 'Gemi' }, { id: 'n_rocket', en: 'Rocket', tr: 'Roket' }, { id: 'n_ball', en: 'Ball', tr: 'Top' }, { id: 'n_umbrella', en: 'Umbrella', tr: 'Şemsiye' }, { id: 'n_drum', en: 'Drum', tr: 'Davul' }];
  var EN_NATURE = [{ id: 'n_tree', en: 'Tree', tr: 'Ağaç' }, { id: 'n_flower', en: 'Flower', tr: 'Çiçek' }, { id: 'n_moon', en: 'Moon', tr: 'Ay' }, { id: 'n_bee', en: 'Bee', tr: 'Arı' }, { id: 'n_butterfly', en: 'Butterfly', tr: 'Kelebek' }, { id: 'n_turtle', en: 'Turtle', tr: 'Kaplumbağa' }, { id: 'n_snow', en: 'Snow', tr: 'Kar' }];

  // ---------- Ders listesi ----------
  NB.WORLDS = [
    { id: 'math', name: 'Matematik', icon: 'n_crystal' }, { id: 'eng', name: 'English', icon: 'rainbow' }, { id: 'tr', name: 'Türkçe', icon: 'n_mushroom' },
    { id: 'kesif', name: 'Keşif', icon: 'n_rocket' }, { id: 'zeka', name: 'Zekâ', icon: 'n_drum' }
  ];
  function L(id, world, icon, title, desc, color) { return { id: id, world: world, icon: icon, title: title, desc: desc, color: color }; }
  NB.LESSONS = [
    L('m_money', 'math', 'chest', 'Kristal Dükkânı', 'Paralarımız', 't-gold'), L('m_fraction', 'math', 'shape_circle', 'Yarım ve Çeyrek', 'İleri çalışma', 't-rose'),
    L('m_tens', 'math', 'n_crystal', 'Onluk Kuleleri', 'Onluk ve birlik', 't-teal'), L('m_measure', 'math', 'w_pencil', 'Ölçüm Ustası', 'Uzun, kısa, ölçme', 't-blue'),
    L('e_t7', 'eng', 'n_ship', '7. Toys & Transport', 'Oyuncak ve taşıt', 't-blue'), L('e_t8', 'eng', 'n_butterfly', '8. Nature', 'Doğa', 't-green'),
    L('t_sound', 'tr', 'an_cat', 'İlk Harf', 'Hangi harfle başlar?', 't-pink'), L('t_syl', 'tr', 'n_drum', 'Hece Davulu', 'Heceleri say', 't-orange'),
    L('t_read', 'tr', 'w_book', 'Kelime Okuma', 'Oku ve resmini bul', 't-purple'), L('t_build', 'tr', 'w_pencil', 'Kelime Kur', 'Harfleri sırala', 't-teal'),
    L('s_living', 'kesif', 'n_tree', 'Canlılar', 'Canlı ve cansız', 't-green'), L('s_riddle', 'kesif', 'n_turtle', 'Hayvan Bilmecesi', 'Bil bakalım kim?', 't-gold'),
    L('s_season', 'kesif', 'n_snowman', 'Mevsimler', 'Kış, yaz, bahar', 't-blue'), L('s_sense', 'kesif', 'n_ear', 'Beş Duyu', 'Gör, duy, kokla', 't-rose'), L('s_space', 'kesif', 'p_saturn', 'Uzay Gezisi', 'Gezegenler', 't-purple'),
    L('z_memory', 'zeka', 'star', 'Hafıza Kartları', 'Eşlerini bul', 't-pink'), L('z_odd', 'zeka', 'shape_triangle', 'Farklı Olan', 'Hangisi uymuyor?', 't-orange'),
    L('z_shadow', 'zeka', 'an_rabbit', 'Gölge Avı', 'Gölge kimin?', 't-blue'), L('z_code', 'zeka', 'findik', 'Fındık\'ı Kodla', 'Yol komutları', 't-teal'), L('z_melody', 'zeka', 'n_drum', 'Işık Davulları', 'Melodiyi tekrarla', 't-purple')
  ];
  NB.isNew = function(id) { for (var i = 0; i < NB.LESSONS.length; i++) if (NB.LESSONS[i].id === id) return true; return false; };
  // Oyun gorevinde (karisik sorular) cikabilecek yeni dersler:
  NB.QUEST = ['m_money', 'm_fraction', 'm_tens', 'm_measure', 'e_t7', 'e_t8', 't_sound', 't_syl', 't_read', 't_build', 's_living', 's_riddle', 's_season', 's_sense', 's_space', 'z_odd', 'z_shadow'];

  // ---------- Cizim yardimcilari ----------
  function pie(n, filled) {
    var out = '<circle cx="50" cy="50" r="44" fill="#fff6e0" stroke="#b0702c" stroke-width="4"/>', i;
    function pt(k) { var a = (k / n) * Math.PI * 2 - Math.PI / 2; return (50 + Math.cos(a) * 42).toFixed(2) + ' ' + (50 + Math.sin(a) * 42).toFixed(2); }
    if (filled >= n) out += '<circle cx="50" cy="50" r="42" fill="#ffb648"/>';
    else if (filled > 0) out += '<path d="M50 50 L' + pt(0) + ' A42 42 0 ' + (filled / n > 0.5 ? 1 : 0) + ' 1 ' + pt(filled) + ' Z" fill="#ffb648"/>';
    if (n > 1) for (i = 0; i < n; i++) out += '<path d="M50 50 L' + pt(i) + '" stroke="#b0702c" stroke-width="3"/>';
    var dots = [[62, 30], [70, 44], [64, 66], [38, 70], [30, 46], [40, 30]];
    for (i = 0; i < dots.length; i++) if ((i + 0.5) / dots.length < filled / n) out += '<circle cx="' + dots[i][0] + '" cy="' + dots[i][1] + '" r="5" fill="#e0503f"/>';
    return svg(out);
  }
  function coin(v) {
    var c = v === 1 ? ['#ffd978', '#c9962a', '#e8eef6'] : (v === 5 ? ['#dfe5ee', '#7d8799', '#ffd978'] : ['#ffb27a', '#b0602c', '#fff0d0']);
    return '<div class="coin">' + svg('<circle cx="50" cy="50" r="45" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="5"/><circle cx="50" cy="50" r="32" fill="' + c[2] + '" stroke="' + c[1] + '" stroke-width="2.5"/><text x="50" y="56" text-anchor="middle" font-size="34" font-weight="bold" fill="#4a3210" font-family="Arial, sans-serif">' + v + '</text><text x="50" y="72" text-anchor="middle" font-size="14" font-weight="bold" fill="#4a3210" font-family="Arial, sans-serif">TL</text>') + '</div>';
  }
  function blocks(n) {
    var h = '<div class="blocks">', t = Math.floor(n / 10), o = n % 10, i, k, s;
    for (i = 0; i < t; i++) { s = ''; for (k = 0; k < 10; k++) s += '<rect x="2" y="' + (k * 12 + 2) + '" width="16" height="11" rx="2" fill="#35b8a6" stroke="#17695e" stroke-width="1.5"/>'; h += '<span class="rod"><svg viewBox="0 0 20 124" xmlns="http://www.w3.org/2000/svg">' + s + '</svg></span>'; }
    h += '<span class="units">';
    for (i = 0; i < o; i++) h += '<span class="unit"></span>';
    return h + '</span></div>';
  }
  function bar(len, color, startPad) { return '<span class="m-bar" style="width:' + len + 'px;margin-left:' + (startPad || 0) + 'px;background-color:' + color + ';"></span>'; }
  function dark(s) { return s.replace(/fill="(?!none)[^"]*"/g, 'fill="#2a2358"').replace(/stroke="[^"]*"/g, 'stroke="#2a2358"').replace(/opacity="[^"]*"/g, ''); }
  function word(big, small) { return '<div class="eng-word-box"><div class="eng-word-big">' + big + '</div>' + (small ? '<div class="eng-phonetic">' + small + '</div>' : '') + '</div>'; }
  function bigPic(id) { return '<div class="big-pic">' + SVGS[id] + '</div>'; }

  // Secenekli soru: choices[0] dogru cevaptir, burada karistirilir.
  function mk(theme, skill, prompt, speak, stage, choices, extra) {
    var right = choices[0], list = shuffle(choices), q = { isEng: false, type: 'x', theme: theme, skill: skill, prompt: prompt, speak: speak || prompt, stage: stage, choices: list }, k;
    for (k = 0; k < list.length; k++) if (list[k] === right) q.answer = k;
    if (extra) for (k in extra) if (extra.hasOwnProperty(k)) q[k] = extra[k];
    return q;
  }
  function pic(id, label) { return { html: SVGS[id] + (label ? '<span class="pic-lbl">' + label + '</span>' : ''), cls: 'icon-ans' }; }
  function txt(s) { return { html: String(s), cls: 'text-ans' }; }
  function nums(answer, min, max) { var c = NB.makeNumberChoices(answer, min, max), out = [{ html: String(answer), cls: '' }], i; for (i = 0; i < c.length; i++) if (c[i] !== answer) out.push({ html: String(c[i]), cls: '' }); return out; }
  function others(pool, not, n) { var c = shuffle(pool), out = [], i; for (i = 0; i < c.length && out.length < n; i++) if (!arrayHas(not, c[i])) out.push(c[i]); return out; }
  function pics(ids) { var o = [], i; for (i = 0; i < ids.length; i++) o.push(pic(ids[i])); return o; }

  var ANIMALS = ['an_cat', 'an_dog', 'an_bird', 'an_fish', 'an_rabbit', 'n_bee', 'n_butterfly', 'n_turtle'];
  var PLANTS = ['n_tree', 'n_flower'];
  var THINGS = ['n_car', 'n_ball', 'n_ship', 'n_umbrella', 'w_book', 'n_rocket', 'n_rock', 'w_pencil', 'w_chair', 'n_drum', 'n_lamp'];
  var FOODS = ['fd_apple', 'fd_banana', 'fd_milk', 'fd_bread', 'fd_egg', 'n_ice'];
  var RIDDLES = [['an_fish', 'Suda yüzer, solungacı var. Ben kimim?'], ['n_bee', 'Vız vız uçarım, bal yaparım. Ben kimim?'], ['an_cat', 'Miyav derim, süt severim. Ben kimim?'], ['an_dog', 'Hav hav derim, evi korurum. Ben kimim?'], ['n_turtle', 'Evimi sırtımda taşırım. Ben kimim?'],
    ['an_rabbit', 'Uzun kulaklıyım, havuç yerim, zıplarım. Ben kimim?'], ['n_butterfly', 'Önce tırtıldım, şimdi renkli kanatlarım var. Ben kimim?'], ['an_bird', 'Cik cik öterim, yuva yaparım. Ben kimim?']];
  var SEASONS = [['n_snow', 'Kışın gökten lapa lapa ne yağar?', ['n_leaf', 'n_ice', 'n_flower', 'w_sun']], ['n_umbrella', 'Yağmur yağınca hangisini açarız?', ['n_ice', 'n_ball', 'n_snowman', 'n_lamp']], ['n_flower', 'İlkbaharda bahçede ne açar?', ['n_snowman', 'n_snow', 'n_umbrella', 'n_rock']], ['n_leaf', 'Sonbaharda ağaçlardan ne dökülür?', ['n_snow', 'n_ice', 'n_ball', 'n_bee']],
    ['n_ice', 'Sıcak yaz gününde bizi hangisi serinletir?', ['n_lamp', 'w_sun', 'n_leaf', 'w_book']], ['n_snowman', 'Kar yağınca bahçede ne yaparız?', ['n_ice', 'n_flower', 'n_butterfly', 'n_ship']], ['w_sun', 'Gündüz bizi ne ısıtır?', ['n_moon', 'n_snow', 'n_umbrella', 'w_rain']], ['n_moon', 'Gece gökyüzünde hangisini görürüz?', ['n_bee', 'n_butterfly', 'n_flower', 'n_leaf']]];
  var SENSE = [['b_eye', 'Hangi organımızla görürüz?', 'Gökkuşağının renklerini ne ile görürüz?'], ['b_nose', 'Hangi organımızla koklarız?', 'Çiçeğin kokusunu ne ile alırız?'], ['n_ear', 'Hangi organımızla duyarız?', 'Kralın davulunu ne ile dinleriz?'], ['b_mouth', 'Hangisiyle tat alırız?', 'Dondurmanın tadını ne ile alırız?'], ['b_hand', 'Hangisiyle dokunuruz?', 'Fındık\'ın yumuşak tüylerine ne ile dokunuruz?']];
  var SPACE = [['p_earth', 'Biz hangi gezegende yaşıyoruz?'], ['p_saturn', 'Kocaman halkaları olan gezegen hangisi?'], ['p_mars', 'Kırmızı gezegen hangisi?'], ['p_jupiter', 'En büyük gezegen hangisi?'], ['p_moon', 'Dünya\'nın etrafında dönen uydu hangisi?'], ['p_sun', 'Bize ısı ve ışık veren yıldız hangisi?'], ['p_neptune', 'Güneş\'e en uzak, mavi gezegen hangisi?']];
  var PNAME = { p_earth: 'Dünya', p_saturn: 'Satürn', p_mars: 'Mars', p_jupiter: 'Jüpiter', p_moon: 'Ay', p_sun: 'Güneş', p_neptune: 'Neptün' };
  function keys(rows) { var o = [], i; for (i = 0; i < rows.length; i++) o.push(rows[i][0]); return o; }
  var BARC = ['#ff8f7a', '#35b8a6', '#8f6bea', '#ffb648'];

  // ---------- Soru uretici ----------
  NB.make = function(id, t) {
    var a, b, c, i, n, w, list, stage, r;
    if (id === 'm_money') {
      if (t <= 3) {
        list = []; n = 0;
        if (t === 3) list.push(10);
        if (t >= 2) list.push(5);
        for (i = randInt(t === 1 ? 2 : 1, t === 1 ? 6 : 4); i > 0; i--) list.push(1);
        stage = ''; for (i = 0; i < list.length; i++) { n += list[i]; stage += coin(list[i]); }
        return mk('Tema 3: Paralarımız', 'Mat: Paralarımız', 'Kesede toplam kaç lira var?', null, stage, nums(n, 1, n + 6));
      }
      a = t === 4 ? 10 : 20; b = randInt(2, a - 1);
      return mk('Tema 3: Para Üstü', 'Mat: Paralarımız', 'Oyuncak ' + b + ' lira. ' + a + ' lira verdin. Para üstü kaç lira?', null, '<div class="big-pic">' + SVGS[pickOne(['n_ball', 'n_drum', 'n_car', 'n_rocket'])] + '</div>' + word(b + ' TL', 'Verdiğin: ' + a + ' TL'), nums(a - b, 1, a), { rec: 'Para üstü kaç lira?' });
    }
    if (id === 'm_fraction') {
      if (t <= 3) {
        list = [['bütün', 1, 1], ['yarım', 2, 1], ['çeyrek', 4, 1]]; c = list[randInt(0, t === 1 ? 1 : 2)];
        r = [{ html: pie(c[1], c[2]), cls: 'icon-ans' }];
        for (i = 0; i < 3; i++) if (list[i] !== c) r.push({ html: pie(list[i][1], list[i][2]), cls: 'icon-ans' });
        if (t === 3) r.push({ html: pie(4, 3), cls: 'icon-ans' });
        return mk('İleri: Kesirler', 'Mat: Bütün, Yarım, Çeyrek', 'Fındık\'a ' + c[0] + ' pizza verelim! Hangisi?', null, word(cap(c[0]), c[0] === 'yarım' ? '2 eş parçadan biri' : (c[0] === 'çeyrek' ? '4 eş parçadan biri' : 'Hiç kesilmemiş')), r);
      }
      n = t === 4 ? randInt(2, 4) : randInt(3, 6); a = t === 4 ? 1 : randInt(1, n - 1);
      r = [a + '/' + n]; while (r.length < 4) { b = randInt(2, 6); c = randInt(1, b - 1) + '/' + b; if (!arrayHas(r, c) && parseInt(c, 10) / b !== a / n) r.push(c); }
      return mk('İleri: Kesirler', 'Mat: Bütün, Yarım, Çeyrek', 'Pizzanın ne kadarı dolu?', null, '<div class="big-pic">' + pie(n, a) + '</div>', [txt(r[0]), txt(r[1]), txt(r[2]), txt(r[3])]);
    }
    if (id === 'm_tens') {
      n = t === 1 ? randInt(11, 15) : (t === 2 ? randInt(12, 19) : (t === 3 ? randInt(21, 49) : randInt(31, 89)));
      if (t === 5) {
        b = randInt(0, 1);
        return mk('Onluk ve Birlik', 'Mat: Onluk ve Birlik', n + ' sayısında kaç ' + (b ? 'onluk' : 'birlik') + ' var?', null, '<div class="big-num-card">' + n + '</div>', nums(b ? Math.floor(n / 10) : n % 10, 0, 9), { rec: b ? 'Bu sayıda kaç onluk var?' : 'Bu sayıda kaç birlik var?' });
      }
      r = nums(n, 10, 99); c = (n % 10) * 10 + Math.floor(n / 10);
      if (t >= 3 && c > 9 && c !== n && r[1].html !== String(c) && r[2].html !== String(c)) r[3].html = String(c);
      return mk(t <= 2 ? 'Tema 1: Onluk ve Birlik' : 'İleri: Onluk ve Birlik', 'Mat: Onluk ve Birlik', 'Kuleler hangi sayıyı gösteriyor?', null, blocks(n) + '<p class="count-hint">Her uzun kule 10 kristal!</p>', r);
    }
    if (id === 'm_measure') {
      if (t <= 2) {
        list = shuffle(t === 1 ? [60, 120, 190] : [90, 120, 150, 180]); b = randInt(0, 1); c = list.slice(0).sort(function(x, y) { return b ? y - x : x - y; }); r = [];
        for (i = 0; i < c.length; i++) r.push({ html: bar(c[i], BARC[i]), cls: 'wide-ans' });
        return mk('Tema 2: Ölçme', 'Mat: Uzunluk Ölçme', b ? 'En UZUN kurdele hangisi?' : 'En KISA kurdele hangisi?', b ? 'En uzun kurdele hangisi?' : 'En kısa kurdele hangisi?', bigPic('w_pencil'), r);
      }
      n = t === 3 ? randInt(3, 6) : randInt(4, 9); a = t === 5 ? randInt(1, 3) : 0;
      stage = '<div class="ruler-wrap">' + bar(n * 30, BARC[randInt(0, 3)], a * 30) + '<div class="ruler">';
      for (i = 0; i < 12; i++) stage += '<span>' + (i + 1) + '</span>';
      return mk('Tema 2: Ölçme', 'Mat: Uzunluk Ölçme', 'Kurdele kaç kare uzunluğunda?', null, stage + '</div></div>', nums(n, 1, 12));
    }
    if (id === 'e_t7' || id === 'e_t8') {
      list = shuffle(id === 'e_t7' ? EN_GO : EN_NATURE); w = list[0];
      if (t >= 4) {
        stage = bigPic(w.id); r = [];
        for (i = 0; i < 4; i++) r.push(txt(list[i].en));
        return mk(id === 'e_t7' ? 'ENG Theme 7: Toys' : 'ENG Theme 8: Nature', id === 'e_t7' ? 'ENG Theme 7: Toys & Transport' : 'ENG Theme 8: Nature', 'What is this? Read and tap!', null, stage, r, { isEng: true });
      }
      return mk(id === 'e_t7' ? 'ENG Theme 7: Toys' : 'ENG Theme 8: Nature', id === 'e_t7' ? 'ENG Theme 7: Toys & Transport' : 'ENG Theme 8: Nature', 'I can see ' + (w.en === 'Snow' ? '' : (w.en === 'Umbrella' ? 'an ' : 'a ')) + w.en.toUpperCase() + '! Find it!', 'I can see: ' + w.en + '! Find the ' + w.en + '!', word(w.en, t === 1 ? '(' + w.tr + ')' : 'Listen &amp; Find!'), pics([w.id, list[1].id, list[2].id, list[3].id]), { isEng: true });
    }
    if (id === 't_sound') {
      w = pickOne(WORDS); a = w.w.charAt(0); list = shuffle(['A', 'B', 'Ç', 'D', 'E', 'G', 'K', 'M', 'R', 'S', 'Ş', 'T', 'Y']); r = [{ html: a, cls: '' }];
      for (i = 0; r.length < (t === 1 ? 3 : 4); i++) if (list[i] !== a) r.push({ html: list[i], cls: '' });
      return mk('İlk Harf', 'Türkçe: Harf ve Ses', cap(low(w)) + ' hangi harfle başlar?', null, bigPic(w.id) + (t <= 2 ? word('_' + w.w.substring(1)) : ''), r);
    }
    if (id === 't_syl') {
      do { w = pickOne(WORDS); } while (t === 1 && w.syl.length > 2);
      r = []; for (i = 1; i <= 4; i++) r.push({ html: String(i), cls: '' });
      r.unshift(r.splice(w.syl.length - 1, 1)[0]);
      return mk('Hece Davulu', 'Türkçe: Heceler', cap(low(w)) + ' kaç hecedir? Davula vura vura say!', cap(low(w)) + ' kaç hecedir?', bigPic(w.id) + word(t <= 2 ? w.syl.join(' · ') : low(w)), r);
    }
    if (id === 't_read') {
      do { w = pickOne(WORDS); } while (t === 1 && w.w.length > 4);
      list = [w]; c = shuffle(WORDS);
      if (t >= 3) for (i = 0; i < c.length && list.length < 3; i++) if (c[i] !== w && c[i].w.charAt(0) === w.w.charAt(0)) list.push(c[i]);
      for (i = 0; list.length < (t === 1 ? 3 : 4); i++) if (!arrayHas(list, c[i])) list.push(c[i]);
      r = [];
      if (t >= 4) { for (i = 0; i < 4; i++) r.push(txt(low(list[i]))); return mk('Kelime Okuma', 'Türkçe: Okuma', 'Bu resmin adı hangisi? Oku ve bul!', null, bigPic(w.id), r); }
      for (i = 0; i < list.length; i++) r.push(pic(list[i].id));
      return mk('Kelime Okuma', 'Türkçe: Okuma', 'Kelimeyi oku, resmini bul!', null, word(t <= 2 ? w.w : low(w)), r);
    }
    if (id === 't_build') {
      do { w = pickOne(WORDS); n = w.w.length; } while (t === 1 ? n > 3 : (t === 2 ? n > 4 : (t === 3 ? (n < 4 || n > 5) : (n < 5 || n > 7))));
      return { isEng: false, type: 'x', custom: 'build', word: w, hint: t <= 2, theme: 'Kelime Kur', skill: 'Türkçe: Yazma', prompt: 'Harflere sırayla dokun, kelimeyi kur!', speak: cap(low(w)) + '! Harflere sırayla dokun, kelimeyi kur!', stage: bigPic(w.id), choices: [], answer: 'ok' };
    }
    if (id === 's_living') {
      if (t <= 2) { b = randInt(0, 1); a = ANIMALS.concat(PLANTS); return mk('Canlılar', 'Keşif: Canlı ve Cansız', b ? 'Hangisi CANLI?' : 'Hangisi CANLI DEĞİL?', b ? 'Hangisi canlı?' : 'Hangisi canlı değil?', bigPic('n_tree'), pics([pickOne(b ? a : THINGS)].concat(others(b ? THINGS : a, [], t + 1)))); }
      c = pickOne([['Hangisi bir bitkidir?', PLANTS, ANIMALS], ['Hangisi uçabilir?', ['an_bird', 'n_bee', 'n_butterfly'], ['an_cat', 'an_fish', 'n_turtle', 'an_dog', 'n_tree']], ['Hangisi suda yaşar?', ['an_fish'], ['an_cat', 'an_bird', 'n_bee', 'an_rabbit', 'an_dog']], ['Hangisi bir hayvandır?', ANIMALS, PLANTS.concat(['n_mushroom', 'n_leaf', 'n_rock'])], ['Hangisi sadece bitkilerden gelir?', ['fd_apple', 'fd_banana'], ['fd_milk', 'fd_egg', 'an_fish', 'n_bee']]]);
      return mk('Canlılar', 'Keşif: Canlı ve Cansız', c[0], null, bigPic('n_tree'), pics([pickOne(c[1])].concat(others(c[2], [], 3))));
    }
    if (id === 's_riddle') { r = pickOne(RIDDLES); return mk('Hayvan Bilmecesi', 'Keşif: Hayvanlar', r[1], null, '<div class="big-pic mystery-pic">?</div>', pics([r[0]].concat(others(keys(RIDDLES), [r[0]], t === 1 ? 2 : 3)))); }
    if (id === 's_season') { r = pickOne(SEASONS); return mk('Mevsimler', 'Keşif: Mevsimler', r[1], null, bigPic(pickOne(['w_rain', 'rainbow'])), pics([r[0]].concat(others(r[2], [], t === 1 ? 2 : 3)))); }
    if (id === 's_sense') { r = pickOne(SENSE); return mk('Beş Duyu', 'Keşif: Beş Duyu', t <= 2 ? r[1] : r[2], null, bigPic(t <= 2 ? 'star' : pickOne(['findik', 'aydin'])), pics([r[0]].concat(others(keys(SENSE), [r[0]], t === 1 ? 2 : 3)))); }
    if (id === 's_space') {
      r = pickOne(SPACE.slice(0, t === 1 ? 3 : (t <= 3 ? 5 : 7))); list = [r[0]].concat(others(keys(SPACE), [r[0]], t === 1 ? 2 : 3)); c = [];
      for (i = 0; i < list.length; i++) c.push(pic(list[i], t <= 3 ? PNAME[list[i]] : ''));
      return mk('Uzay Gezisi', 'Keşif: Uzay', r[1], null, bigPic('n_rocket'), c);
    }
    if (id === 'z_odd') {
      if (t <= 2) { list = shuffle(ANIMALS.concat(THINGS)); r = [pic(list[0])]; for (i = 0; i < t + 2; i++) r.push(pic(list[1])); return mk('Farklı Olan', 'Zekâ: Dikkat', 'Hangisi farklı?', null, bigPic('star'), r); }
      a = shuffle([ANIMALS, THINGS, FOODS]);
      return mk('Gruba Uymayan', 'Zekâ: Gruplama', 'Hangisi gruba uymuyor?', null, bigPic('star'), pics([pickOne(a[0])].concat(others(a[1], [], t === 3 ? 3 : 4))));
    }
    if (id === 'z_shadow') {
      list = shuffle(t <= 2 ? ANIMALS.concat(THINGS) : pickOne([ANIMALS, THINGS])); n = t === 1 ? 3 : (t <= 3 ? 4 : 5);
      return mk('Gölge Avı', 'Zekâ: Görsel Algı', 'Bu gölge kimin?', null, '<div class="big-pic"' + (t >= 4 ? ' style="-webkit-transform:rotate(' + (t === 4 ? 90 : 180) + 'deg);transform:rotate(' + (t === 4 ? 90 : 180) + 'deg);"' : '') + '>' + dark(SVGS[list[0]]) + '</div>', pics(list.slice(0, n)));
    }
    if (id === 'z_memory') return game('memory', 'Hafıza Kartları', 'Zekâ: Hafıza', 'Kartları çevir, eşlerini bul!', { pairs: [3, 4, 6, 8, 10][t - 1] });
    if (id === 'z_code') return game('code', 'Yön ve Kodlama', 'Zekâ: Kodlama', 'Oklarla yolu hazırla, Fındık\'ı kristale götür!', { size: [3, 4, 4, 5, 5][t - 1], rocks: [1, 2, 4, 6, 8][t - 1] });
    if (id === 'z_melody') return game('melody', 'Işık Davulları', 'Zekâ: Dinleme', 'Dinle, izle ve aynı sırayla çal!', { len: t + 1 });
    return NB.makeExtra ? NB.makeExtra(id, t) : null;
  };
  function game(name, theme, skill, prompt, extra) { var q = { isEng: false, type: 'x', custom: name, theme: theme, skill: skill, prompt: prompt, speak: prompt, stage: '', choices: [], answer: 'ok' }, k; for (k in extra) if (extra.hasOwnProperty(k)) q[k] = extra[k]; return q; }

  NB.H = { svg: svg, mk: mk, pic: pic, pics: pics, txt: txt, nums: nums, others: others, game: game, bigPic: bigPic, el: el, btn: btn };

  NB.render = function(q) {
    if (q.type !== 'x') return NB.renderBase(q);
    if (q.custom) return { stage: q.stage + '<div id="gameBox" class="game-box"></div>', ans: '' };
    var h = '', i, c;
    for (i = 0; i < q.choices.length; i++) { c = q.choices[i]; h += '<button id="ans_' + i + '" class="ans-btn ans-c' + (i % 4) + ' ' + c.cls + '" onclick="window.UZM.checkAnswer(' + i + ', \'ans_' + i + '\')">' + c.html + '</button>'; }
    return { stage: q.stage, ans: h };
  };

  // ---------- Dokunmatik oyunlar. api: win(), miss(), say(metin), note(n), alive() ----------
  function el(cls, html, parent) { var d = document.createElement('div'); d.className = cls; d.innerHTML = html || ''; if (parent) parent.appendChild(d); return d; }
  function btn(cls, html, parent, fn) { var d = document.createElement('button'); d.className = cls; d.innerHTML = html; d.onclick = fn; parent.appendChild(d); return d; }
  NB.GAMES = {
    build: function(box, q, api) {
      var letters = q.word.w.split(''), pos = 0, row = el('slot-row', '', box), tiles = el('tile-row', '', box), slots = [], i, ord = shuffle(letters);
      if (letters.length > 1) while (ord.join('') === q.word.w) ord = shuffle(letters);
      for (i = 0; i < letters.length; i++) slots.push(el('slot', q.hint ? '<i>' + letters[i] + '</i>' : '', row));
      function add(ch) {
        btn('ltile', ch, tiles, function() {
          if (!api.alive() || this.className !== 'ltile') return;
          if (ch === letters[pos]) { this.className = 'ltile used'; slots[pos].innerHTML = ch; slots[pos].className = 'slot full'; pos++; api.note(pos); if (pos === letters.length) api.win(); }
          else { var me = this; me.className = 'ltile bad'; api.miss(); window.setTimeout(function() { me.className = 'ltile'; }, 400); }
        });
      }
      for (i = 0; i < ord.length; i++) add(ord[i]);
    },
    memory: function(box, q, api) {
      var pool = shuffle(ANIMALS.concat(['findik', 'aydin', 'n_crystal', 'n_lamp', 'n_rocket', 'n_flower', 'unicorn'])).slice(0, q.pairs), deck = shuffle(pool.concat(pool)), open = [], left = q.pairs, busy = false;
      el('', '', box); box.className = 'game-box mem-' + q.pairs;
      function add(id) {
        var c = btn('mem', '<span class="mem-q">?</span><span class="mem-p">' + SVGS[id] + '</span>', box, function() {
          if (busy || !api.alive() || c.className !== 'mem') return;
          c.className = 'mem open'; open.push([c, id]); api.note(open.length);
          if (open.length < 2) return;
          var a = open[0], b = open[1]; open = [];
          if (a[1] === b[1]) { a[0].className = b[0].className = 'mem open done'; left--; api.note(8); if (!left) api.win(); }
          else { busy = true; window.setTimeout(function() { a[0].className = b[0].className = 'mem'; busy = false; }, 850); }
        });
      }
      for (var i = 0; i < deck.length; i++) add(deck[i]);
    },
    code: function(box, q, api) {
      var n = q.size, D = { U: [0, -1, '&#9650;'], D: [0, 1, '&#9660;'], L: [-1, 0, '&#9664;'], R: [1, 0, '&#9654;'] }, rocks, cells = [], prog = [], run = false, x = 0, y = n - 1, i, k;
      function solvable() { var seen = {}, qu = [[0, n - 1]], c, d, nx, ny; seen['0,' + (n - 1)] = 1; while (qu.length) { c = qu.shift(); if (c[0] === n - 1 && c[1] === 0) return true; for (d in D) if (D.hasOwnProperty(d)) { nx = c[0] + D[d][0]; ny = c[1] + D[d][1]; if (nx >= 0 && ny >= 0 && nx < n && ny < n && !rocks[nx + ',' + ny] && !seen[nx + ',' + ny]) { seen[nx + ',' + ny] = 1; qu.push([nx, ny]); } } } return false; }
      do { rocks = {}; k = 0; while (k < q.rocks) { i = randInt(0, n - 1) + ',' + randInt(0, n - 1); if (!rocks[i] && i !== '0,' + (n - 1) && i !== (n - 1) + ',0') { rocks[i] = 1; k++; } } } while (!solvable());
      var grid = el('code-grid code-' + n, '', box), side = el('code-side', '', box), line = el('code-line', '', side), pad = el('code-pad', '', side);
      for (i = 0; i < n * n; i++) cells.push(el('code-cell', '', grid));
      function draw() { for (var j = 0; j < n * n; j++) { var cx = j % n, cy = Math.floor(j / n); cells[j].innerHTML = (cx === x && cy === y) ? SVGS.findik : (rocks[cx + ',' + cy] ? SVGS.n_rock : ((cx === n - 1 && cy === 0) ? SVGS.n_crystal : '')); cells[j].className = 'code-cell' + ((cx === x && cy === y) ? ' here' : ''); } }
      function show(at) { var h = ''; for (var j = 0; j < prog.length; j++) h += '<span' + (j === at ? ' class="on"' : '') + '>' + D[prog[j]][2] + '</span>'; line.innerHTML = h || '<i>Oklara dokun</i>'; }
      function reset() { x = 0; y = n - 1; run = false; draw(); show(-1); }
      function add(d) { btn('code-btn', D[d][2], pad, function() { if (run || prog.length >= 16) return; prog.push(d); api.note(prog.length); show(-1); }); }
      add('L'); add('U'); add('D'); add('R');
      btn('code-btn code-del', '&#9003;', pad, function() { if (!run) { prog.pop(); show(-1); } });
      btn('code-btn code-go', 'Başla!', pad, function() {
        if (run || !prog.length) return; run = true; var s = 0;
        (function step() {
          if (!api.alive()) return;
          if (x === n - 1 && y === 0) { api.win(); return; }
          if (s >= prog.length) { api.miss(); window.setTimeout(reset, 700); return; }
          var d = D[prog[s]], nx = x + d[0], ny = y + d[1]; show(s);
          if (nx < 0 || ny < 0 || nx >= n || ny >= n || rocks[nx + ',' + ny]) { api.miss(); window.setTimeout(reset, 900); return; }
          x = nx; y = ny; s++; draw(); api.note(s); window.setTimeout(step, 420);
        })();
      });
      reset();
    },
    melody: function(box, q, api) {
      var seq = [], pads = [], pos = 0, busy = true, i, NT = [1, 3, 5, 8];
      for (i = 0; i < q.len; i++) seq.push(randInt(0, 3));
      function hit(k) { pads[k].className = 'pad pad-' + k + ' lit'; api.note(NT[k]); window.setTimeout(function() { pads[k].className = 'pad pad-' + k; }, 300); }
      function play() { busy = true; pos = 0; var s = 0; (function step() { if (!api.alive()) return; if (s >= seq.length) { busy = false; return; } hit(seq[s]); s++; window.setTimeout(step, 620); })(); }
      function add(k) { pads.push(btn('pad pad-' + k, SVGS.n_drum, box, function() { if (busy || !api.alive()) return; hit(k); if (seq[pos] === k) { pos++; if (pos === seq.length) { busy = true; api.win(); } } else { busy = true; api.miss(); window.setTimeout(play, 1500); } })); }
      for (i = 0; i < 4; i++) add(i);
      el('', '', box); btn('pill-btn btn-story', '&#128257; Tekrar dinle', box, function() { if (!busy) play(); });
      window.setTimeout(play, 2600);
    }
  };

  // ---------- Yeni cikartmalar (16 + 16) ----------
  var NEWST = [['findik', 'Haylaz Fındık'], ['aydin', 'Kral Aydın'], ['n_lamp', 'Fındık\'ın Feneri'], ['n_drum', 'Işık Davulu'], ['n_crystal', 'Ay Kristali'], ['n_mushroom', 'Mor Mantar'], ['n_butterfly', 'Kelebek'], ['n_turtle', 'Kaplumbağa'],
    ['n_rocket', 'Roket'], ['p_saturn', 'Satürn'], ['p_earth', 'Dünya'], ['n_bee', 'Bal Arısı'], ['n_snowman', 'Kardan Adam'], ['n_ice', 'Dondurma'], ['n_ship', 'Yelkenli'], ['n_moon', 'Uyuyan Ay']];
  for (var si = 0; si < NEWST.length; si++) NB.STICKER_CATALOG.push({ id: 's_' + NEWST[si][0], svg: NEWST[si][0], name: NEWST[si][1] });

  // ---------- Yeni hikaye: ilk macera bitince (70 yildiz) yeni derslerdeki dogrularla ilerler ----------
  function C(no, need, who, title, shortDesc, fullText) { NB.STORY_CHAPTERS.push({ id: 4 + no, need: 70, needNew: need, portrait: who, tag: 'Yeni Macera ' + no + ' / 5', title: title, shortDesc: shortDesc, fullText: fullText }); }
  C(1, 0, 'findik', 'Karanlıkta Bir Fener', 'Ormanda bir ışık yanıp sönüyor. Bu haylaz da kim?', 'Krallık uykudayken ormanda minik bir ışık yanıp söndü. Palamut şapkalı haylaz bir domuzcuk çıktı ortaya: Fındık! Başını kaşıdı ve utanarak güldü. Gökten düşen ay kristalini kurabiye sanıp ısırmış, kristal de beş parçaya ayrılmıştı! Fındık sana fenerini uzattı: Bana yardım eder misin? Yeni dünyalarda on doğru cevap bul, ilk parça parlasın!');
  C(2, 10, 'aydin', 'Işığın Kralı', 'Dağın tepesinden renkli ışıklar geliyor. Kral Aydın seni çağırıyor!', 'İlk parça parladı! Tam o sırada dağın tepesinden yedi renkli bir ışık süzüldü. Kızıl sakallı, gözlüklü bir kral, asasındaki prizmayla gökyüzünü boyuyordu. Ben Kral Aydın, dedi. Işığın ritmini davullarla tutarım, ama sırasını unuttum. Heceleri say, melodileri hatırla. Davullar yeniden çalınca ikinci parça uyanacak!');
  C(3, 25, 'findik', 'Harflerin Ormanı', 'Ağaçların yaprakları harf olmuş! Fındık okumayı öğrenmek istiyor.', 'Davullar çaldı, renkli bir yağmur yağdı! Yağmurun değdiği ağaçlarda yaprak yerine harfler büyüdü. Fındık bir harfi yalamaya kalktı: Bu tatlı değilmiş, ama ses çıkarıyor! Harfleri birleştirdikçe ormanın tabelaları yeniden okunur oldu. Üçüncü parça, en yüksek dalda seni bekliyor!');
  C(4, 45, 'aydin', 'Yıldızlara Yolculuk', 'Kral Aydın ışıktan bir roket çizdi. Kemerleri bağla!', 'Son parçalar yeryüzünde değildi. Kral Aydın asasını kaldırdı ve ışıktan kocaman bir roket çizdi! Halkalı gezegenin yanından geçtiniz, kırmızı gezegene el salladınız. Fındık korktu, ama sen elini tuttun. Merak eden insan karanlıkta yolunu bulur, dedi Kral Aydın. Dördüncü parça avucuna kondu!');
  C(5, 70, 'findik', 'Ay Yeniden Gülümsüyor', 'Ay kristali tamamlandı! Gökyüzü artık senin için parlıyor.', 'Son parça da yerine oturdu ve ay kocaman gülümsedi! Kral Aydın prizmasını çevirdi, bütün gökyüzü renklere boyandı. Fındık sevinçten üç takla attı, sonra gerçek bir kurabiye yedi. Yeni bir takımyıldız belirdi: Elinde fener tutan cesur bir kız! O yıldızlar sana ait, dedi Kral Aydın. Çünkü öğrenen herkes, karanlıkta bir ışık yakar.');  NB.story = function(st) {
    var all = NB.STORY_CHAPTERS, i = 0, k, nw = st.newRight || 0;
    for (k = 0; k < all.length; k++) if (st.stars >= all[k].need && nw >= (all[k].needNew || 0)) i = k;
    var ch = all[i], nx = all[i + 1], left = 0, pct = 100;
    if (nx) {
      var isN = ch.needNew !== undefined, from = isN ? ch.needNew : ch.need, to = isN ? nx.needNew : nx.need, now = isN ? nw : st.stars;
      left = Math.max(0, to - now); pct = Math.max(8, Math.min(100, Math.round((now - from) / (to - from) * 100)));
    }
    return { ch: ch, index: i, left: left, pct: pct, foot: nx ? ('Sonraki bölüm için ' + (ch.needNew !== undefined ? 'yeni derslerden ' + left + ' doğru cevap' : left + ' yıldız') + ' kaldı!') : 'Bütün maceralar tamamlandı!' };
  };
  NB.storyArt = function(ch, cls) { return ch.portrait ? '<div class="' + cls + ' svg-art">' + NB.PORTRAITS[ch.portrait] + '</div>' : '<img class="' + cls + '" src="' + ch.img + '" alt="" />'; };

  // ---------- Ilerlemeyi iPad'ler arasinda tasima kodu ----------
  var OLD = ['m_count', 'm_add', 'm_sub', 'm_compare', 'm_pattern', 'm_missing', 'm_shapes', 'm_data', 'e_t1', 'e_t2', 'e_t3', 'e_t4', 'e_t5', 'e_t6'];
  function check(s) { var c = 7, i; for (i = 0; i < s.length; i++) c = (c * 31 + s.charCodeAt(i)) % 1296; return c.toString(36); }
  NB.encode = function(s) {
    var lo = 0, hi = 0, t = 0, i, cat = NB.STICKER_CATALOG, out;
    for (i = 0; i < cat.length; i++) if (arrayHas(s.stickers, cat[i].id)) { if (i < 16) lo += Math.pow(2, i); else hi += Math.pow(2, i - 16); }
    for (i = 0; i < OLD.length; i++) t = t * 6 + Math.min(5, s.tiers[OLD[i]] || 0);
    out = [s.stars, s.mathRight, s.engRight, s.newRight || 0, lo, hi, t];
    for (i = 0; i < out.length; i++) out[i] = out[i].toString(36);
    out = out.join('-');
    return (out + '-' + check(out)).toUpperCase();
  };
  NB.decode = function(code, s) {
    var p = String(code || '').toLowerCase().replace(/\s/g, '').split('-'), v = [], i, cat = NB.STICKER_CATALOG;
    if (p.length !== 8 || check(p.slice(0, 7).join('-')) !== p[7]) return false;
    for (i = 0; i < 7; i++) { v[i] = parseInt(p[i], 36); if (isNaN(v[i])) return false; }
    s.stars = v[0]; s.mathRight = v[1]; s.engRight = v[2]; s.newRight = v[3]; s.stickers = [];
    for (i = 0; i < cat.length; i++) if (Math.floor((i < 16 ? v[4] : v[5]) / Math.pow(2, i % 16)) % 2) s.stickers.push(cat[i].id);
    for (i = OLD.length - 1; i >= 0; i--) { if (v[6] % 6) s.tiers[OLD[i]] = v[6] % 6; v[6] = Math.floor(v[6] / 6); }
    s.storySeen = NB.story(s).index;
    return true;
  };
})();
