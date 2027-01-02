// Iki surumun ortak dosyasi: ilk dersler, resimler, hikaye ve ses kayit tablolari. (ES5 - iPad mini 1 uyumlu)
(function() {
  'use strict';

  var VOICE_SPRITES = {
    v_story1: [0.60, 28.67], v_story2: [29.19, 56.29], v_story3: [56.81, 80.47],
    v_story4: [80.99, 105.74], v_story5: [106.26, 132.33],
    v_praise1: [132.85, 137.21], v_praise2: [137.73, 142.42], v_praise3: [142.94, 147.04],
    v_praise_en: [147.56, 153.89], v_levelup: [154.41, 158.62],
    v_chest: [159.14, 164.89], v_try: [165.41, 169.60]
  };
  // iOS 8'de sorular ve sayilar bu kayitlardan okunur (metin -> dosyadaki [baslangic, bitis] saniyesi).
  var REC_CLIPS = {
    sorular: {
      'Kaç tane Yeşil Rupi var?': [0.50, 1.95],
      'Kaç tane Pembe Rupi var?': [2.55, 4.04],
      'Kaç tane Kalp var?': [4.64, 5.82],
      'Kaç tane Yıldız var?': [6.42, 7.65],
      'Kaç tane Triforce var?': [8.25, 9.69],
      'Kaç tane Unicorn var?': [10.29, 11.67],
      'Hangi bulutta daha çok Yeşil Rupi var?': [12.27, 14.55],
      'Hangi bulutta daha çok Pembe Rupi var?': [15.15, 17.47],
      'Hangi bulutta daha çok Kalp var?': [18.07, 20.03],
      'Hangi bulutta daha çok Yıldız var?': [20.63, 22.64],
      'Hangi bulutta daha çok Triforce var?': [23.24, 25.46],
      'Hangi bulutta daha çok Unicorn var?': [26.06, 28.20],
      'Hangi bulutta daha az Yeşil Rupi var?': [28.80, 31.02],
      'Hangi bulutta daha az Pembe Rupi var?': [31.62, 33.85],
      'Hangi bulutta daha az Kalp var?': [34.45, 36.39],
      'Hangi bulutta daha az Yıldız var?': [36.99, 38.95],
      'Hangi bulutta daha az Triforce var?': [39.55, 41.71],
      'Hangi bulutta daha az Unicorn var?': [42.31, 44.41],
      'Hangi kartın değeri daha büyük?': [45.01, 46.84],
      'Hangi kartın değeri daha küçük?': [47.44, 49.34],
      'Sihirli örüntüde soru işaretine hangisi gelmeli?': [49.94, 52.96],
      'Köprüdeki kayıp sayı hangisi?': [53.56, 55.52],
      'Hyrule saati kaçı gösteriyor?': [56.12, 57.49],
      'Hangisi Çember / Daire şekli?': [58.09, 60.25],
      'Hangisi Kare şekli?': [60.85, 62.16],
      'Hangisi Üçgen şekli?': [62.76, 64.24],
      'Hangisi Dikdörtgen şekli?': [64.84, 66.55],
      'Hiç köşesi olmayan yuvarlak şekil hangisi?': [67.15, 69.98],
      '4 eşit kenarı ve 4 köşesi olan şekil hangisi?': [70.58, 73.91],
      '3 köşesi ve 3 kenarı olan şekil hangisi?': [74.51, 77.38],
      '2 uzun ve 2 kısa kenarı olan şekil hangisi?': [77.98, 81.05],
      'Grafiğe bak! En çok hangisinden toplanmış?': [81.65, 85.25],
      'Grafiğe bak! En az hangisinden toplanmış?': [85.85, 89.38],
      'Grafikte kaç tane Rupi var?': [89.98, 91.72],
      'Grafikte kaç tane Kalp var?': [92.32, 94.13],
      'Grafikte kaç tane Yıldız var?': [94.73, 96.58],
      'Rupi ile Kalp toplam kaç tane?': [97.18, 99.20],
      'Rupi ile Yıldız toplam kaç tane?': [99.80, 101.93],
      'Kalp ile Rupi toplam kaç tane?': [102.53, 104.46],
      'Kalp ile Yıldız toplam kaç tane?': [105.06, 107.08],
      'Yıldız ile Rupi toplam kaç tane?': [107.68, 109.71],
      'Yıldız ile Kalp toplam kaç tane?': [110.31, 112.43],
      'Rupi, Kalp sayısından kaç fazla?': [113.03, 115.76],
      'Rupi, Yıldız sayısından kaç fazla?': [116.36, 119.14],
      'Kalp, Rupi sayısından kaç fazla?': [119.74, 122.42],
      'Kalp, Yıldız sayısından kaç fazla?': [123.02, 125.73],
      'Yıldız, Rupi sayısından kaç fazla?': [126.33, 129.14],
      'Yıldız, Kalp sayısından kaç fazla?': [129.74, 132.57],
      'Sıradaki sayı hangisi?': [133.17, 134.73],
      'Hepsi toplam kaç tane eder?': [135.33, 137.07],
      'Kaç tane daha lazım?': [137.67, 139.04],
      'Bazıları uçtu. Kaç tane kaldı?': [139.64, 142.51],
      'Merhaba! Maceraya hazır mısın?': [143.11, 145.81],
      'Good morning! Find the School! School!': [146.41, 151.19],
      'Good morning! Find the Book! Book!': [151.79, 156.27],
      'Good morning! Find the Pencil! Pencil!': [156.87, 161.73],
      'Good morning! Find the School Bag! School Bag!': [162.33, 167.80],
      'Good morning! Find the Chair! Chair!': [168.40, 173.07],
      'Show me the School please!': [173.67, 175.60],
      'Show me the Book please!': [176.20, 177.98],
      'Show me the Pencil please!': [178.58, 180.56],
      'Show me the School Bag please!': [181.16, 183.49],
      'Show me the Chair please!': [184.09, 185.99],
      'What colour is it? It is Red! Tap Red!': [186.59, 191.35],
      'What colour is it? It is Blue! Tap Blue!': [191.95, 196.75],
      'What colour is it? It is Green! Tap Green!': [197.35, 202.40],
      'What colour is it? It is Yellow! Tap Yellow!': [203.00, 208.03],
      'What colour is it? It is Pink! Tap Pink!': [208.63, 213.50],
      'What colour is it? It is Purple! Tap Purple!': [214.10, 219.22],
      'What colour is it? It is Orange! Tap Orange!': [219.82, 225.03],
      'How many are there? Count in English!': [225.63, 229.12],
      'Touch Eye! Eye!': [229.72, 231.72],
      'Touch Nose! Nose!': [232.32, 235.00],
      'Touch Mouth! Mouth!': [235.60, 238.17],
      'Touch Hand! Hand!': [238.77, 241.37],
      'Touch Sunny! Sunny!': [241.97, 244.54],
      'Touch Rainy! Rainy!': [245.14, 247.70],
      'Point to Eye! Eye!': [248.30, 250.51],
      'Point to Nose! Nose!': [251.11, 253.92],
      'Point to Mouth! Mouth!': [254.52, 257.25],
      'Point to Hand! Hand!': [257.85, 260.65],
      'Point to Sunny! Sunny!': [261.25, 264.01],
      'Point to Rainy! Rainy!': [264.61, 267.34],
      'She is my mother! Find Mother!': [267.94, 271.20],
      'He is my father! Find Father!': [271.80, 275.24],
      'She is my sister! Find Sister!': [275.84, 279.40],
      'He is my brother! Find Brother!': [280.00, 283.30],
      'This is the baby! Find Baby!': [283.90, 287.06],
      'Where is the Cat? Cat!': [287.66, 290.37],
      'Where is the Dog? Dog!': [290.97, 293.68],
      'Where is the Bird? Bird!': [294.28, 296.90],
      'Where is the Fish? Fish!': [297.50, 300.42],
      'Where is the Rabbit? Rabbit!': [301.02, 303.91],
      'Where is the House? House!': [304.51, 307.40],
      'Apple! Which letter starts Apple?': [308.00, 311.30],
      'Banana! Which letter starts Banana?': [311.90, 315.29],
      'Milk! Which letter starts Milk?': [315.89, 319.10],
      'Bread! Which letter starts Bread?': [319.70, 322.91],
      'Egg! Which letter starts Egg?': [323.51, 326.54],
      'Water! Which letter starts Water?': [327.14, 330.46],
      'Do you like Apple? Tap the Apple!': [331.06, 334.47],
      'Do you like Banana? Tap the Banana!': [335.07, 338.65],
      'Do you like Milk? Tap the Milk!': [339.25, 342.53],
      'Do you like Bread? Tap the Bread!': [343.13, 346.41],
      'Do you like Egg? Tap the Egg!': [347.01, 350.17],
      'Do you like Water? Tap the Water!': [350.77, 354.16],
      'Try again! You can do it!': [354.76, 357.61]
    },
    sayilar: {
      'bir': [0.50, 0.86],
      'iki': [1.46, 1.98],
      'üç': [2.58, 2.96],
      'dört': [3.56, 4.11],
      'beş': [4.71, 5.18],
      'altı': [5.78, 6.33],
      'yedi': [6.93, 7.46],
      'sekiz': [8.06, 8.61],
      'dokuz': [9.21, 9.76],
      'on': [10.36, 10.78],
      'on bir': [11.38, 11.92],
      'on iki': [12.52, 13.16],
      'on üç': [13.76, 14.33],
      'on dört': [14.93, 15.69],
      'on beş': [16.29, 16.98],
      'on altı': [17.58, 18.31],
      'on yedi': [18.91, 19.53],
      'on sekiz': [20.13, 20.88],
      'on dokuz': [21.48, 22.19],
      'yirmi': [22.79, 23.41],
      'one': [24.01, 24.68],
      'two': [25.28, 25.78],
      'three': [26.38, 27.01],
      'four': [27.61, 28.37],
      'five': [28.97, 29.74],
      'six': [30.34, 31.23],
      'seven': [31.83, 32.73],
      'eight': [33.33, 33.85],
      'nine': [34.45, 35.13],
      'ten': [35.73, 36.42],
      'eleven': [37.02, 37.84],
      'twelve': [38.44, 39.24],
      'thirteen': [39.84, 40.70],
      'fourteen': [41.30, 42.25],
      'fifteen': [42.85, 43.79],
      'sixteen': [44.39, 45.58],
      'seventeen': [46.18, 47.25],
      'eighteen': [47.85, 48.65],
      'nineteen': [49.25, 50.29],
      'twenty': [50.89, 51.62]
    }
  };
  var VOICE_FILES = { masal: 'sesler.mp3', sorular: 'sorular.mp3', sayilar: 'sayilar.mp3' };

  var TR_NUMS = ['sıfır','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz','on','on bir','on iki','on üç','on dört','on beş','on altı','on yedi','on sekiz','on dokuz','yirmi'];
  var EN_NUMS = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];

  var SVGS = {
    unicorn: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M18 76 Q4 56 26 52 Q20 68 30 78 Z" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2.5"/><path d="M102 76 Q116 56 94 52 Q100 68 90 78 Z" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2.5"/><circle cx="60" cy="64" r="38" fill="url(#uFace)" stroke="#f472b6" stroke-width="3.5"/><path d="M26 42 Q18 18 40 28" fill="#fbcfe8" stroke="#ec4899" stroke-width="3"/><path d="M94 42 Q102 18 80 28" fill="#fbcfe8" stroke="#ec4899" stroke-width="3"/><path d="M32 32 Q46 14 62 28 Q76 16 90 34 Q76 42 60 39 Q42 43 32 32 Z" fill="url(#uMane)" stroke="#a855f7" stroke-width="2"/><path d="M40 34 Q56 24 74 34" stroke="#fde047" stroke-width="4" fill="none" stroke-linecap="round"/><polygon points="60,4 50,33 70,33" fill="url(#uHorn)" stroke="#d97706" stroke-width="2.5"/><ellipse cx="60" cy="80" rx="25" ry="16" fill="#fbcfe8"/><circle cx="44" cy="60" r="6.5" fill="#3b1d60"/><circle cx="42" cy="58" r="2.4" fill="#ffffff"/><circle cx="76" cy="60" r="6.5" fill="#3b1d60"/><circle cx="74" cy="58" r="2.4" fill="#ffffff"/><path d="M52 86 Q60 93 68 86" stroke="#be185d" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
    link: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M24 52 Q18 14 66 10 Q96 10 106 30 Q86 30 88 52 Z" fill="url(#lHat)" stroke="#14532d" stroke-width="3.5"/><polygon points="12,64 28,56 28,72" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/><polygon points="108,64 92,56 92,72" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/><circle cx="60" cy="68" r="32" fill="#fef3c7" stroke="#d97706" stroke-width="3"/><path d="M26 56 Q44 36 60 47 Q76 36 94 56 Q78 48 60 54 Q42 48 26 56 Z" fill="url(#lHair)" stroke="#ca8a04" stroke-width="2.5"/><circle cx="46" cy="66" r="6" fill="#1d4ed8"/><circle cx="44.2" cy="64" r="2.2" fill="#ffffff"/><circle cx="74" cy="66" r="6" fill="#1d4ed8"/><circle cx="72.2" cy="64" r="2.2" fill="#ffffff"/><path d="M51 82 Q60 90 69 82" stroke="#92400e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M32 98 Q60 88 88 98 L94 116 L26 116 Z" fill="url(#lHat)" stroke="#14532d" stroke-width="3"/><polygon points="60,97 53,109 67,109" fill="#fde047"/></svg>',
    zelda: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M24 54 Q16 102 32 114 L88 114 Q104 102 96 54 Z" fill="url(#zGold)" stroke="#ca8a04" stroke-width="3"/><polygon points="14,64 29,57 29,71" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/><polygon points="106,64 91,57 91,71" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/><circle cx="60" cy="67" r="31" fill="#fef3c7" stroke="#d97706" stroke-width="3"/><path d="M28 54 Q60 32 92 54 Q76 45 60 51 Q44 45 28 54 Z" fill="url(#zGold)" stroke="#ca8a04" stroke-width="2.5"/><polygon points="36,41 44,16 60,30 76,16 84,41" fill="url(#zGold)" stroke="#b45309" stroke-width="3"/><circle cx="60" cy="34" r="5" fill="#ec4899"/><circle cx="46" cy="65" r="6" fill="#0284c7"/><circle cx="44.2" cy="63" r="2.2" fill="#ffffff"/><circle cx="74" cy="65" r="6" fill="#0284c7"/><circle cx="72.2" cy="63" r="2.2" fill="#ffffff"/><path d="M52 81 Q60 88 68 81" stroke="#be185d" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M34 97 Q60 89 86 97 L92 116 L28 116 Z" fill="url(#zDress)" stroke="#7e22ce" stroke-width="3"/></svg>',
    navi: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><ellipse cx="30" cy="44" rx="23" ry="13" transform="rotate(-25 30 44)" fill="#e0f2fe" stroke="#38bdf8" stroke-width="3"/><ellipse cx="90" cy="44" rx="23" ry="13" transform="rotate(25 90 44)" fill="#e0f2fe" stroke="#38bdf8" stroke-width="3"/><circle cx="60" cy="62" r="29" fill="url(#nGlow)" stroke="#0284c7" stroke-width="3"/><circle cx="50" cy="59" r="4.5" fill="#0c4a6e"/><circle cx="70" cy="59" r="4.5" fill="#0c4a6e"/><path d="M53 70 Q60 76 67 70" stroke="#0c4a6e" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
    korok: '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><ellipse cx="60" cy="76" rx="26" ry="30" fill="#a16207" stroke="#713f12" stroke-width="3.5"/><path d="M60 12 Q94 26 86 68 Q74 86 60 86 Q46 86 34 68 Q26 26 60 12 Z" fill="url(#kLeaf)" stroke="#15803d" stroke-width="3.5"/><circle cx="48" cy="54" r="5" fill="#14532d"/><circle cx="72" cy="54" r="5" fill="#14532d"/><ellipse cx="60" cy="68" rx="5.5" ry="4" fill="#14532d"/></svg>',
    rupee_green: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,5 84,28 84,72 50,95 16,72 16,28" fill="#16a34a" stroke="#14532d" stroke-width="4"/><polygon points="50,16 72,33 72,67 50,84 28,67 28,33" fill="#4ade80"/><polygon points="50,16 72,33 50,50 28,33" fill="#dcfce7" opacity="0.85"/></svg>',
    rupee_pink: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,5 84,28 84,72 50,95 16,72 16,28" fill="#db2777" stroke="#9d174d" stroke-width="4"/><polygon points="50,16 72,33 72,67 50,84 28,67 28,33" fill="#f472b6"/><polygon points="50,16 72,33 50,50 28,33" fill="#fce7f3" opacity="0.88"/></svg>',
    heart: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 88 C18 68 9 48 9 32 C9 18 20 9 33 9 C41 9 47 14 50 21 C53 14 59 9 67 9 C80 9 91 18 91 32 C91 48 82 68 50 88 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="4"/></svg>',
    triforce: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,8 29,48 71,48" fill="#fde047" stroke="#b45309" stroke-width="3.5"/><polygon points="29,48 8,88 50,88" fill="#facc15" stroke="#b45309" stroke-width="3.5"/><polygon points="71,48 50,88 92,88" fill="#facc15" stroke="#b45309" stroke-width="3.5"/></svg>',
    star: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,6 63,35 94,38 70,58 78,89 50,72 22,89 30,58 6,38 37,35" fill="#fbbf24" stroke="#d97706" stroke-width="4"/><circle cx="42" cy="50" r="4" fill="#78350f"/><circle cx="58" cy="50" r="4" fill="#78350f"/><path d="M43 61 Q50 67 57 61" stroke="#78350f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
    rainbow: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M10 74 A40 40 0 0 1 90 74" fill="none" stroke="#f43f5e" stroke-width="8" stroke-linecap="round"/><path d="M18 74 A32 32 0 0 1 82 74" fill="none" stroke="#fbbf24" stroke-width="8" stroke-linecap="round"/><path d="M26 74 A24 24 0 0 1 74 74" fill="none" stroke="#34d399" stroke-width="8" stroke-linecap="round"/><path d="M34 74 A16 16 0 0 1 66 74" fill="none" stroke="#60a5fa" stroke-width="8" stroke-linecap="round"/></svg>',
    chest: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="42" width="76" height="46" rx="9" fill="#b45309" stroke="#78350f" stroke-width="4"/><path d="M12 42 Q50 12 88 42 Z" fill="#d97706" stroke="#78350f" stroke-width="4"/><rect x="12" y="39" width="76" height="11" fill="#fbbf24" stroke="#92400e" stroke-width="2.5"/><rect x="41" y="36" width="18" height="20" rx="4" fill="#fde047" stroke="#92400e" stroke-width="2.5"/></svg>',
    sword: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,6 61,25 58,64 42,64 39,25" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/><path d="M22 61 Q50 75 78 61 L74 72 Q50 84 26 72 Z" fill="#7c3aed" stroke="#4c1d95" stroke-width="3"/><rect x="44" y="72" width="12" height="19" rx="3" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/></svg>',
    crown: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="12,78 19,28 40,52 50,18 60,52 81,28 88,78" fill="#fbbf24" stroke="#b45309" stroke-width="4"/><circle cx="50" cy="60" r="7" fill="#ec4899"/></svg>',
    chart_icon: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="52" width="18" height="36" rx="4" fill="#22c55e" stroke="#15803d" stroke-width="3"/><rect x="41" y="22" width="18" height="66" rx="4" fill="#ec4899" stroke="#be185d" stroke-width="3"/><rect x="68" y="38" width="18" height="50" rx="4" fill="#fbbf24" stroke="#b45309" stroke-width="3"/></svg>',
    shape_circle: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="38" fill="#f472b6" stroke="#be185d" stroke-width="5"/></svg>',
    shape_square: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="16" width="68" height="68" rx="6" fill="#38bdf8" stroke="#0369a1" stroke-width="5"/></svg>',
    shape_triangle: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,12 88,84 12,84" fill="#facc15" stroke="#b45309" stroke-width="5"/></svg>',
    shape_rect: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="26" width="80" height="48" rx="6" fill="#4ade80" stroke="#15803d" stroke-width="5"/></svg>',
    w_school: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,12 10,44 90,44" fill="#ef4444" stroke="#991b1b" stroke-width="3.5"/><rect x="18" y="44" width="64" height="44" fill="#fef08a" stroke="#b45309" stroke-width="3.5"/><rect x="42" y="60" width="16" height="28" fill="#92400e"/><circle cx="50" cy="30" r="6" fill="#ffffff"/></svg>',
    w_book: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="20" width="36" height="62" rx="4" fill="#a855f7" stroke="#581c87" stroke-width="3"/><rect x="50" y="20" width="36" height="62" rx="4" fill="#c084fc" stroke="#581c87" stroke-width="3"/><line x1="22" y1="36" x2="42" y2="36" stroke="#ffffff" stroke-width="3"/><line x1="58" y1="36" x2="78" y2="36" stroke="#ffffff" stroke-width="3"/></svg>',
    w_pencil: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="20,80 34,74 78,30 68,20 24,64" fill="#facc15" stroke="#b45309" stroke-width="3"/><polygon points="20,80 28,77 23,72" fill="#1e293b"/><polygon points="68,20 78,30 85,23 75,13" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/></svg>',
    w_bag: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M36 28 A14 14 0 0 1 64 28" fill="none" stroke="#be185d" stroke-width="5"/><rect x="20" y="28" width="60" height="58" rx="14" fill="#ec4899" stroke="#9d174d" stroke-width="3.5"/><rect x="30" y="52" width="40" height="24" rx="6" fill="#fbcfe8" stroke="#be185d" stroke-width="2.5"/></svg>',
    w_chair: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="26" y="14" width="48" height="34" rx="6" fill="#fb923c" stroke="#9a3412" stroke-width="3.5"/><rect x="22" y="48" width="56" height="12" rx="4" fill="#fdba74" stroke="#9a3412" stroke-width="3"/><line x1="28" y1="60" x2="28" y2="88" stroke="#9a3412" stroke-width="6" stroke-linecap="round"/><line x1="72" y1="60" x2="72" y2="88" stroke="#9a3412" stroke-width="6" stroke-linecap="round"/></svg>',
    b_eye: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M10 50 Q50 18 90 50 Q50 82 10 50 Z" fill="#ffffff" stroke="#4c1d95" stroke-width="4"/><circle cx="50" cy="50" r="18" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/><circle cx="50" cy="50" r="8" fill="#0f172a"/><circle cx="45" cy="44" r="3.5" fill="#ffffff"/></svg>',
    b_nose: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="38" fill="#fef3c7" stroke="#d97706" stroke-width="3"/><path d="M50 28 L42 60 Q50 68 58 60 Z" fill="#fdba74" stroke="#c2410c" stroke-width="3.5"/></svg>',
    b_mouth: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M18 44 Q50 86 82 44 Q50 58 18 44 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="4"/><path d="M26 48 Q50 58 74 48" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',
    b_hand: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="28" y="44" width="44" height="38" rx="14" fill="#fde68a" stroke="#b45309" stroke-width="3.5"/><rect x="28" y="18" width="9" height="32" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="3"/><rect x="40" y="12" width="9" height="36" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="3"/><rect x="52" y="14" width="9" height="34" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="3"/><rect x="64" y="22" width="9" height="28" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="3"/></svg>',
    w_sun: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="24" fill="#facc15" stroke="#d97706" stroke-width="3.5"/><line x1="50" y1="8" x2="50" y2="20" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="80" x2="50" y2="92" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/><line x1="8" y1="50" x2="20" y2="50" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/><line x1="80" y1="50" x2="92" y2="50" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/></svg>',
    w_rain: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="34" cy="40" r="18" fill="#cbd5e1"/><circle cx="56" cy="34" r="22" fill="#cbd5e1"/><circle cx="74" cy="44" r="15" fill="#cbd5e1"/><line x1="34" y1="66" x2="28" y2="84" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/><line x1="52" y1="66" x2="46" y2="84" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/><line x1="70" y1="66" x2="64" y2="84" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/></svg>',
    f_mother: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M22 44 Q18 82 28 88 L72 88 Q82 82 78 44 Q50 12 22 44 Z" fill="#92400e"/><circle cx="50" cy="52" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><circle cx="42" cy="50" r="3.5" fill="#1e293b"/><circle cx="58" cy="50" r="3.5" fill="#1e293b"/><path d="M44 62 Q50 67 56 62" stroke="#ec4899" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
    f_father: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M26 42 Q50 14 74 42 Z" fill="#451a03"/><circle cx="50" cy="54" r="25" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><circle cx="41" cy="51" r="3.5" fill="#1e293b"/><circle cx="59" cy="51" r="3.5" fill="#1e293b"/><path d="M42 63 Q50 68 58 63" stroke="#78350f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
    f_sister: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="40" r="12" fill="#f59e0b"/><circle cx="76" cy="40" r="12" fill="#f59e0b"/><circle cx="50" cy="54" r="23" fill="#fef3c7" stroke="#ec4899" stroke-width="2.5"/><circle cx="42" cy="52" r="3.5" fill="#1e293b"/><circle cx="58" cy="52" r="3.5" fill="#1e293b"/><path d="M44 63 Q50 68 56 63" stroke="#be185d" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>',
    f_brother: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M28 40 Q50 18 72 40 Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.5"/><circle cx="50" cy="56" r="23" fill="#fef3c7" stroke="#3b82f6" stroke-width="2.5"/><circle cx="42" cy="53" r="3.5" fill="#1e293b"/><circle cx="58" cy="53" r="3.5" fill="#1e293b"/><path d="M44 64 Q50 69 56 64" stroke="#1d4ed8" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>',
    f_baby: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="54" r="26" fill="#fff1f2" stroke="#f472b6" stroke-width="3"/><circle cx="41" cy="52" r="3.5" fill="#1e293b"/><circle cx="59" cy="52" r="3.5" fill="#1e293b"/><circle cx="50" cy="64" r="6" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/></svg>',
    an_cat: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="22,42 18,14 44,30" fill="#fb923c" stroke="#c2410c" stroke-width="3"/><polygon points="78,42 82,14 56,30" fill="#fb923c" stroke="#c2410c" stroke-width="3"/><circle cx="50" cy="56" r="32" fill="#fdba74" stroke="#c2410c" stroke-width="3.5"/><circle cx="38" cy="52" r="4.5" fill="#1e293b"/><circle cx="62" cy="52" r="4.5" fill="#1e293b"/><polygon points="50,60 45,66 55,66" fill="#f43f5e"/></svg>',
    an_dog: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="22" cy="54" rx="13" ry="24" fill="#92400e" stroke="#78350f" stroke-width="3"/><ellipse cx="78" cy="54" rx="13" ry="24" fill="#92400e" stroke="#78350f" stroke-width="3"/><circle cx="50" cy="54" r="30" fill="#fcd34d" stroke="#b45309" stroke-width="3.5"/><circle cx="39" cy="48" r="4.5" fill="#1e293b"/><circle cx="61" cy="48" r="4.5" fill="#1e293b"/><ellipse cx="50" cy="60" rx="8" ry="6" fill="#451a03"/></svg>',
    an_bird: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="58" rx="30" ry="24" fill="#38bdf8" stroke="#0369a1" stroke-width="3.5"/><circle cx="40" cy="50" r="4" fill="#0f172a"/><circle cx="60" cy="50" r="4" fill="#0f172a"/><polygon points="50,55 43,64 57,64" fill="#f59e0b"/></svg>',
    an_fish: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="72,50 94,28 94,72" fill="#f472b6" stroke="#be185d" stroke-width="3"/><ellipse cx="46" cy="50" rx="32" ry="22" fill="#fb7185" stroke="#be123c" stroke-width="3.5"/><circle cx="30" cy="45" r="4.5" fill="#ffffff"/><circle cx="29" cy="45" r="2.2" fill="#0f172a"/></svg>',
    an_rabbit: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="36" cy="26" rx="10" ry="22" fill="#ffffff" stroke="#c084fc" stroke-width="3"/><ellipse cx="64" cy="26" rx="10" ry="22" fill="#ffffff" stroke="#c084fc" stroke-width="3"/><circle cx="50" cy="62" r="28" fill="#ffffff" stroke="#c084fc" stroke-width="3.5"/><circle cx="40" cy="58" r="4" fill="#3b1d60"/><circle cx="60" cy="58" r="4" fill="#3b1d60"/><circle cx="50" cy="66" r="3.5" fill="#f472b6"/></svg>',
    w_house: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,14 14,48 86,48" fill="#c084fc" stroke="#6b21a8" stroke-width="3.5"/><rect x="22" y="48" width="56" height="40" fill="#fce7f3" stroke="#be185d" stroke-width="3.5"/><rect x="42" y="62" width="16" height="26" fill="#f59e0b"/></svg>',
    fd_apple: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 28 C30 22 14 38 18 62 C22 84 38 92 50 86 C62 92 78 84 82 62 C86 38 70 22 50 28 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="3.5"/><ellipse cx="62" cy="18" rx="11" ry="6" transform="rotate(-20 62 18)" fill="#22c55e"/></svg>',
    fd_banana: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M22 72 Q52 88 82 32 Q66 56 26 60 Z" fill="#facc15" stroke="#ca8a04" stroke-width="4"/></svg>',
    fd_milk: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="34" width="40" height="54" rx="5" fill="#ffffff" stroke="#38bdf8" stroke-width="4"/><polygon points="30,34 50,14 70,34" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/><rect x="34" y="54" width="32" height="16" fill="#38bdf8"/></svg>',
    fd_bread: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="56" rx="38" ry="24" fill="#f59e0b" stroke="#92400e" stroke-width="4"/><line x1="34" y1="42" x2="40" y2="56" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="40" x2="56" y2="56" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/><line x1="66" y1="42" x2="72" y2="56" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/></svg>',
    fd_egg: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="54" rx="28" ry="36" fill="#fffbeb" stroke="#d97706" stroke-width="4"/></svg>',
    fd_water: '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 12 Q82 52 74 74 A28 24 0 0 1 26 74 Q18 52 50 12 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="4"/></svg>'
  };

  function makeColorGemSvg(fillHex, strokeHex) {
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><polygon points="50,6 84,29 84,71 50,94 16,71 16,29" fill="' + fillHex + '" stroke="' + strokeHex + '" stroke-width="4"/><polygon points="50,18 70,34 50,52 30,34" fill="#ffffff" opacity="0.38"/></svg>';
  }

  function makeClockSvg(hour, isHalf) {
    var hAngle = ((hour % 12) + (isHalf ? 0.5 : 0)) * 30, mAngle = isHalf ? 180 : 0, ticks = '';
    for (var i = 1; i <= 12; i++) {
      var rad = (i * 30 - 90) * Math.PI / 180;
      ticks += '<text x="' + (50 + Math.cos(rad) * 35).toFixed(1) + '" y="' + (54 + Math.sin(rad) * 35).toFixed(1) + '" text-anchor="middle" font-size="10" font-weight="bold" fill="#4c1d95" font-family="Arial, sans-serif">' + i + '</text>';
    }
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="46" fill="#fffbeb" stroke="#f59e0b" stroke-width="5"/>' + ticks +
      '<line x1="50" y1="50" x2="50" y2="20" stroke="#ec4899" stroke-width="3.5" stroke-linecap="round" transform="rotate(' + mAngle + ' 50 50)"/>' +
      '<line x1="50" y1="50" x2="50" y2="28" stroke="#4c1d95" stroke-width="5.5" stroke-linecap="round" transform="rotate(' + hAngle + ' 50 50)"/>' +
      '<circle cx="50" cy="50" r="4.5" fill="#4c1d95"/></svg>';
  }

  var BUDDIES = [{ id: 'unicorn', name: 'Unicorn' }, { id: 'link', name: 'Link' }, { id: 'zelda', name: 'Zelda' }, { id: 'navi', name: 'Peri Navi' }, { id: 'korok', name: 'Korok' }];
  var OBJECT_POOL = [{ id: 'rupee_green', name: 'Yeşil Rupi' }, { id: 'rupee_pink', name: 'Pembe Rupi' }, { id: 'heart', name: 'Kalp' }, { id: 'star', name: 'Yıldız' }, { id: 'triforce', name: 'Triforce' }, { id: 'unicorn', name: 'Unicorn' }];
  var SHAPES_POOL = [
    { id: 'shape_circle', name: 'Çember / Daire', clue: 'Hiç köşesi olmayan yuvarlak şekil hangisi?' },
    { id: 'shape_square', name: 'Kare', clue: '4 eşit kenarı ve 4 köşesi olan şekil hangisi?' },
    { id: 'shape_triangle', name: 'Üçgen', clue: '3 köşesi ve 3 kenarı olan şekil hangisi?' },
    { id: 'shape_rect', name: 'Dikdörtgen', clue: '2 uzun ve 2 kısa kenarı olan şekil hangisi?' }
  ];
  var EN_COLORS = [
    { id: 'red', en: 'Red', tr: 'Kırmızı', fill: '#ef4444', stroke: '#b91c1c' },
    { id: 'blue', en: 'Blue', tr: 'Mavi', fill: '#3b82f6', stroke: '#1d4ed8' },
    { id: 'green', en: 'Green', tr: 'Yeşil', fill: '#22c55e', stroke: '#15803d' },
    { id: 'yellow', en: 'Yellow', tr: 'Sarı', fill: '#facc15', stroke: '#ca8a04' },
    { id: 'pink', en: 'Pink', tr: 'Pembe', fill: '#f472b6', stroke: '#be185d' },
    { id: 'purple', en: 'Purple', tr: 'Mor', fill: '#a855f7', stroke: '#6b21a8' },
    { id: 'orange', en: 'Orange', tr: 'Turuncu', fill: '#fb923c', stroke: '#c2410c' }
  ];
  var EN_SCHOOL = [{ id: 'w_school', en: 'School', tr: 'Okul' }, { id: 'w_book', en: 'Book', tr: 'Kitap' }, { id: 'w_pencil', en: 'Pencil', tr: 'Kalem' }, { id: 'w_bag', en: 'School Bag', tr: 'Okul Çantası' }, { id: 'w_chair', en: 'Chair', tr: 'Sandalye' }];
  var EN_PERSONAL = [{ id: 'b_eye', en: 'Eye', tr: 'Göz' }, { id: 'b_nose', en: 'Nose', tr: 'Burun' }, { id: 'b_mouth', en: 'Mouth', tr: 'Ağız' }, { id: 'b_hand', en: 'Hand', tr: 'El' }, { id: 'w_sun', en: 'Sunny', tr: 'Güneşli' }, { id: 'w_rain', en: 'Rainy', tr: 'Yağmurlu' }];
  var EN_FAMILY = [{ id: 'f_mother', en: 'Mother', tr: 'Anne', sent: 'She is my mother!' }, { id: 'f_father', en: 'Father', tr: 'Baba', sent: 'He is my father!' }, { id: 'f_sister', en: 'Sister', tr: 'Kız Kardeş', sent: 'She is my sister!' }, { id: 'f_brother', en: 'Brother', tr: 'Erkek Kardeş', sent: 'He is my brother!' }, { id: 'f_baby', en: 'Baby', tr: 'Bebek', sent: 'This is the baby!' }];
  var EN_PETS_HOME = [{ id: 'an_cat', en: 'Cat', tr: 'Kedi' }, { id: 'an_dog', en: 'Dog', tr: 'Köpek' }, { id: 'an_bird', en: 'Bird', tr: 'Kuş' }, { id: 'an_fish', en: 'Fish', tr: 'Balık' }, { id: 'an_rabbit', en: 'Rabbit', tr: 'Tavşan' }, { id: 'w_house', en: 'House', tr: 'Ev' }];
  var EN_FOOD = [{ id: 'fd_apple', letter: 'A', en: 'Apple', tr: 'Elma' }, { id: 'fd_banana', letter: 'B', en: 'Banana', tr: 'Muz' }, { id: 'fd_milk', letter: 'M', en: 'Milk', tr: 'Süt' }, { id: 'fd_bread', letter: 'B', en: 'Bread', tr: 'Ekmek' }, { id: 'fd_egg', letter: 'E', en: 'Egg', tr: 'Yumurta' }, { id: 'fd_water', letter: 'W', en: 'Water', tr: 'Su' }];
  var STICKER_CATALOG = [
    { id: 's_unicorn', svg: 'unicorn', name: 'Gökkuşağı Unicorn' }, { id: 's_triforce', svg: 'triforce', name: 'Altın Triforce' },
    { id: 's_link', svg: 'link', name: 'Kahraman Link' }, { id: 's_zelda', svg: 'zelda', name: 'Prenses Zelda' },
    { id: 's_heart', svg: 'heart', name: 'Sihirli Kalp' }, { id: 's_rupee_g', svg: 'rupee_green', name: 'Zümrüt Rupi' },
    { id: 's_rupee_p', svg: 'rupee_pink', name: 'Pembe Rupi' }, { id: 's_navi', svg: 'navi', name: 'Peri Navi' },
    { id: 's_korok', svg: 'korok', name: 'Orman Korok' }, { id: 's_sword', svg: 'sword', name: 'Sihirli Kılıç' },
    { id: 's_crown', svg: 'crown', name: 'Prenses Tacı' }, { id: 's_rainbow', svg: 'rainbow', name: 'Hyrule Gökkuşağı' },
    { id: 's_cat', svg: 'an_cat', name: 'Cute Cat' }, { id: 's_sun', svg: 'w_sun', name: 'Sunny Day' },
    { id: 's_book', svg: 'w_book', name: 'Okul Kitabı' }, { id: 's_apple', svg: 'fd_apple', name: 'Red Apple' }
  ];

  var PRAISES_TR = ['Harikasın Nil Burçe! Altın Triforce parladı!', 'Aferin Nil Burçe! Prenses Zelda ve Unicorn çok sevindi!', 'Yahaha! Şampiyon gibisin Nil Burçe, süper yaptın!', 'Navi diyor ki: Hey Nil Burçe, harikasın!'];
  var PRAISES_EN = ['Great job, Nil Burçe! You are a Hyrule star!', 'Awesome Nil Burçe! Well done!', 'Wonderful! Princess Zelda is proud of you!'];
  var ENCOURAGE_TR = ['Çok yaklaştın Nil Burçe! Hadi birlikte bir daha deneyelim.', 'Sorun değil Nil Burçe, tekrar deneyebilirsin!'];

  var BUDDY_IMGS = {
    unicorn: 'hero-unicorn.jpg',
    link: 'hero-knight.jpg',
    zelda: 'hero-princess.jpg',
    navi: 'hero-fairy.jpg',
    korok: 'hero-fairy.jpg'
  };
  function buddyPhoto(id) {
    var src = BUDDY_IMGS[id] || 'hero-unicorn.jpg';
    return '<img class="hero-photo" src="' + src + '" alt="' + id + '" />';
  }

  var STORY_CHAPTERS = [
    { id: 0, need: 0, nextNeed: 10, img: 'hero-unicorn.jpg', wide: false, tag: 'Bölüm 1 / 5', title: 'Kokiri Ormanı\'nın Uyanışı', shortDesc: 'Gölge Bulutu 3 Altın Triforce parçasını sakladı! Unicorn ve Link seni seçti, Nil Burçe!', fullText: 'Bir zamanlar Hyrule ve Gökkuşağı Krallığı güneş gibi parlardı. Ama yaramaz Gölge Bulutu, 3 Altın Triforce parçasını gizledi! Kanatlı Unicorn, cesur orman şövalyesi Link ve ışıklı peri Navi seni seçti, Nil Burçe! Her doğru cevabınla bir yıldız parlayacak ve ilk 10 yıldızda Zora Şelalesi\'nin yolu açılacak!' },
    { id: 1, need: 10, nextNeed: 25, img: 'hero-princess.jpg', wide: false, tag: 'Bölüm 2 / 5', title: 'Zora Şelalesi ve Bilgelik Kristali', shortDesc: '10 yıldızla ormanın sisi dağıldı! Prenses Zelda seni bekliyor Nil Burçe.', fullText: 'Harikasın Nil Burçe! 10 yıldız topladın ve Kokiri Ormanı\'ndaki sis tamamen dağıldı! Prenses Zelda seni Zora Şelalesi\'nin başında karşılıyor. Elindeki altın Bilgelik Kristali senin çözdüğün matematik ve İngilizce bilmeceleriyle güçleniyor. 25 yıldıza ulaşınca Cesaret Kılıcı uyanacak!' },
    { id: 2, need: 25, nextNeed: 45, img: 'hero-knight.jpg', wide: false, tag: 'Bölüm 3 / 5', title: 'Yıldız Kılıcı ve Cesaret Sınavı', shortDesc: 'Link\'in Yıldız Kılıcı parladı! Daha güçlü sorularla Cesaret Parçası\'nı kazan Nil Burçe.', fullText: 'Müthişsin Nil Burçe! 25 yıldıza ulaştın ve Link\'in Yıldız Kılıcı gökyüzü gibi parlamaya başladı! Artık görevler biraz daha heyecanlı ve güçlü olacak. Kalkanını kaldır, bilmeceleri çöz ve 45 yıldıza ulaşarak Orman Perileri\'nin gizli köprüsünü aç!' },
    { id: 3, need: 45, nextNeed: 70, img: 'hero-fairy.jpg', wide: false, tag: 'Bölüm 4 / 5', title: 'Orman Perileri ve Gökkuşağı Köprüsü', shortDesc: 'Navi ve Korok seni alkışlıyor Nil Burçe! Hyrule Kalesi\'ne son adım kaldı.', fullText: 'Yahaha! Peri Navi ve sevimli orman ruhu Korok seni alkışlıyor, Nil Burçe! 45 yıldızın ışığıyla Hyrule Kalesi\'ne uzanan Gökkuşağı Köprüsü ortaya çıktı. Son yıldızları da topladığında üç Altın Triforce parçası birleşecek ve krallık tamamen kurtulacak!' },
    { id: 4, need: 70, nextNeed: 70, img: 'bg-kingdom.jpg', wide: true, tag: 'Bölüm 5 / 5 — FİNAL', title: 'Altın Triforce Şampiyonu Nil Burçe!', shortDesc: 'Triforce birleşti! Hyrule ve Gökkuşağı Krallığı senin zekanla kurtuldu!', fullText: 'Tebrikler Efsanevi Şampiyon Nil Burçe! 70 yıldızı tamamladın ve üç Altın Triforce parçası yeniden birleşti! Gölge Bulutu tamamen kayboldu, Hyrule Kalesi\'nin üzerinde dev bir gökkuşağı açtı. Unicorn, Prenses Zelda, Link, Navi ve Korok seninle gurur duyuyor!' }
  ];

  function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function pickOne(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(arr) { var c = arr.slice(0); for (var i = c.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = c[i]; c[i] = c[j]; c[j] = t; } return c; }
  function arrayHas(arr, val) { for (var i = 0; i < arr.length; i++) if (arr[i] === val) return true; return false; }
  function makeNumberChoices(answer, minVal, maxVal) {
    var opts = [answer], g = 0;
    while (opts.length < 4 && g < 70) { g++; var cand = answer + randInt(-4, 4); if (cand >= minVal && cand <= maxVal && !arrayHas(opts, cand)) opts.push(cand); }
    var fb = minVal; while (opts.length < 4) { if (!arrayHas(opts, fb)) opts.push(fb); fb++; }
    return shuffle(opts);
  }

  function makeBase(activeType, t) {
    var q = null;
    if (activeType === 'm_count') {
      if (t >= 4) {
        var step = t === 4 ? 2 : pickOne([5, 10]);
        var st = step === 2 ? randInt(1, 6) * 2 : (step === 5 ? randInt(1, 4) * 5 : randInt(1, 4) * 10);
        var seq = [st, st + step, st + step * 2, st + step * 3];
        q = { isEng: false, theme: 'Tema 1-3: Ritmik Sayma', skill: 'Mat Tema 1-3: Sayılar ve Nicelikler', type: 'm_missing', stones: seq, holeIdx: 3, answer: seq[3], choices: makeNumberChoices(seq[3], 2, 80), prompt: step + 'şer ritmik sayalım! Sıradaki taş hangisi?', speak: step + 'şer sayalım. ' + seq[0] + ', ' + seq[1] + ', ' + seq[2] + ', sıradaki sayı hangisi?' };
      } else {
        var obj = pickOne(OBJECT_POOL);
        var n = t === 1 ? randInt(2, 6) : (t === 2 ? randInt(5, 10) : randInt(9, 16));
        q = { isEng: false, theme: 'Tema 1-3: Sayılar', skill: 'Mat Tema 1-3: Sayılar ve Nicelikler', type: 'm_count', obj: obj, answer: n, choices: makeNumberChoices(n, 1, t === 1 ? 8 : (t === 2 ? 12 : 20)), prompt: 'Kaç tane ' + obj.name + ' var?', speak: 'Kaç tane ' + obj.name + ' var?' };
      }
    } else if (activeType === 'm_add') {
      var objA = pickOne(OBJECT_POOL);
      if (t >= 4) {
        var tgt = t === 4 ? 10 : pickOne([12, 15, 20]);
        var first = randInt(2, tgt - 2), miss = tgt - first;
        q = { isEng: false, theme: 'Tema 4: Tamamlama', skill: 'Mat Tema 4: İşlemler ve Cebirsel Düşünme', type: 'm_add_miss', obj: objA, a: first, target: tgt, answer: miss, choices: makeNumberChoices(miss, 1, tgt - 1), prompt: first + ' taneyi ' + tgt + ' yapmak için kaç tane daha lazım?', speak: first + ' ile kaçı toplarsak ' + tgt + ' eder?' };
      } else {
        var a = t === 1 ? randInt(1, 3) : (t === 2 ? randInt(2, 5) : randInt(4, 9));
        var b = t === 1 ? randInt(1, 3) : (t === 2 ? randInt(2, 5) : randInt(3, 8));
        q = { isEng: false, theme: 'Tema 4: İşlemler', skill: 'Mat Tema 4: İşlemler ve Cebirsel Düşünme', type: 'm_add', obj: objA, a: a, b: b, answer: a + b, choices: makeNumberChoices(a + b, 2, t === 1 ? 8 : (t === 2 ? 12 : 18)), prompt: 'Unicorn ' + a + ' tane, Link ' + b + ' tane buldu. Toplam kaç ' + objA.name + ' oldu?', speak: a + ' ile ' + b + ' toplam kaç eder?' };
      }
    } else if (activeType === 'm_sub') {
      var objS = pickOne([{ id: 'heart', name: 'Kalp' }, { id: 'star', name: 'Yıldız' }, { id: 'rupee_pink', name: 'Pembe Rupi' }]);
      var total = t === 1 ? randInt(3, 6) : (t === 2 ? randInt(6, 10) : (t === 3 ? randInt(9, 14) : (t === 4 ? randInt(12, 18) : randInt(15, 20))));
      var take = randInt(1, Math.min(total - 1, t <= 2 ? 4 : 9)), rem = total - take;
      q = { isEng: false, theme: 'Tema 4: Çıkarma', skill: 'Mat Tema 4: İşlemler ve Cebirsel Düşünme', type: 'm_sub', obj: objS, total: total, take: take, answer: rem, choices: makeNumberChoices(rem, 1, total), prompt: total + ' ' + objS.name + ' vardı, ' + take + ' tanesi uçtu. Kaç tane kaldı?', speak: total + ' ' + objS.name + ' vardı, ' + take + ' tanesi uçtu. Kaç tane kaldı?' };
    } else if (activeType === 'm_compare') {
      var askMore = t === 1 ? true : (randInt(0, 1) === 1);
      if (t >= 4) {
        var a1 = randInt(2, t === 4 ? 6 : 9), a2 = randInt(1, t === 4 ? 4 : 7);
        var b1 = randInt(2, t === 4 ? 6 : 9), b2 = randInt(1, t === 4 ? 4 : 7);
        while (a1 + a2 === b1 + b2) b2 = randInt(1, 8);
        var rText = t === 4 ? String(b1 + b2) : (b1 + ' + ' + b2);
        q = { isEng: false, theme: 'Tema 2: Karşılaştırma', skill: 'Mat Tema 1-3: Sayılar ve Nicelikler', type: 'm_compare_expr', leftText: a1 + ' + ' + a2, rightText: rText, answer: askMore ? ((a1+a2)>(b1+b2)?'left':'right') : ((a1+a2)<(b1+b2)?'left':'right'), prompt: askMore ? 'Hangi kartın değeri DAHA BÜYÜK?' : 'Hangi kartın değeri DAHA KÜÇÜK?', speak: askMore ? 'Hangi kartın değeri daha büyük?' : 'Hangi kartın değeri daha küçük?' };
      } else {
        var objC = pickOne(OBJECT_POOL), maxC = t === 1 ? 6 : (t === 2 ? 10 : 15), lN = randInt(1, maxC), rN = randInt(1, maxC);
        while (rN === lN) rN = randInt(1, maxC);
        q = { isEng: false, theme: 'Tema 2: Karşılaştırma', skill: 'Mat Tema 1-3: Sayılar ve Nicelikler', type: 'm_compare', obj: objC, leftN: lN, rightN: rN, answer: askMore ? (lN>rN?'left':'right') : (lN<rN?'left':'right'), prompt: askMore ? 'Hangi bulutta DAHA ÇOK ' + objC.name + ' var?' : 'Hangi bulutta DAHA AZ ' + objC.name + ' var?', speak: askMore ? 'Hangi bulutta daha çok ' + objC.name + ' var?' : 'Hangi bulutta daha az ' + objC.name + ' var?' };
      }
    } else if (activeType === 'm_pattern') {
      if (t >= 4) {
        var pStep = t === 4 ? 2 : pickOne([3, 5]);
        var pSt = randInt(1, 5) * pStep;
        var pNums = [pSt, pSt + pStep, pSt + pStep * 2, pSt + pStep * 3];
        q = { isEng: false, theme: 'Tema 4: Sayı Örüntüsü', skill: 'Mat Tema 4: İşlemler ve Cebirsel Düşünme', type: 'm_missing', stones: pNums, holeIdx: 3, answer: pNums[3], choices: makeNumberChoices(pNums[3], 2, 60), prompt: 'Sayı örüntüsünde sıradaki sayı hangisi?', speak: 'Sayı örüntüsüne bak. ' + pNums[0] + ', ' + pNums[1] + ', ' + pNums[2] + ', sıradaki sayı hangisi?' };
      } else {
        var pool = shuffle(OBJECT_POOL), pA = pool[0], pB = pool[1], pC = pool[2], seqP, ansP;
        if (t === 1) { seqP = [pA, pB, pA, pB]; ansP = pA; }
        else if (t === 2) { seqP = [pA, pA, pB, pA, pA]; ansP = pB; }
        else { seqP = [pA, pB, pC, pA, pB]; ansP = pC; }
        q = { isEng: false, theme: 'Tema 4: Örüntü', skill: 'Mat Tema 4: İşlemler ve Cebirsel Düşünme', type: 'm_pattern', seq: seqP, answer: ansP.id, choices: shuffle([pA, pB, pC]), prompt: 'Sihirli örüntüde soru işaretine hangisi gelmeli?', speak: 'Sihirli örüntüde soru işaretine hangisi gelmeli?' };
      }
    } else if (activeType === 'm_missing') {
      var stepM = t <= 3 ? 1 : (t === 4 ? 2 : 5);
      var startM = t === 1 ? randInt(1, 6) : (t === 2 ? randInt(7, 16) : (t === 3 ? randInt(18, 42) : (t === 4 ? randInt(2, 15) * 2 : randInt(2, 15) * 5)));
      var stones = [startM, startM + stepM, startM + stepM * 2, startM + stepM * 3], holeIdx = randInt(1, 3);
      q = { isEng: false, theme: 'Tema 1-3: Sayı Köprüsü', skill: 'Mat Tema 1-3: Sayılar ve Nicelikler', type: 'm_missing', stones: stones, holeIdx: holeIdx, answer: stones[holeIdx], choices: makeNumberChoices(stones[holeIdx], 1, 100), prompt: 'Gökkuşağı köprüsündeki kayıp sayı hangisi?', speak: 'Köprüdeki kayıp sayı hangisi?' };
    } else if (activeType === 'm_shapes') {
      if (t >= 3 && (t >= 4 || randInt(0, 1) === 1)) {
        var hr = randInt(1, 12), isHalf = t >= 4 ? (randInt(0, 1) === 1) : false, lbl = isHalf ? (hr + ':30') : (hr + ':00'), optsC = [lbl], g = 0;
        while (optsC.length < 4 && g < 50) { g++; var fh = randInt(1, 12), fl = isHalf ? (fh + ':30') : (fh + ':00'); if (!arrayHas(optsC, fl)) optsC.push(fl); }
        q = { isEng: false, theme: 'Tema 5-6: Geometri & Zaman', skill: 'Mat Tema 5-6: Nesnelerin Geometrisi', type: 'm_clock', hour: hr, isHalf: isHalf, answer: lbl, choices: shuffle(optsC), prompt: 'Hyrule saati kaçı gösteriyor?', speak: 'Hyrule saati kaçı gösteriyor?' };
      } else {
        var sPool = shuffle(SHAPES_POOL), targetS = sPool[0], isClue = t >= 2;
        q = { isEng: false, theme: 'Tema 5-6: Geometri', skill: 'Mat Tema 5-6: Nesnelerin Geometrisi', type: 'm_shapes', target: targetS, hideName: isClue, answer: targetS.id, choices: shuffle([sPool[0], sPool[1], sPool[2]]), prompt: isClue ? targetS.clue : 'Hangisi ' + targetS.name + ' şekli?', speak: isClue ? targetS.clue : 'Hangisi ' + targetS.name + ' şekli?' };
      }
    } else if (activeType === 'm_data') {
      var dItems = shuffle([{ id: 'rupee_green', name: 'Rupi' }, { id: 'heart', name: 'Kalp' }, { id: 'star', name: 'Yıldız' }]);
      var counts = shuffle([randInt(1, 2), 3, randInt(4, 5)]);
      var cols = [{ item: dItems[0], cnt: counts[0] }, { item: dItems[1], cnt: counts[1] }, { item: dItems[2], cnt: counts[2] }];
      var maxCol = cols[0], minCol = cols[0];
      for (var ci = 1; ci < 3; ci++) { if (cols[ci].cnt > maxCol.cnt) maxCol = cols[ci]; if (cols[ci].cnt < minCol.cnt) minCol = cols[ci]; }
      if (t === 1) {
        q = { isEng: false, theme: 'Tema 7: Veri Okuma', skill: 'Mat Tema 7: Veriye Dayalı Araştırma', type: 'm_data_which', cols: cols, answer: maxCol.item.id, choices: [cols[0].item, cols[1].item, cols[2].item], prompt: 'Grafiğe bak! EN ÇOK hangisinden toplanmış?', speak: 'Grafiğe bak! En çok hangisinden toplanmış?' };
      } else if (t === 2) {
        q = { isEng: false, theme: 'Tema 7: Veri Okuma', skill: 'Mat Tema 7: Veriye Dayalı Araştırma', type: 'm_data_which', cols: cols, answer: minCol.item.id, choices: [cols[0].item, cols[1].item, cols[2].item], prompt: 'Grafiğe bak! EN AZ hangisinden toplanmış?', speak: 'Grafiğe bak! En az hangisinden toplanmış?' };
      } else if (t === 3) {
        var askCol = pickOne(cols);
        q = { isEng: false, theme: 'Tema 7: Veri Okuma', skill: 'Mat Tema 7: Veriye Dayalı Araştırma', type: 'm_data_count', cols: cols, answer: askCol.cnt, choices: makeNumberChoices(askCol.cnt, 1, 6), prompt: 'Grafikte kaç tane ' + askCol.item.name + ' var?', speak: 'Grafikte kaç tane ' + askCol.item.name + ' var?' };
      } else if (t === 4) {
        var sumD = maxCol.cnt + minCol.cnt;
        q = { isEng: false, theme: 'Tema 7: Veri Toplamı', skill: 'Mat Tema 7: Veriye Dayalı Araştırma', type: 'm_data_count', cols: cols, answer: sumD, choices: makeNumberChoices(sumD, 2, 10), prompt: maxCol.item.name + ' ile ' + minCol.item.name + ' TOPLAM kaç tane?', speak: maxCol.item.name + ' ile ' + minCol.item.name + ' toplam kaç tane?' };
      } else {
        var diffD = maxCol.cnt - minCol.cnt;
        q = { isEng: false, theme: 'Tema 7: Veri Farkı', skill: 'Mat Tema 7: Veriye Dayalı Araştırma', type: 'm_data_count', cols: cols, answer: diffD, choices: makeNumberChoices(diffD, 1, 6), prompt: maxCol.item.name + ', ' + minCol.item.name + ' sayısından kaç FAZLA?', speak: maxCol.item.name + ', ' + minCol.item.name + ' sayısından kaç fazla?' };
      }
    } else if (activeType === 'e_t1') {
      var scPool = shuffle(EN_SCHOOL), scT = scPool[0];
      q = { isEng: true, theme: 'ENG Theme 1: School Life', skill: 'ENG Theme 1: School Life', type: 'e_pic', target: scT, hideHint: t >= 2, answer: scT.id, choices: shuffle([scPool[0], scPool[1], scPool[2], scPool[3]]), prompt: t >= 3 ? ('Show me the ' + scT.en.toUpperCase() + ' please!') : ('Good morning! Find the ' + scT.en.toUpperCase() + '!'), subTr: t === 1 ? 'Dinle ve doğru okul eşyasını bul!' : 'Listen carefully and tap!', speak: t >= 3 ? ('Show me the ' + scT.en + ' please!') : ('Good morning! Find the ' + scT.en + '! ' + scT.en + '!') };
    } else if (activeType === 'e_t2') {
      if (t <= 2 ? (randInt(0, 1) === 0) : (randInt(0, 2) === 0)) {
        var cPool = shuffle(EN_COLORS), cT = cPool[0];
        q = { isEng: true, theme: 'ENG Theme 2: Classroom', skill: 'ENG Theme 2: Classroom & Colors', type: 'e_colors', target: cT, hideHint: t >= 2, answer: cT.id, choices: shuffle([cPool[0], cPool[1], cPool[2], cPool[3]]), prompt: 'What colour is it? Tap ' + cT.en.toUpperCase() + '!', subTr: t === 1 ? 'İngilizce rengi dinle ve doğru rupiye dokun!' : 'Listen to the colour and tap!', speak: 'What colour is it? It is ' + cT.en + '! Tap ' + cT.en + '!' };
      } else {
        var objE = pickOne(OBJECT_POOL), nE = t === 1 ? randInt(2, 6) : (t === 2 ? randInt(5, 10) : (t === 3 ? randInt(8, 13) : randInt(11, 18)));
        q = { isEng: true, theme: 'ENG Theme 2: Numbers', skill: 'ENG Theme 2: Classroom & Colors', type: 'e_numbers', obj: objE, answer: nE, choices: makeNumberChoices(nE, 1, t <= 2 ? 10 : 20), prompt: 'How many? Count in English!', subTr: 'Dokunarak İngilizce say (One, Two, Three...)!', speak: 'How many are there? Count in English!' };
      }
    } else if (activeType === 'e_t3') {
      var pPool = shuffle(EN_PERSONAL), pT = pPool[0];
      q = { isEng: true, theme: 'ENG Theme 3: Personal Life', skill: 'ENG Theme 3: Personal Life', type: 'e_pic', target: pT, hideHint: t >= 2, answer: pT.id, choices: shuffle([pPool[0], pPool[1], pPool[2], pPool[3]]), prompt: t >= 3 ? ('Point to: ' + pT.en.toUpperCase() + '!') : ('Touch: ' + pT.en.toUpperCase() + '!'), subTr: t === 1 ? 'Vücudumuz & Hava Durumu: Dinle ve bul!' : 'Listen and find!', speak: (t >= 3 ? 'Point to ' : 'Touch ') + pT.en + '! ' + pT.en + '!' };
    } else if (activeType === 'e_t4') {
      var fPool = shuffle(EN_FAMILY), fT = fPool[0];
      q = { isEng: true, theme: 'ENG Theme 4: Family Life', skill: 'ENG Theme 4: Family Life', type: 'e_pic', target: fT, hideHint: t >= 2, answer: fT.id, choices: shuffle([fPool[0], fPool[1], fPool[2], fPool[3]]), prompt: 'Who is this? ' + fT.sent, subTr: t === 1 ? 'Aile bireyini dinle ve dokun!' : 'Who is in the family?', speak: fT.sent + ' Find ' + fT.en + '!' };
    } else if (activeType === 'e_t5') {
      var hPool = shuffle(EN_PETS_HOME), hT = hPool[0];
      q = { isEng: true, theme: 'ENG Theme 5: Homes & Pets', skill: 'ENG Theme 5: Homes & Pets', type: 'e_pic', target: hT, hideHint: t >= 2, answer: hT.id, choices: shuffle([hPool[0], hPool[1], hPool[2], hPool[3]]), prompt: 'Where is the ' + hT.en.toUpperCase() + '?', subTr: t === 1 ? 'Evimiz ve sevimli hayvanlar: Dinle ve bul!' : 'Find it in Hyrule!', speak: 'Where is the ' + hT.en + '? ' + hT.en + '!' };
    } else if (activeType === 'e_t6') {
      var fdPool = shuffle(EN_FOOD), fdT = fdPool[0];
      if (t >= 3 || randInt(0, 1) === 1) {
        var letters = [fdT.letter], allL = ['A','B','C','D','E','F','M','S','W'];
        while (letters.length < 4) { var rl = pickOne(allL); if (!arrayHas(letters, rl)) letters.push(rl); }
        q = { isEng: true, theme: 'ENG Theme 6: Food & Phonics', skill: 'ENG Theme 6: Food & Phonics', type: 'e_abc', wordObj: fdT, answer: fdT.letter, choices: shuffle(letters), prompt: 'Which letter starts "' + fdT.en + '"?', subTr: '"' + fdT.en + '" (' + fdT.tr + ') hangi harfle başlar?', speak: fdT.en + '! Which letter starts ' + fdT.en + '?' };
      } else {
        q = { isEng: true, theme: 'ENG Theme 6: Food & Drinks', skill: 'ENG Theme 6: Food & Phonics', type: 'e_pic', target: fdT, hideHint: t >= 2, answer: fdT.id, choices: shuffle([fdPool[0], fdPool[1], fdPool[2], fdPool[3]]), prompt: 'Do you like ' + fdT.en.toUpperCase() + '? Tap it!', subTr: t === 1 ? 'Yiyecek & İçecek: Dinle ve bul!' : 'Listen and tap!', speak: 'Do you like ' + fdT.en + '? Tap the ' + fdT.en + '!' };
      }
    }
    return q;
  }

  function renderCountItem(idx, svgKey, isCrossed) {
    if (isCrossed) return '<div class="item-chip crossed">' + SVGS[svgKey] + '<span class="cross-mark">&#10005;</span></div>';
    return '<div id="item_' + idx + '" class="item-chip" onclick="window.UZM.tapItem(' + idx + ')">' + SVGS[svgKey] + '<span id="tag_' + idx + '"></span></div>';
  }

  function renderDataChart(cols) {
    var html = '<div class="chart-wrap">';
    for (var c = 0; c < cols.length; c++) {
      html += '<div class="chart-col"><div class="chart-stack">';
      for (var k = 0; k < cols[c].cnt; k++) html += '<div class="chart-cell">' + SVGS[cols[c].item.id] + '</div>';
      html += '</div><div class="chart-lbl">' + cols[c].item.name + '</div></div>';
    }
    return html + '</div>';
  }

  function renderBase(q) {
    var stageHtml = '', ansHtml = '', i;
    if (q.type === 'm_count' || q.type === 'e_numbers') {
      stageHtml += '<p class="count-hint">' + (q.isEng ? 'Tap each one to count in English!' : 'Parmağınla tek tek dokun, birlikte sayalım!') + '</p>';
      for (i = 0; i < q.answer; i++) stageHtml += renderCountItem(i, q.obj.id, false);
    } else if (q.type === 'm_add') {
      stageHtml += '<div class="math-group">'; for (i = 0; i < q.a; i++) stageHtml += renderCountItem(i, q.obj.id, false);
      stageHtml += '</div><span class="math-op">+</span><div class="math-group">'; for (i = 0; i < q.b; i++) stageHtml += renderCountItem(q.a + i, q.obj.id, false);
      stageHtml += '</div><div class="equation-line">' + q.a + ' + ' + q.b + ' = ?</div>';
    } else if (q.type === 'm_add_miss') {
      for (i = 0; i < q.a; i++) stageHtml += renderCountItem(i, q.obj.id, false);
      stageHtml += '<div class="equation-line">' + q.a + ' + ? = ' + q.target + '</div>';
    } else if (q.type === 'm_sub') {
      for (i = 0; i < q.answer; i++) stageHtml += renderCountItem(i, q.obj.id, false);
      for (i = 0; i < q.take; i++) stageHtml += renderCountItem(100 + i, q.obj.id, true);
      stageHtml += '<div class="equation-line">' + q.total + ' &minus; ' + q.take + ' = ?</div>';
    } else if (q.type === 'm_compare') {
      stageHtml += '<div id="cmp_left" class="compare-side" onclick="window.UZM.checkAnswer(\'left\', \'cmp_left\')"><div class="compare-title">Unicorn Bulutu</div>';
      for (i = 0; i < q.leftN; i++) stageHtml += '<div class="item-chip" style="cursor:pointer;">' + SVGS[q.obj.id] + '</div>';
      stageHtml += '</div><div id="cmp_right" class="compare-side side-right" onclick="window.UZM.checkAnswer(\'right\', \'cmp_right\')"><div class="compare-title">Link Bulutu</div>';
      for (i = 0; i < q.rightN; i++) stageHtml += '<div class="item-chip" style="cursor:pointer;">' + SVGS[q.obj.id] + '</div>';
      stageHtml += '</div>';
    } else if (q.type === 'm_compare_expr') {
      stageHtml += '<div id="cmp_left" class="compare-side" onclick="window.UZM.checkAnswer(\'left\', \'cmp_left\')"><div class="compare-title">Unicorn Kartı</div><div class="big-num-card">' + q.leftText + '</div></div>';
      stageHtml += '<div id="cmp_right" class="compare-side side-right" onclick="window.UZM.checkAnswer(\'right\', \'cmp_right\')"><div class="compare-title">Link Kartı</div><div class="big-num-card">' + q.rightText + '</div></div>';
    } else if (q.type === 'm_pattern') {
      stageHtml += '<div class="stone-row">'; for (i = 0; i < q.seq.length; i++) stageHtml += '<div class="stone">' + SVGS[q.seq[i].id] + '</div>'; stageHtml += '<div class="stone mystery">?</div></div>';
    } else if (q.type === 'm_missing') {
      stageHtml += '<div class="stone-row">'; for (i = 0; i < q.stones.length; i++) stageHtml += i === q.holeIdx ? '<div class="stone mystery">?</div>' : '<div class="stone">' + q.stones[i] + '</div>'; stageHtml += '</div>';
    } else if (q.type === 'm_shapes') {
      stageHtml += '<div class="eng-word-box"><div class="eng-word-big" style="color:#5b21b6;">' + (q.hideName ? '?' : q.target.name) + '</div></div>';
    } else if (q.type === 'm_clock') {
      stageHtml += '<div class="clock-wrap">' + makeClockSvg(q.hour, q.isHalf) + '</div>';
    } else if (q.type === 'm_data_which' || q.type === 'm_data_count') {
      stageHtml += renderDataChart(q.cols);
    } else if (q.type === 'e_colors' || q.type === 'e_pic') {
      stageHtml += '<div class="eng-word-box"><div class="eng-word-big">' + q.target.en + '</div><div class="eng-phonetic">' + (!q.hideHint ? '(' + q.target.tr + ')' : 'Listen &amp; Find!') + '</div></div>';
    } else if (q.type === 'e_abc') {
      stageHtml += '<div style="width:104px;height:104px;margin:0 auto 6px auto;">' + SVGS[q.wordObj.id] + '</div><div class="eng-word-box"><div class="eng-word-big">_ ' + q.wordObj.en.substring(1) + '</div><div class="eng-phonetic">' + q.wordObj.tr + '</div></div>';
    }

    if (q.type === 'm_pattern' || q.type === 'm_shapes' || q.type === 'm_data_which' || q.type === 'e_pic') {
      for (i = 0; i < q.choices.length; i++) ansHtml += '<button id="ans_' + i + '" class="ans-btn icon-ans" onclick="window.UZM.checkAnswer(\'' + q.choices[i].id + '\', \'ans_' + i + '\')">' + SVGS[q.choices[i].id] + '</button>';
    } else if (q.type === 'e_colors') {
      for (i = 0; i < q.choices.length; i++) ansHtml += '<button id="ans_' + i + '" class="ans-btn icon-ans" onclick="window.UZM.checkAnswer(\'' + q.choices[i].id + '\', \'ans_' + i + '\')">' + makeColorGemSvg(q.choices[i].fill, q.choices[i].stroke) + '</button>';
    } else if (q.type === 'm_clock' || q.type === 'e_abc') {
      for (i = 0; i < q.choices.length; i++) ansHtml += '<button id="ans_' + i + '" class="ans-btn ans-c' + (i % 4) + (q.type === 'm_clock' ? ' text-ans' : '') + '" onclick="window.UZM.checkAnswer(\'' + q.choices[i] + '\', \'ans_' + i + '\')">' + q.choices[i] + '</button>';
    } else if (q.type !== 'm_compare' && q.type !== 'm_compare_expr') {
      for (i = 0; i < q.choices.length; i++) ansHtml += '<button id="ans_' + i + '" class="ans-btn ans-c' + (i % 4) + '" onclick="window.UZM.checkAnswer(' + q.choices[i] + ', \'ans_' + i + '\')">' + q.choices[i] + '</button>';
    }
    return { stage: stageHtml, ans: ansHtml };
  }

  window.NB = {
    VOICE_SPRITES: VOICE_SPRITES, REC_CLIPS: REC_CLIPS, VOICE_FILES: VOICE_FILES, TR_NUMS: TR_NUMS, EN_NUMS: EN_NUMS,
    SVGS: SVGS, BUDDIES: BUDDIES, BUDDY_IMGS: BUDDY_IMGS, STICKER_CATALOG: STICKER_CATALOG, STORY_CHAPTERS: STORY_CHAPTERS,
    PRAISES_TR: PRAISES_TR, PRAISES_EN: PRAISES_EN, ENCOURAGE_TR: ENCOURAGE_TR,
    buddyPhoto: buddyPhoto, randInt: randInt, pickOne: pickOne, shuffle: shuffle, arrayHas: arrayHas, makeNumberChoices: makeNumberChoices,
    makeBase: makeBase, renderBase: renderBase
  };
})();