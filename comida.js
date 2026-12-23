// comidas dibujadas, para lo que todavía no tiene una foto buena. Cada trazo: [forma, relleno, grosor del borde (0 = sin borde)]
const COMIDA = (() => {
  const PAN = '#dfa055', TOSTA = '#c9813a', MIGA = '#f7e3b8', QUESO = '#f6c445', JAMON = '#e89a93', CRUDO = '#c9584f', VERDE = '#7c9a3e', TOMATE = '#cf3f2e', BLANCO = '#fffaf0', CHOCO = '#4a2415', MARRON = '#9c5a22';
  const o = (x, y, r, c, b = 0) => [`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, c, b], raya = (d, c = MARRON, w = 4) => [d, 'none', w, c];
  const capa = { hoja: y => [`M9 ${y}Q10 ${y + 14} 21 ${y + 11}Q29 ${y + 17} 38 ${y + 11}Q49 ${y + 18} 60 ${y + 11}Q71 ${y + 18} 82 ${y + 11}Q91 ${y + 17} 99 ${y + 11}Q110 ${y + 14} 111 ${y}Z`, VERDE, 4], queso: y => [`M12 ${y}H108L94 ${y + 14}L80 ${y + 3}H62L46 ${y + 16}L30 ${y + 3}H12Z`, QUESO, 4], muzza: y => [`M14 ${y}H106Q110 ${y + 11} 98 ${y + 11}H22Q10 ${y + 11} 14 ${y}Z`, BLANCO, 4], jamon: y => [`M11 ${y}H109Q113 ${y + 11} 100 ${y + 10}Q86 ${y + 15} 74 ${y + 10}Q60 ${y + 15} 46 ${y + 10}Q34 ${y + 15} 20 ${y + 10}Q7 ${y + 11} 11 ${y}Z`, JAMON, 4], tomate: y => [`M16 ${y}H104Q108 ${y + 9} 98 ${y + 9}H22Q12 ${y + 9} 16 ${y}Z`, TOMATE, 4] }; capa.crudo = y => { const c = capa.jamon(y); return [c[0], CRUDO, 4]; };
  const base = [`M12 82H108V86Q108 100 93 100H27Q12 100 12 86Z`, PAN, 5];
  const ARRIBA = {
    ciabatta: [['M11 58Q9 30 36 30H84Q111 30 109 58Z', PAN, 5], raya('M34 42L44 48M56 40L66 46M78 42L88 48')],
    pita: [['M10 58Q16 24 60 24Q104 24 110 58Z', '#ecc48a', 5], raya('M38 42H46M60 35H70M78 46H86')],
    bagel: [['M10 58Q10 24 60 24Q110 24 110 58Z', TOSTA, 5], ['M44 37Q60 29 76 37Q60 45 44 37Z', '#8a4b1c', 0], raya('M28 46L32 43M88 43L92 46M52 52H57M70 51L74 49M36 34L40 32M82 32L85 34', '#fff1cf')],
    croissant: [['M9 58Q14 24 60 22Q106 24 111 58Z', TOSTA, 5], raya('M34 29Q42 42 36 57M52 23Q58 40 52 57M70 23Q66 40 70 57M87 29Q80 42 85 57', '#6f2129', 4)]
  };
  const sandwich = (pan, ...capas) => { const paso = 24 / capas.length, r = [['M14 54H106V88H14Z', MIGA, 0], base]; capas.map((c, i) => capa[c](57 + i * paso)).reverse().forEach(x => r.push(x)); return [...r, ...ARRIBA[pan]]; };
  const media = [['M8 82Q10 38 60 32Q110 38 112 82Q111 95 100 90Q86 72 60 72Q34 72 20 90Q9 95 8 82Z', TOSTA, 5], raya('M29 45Q36 60 31 79M49 34Q55 52 50 72M71 34Q65 52 70 72M91 45Q84 60 89 79', '#6f2129', 4)];
  const omelette = (...r) => [['M22 84Q60 104 98 84L104 92Q60 112 16 92Z', '#fffaf0', 4], ...r, ['M9 74Q16 30 64 28Q106 32 111 68Q98 58 62 66Q30 72 9 74Z', '#f3c04a', 5], raya('M40 50Q46 44 54 46M68 42Q76 40 82 45M34 60H40', '#c9813a')];
  const reb = 'M27 52Q14 48 18 35Q23 24 42 24H78Q97 24 102 35Q106 48 93 52V90Q93 98 85 98H35Q27 98 27 90Z';
  const miga = [['M12 82H108V90Q108 95 102 95H18Q12 95 12 90Z', PAN, 4], ['M12 74H108V84H12Z', QUESO, 4], ['M12 66H108V76H12Z', JAMON, 4], ['M56 25Q60 21 64 25L108 63Q110 68 104 68H16Q10 68 12 63Z', MIGA, 5], raya('M60 33V60M44 46V60M76 46V60', TOSTA, 5)];
  const omJQ = ['M12 73Q60 60 109 68Q106 88 60 92Q18 90 12 73Z', JAMON, 4], omQ = ['M22 84Q60 70 100 80Q90 91 60 92Q34 92 22 84Z', QUESO, 4];
  const D = {
    miga, media,
    arabe: sandwich('pita', 'jamon', 'queso'), arabeFull: sandwich('pita', 'hoja', 'tomate', 'jamon', 'queso'), jyq: sandwich('ciabatta', 'jamon', 'queso'), crudo: sandwich('ciabatta', 'hoja', 'crudo', 'queso'), caprese: sandwich('ciabatta', 'muzza', 'tomate', 'hoja'), pollo: sandwich('ciabatta', 'hoja', 'tomate', 'muzza'), bagel: sandwich('bagel', 'hoja', 'tomate', 'crudo', 'queso'), croiJQ: sandwich('croissant', 'jamon', 'queso'), croiChoi: sandwich('croissant', 'hoja', 'tomate', 'jamon', 'queso'),
    omelette: omelette(omJQ, omQ), omeTom: omelette(omJQ, omQ, o(36, 80, 7, TOMATE, 3), o(80, 78, 7, TOMATE, 3)),
    scon: [['M20 56Q18 32 42 30H78Q102 32 100 56V82Q100 98 84 98H36Q20 98 20 82Z', '#edbd6b', 5], ['M20 58Q18 32 42 30H78Q102 32 100 58Q88 66 78 58Q68 50 58 60Q46 68 36 58Q28 52 20 58Z', TOSTA, 4], raya('M36 78H42M56 84H62M78 76H84M66 70H70', '#c9813a', 5)],
    tostadas: [[reb, TOSTA, 5], ['M35 47Q24 43 27 37Q31 32 43 32H77Q89 32 93 37Q96 43 85 47V86Q85 90 81 90H39Q35 90 35 86Z', MIGA, 0], ['M40 52Q44 40 60 44Q78 38 80 54Q84 70 74 80Q60 88 47 80Q36 68 40 52Z', '#fffaf0', 0], ['M47 56Q52 48 62 52Q74 48 74 60Q74 74 62 75Q48 76 47 56Z', '#b3262f', 0]],
    torta: [['M18 52V84Q18 100 60 100Q102 100 102 84V52Z', '#f4d79a', 5], ['M18 52Q18 38 60 38Q102 38 102 52V60Q98 70 90 62Q82 56 76 68Q70 78 64 66Q56 58 48 68Q40 76 34 64Q26 58 18 62Z', '#8e2038', 5], o(44, 40, 10, '#c22f3d', 4), o(76, 40, 10, '#3d2447', 4), o(60, 33, 11, '#c22f3d', 4)],
    cookie: [['M60 20Q82 18 95 36Q108 54 100 76Q90 98 64 101Q36 102 23 80Q12 56 25 38Q38 21 60 20Z', '#d99a4e', 5], o(44, 44, 7, CHOCO), o(72, 38, 6, CHOCO), o(84, 60, 7, CHOCO), o(58, 64, 7, CHOCO), o(38, 72, 6, CHOCO), o(70, 84, 6, CHOCO)],
    pancho: [['M14 68Q14 40 40 40H80Q106 40 106 68Z', PAN, 5], ['M16 52Q4 54 5 64Q6 76 20 75H100Q114 76 115 64Q116 54 104 52Z', '#c4513c', 5], raya('M20 62L32 56L44 66L56 56L68 66L80 56L92 66L102 60', '#f6c445', 5), ['M10 74H110V78Q110 98 90 98H30Q10 98 10 78Z', PAN, 5]],
    budin: [['M24 54Q16 28 60 26Q104 28 96 54V90Q96 98 88 98H32Q24 98 24 90Z', '#edbd6b', 5], ['M24 54Q16 28 60 26Q104 28 96 54Q90 66 82 56Q74 48 66 60Q56 68 48 56Q38 50 34 60Q28 62 24 54Z', '#fffaf0', 4], raya('M42 78H46M62 74H66M78 84H82M56 88H60', MARRON, 5)],
    focaccia: [['M12 50Q12 40 24 40H96Q108 40 108 50V80Q108 92 96 92H24Q12 92 12 80Z', PAN, 5], o(34, 56, 7, TOMATE, 3), o(62, 74, 7, TOMATE, 3), o(88, 56, 7, TOMATE, 3), raya('M46 52L54 58M72 54L66 60M36 78L44 74M80 78L88 74', '#5d7a2a', 5)]
  };
  const Q = { "Omelette Completo + Latte Doble": 'omeTom', "Omelette Simple + Latte Doble": 'omelette', "Omelette JYQ": 'omelette', "Omelette California": 'omeTom', "Árabe + Latte Doble": 'arabe', "Árabe de Oasis": 'arabeFull', "Tostado de Miga + Latte Regular": 'miga', "Sándwich de JYQ": 'miga', "Tostadas + Latte Regular": 'tostadas', "Tostadas": 'tostadas', "Cheesecake + Cortado Jarrito": 'torta', "Minicake": 'torta', "Scon de Queso + Cortado Jarrito": 'scon', "Scon de Queso": 'scon', "Medialunas (2) + Latte Regular": 'media', "Medialuna": 'media', "Croissant Simple": 'media', "Medialuna de JYQ": 'croiJQ', "Cookie Clásica": 'cookie', "Budín": 'budin', "Croissant Choi's": 'croiChoi', "JYQ Grande": 'jyq', "Sándwich Caprese": 'caprese', "Ciabatta Choi's": 'crudo', "Panchito": 'pancho', "Bagel Americano": 'bagel', "Sándwich de Pollo": 'pollo', "Focaccia": 'focaccia' };
  return n => D[Q[n]];
})();
