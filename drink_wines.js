// База категории «Вино попить» (молодое, сладкое, жемчужное и лёгкое тихое вино, 18+)
// Единый источник данных для главного каталога (index.html) и интерактивного гида (wine-drink.html).
const DRINK_WINES = [
  {
    key: "d_arione",
    featured: true,
    isMandatory: true,
    isBenchmark: false,
    title: "Arione Moscato d'Asti DOCG",
    style: "Белое сладкое жемчужное (Frizzante)",
    grape: "Мускат белый (Moscato Bianco)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Нежные жемчужные пузырьки",
    abv: "5%",
    abvNum: 5.0,
    sweetness: "Сладкое",
    price: 1480,
    max: null,
    tag: "Аналог белого сусла",
    profile: "Спелый белый персик, абрикос, мёд, цветки апельсина и свежий виноградный сок с деликатным покалыванием.",
    why: "Самый точный магазинный аналог живого белого сусла: всего 5% алкоголя, природная мускатная сладость и мягкая кремовая газация без резкости.",
    note: "Подавайте строго охлаждённым до 6–8 °C. Из-за крепости 5% на русскоязычной контрэтикетке иногда указывают «винный напиток» по техрегламенту, но это 100% натуральное пьемонтское вино DOCG без добавок.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-igristoe-arione-moscato-dasti-zhemchuzhnoe-be--4357427", price: 1480, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_arione.webp", "https://www.perekrestok.ru/product/vino-igristoe-arione-moscato-dasti-zhemchuzhnoe-be--4357427", "Arione Moscato d'Asti DOCG, 0,75 л"]
    ]
  },
  {
    key: "d_mossiere",
    featured: true,
    isMandatory: true,
    isBenchmark: false,
    title: "IL Mossiere Asti DOCG",
    style: "Белое сладкое игристое (Asti Spumante)",
    grape: "Москато Бьянко (Morando)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Игристое с мелкими пузырьками",
    abv: "7,5%",
    abvNum: 7.5,
    sweetness: "Сладкое",
    price: 1000,
    max: 1200,
    tag: "Лучшая цена за Asti",
    profile: "Сладкий жёлтый персик, апельсиновая цедра, абрикос, белые цветы и чистая медовая сладость без приторности.",
    why: "Мягкое, сладкое и ароматное пьемонтское Asti DOCG по одной из самых разумных цен в сетях у дома.",
    note: "Производится хозяйством Casa Vinicola Morando методом Шарма. По сравнению с Moscato d'Asti чуть крепче (7,5%) и более игристое.",
    stores: [
      { name: "Магнит", url: "https://magnit.ru/product/1000288104-vino_igr_il_mossiere_asti_beloe_sladkoe_0_75l_italiya", price: 1000, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_mossiere.webp", "https://decanter.ru/", "Morando IL Mossiere Asti DOCG, 0,75 л"]
    ]
  },
  {
    key: "d_riunite",
    featured: true,
    isMandatory: true,
    isBenchmark: true,
    title: "Riunite Lambrusco Emilia",
    style: "Красное полусладкое жемчужное (Frizzante)",
    grape: "Ламбруско (Маэстри, Марани, Саламино)",
    region: "Италия, Эмилия-Романья",
    color: "Красное",
    colors: ["Красное"],
    bubbles: "Игристое",
    bubblesLabel: "Мягкие жемчужные пузырьки",
    abv: "8%",
    abvNum: 8.0,
    sweetness: "Полусладкое",
    price: 950,
    max: 1100,
    tag: "Красная классика",
    profile: "Сочная вишня, спелая малина, земляника и лёгкая ягодная пена без тяжёлой терпкости и спиртуозности.",
    why: "Мировой эталон лёгкого красного Ламбруско, который при этом реально купить в российских сетях. Пьётся как охлаждённый ягодный морс.",
    note: "Ищите именно Rosso или Rosato в версии Amabile / полусладкое (8%). Хорошо охладите до 7–9 °C — тёплым кажется слаще, чем есть.",
    stores: [
      { name: "ВинЛаб", url: "https://www.winelab.ru/product/1022650", price: 950, condition: "ориентир" },
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/brands/riunite--9749", price: 990, condition: "ориентир" },
      { name: "Магнит", url: "https://magnit.ru/product/1597300065?shopCode=550020&shopType=1", price: 950, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_riunite.webp", "https://thebestwinestore.com/", "Riunite Lambrusco Emilia Rosso, 0,75 л"]
    ]
  },
  {
    key: "d_lambrusco_kb",
    featured: false,
    isMandatory: true,
    isBenchmark: false,
    title: "Массимо Висконти / Куатро Валли Ламбруско",
    style: "Красное и белое сладкое игристое",
    grape: "Ламбруско / Треббьяно (Cantine Quattro Valli)",
    region: "Италия, Эмилия-Романья",
    color: "Красное",
    colors: ["Красное", "Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Лёгкие сладкие пузырьки",
    abv: "7,5%",
    abvNum: 7.5,
    sweetness: "Сладкое",
    price: 650,
    max: null,
    tag: "На каждый день",
    profile: "Спелая малина, черника и виноградная мякоть у красного; груша и жёлтое яблоко у белого. Очень мягко и сочно.",
    why: "Лёгкий «сочный» вариант на каждый день из Красного&Белого с честной крепостью 7,5% и дружелюбным ценником.",
    note: "Бренд Massimo Visconti разливает крупная итальянская винодельня Cantine Quattro Valli. На полке К&Б проверяйте цвет (Rosso или Bianco) и состав — только виноград без ароматизаторов.",
    stores: [
      { name: "Красное&Белое", url: "https://krasnoeibeloe.ru/catalog/vino_igristoe_shampanskoe/igristoe-vino-lambrusko/", price: 650, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_lambrusco_kb.webp", "https://www.vivino.com/it/massimo-visconti-lambrusco-rosso-dolce/w/1422522", "Massimo Visconti Lambrusco Rosso Dolce IGT Emilia"]
    ]
  },
  {
    key: "d_cadivalle",
    featured: false,
    isMandatory: true,
    isBenchmark: false,
    title: "Lambrusco Ca' di Valle",
    style: "Белое, розовое и красное полусладкое жемчужное",
    grape: "Ламбруско / бленд Эмилии (Donelli Vini)",
    region: "Италия, Эмилия-Романья (IGT)",
    color: "Белое",
    colors: ["Белое", "Розовое", "Красное"],
    bubbles: "Игристое",
    bubblesLabel: "Деликатное Frizzante",
    abv: "9,5%",
    abvNum: 9.5,
    sweetness: "Полусладкое",
    price: 450,
    max: 600,
    tag: "Эксклюзив Магнита",
    profile: "Свежее яблоко, светлый виноград и лёгкая цветочная сладость у белого; клубничный оттенок у розового.",
    why: "Простое, понятное и недорогое итальянское жемчужное вино от Donelli Vini, которое стабильно встречается в сети Магнит.",
    note: "Крепость 9,5% — чуть выше классического 7,5% Ламбруско, но пьётся всё равно очень легко. В серии есть Bianco, Rosato и Rosso — проверьте этикетку перед кассой.",
    stores: [
      { name: "Магнит", url: "https://magnit.ru/product/1000050356-vino_igr_lambrusko_ka_di_valle_beloe_p_sl_0_75l_italiya", price: 450, condition: "ориентир (Белое)" },
      { name: "Магнит · Розовое", url: "https://magnit.ru/product/1000050357-vino_igr_lambrusko_ka_di_valle_rozovoe_p_sl0_75l_italiya_6", price: 450, condition: "ориентир (Розовое)" }
    ],
    photos: [
      ["photos/d_cadivalle_1.webp", "https://www.vinofan.ru/inf/blog/pst_vino-magnit-lambrusco-ca-di-valle/", "Ca' di Valle Lambrusco Rosato и Bianco на полке Магнита"],
      ["photos/d_cadivalle_2.webp", "https://www.vinofan.ru/inf/blog/pst_vino-magnit-lambrusco-ca-di-valle/", "Ca' di Valle Lambrusco Rosso в Магните"]
    ]
  },
  {
    key: "d_angelica",
    featured: false,
    isMandatory: true,
    isBenchmark: false,
    title: "Angelica Ламбруско (Красное / Розовое)",
    style: "Красное и розовое полусладкое игристое",
    grape: "Ламбруско",
    region: "Италия, Эмилия-Романья",
    color: "Красное",
    colors: ["Красное", "Розовое"],
    bubbles: "Игристое",
    bubblesLabel: "Мягкие ягодные пузырьки",
    abv: "8%",
    abvNum: 8.0,
    sweetness: "Полусладкое",
    price: 550,
    max: 680,
    tag: "В Пятёрочке у дома",
    profile: "Сладкая красная смородина, вишня и ежевика у красного; земляника и лёгкая ягодная свежесть у розового Rosato.",
    why: "Самый доступный способ взять полусладкое Ламбруско 8% в обычной Пятёрочке по дороге домой (есть версии Rosso и Rosato). По акциям бывает от 310 ₽.",
    note: "Внимательно смотрите на обычную и акционную цену — выгоднее всего брать по жёлтому ценнику. Подавать сильно охлаждённым (6–8 °C).",
    stores: [
      { name: "Пятёрочка", url: "https://alkogolikam.ru/serpuhov/p/5ka-3405617-vino-igristoe-angelica-lambrusko-krasnoe-polusladkoe-8-750ml/", price: 550, condition: "от 310 ₽ по акции" }
    ],
    photos: [
      ["photos/d_angelica.webp", "https://alkogolikam.ru/serpuhov/p/5ka-3405617-vino-igristoe-angelica-lambrusko-krasnoe-polusladkoe-8-750ml/", "Angelica Ламбруско красное полусладкое 8%, 0,75 л"]
    ]
  },
  {
    key: "d_prunotto",
    featured: false,
    isMandatory: true,
    isBenchmark: false,
    title: "Prunotto Moscato d'Asti DOCG",
    style: "Белое сладкое жемчужное (премиум DOCG)",
    grape: "Мускат Канелли (Antinori / Prunotto)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Шёлковые жемчужные пузырьки",
    abv: "5%",
    abvNum: 5.0,
    sweetness: "Сладкое",
    price: 3500,
    max: 4300,
    tag: "Премиальный эталон",
    profile: "Цветы акации, апельсиновый цвет, липовый мёд, шалфей и бархатистая сливочная текстура белого персика.",
    why: "Высшая лига стиля Moscato d'Asti от легендарного дома Антинори — утончённый аромат без малейшей приторности и всего 5% алкоголя.",
    note: "В каталоге ВинЛаба проходит как «напиток винный» исключительно из-за российской классификации вин ниже 7,5% крепости — в бутылке 100% чистый DOCG Мускат.",
    stores: [
      { name: "ВинЛаб", url: "https://www.winelab.ru/product/1031880", price: 3500, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_prunotto.webp", "https://decanter.ru/", "Prunotto Moscato d'Asti DOCG, 0,75 л"]
    ]
  },
  {
    key: "d_vallebelbo",
    featured: false,
    isMandatory: true,
    isBenchmark: false,
    title: "Vallebelbo Cesare Pavese Asti DOCG",
    style: "Белое сладкое игристое",
    grape: "Москато Бьянко (кооператив Vallebelbo)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Игристое Spumante",
    abv: "7,5%",
    abvNum: 7.5,
    sweetness: "Сладкое",
    price: 1550,
    max: 2100,
    tag: "Выбор в ВинЛабе",
    profile: "Свежий спелый персик, золотистое яблоко, акация и сбалансированная цитрусовая кислинка.",
    why: "Чистое и аккуратное пьемонтское Asti от старого кооператива виноградарей долины Бельбо — с отличным балансом сладости и свежести.",
    note: "В ВинЛабе часто участвует в акциях по карте лояльности. Отличная альтернатива массовому Martini Asti с более тонким ароматом.",
    stores: [
      { name: "ВинЛаб", url: "https://www.winelab.ru/product/1026222", price: 1550, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_vallebelbo.webp", "https://bestwine24.ru/", "Vallebelbo Cesare Pavese Asti DOCG, 0,75 л"]
    ]
  },
  {
    key: "d_zb_muskat",
    featured: false,
    isMandatory: true,
    isBenchmark: false,
    title: "Золотая Балка Мускатное",
    style: "Российское белое полусладкое игристое",
    grape: "Мускат (белый, янтарный, розовый)",
    region: "Россия, Крым (Балаклава)",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Яркая классическая газация",
    abv: "12%",
    abvNum: 12.0,
    sweetness: "Полусладкое",
    price: 540,
    max: 700,
    tag: "Крымский мускат",
    profile: "Чайная роза, спелый мускатный виноград, сочный персик и цитрусовые цукаты.",
    why: "Яркий и недорогой крымский мускат, который стабильно даёт богатую «виноградную» ароматику за скромный бюджет.",
    note: "Крепость 11,5–12% — заметно ощутимее, чем у 5%-ного Moscato d'Asti, зато цена почти в три раза ниже. Хорошо охладите перед подачей.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-igristoe-zolotaya-balka-muskatnoe-beloe-polus--4086008", price: 540, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_zb_muskat_1.webp", "https://decanter.ru/", "Золотая Балка Мускатное белое полусладкое, 0,75 л"],
      ["photos/d_zb_muskat_2.webp", "https://www.perekrestok.ru/product/vino-igristoe-zolotaya-balka-muskatnoe-beloe-polus--4086008", "Подарочная упаковка в Перекрёстке"]
    ]
  },
  {
    key: "d_fanagoria_muskat",
    featured: false,
    isMandatory: true,
    isBenchmark: false,
    title: "Фанагория Мускат Номерной резерв",
    style: "Российское белое полусладкое тихое",
    grape: "Мускат (собственные виноградники Тамани)",
    region: "Россия, Кубань (Тамань)",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Тихое",
    bubblesLabel: "Полностью тихое (без пузырьков)",
    abv: "12–13%",
    abvNum: 12.5,
    sweetness: "Полусладкое",
    price: 470,
    max: 550,
    tag: "Тихий мускат",
    profile: "Спелый мускатный виноград, чайная роза, жёлтая груша, абрикос и мягкое медовое послевкусие.",
    why: "Один из самых доступных и честных тихих полусладких мускатов из российского винограда — ароматный и без «химозных» добавок.",
    note: "Обращайте внимание на объём (бывает 0,75 л и компактные 0,375 л) и крепость ~12–13%. Подавать охлаждённым до 8–10 °C.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-fanagoria-muskat-nomernoy-rezerv-beloe-polusl--3640227", price: 470, condition: "0,75 л, ориентир" },
      { name: "Перекрёсток · 0,375 л", url: "https://www.perekrestok.ru/tags/vino-fanagoriya-0-375-nomernoy-rezerv", price: 320, condition: "мини-формат" }
    ],
    photos: [
      ["photos/d_fanagoria_muskat.webp", "https://decanter.ru/", "Фанагория NR 1957 Мускат белое полусладкое, 0,75 л"]
    ]
  },
  {
    key: "d_ct_molodoe",
    featured: false,
    isMandatory: true,
    isBenchmark: false,
    title: "Chateau Tamagne Молодое",
    style: "Сезонное молодое вино нового урожая (сухое тихое)",
    grape: "Ркацители / Саперави (Кубань-Вино)",
    region: "Россия, Таманский полуостров",
    color: "Белое",
    colors: ["Белое", "Красное"],
    bubbles: "Тихое",
    bubblesLabel: "Тихое молодое (сезонный релиз)",
    abv: "11,5%",
    abvNum: 11.5,
    sweetness: "Сухое",
    price: 600,
    max: 650,
    tag: "Осенний релиз",
    profile: "Свежая луговая трава, белые цветы и зелёное яблоко в белом; сочная молодая вишня, слива и ежевика в красном.",
    why: "Главный российский осенний релиз формата «Божоле Нуво»: разливается через недели после сбора урожая, невероятно свежее и лёгкое.",
    note: "Внимание: это сухое молодое вино (не сладкое сусло!), а значит сладости как в Moscato здесь нет — зато это настоящий вкус нового урожая. Ищите в октябре–декабре.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-chateau-tamagne-molodoe-beloe-sukhoe-11-5-750--4317818", price: 600, condition: "Белое сухое" },
      { name: "Ароматный Мир", url: "https://amwine.ru/catalog/vino/molodoe_chateau_tamagne/", price: 600, condition: "Красное сухое" }
    ],
    photos: [
      ["photos/d_ct_molodoe_1.webp", "https://www.perekrestok.ru/product/vino-chateau-tamagne-molodoe-beloe-sukhoe-11-5-750--4317818", "Chateau Tamagne Молодое Белое сухое, 0,75 л"],
      ["photos/d_ct_molodoe_2.webp", "https://amwine.ru/catalog/vino/molodoe_chateau_tamagne/", "Chateau Tamagne Молодое Красное сухое, 0,75 л"]
    ]
  },

  // ===== НОВЫЕ НАЙДЕННЫЕ ВИНА В СЕТЯХ РФ (расширение под все вкусы и квиз) =====
  {
    key: "d_martini_asti",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Martini Asti DOCG",
    style: "Белое сладкое игристое (Asti Spumante)",
    grape: "Белый Мускат (Moscato Bianco)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Нарядное игристое",
    abv: "7,5%",
    abvNum: 7.5,
    sweetness: "Сладкое",
    price: 1399,
    max: 1599,
    tag: "Находка · Есть везде",
    profile: "Спелый персик, сладкая груша, белые цветы и яркая свежая мускатная сладость.",
    why: "Самое узнаваемое и стабильное по вкусу сладкое игристое 7,5% на российских полках — беспроигрышный вариант, если нужно купить здесь и сейчас.",
    note: "По акциям в Пятёрочке, Перекрёстке и Магните опускается до 1 150–1 399 ₽. В Евроспаре также регулярно есть на полке. Без скидки стоит 1 600–1 999 ₽ — тогда выгоднее сравнить с Canti, IL Mossiere или Valli Asti.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-igristoe-martini-asti-beloe-sladkoe-7-5-750ml--1219", price: 1499, condition: "по акции от 1 139 ₽" },
      { name: "Пятёрочка", url: "https://alkogolikam.ru/saransk/p/5ka-4086976-vino-igristoe-martini-asti-beloe-sladkoe-7-5-750ml/", price: 1499, condition: "от 1 399 ₽ по акции" },
      { name: "Евроспар (SPAR)", url: "https://myspar.ru/catalog/shampanskoe-igristye-vina/vino-igristoe-asti-martini-7-5-0-75l/", price: 1679, condition: "ориентир" },
      { name: "Магнит", url: "https://magnit.ru/product/3004120025-vino_igristoe_martini_asti_beloe_sladkoe_0_75l_italiya_6", price: 1499, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_martini_asti.webp", "https://decanter.ru/", "Martini Asti DOCG, 0,75 л"]
    ]
  },
  {
    key: "d_mondoro_asti",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Mondoro Asti DOCG",
    style: "Белое сладкое игристое (Asti Spumante)",
    grape: "Москато Бьянко",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Бархатистые пузырьки",
    abv: "7,5%",
    abvNum: 7.5,
    sweetness: "Сладкое",
    price: 1699,
    max: 1999,
    tag: "Находка · Мягче Martini",
    profile: "Медовый ананас, спелый персик, груша, апельсиновый цвет и шелковистая мускатная сладость.",
    why: "Многие предпочитают Mondoro классическому Martini: у него чуть мягче пузырьки, богаче цветочный аромат и более деликатный финиш.",
    note: "Легко узнать по изумрудной рифлёной бутылке. Хороший подарок и «нарядная» бутылка к фруктам и десертам.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-igristoe-mondoro-asti-docg-beloe-sladkoe-7-5--17891", price: 1699, condition: "по акции" },
      { name: "Магнит", url: "https://magnit.ru/product/3004120041-vino_igristoe_mondoro_asti_beloe_sladkoe_0_75l_italiya_6", price: 1699, condition: "ориентир" },
      { name: "Евроспар (SPAR)", url: "https://myspar.ru/catalog/shampanskoe-igristye-vina/f/brand-is-mondoro/", price: 1799, condition: "каталог" }
    ],
    photos: [
      ["photos/d_mondoro_asti.webp", "https://decanter.ru/", "Mondoro Asti DOCG, 0,75 л"]
    ]
  },
  {
    key: "d_gancia_asti",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Gancia Asti DOCG",
    style: "Белое сладкое игристое (первый дом Asti)",
    grape: "Москато Бьянко",
    region: "Италия, Пьемонт (Канелли)",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Нежное игристое",
    abv: "7,5%",
    abvNum: 7.5,
    sweetness: "Сладкое",
    price: 1499,
    max: 1699,
    tag: "Находка · Изобретатель Asti",
    profile: "Экзотические фрукты, липовый мёд, шалфей, спелый виноград и живая освежающая кислинка.",
    why: "Карло Ганча изобрёл итальянское игристое Asti ещё в 1865 году — классический «виноградный» баланс без лишней резкости.",
    note: "В Перекрёстке бывает и в удобной мини-бутылке 0,2 л (~399 ₽) на один бокал для пробы.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/brands/gancia--9024", price: 1499, condition: "по акции" }
    ],
    photos: [
      ["photos/d_gancia_asti.webp", "https://decanter.ru/", "Gancia Asti DOCG, 0,75 л"]
    ]
  },
  {
    key: "d_cinzano_asti",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Cinzano Asti DOCG",
    style: "Белое сладкое игристое (7% крепости)",
    grape: "Москато Бьянко",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Лёгкое сладкое игристое",
    abv: "7%",
    abvNum: 7.0,
    sweetness: "Сладкое",
    price: 1399,
    max: 1499,
    tag: "Находка · Всего 7%",
    profile: "Белый персик, акация, зелёное яблоко, шалфей и очень мягкий медово-фруктовый вкус.",
    why: "Чуть ниже по градусу (7%), чем многие Asti, часто дешевле Martini по акциям в Магните и Перекрёстке.",
    note: "Идеально под свежую клубнику, мороженое, чизкейк и фруктовую тарелку.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/tags/vino-igristoe-asti", price: 1499, condition: "ориентир" },
      { name: "Евроспар (SPAR)", url: "https://myspar.ru/catalog/shampanskoe-igristye-vina/f/brand-is-cinzano/", price: 1499, condition: "каталог" }
    ],
    photos: [
      ["photos/d_cinzano_asti.webp", "https://vitrinavin.ru/", "Cinzano Asti Spumante DOCG, 0,75 л"]
    ]
  },
  {
    key: "d_chiarli",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Chiarli 1860 Lambrusco dell'Emilia Rosso",
    style: "Красное полусладкое жемчужное",
    grape: "Ламбруско (старейший дом Модены, с 1860 г.)",
    region: "Италия, Эмилия-Романья",
    color: "Красное",
    colors: ["Красное"],
    bubbles: "Игристое",
    bubblesLabel: "Тонкие жемчужные пузырьки",
    abv: "8%",
    abvNum: 8.0,
    sweetness: "Полусладкое",
    price: 650,
    max: 750,
    tag: "Находка · Цена/качество",
    profile: "Сочная чёрная вишня, фиалка, лесные ягоды и чистый, не приторный ягодный финиш.",
    why: "Настоящее Ламбруско от старейшей винодельни Эмилии-Романьи Cleto Chiarli (с 1860 года) по цене около 650 ₽ в Перекрёстке.",
    note: "Вкус более «винный» и натуральный, чем у безымянных бюджетных Ламбруско. Прекрасно сочетается с пиццей и прошутто.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-chiarli-lambrusco-dell-emilia-rosso-igristoe--4214129", price: 650, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_chiarli.webp", "https://decanter.ru/", "Chiarli 1860 Lambrusco dell'Emilia Rosso, 0,75 л"]
    ]
  },
  {
    key: "d_gazela",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Gazela Vinho Verde DOC (Белое / Розовое)",
    style: "Португальское «зелёное» молодое вино с лёгкой газацией",
    grape: "Лоурейру, Педерна, Тражадура (Sogrape)",
    region: "Португалия, Винью Верде",
    color: "Белое",
    colors: ["Белое", "Розовое"],
    bubbles: "Игристое",
    bubblesLabel: "Природное лёгкое покалывание",
    abv: "9%",
    abvNum: 9.0,
    sweetness: "Полусухое",
    price: 859,
    max: 950,
    tag: "Находка · Лёгкое 9%",
    profile: "Зелёное яблоко, лайм, тропические фрукты, хрустящая свежесть и едва уловимые игривые пузырьки на языке.",
    why: "Vinho Verde буквально значит «молодое вино»! Всего 9% алкоголя, живая свежесть и деликатное покалывание — хит для тех, кому Moscato кажется слишком сладким.",
    note: "В Перекрёстке есть и белое (~859 ₽), и клубнично-ягодное розовое Gazela Rosé (~659 ₽). Подавать ледяным (6–8 °C).",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-gazela-vinho-verde-doc-portugaliya-beloe-polu--3497163", price: 859, condition: "Белое" },
      { name: "Перекрёсток · Розовое", url: "https://www.perekrestok.ru/product/vino-gazela-vinho-verde-doc-rose-portugaliya-rozov--4060303", price: 659, condition: "Розовое" }
    ],
    photos: [
      ["photos/d_gazela_1.webp", "https://bestwine24.ru/", "Gazela Vinho Verde DOC Белое, 9%"],
      ["photos/d_gazela_2.webp", "https://decanter.ru/", "Gazela Vinho Verde DOC Розовое"]
    ]
  },
  {
    key: "d_casal_garcia",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Casal Garcia Vinho Verde DOC",
    style: "Португальское белое полусухое с мягкими пузырьками",
    grape: "Тражадура, Лоурейру, Аринту, Азал (Aveleda)",
    region: "Португалия, Винью Верде",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Нежное природное покалывание",
    abv: "9,5%",
    abvNum: 9.5,
    sweetness: "Полусухое",
    price: 1399,
    max: null,
    tag: "Находка · Икона свежести",
    profile: "Сочная белая груша, зелёное яблоко, лайм, цитрус и воздушная освежающая минеральность.",
    why: "Самое известное в мире «молодое зелёное вино» Португалии — для жаркого вечера, роллов, салатов и тех, кто любит свежесть вместо приторной сладости.",
    note: "В Ароматном Мире и Перекрёстке бывает по акциям около 950–1 150 ₽.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-casal-garcia-vinho-verde-beloe-polusukhoe-750--3675631", price: 1399, condition: "ориентир" },
      { name: "Ароматный Мир", url: "https://amwine.ru/catalog/vino/filter/sugar-is-semidry/producer-is-aveleda/", price: 1200, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_casal_garcia.webp", "https://www.totalwine.com/", "Casal Garcia Vinho Verde DOC, 0,75 л"]
    ]
  },
  {
    key: "d_garsa_azul",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Garça Azul Vinho Verde DOC",
    style: "Португальское белое полусухое с лёгкой газацией",
    grape: "Лоурейру, Тражадура, Аринту",
    region: "Португалия, Винью Верде",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Деликатное покалывание",
    abv: "10%",
    abvNum: 10.0,
    sweetness: "Полусухое",
    price: 749,
    max: 900,
    tag: "Находка · Выгодно в ВинЛабе",
    profile: "Свежий цитрус, зелёное яблоко, белые цветы и лёгкий освежающий перляж.",
    why: "Доступный португальский аналог Casal Garcia в сети ВинЛаб — почти вдвое дешевле, но с тем же живым летним характером.",
    note: "Берите максимально свежий год урожая на контрэтикетке — Vinho Verde создано, чтобы пить его молодым.",
    stores: [
      { name: "ВинЛаб", url: "https://www.winelab.ru/product/1026414", price: 749, condition: "по акции" }
    ],
    photos: [
      ["photos/d_garsa_azul.webp", "https://www.vivino.com/en/garca-azul-branco/w/11594124", "Garça Azul Branco Vinho Verde DOC, 0,75 л"]
    ]
  },
  {
    key: "d_kindzmarauli_bad",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Badagoni Киндзмараули",
    style: "Красное природно-полусладкое тихое (остановленное брожение)",
    grape: "Саперави (микрозона Киндзмараули)",
    region: "Грузия, Кахетия",
    color: "Красное",
    colors: ["Красное"],
    bubbles: "Тихое",
    bubblesLabel: "Полностью тихое",
    abv: "11,5–12%",
    abvNum: 12.0,
    sweetness: "Природно-полусладкое",
    price: 800,
    max: 1299,
    tag: "Находка · Природный сахар",
    profile: "Спелая черешня, ежевика, гранат, чёрная смородина и бархатистая натуральная сладость без жёсткой горечи.",
    why: "Настоящее Киндзмараули делают по тому же принципу, что и сусло: брожение останавливают холодом, сохраняя природный виноградный сахар!",
    note: "В Красном&Белом заметно дешевле (~800 ₽), чем в супермаркетах (~1 299 ₽). Идеально для тех, кто хочет красное, сладковатое и строго без пузырьков.",
    stores: [
      { name: "Красное&Белое", url: "https://krasnoeibeloe.ru/catalog/vino/vino_kindzmarauli_badagoni_krasnoe_polusladkoe_1/", price: 800, condition: "ориентир" },
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-badagoni-kindzmarauli-krasnoe-polusladkoe-12--3404335", price: 1299, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_kindzmarauli_bad.webp", "https://decanter.ru/", "Badagoni Киндзмараули красное полусладкое, 0,75 л"]
    ]
  },
  {
    key: "d_kindzmarauli_dug",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Dugladze Киндзмараули",
    style: "Красное природно-полусладкое тихое (10,5%)",
    grape: "Саперави",
    region: "Грузия, Кахетия",
    color: "Красное",
    colors: ["Красное"],
    bubbles: "Тихое",
    bubblesLabel: "Полностью тихое",
    abv: "10,5%",
    abvNum: 10.5,
    sweetness: "Природно-полусладкое",
    price: 720,
    max: 820,
    tag: "Находка · Мягкое 10,5%",
    profile: "Спелая тёмная вишня, ежевичный джем, слива и мягкое сочное послевкусие.",
    why: "Одна из самых лёгких по градусу версий Киндзмараули (10,5%) по честной цене в Перекрёстке — мягкое, ягодное и без резких танинов.",
    note: "Слегка охладите до 12–14 °C перед подачей — так ягодная свежесть раскроется лучше и не будет ощущаться лишней сладости.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-dugladze-kindzmarauli-krasnoe-polusladkoe-10--3413712", price: 720, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_kindzmarauli_dug.webp", "https://decanter.ru/", "Dugladze Киндзмараули 10,5%, 0,75 л"]
    ]
  },
  {
    key: "d_tvishi",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Iberiuli / Georgian Love Твиши",
    style: "Белое природно-полусладкое тихое (остановленное брожение)",
    grape: "Цоликоури (микрозона Твиши)",
    region: "Грузия, Лечхуми",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Тихое",
    bubblesLabel: "Полностью тихое",
    abv: "10,5–11,5%",
    abvNum: 11.0,
    sweetness: "Природно-полусладкое",
    price: 1100,
    max: 1400,
    tag: "Находка · Белое природное",
    profile: "Спелая медовая груша, жёлтая айва, дыня, белые полевые цветы и нежнейшая цитрусовая свежесть.",
    why: "Белый «родственник» Киндзмараули: природно-полусладкое вино из горного сорта Цоликоури, где дрожжи останавливают холодом ради живого сладкого сока.",
    note: "Отличный выбор для тех, кто хочет тихое, не приторное и благородное сладковатое белое вино вместо игристых.",
    stores: [
      { name: "Ароматный Мир", url: "https://amwine.ru/catalog/vino/tvishi_premium_wine/", price: 1100, condition: "ориентир" },
      { name: "ВинЛаб", url: "https://www.winelab.ru/product/1024368", price: 1150, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_tvishi.webp", "https://amwine.ru/catalog/vino/tvishi_premium_wine/", "Твиши белое природно-полусладкое, 0,75 л"]
    ]
  },
  {
    key: "d_riesling_kab",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Мозельский Рислинг Kabinett (Einzig & Artig / Eifel-Pfeiffer)",
    style: "Немецкое белое полусладкое тихое (8–8,5%)",
    grape: "Рислинг (Мозель, категория Kabinett)",
    region: "Германия, Мозель",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Тихое",
    bubblesLabel: "Полностью тихое",
    abv: "8%",
    abvNum: 8.0,
    sweetness: "Полусладкое",
    price: 999,
    max: 1400,
    tag: "Находка · 8% тихое в РФ",
    profile: "Зелёное яблоко, белый персик, лайм, сладкий нектарин и звенящая мозельская кислинка.",
    why: "Доступный в российских сетях аналог культового Dr. Loosen Kabinett: всего 8% алкоголя, полностью тихое, сочное и кристально свежее.",
    note: "Ищите на этикетке слово «Kabinett» и крепость 8–9% (не путать с сухим Trocken 12%). По акциям в Перекрёстке бывает около 999 ₽.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-einzig-and-artig-riesling-kabinett-beloe-polu--4328702", price: 999, condition: "по акции" }
    ],
    photos: [
      ["photos/d_riesling_kab.webp", "https://decanter.ru/", "Мозельский Рислинг Kabinett, 0,75 л"]
    ]
  },

  // ===== РАСШИРЕНИЕ: ЕВРОСПАР (SPAR), ПЯТЁРОЧКА, МАГНИТ, К&Б, БРИСТОЛЬ, ЛЕНТА, ВИНЛАБ, АМ =====
  {
    key: "d_castello_poggio",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Castello del Poggio Moscato d'Asti DOCG",
    style: "Белое сладкое жемчужное (5% Frizzante DOCG)",
    grape: "Москато Бьянко (историческое поместье с 1699 г.)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Нежные жемчужные пузырьки",
    abv: "5%",
    abvNum: 5.0,
    sweetness: "Сладкое",
    price: 1299,
    max: 1599,
    tag: "Евроспар · Сусло 5%",
    profile: "Спелый белый персик, сочная груша, цветы апельсина, капля мёда и кристальная свежесть виноградного сока.",
    why: "Настоящее 5%-ное пьемонтское Moscato d'Asti DOCG прямо на полке Евроспара и Ленты — один из самых точных и мягких аналогов живого сусла в РФ.",
    note: "Ищите фирменную бутылку с бирюзовой капсулой и гербом 1699 года. Подавать строго охлаждённым до 6–8 °C; открытую бутылку лучше выпить за 1–2 дня.",
    stores: [
      { name: "Евроспар (SPAR)", url: "https://myspar.ru/catalog/shampanskoe-igristye-vina/vino-igristoe-kastello-del-podzhio-moskato-d-asti-beloe-sladkoe-5-0-75l/", price: 1599, condition: "онлайн-каталог" },
      { name: "Лента", url: "https://lenta.com/product/vino-igristoe-zhemch-bel-sl-italiya-075l-551812/", price: 1299, condition: "по карте" }
    ],
    photos: [
      ["photos/d_castello_poggio.webp", "https://www.vivino.com/", "Castello del Poggio Moscato d'Asti DOCG, 5%, 0,75 л"]
    ]
  },
  {
    key: "d_patrizi_moscato",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Patrizi Moscato d'Asti DOCG",
    style: "Белое сладкое жемчужное (5% Frizzante DOCG)",
    grape: "Москато Бьянко",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Деликатное жемчужное Frizzante",
    abv: "5%",
    abvNum: 5.0,
    sweetness: "Сладкое",
    price: 999,
    max: 1199,
    tag: "5% DOCG до 1 000 ₽",
    profile: "Сочный жёлтый персик, белые садовые цветы, медовая дыня и освежающее виноградное послевкусие без спиртуозности.",
    why: "Редчайшая удача: честное пьемонтское Moscato d'Asti DOCG крепостью всего 5% и рейтингом ~4.1 на Vivino — по цене около 999 ₽ в Ароматном Мире!",
    note: "По соотношению цены и «сочности» один из сильнейших вариантов в категории 5%-ных вин. Обязательно охладите 3–4 часа перед подачей.",
    stores: [
      { name: "Ароматный Мир", url: "https://amwine.ru/catalog/igristoe_vino_i_shampanskoe/igristoe_vino/patrizi_moscato_d_asti/", price: 999, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_patrizi_moscato.webp", "https://www.vivino.com/", "Patrizi Moscato d'Asti DOCG, 5%, 0,75 л"]
    ]
  },
  {
    key: "d_bosio_leda",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Bosio Truffle Hunter Leda Moscato d'Asti DOCG",
    style: "Белое сладкое жемчужное (5% Frizzante DOCG)",
    grape: "Москато Бьянко (Luca Bosio Vineyards)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Шёлковое жемчужное Frizzante",
    abv: "5%",
    abvNum: 5.0,
    sweetness: "Сладкое",
    price: 1099,
    max: 1350,
    tag: "Хит с собачкой · 5%",
    profile: "Белый персик, груша, абрикос, листья шалфея и сливочно-медовая сладость, уравновешенная живой свежестью.",
    why: "Культовая бутылка с собачкой-охотницей за трюфелями Ледой: 5% алкоголя, кремовые пузырьки и честный пьемонтский характер без наценки за громкий бренд.",
    note: "Линейка семейной винодельни Luca Bosio в Пьемонте. Отличный подарок и идеальная пара к фруктовым тартам, чизкейку и мягкому бри.",
    stores: [
      { name: "Ароматный Мир", url: "https://amwine.ru/catalog/vino/truffle_hunter_leda_moscato_d_asti/", price: 1099, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_bosio_leda.webp", "https://www.vivino.com/", "Bosio Truffle Hunter Leda Moscato d'Asti DOCG, 5%, 0,75 л"]
    ]
  },
  {
    key: "d_lamarenca_moscato",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "La Marenca Moscato Spumante",
    style: "Белое сладкое игристое (6,5% Москато)",
    grape: "Москато Бьянко (Cantina Vallebelbo)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Мягкое сладкое Spumante",
    abv: "6,5%",
    abvNum: 6.5,
    sweetness: "Сладкое",
    price: 999,
    max: 1150,
    tag: "Евроспар · Всего 6,5%",
    profile: "Спелый абрикос, белый персик, апельсиновый цвет и шелковистая природная виноградная сладость.",
    why: "Лёгкое 6,5%-ное мускатное игристое от старого пьемонтского кооператива Vallebelbo — мягче обычного 7,5% Asti и заметно дешевле в Евроспаре.",
    note: "Отличный повседневный вариант в SPAR, когда хочется вкуса персикового сока с пузырьками, но не хочется переплачивать 1 600+ ₽.",
    stores: [
      { name: "Евроспар (SPAR)", url: "https://myspar.ru/catalog/shampanskoe-igristye-vina/vino-igristoe-la-marenka-moskato-spumante-bel-sl-6-5-0-75l/", price: 999, condition: "онлайн-каталог" }
    ],
    photos: [
      ["photos/d_lamarenca_moscato.webp", "https://www.vivino.com/", "La Marenca Moscato (Cantina Vallebelbo), 0,75 л"]
    ]
  },
  {
    key: "d_pizzolato_moscato",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Pizzolato Moscato Spumante Dolce Organic",
    style: "Органическое белое сладкое игристое (6,5%)",
    grape: "Москато 100% (органические виноградники)",
    region: "Италия, Венето (Тревизо)",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Воздушные сладкие пузырьки",
    abv: "6,5%",
    abvNum: 6.5,
    sweetness: "Сладкое",
    price: 1190,
    max: 1450,
    tag: "Евроспар · Органик 6,5%",
    profile: "Ароматный спелый персик, цветы апельсина, жёлтое яблоко, медовый абрикос и чистый цветочный шлейф.",
    why: "Сертифицированное органическое и веганское сладкое Москато 6,5% в очень красивой чёрной цветочной бутылке — продаётся в Евроспаре.",
    note: "Винодельня La Cantina Pizzolato работает по органик-стандартам с 1991 года. Выглядит нарядно на праздничном столе и пьётся максимально мягко.",
    stores: [
      { name: "Евроспар (SPAR)", url: "https://myspar.ru/catalog/vino/vino-igristoe-pitstsolato-moskato-beloe-sladkoe-6-5-0-75l/", price: 1190, condition: "онлайн-каталог" }
    ],
    photos: [
      ["photos/d_pizzolato_moscato.webp", "https://www.vivino.com/", "Pizzolato Moscato Spumante Dolce Organic, 6,5%, 0,75 л"]
    ]
  },
  {
    key: "d_giacobazzi_8",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Giacobazzi 8 Aromatico Moscato Dolce",
    style: "Белое сладкое игристое (6,5% Москато)",
    grape: "Москато (Giacobazzi Vini, Модена)",
    region: "Италия, Эмилия-Романья",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Нежные ароматные пузырьки",
    abv: "6,5%",
    abvNum: 6.5,
    sweetness: "Сладкое",
    price: 799,
    max: 1050,
    tag: "Магнит · Всего 6,5%",
    profile: "Свежий столовый виноград, спелый абрикос, персик, цветы апельсина и чистая медовая сладость.",
    why: "Сладкий 6,5%-ный мускат в Магните по дружелюбной цене (часто от 600–800 ₽ по акциям) — на полтора градуса легче классического Asti и очень сочный.",
    note: "Цифра «8» на чёрно-золотой этикетке — номер линейки Giacobazzi, а реальная крепость в бутылке — мягкие 6,5%. В составе только виноград Москато без ароматизаторов.",
    stores: [
      { name: "Магнит", url: "https://magnit.ru/product/1000279825?shopCode=508761&shopType=1", price: 799, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_giacobazzi_8.webp", "https://www.vivino.com/", "Giacobazzi 8 Aromatico Moscato Spumante Dolce, 6,5%, 0,75 л"]
    ]
  },
  {
    key: "d_scanavino_moscato",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Scanavino Moscato Spumante Dolce",
    style: "Белое сладкое игристое (6,5% Москато)",
    grape: "Москато Бьянко (Cantine Scanavino)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Мягкое Spumante",
    abv: "6,5%",
    abvNum: 6.5,
    sweetness: "Сладкое",
    price: 950,
    max: 1200,
    tag: "ВинЛаб · 6,5% Москато",
    profile: "Сочный белый персик, луговые цветы, мёд, лёгкая цитрусовая свежесть и деликатный сладкий финиш.",
    why: "Удачная пьемонтская альтернатива дорогим Asti в ВинЛабе: крепость всего 6,5%, 100% Москато Бьянко и цена около 950 ₽ по акции.",
    note: "У Scanavino в ВинЛабе бывает и белое, и розовое Moscato 6,5% — проверяйте цвет стекла и надпись на этикетке.",
    stores: [
      { name: "ВинЛаб", url: "https://www.winelab.ru/product/1016375", price: 950, condition: "по акции" }
    ],
    photos: [
      ["photos/d_scanavino_moscato.webp", "https://www.vivino.com/", "Scanavino Moscato Spumante Dolce, 6,5%, 0,75 л"]
    ]
  },
  {
    key: "d_grande_alberone",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Grande Alberone Moscato Spumante Dolce",
    style: "Белое сладкое игристое (6,5% Москато)",
    grape: "Москато (Provinko Italia)",
    region: "Италия",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Обильные нежные пузырьки",
    abv: "6,5%",
    abvNum: 6.5,
    sweetness: "Сладкое",
    price: 1399,
    max: 1699,
    tag: "Лента · 6,5% Москато",
    profile: "Яркий спелый мускат, персик, мандариновые дольки, жёлтая груша и бархатистая не приторная сладость.",
    why: "Нарядная рельефная бутылка с очень чистым фруктовым профилем и крепостью 6,5% — регулярно встречается в гипермаркетах Лента.",
    note: "Не путайте с красным сухим Grande Alberone Rosso в похожей бутылке — для «виноградного сока» берите именно золотистую этикетку Moscato Spumante Dolce.",
    stores: [
      { name: "Лента", url: "https://lenta.com/product/vino-igristoe-moscato-dolce-beloe-sladkoe-italiya-075l-728106/", price: 1399, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_grande_alberone.webp", "https://www.vivino.com/", "Grande Alberone Moscato Spumante Dolce, 6,5%, 0,75 л"]
    ]
  },
  {
    key: "d_acquesi_brachetto",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Acquesi Brachetto Piemonte DOC",
    style: "Красное сладкое игристое (6,5% Бракетто!)",
    grape: "Бракетто 100% (Cuvage / Acquesi)",
    region: "Италия, Пьемонт",
    color: "Красное",
    colors: ["Красное"],
    bubbles: "Игристое",
    bubblesLabel: "Рубиновые сладкие пузырьки",
    abv: "6,5%",
    abvNum: 6.5,
    sweetness: "Сладкое",
    price: 879,
    max: 990,
    tag: "Красное сусло 6,5% в РФ",
    profile: "Свежая лесная земляника, спелая клубника, малина, лепестки алой розы и нежная рубиновая ягодная пена.",
    why: "Главный доступный в России аналог легендарного 5,5%-ного Brachetto d'Acqui: всего 6,5% алкоголя, пьётся как холодный землянично-розовый морс и стоит до 900 ₽!",
    note: "Очень красивая тёмная бутылка с золотыми цветами. Одно из редчайших вин, которое фантастически сочетается с тёмным шоколадом и ягодными десертами.",
    stores: [
      { name: "Бристоль", url: "https://bristol.ru/collections/igristoe-pemont", price: 890, condition: "ориентир" },
      { name: "WineStyle", url: "https://winestyle.ru/products/Acquesi-Brachetto-Piemonte-DOC.html", price: 879, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_acquesi_brachetto.webp", "https://www.vivino.com/", "Acquesi Brachetto Piemonte DOC, 6,5%, 0,75 л"]
    ]
  },
  {
    key: "d_valli_asti",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Valli Asti DOCG (Tosti)",
    style: "Белое сладкое игристое (7% DOCG)",
    grape: "Москато Бьянко (розлив Giovanni Bosca Tosti)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Праздничное Spumante",
    abv: "7%",
    abvNum: 7.0,
    sweetness: "Сладкое",
    price: 700,
    max: 999,
    tag: "Пятёрочка · Asti 7%",
    profile: "Спелый персик, абрикос, белые цветы и мягкая медово-фруктовая сладость без спиртовой резкости.",
    why: "Скрытый хит Пятёрочки: настоящее пьемонтское Asti DOCG 7% в фирменной «вдавленной» бутылке от знаменитого дома Tosti, но почти вдвое дешевле Martini!",
    note: "По жёлтым ценникам в Пятёрочке часто опускается до 500–700 ₽. В составе — 100% белый мускат без ароматизаторов.",
    stores: [
      { name: "Пятёрочка", url: "https://alkogolikam.ru/cheboksary/p/5ka-3424514-vino-igristoe-valli-asti-beloe-sladkoe-7-750ml/", price: 700, condition: "от 500 ₽ по акции" }
    ],
    photos: [
      ["photos/d_valli_asti.webp", "https://www.vivino.com/", "Valli Asti DOCG (Tosti 1820), 7%, 0,75 л"]
    ]
  },
  {
    key: "d_canti_asti",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Canti Asti DOCG",
    style: "Белое сладкое игристое (7% DOCG)",
    grape: "Москато Бьянко (Fratelli Martini)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Игристое Spumante",
    abv: "7%",
    abvNum: 7.0,
    sweetness: "Сладкое",
    price: 1099,
    max: 1399,
    tag: "Есть в 3 сетях · 7%",
    profile: "Сладкий жёлтый персик, цветущая акация, липовый мёд и спелое зелёное яблоко с освежающей кислинкой.",
    why: "Стабильное и мягкое 7%-ное Asti DOCG от крупного дома Fratelli Martini — часто стоит около 1 099 ₽ в Перекрёстке и Магните (и 999 ₽ за Canti Cuvée Dolce 7,5% в Евроспаре).",
    note: "В Евроспаре под брендом Canti регулярно встречается родственная сладкая бутылка Canti Cuvée Dolce (7,5%) в ещё более демократичном бюджете.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-igristoe-canti-asti-docg-beloe-sladkoe-7-750m--2065536", price: 1099, condition: "ориентир" },
      { name: "Магнит", url: "https://magnit.ru/product/1000110523-vino_igristoe_kanti_asti_muskat_bel_sl0_75l_pod_up_italiya_6", price: 1099, condition: "ориентир" },
      { name: "Евроспар (SPAR)", url: "https://myspar.ru/catalog/shampanskoe-igristye-vina/vino-igristoe-kyuve-dolche-0-75-l-7-5-italiya-kanti-beloe-sladkoe/", price: 999, condition: "Cuvée Dolce 7,5%" }
    ],
    photos: [
      ["photos/d_canti_asti.webp", "https://www.vivino.com/", "Canti Asti DOCG, 7%, 0,75 л"]
    ]
  },
  {
    key: "d_tosti_asti",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Tosti Asti DOCG",
    style: "Белое сладкое игристое (7% DOCG)",
    grape: "Москато Бьянко (Giovanni Bosca Tosti 1820)",
    region: "Италия, Пьемонт (Канелли)",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Кремовое Spumante",
    abv: "7%",
    abvNum: 7.0,
    sweetness: "Сладкое",
    price: 1299,
    max: 1549,
    tag: "Магнит · Знаковая бутылка",
    profile: "Спелая дыня, белый персик, лимонные цукаты, белые цветы и яркая освежающая мускатная сладость.",
    why: "Один из самых любимых итальянских домов Asti с 1820 года: всего 7% алкоголя, узнаваемая бутылка с «пупком»-вмятиной и очень стабильный вкус.",
    note: "В Магните часто выгоднее, чем в Перекрёстке. Хорошая альтернатива Martini Asti с чуть более мягким градусом (7% против 7,5%).",
    stores: [
      { name: "Магнит", url: "https://magnit.ru/product/8000096808-vino_igristoe_tosti_asti_docg_beloe_sladkoe_0_75l_italiya", price: 1299, condition: "ориентир" },
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-igristoe-tosti-asti-docg-beloe-sladkoe-750ml--3301436", price: 1549, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_tosti_asti.webp", "https://www.vivino.com/", "Tosti Asti DOCG, 7%, 0,75 л"]
    ]
  },
  {
    key: "d_santorsola_asti",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Sant'Orsola Asti DOCG (Белое / Розовое)",
    style: "Белое и розовое сладкое игристое (7%)",
    grape: "Москато Бьянко / бленд с Бракетто (Fratelli Martini)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое", "Розовое"],
    bubbles: "Игристое",
    bubblesLabel: "Лёгкое сладкое Spumante",
    abv: "7%",
    abvNum: 7.0,
    sweetness: "Сладкое",
    price: 799,
    max: 950,
    tag: "К&Б · Белое и розовое 7%",
    profile: "Спелый нектарин, персик, мёд и цитрус в белой версии; клубнично-земляничные ноты от сорта Бракетто в розовой.",
    why: "Один из самых выгодных способов взять 7%-ное итальянское Asti в Красном&Белом — причём рядом часто стоит и розовая сладкая версия с Бракетто!",
    note: "Отличный рейтинг (~3.8 на Vivino) для своей цены. Подавайте хорошо охлаждённым к фруктам, мороженому или чизкейку.",
    stores: [
      { name: "Красное&Белое", url: "https://krasnoeibeloe.ru/catalog/vino_igristoe_shampanskoe/vino_igristoe/vino_igristoe_sant_orsola_asti_docg_bel_sl/", price: 799, condition: "Белое 7%" },
      { name: "Красное&Белое · Розовое", url: "https://krasnoeibeloe.ru/catalog/vino_igristoe_shampanskoe/vino_igristoe/vino_igristoe_sant_orsola_asti_roze_rozovoe_sladkoe/", price: 799, condition: "Розовое 7%" }
    ],
    photos: [
      ["photos/d_santorsola_asti.webp", "https://www.vivino.com/", "Casa Sant'Orsola Asti DOCG, 7%, 0,75 л"]
    ]
  },
  {
    key: "d_platino_pink",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Platino Pink Moscato",
    style: "Розовое сладкое игристое (7% Мускат)",
    grape: "Мускат и Темпранильо (J. García Carrión)",
    region: "Испания",
    color: "Розовое",
    colors: ["Розовое"],
    bubbles: "Игристое",
    bubblesLabel: "Лёгкие ягодные пузырьки",
    abv: "7%",
    abvNum: 7.0,
    sweetness: "Сладкое",
    price: 620,
    max: 750,
    tag: "Розовое 7% · Как сок",
    profile: "Спелая клубника, малина, лепестки роз, сладкие цитрусы и яркая конфетно-ягодная свежесть без терпкости.",
    why: "Настоящее натуральное розовое вино (не ароматизированный винный напиток!) из Муската и Темпранильо крепостью всего 7% и ценой около 620 ₽!",
    note: "В составе только виноград и диоксид серы. Испанская альтернатива итальянским мускатам — очень популярна у тех, кто любит сладкий ягодный вкус.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-igristoe-platino-pink-moscato-rozovoe-sladkoe--3462848", price: 620, condition: "ориентир" },
      { name: "Ароматный Мир", url: "https://amwine.ru/catalog/igristoe_vino_i_shampanskoe/igristoe_vino/igristoe_vino_platino_pink_moskato_rozovoe_sladkoe/", price: 650, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_platino_pink.webp", "https://bestwine24.ru/", "Platino Pink Moscato, 7%, 0,75 л"]
    ]
  },
  {
    key: "d_lamarenca_asti",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "La Marenca Asti DOCG",
    style: "Белое сладкое игристое (7,5% DOCG)",
    grape: "Москато Бьянко (Cantina Vallebelbo)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Пышное Spumante",
    abv: "7,5%",
    abvNum: 7.5,
    sweetness: "Сладкое",
    price: 1199,
    max: 1350,
    tag: "Евроспар · Asti DOCG",
    profile: "Спелая груша, сладкое жёлтое яблоко, персик, апельсиновый цвет и тонкие медовые оттенки.",
    why: "Полноценное пьемонтское Asti DOCG от кооператива Vallebelbo на полке Евроспара — с более выраженной праздничной газацией, чем у La Marenca Moscato 6,5%.",
    note: "Хороший выбор, если хочется классического «шампанского» перляжа при низкой крепости 7,5% и понятной цене около 1 199 ₽.",
    stores: [
      { name: "Евроспар (SPAR)", url: "https://myspar.ru/catalog/shampanskoe-igristye-vina/vino-igristoe-la-marenka-asti-beloe-sladkoe-7-5-0-75l/", price: 1199, condition: "онлайн-каталог" }
    ],
    photos: [
      ["photos/d_lamarenca_asti.webp", "https://www.vivino.com/", "La Marenca Asti DOCG (Vallebelbo), 7,5%, 0,75 л"]
    ]
  },
  {
    key: "d_bruni_asti",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Bruni Adorazione Asti DOCG",
    style: "Белое сладкое игристое (7,5% DOCG)",
    grape: "Москато Бьянко",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Мягкое Spumante",
    abv: "7,5%",
    abvNum: 7.5,
    sweetness: "Сладкое",
    price: 1399,
    max: 1499,
    tag: "Есть в 3 сетях · 7,5%",
    profile: "Спелый белый персик, сладкий виноград, цветки акации и чистый освежающий фруктовый финиш.",
    why: "Стильное, мягкое пьемонтское Asti DOCG, которое удобно найти сразу в трёх крупных сетях — Перекрёстке, Магните и ВинЛабе.",
    note: "В Перекрёстке и ВинЛабе часто участвует в акциях по карте. Отличная альтернатива Martini, если хочется попробовать новый бренд.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/igristoe-vino-bruni-asti-docg-beloe-sladkoe-7-5-75--4345083", price: 1399, condition: "по акции" },
      { name: "Магнит", url: "https://magnit.ru/product/1000480657-vino_igristoe_bruni_asti_beloe_sladkoe_0_75l", price: 1499, condition: "ориентир" },
      { name: "ВинЛаб", url: "https://www.winelab.ru/brands/bruni", price: 1400, condition: "по акции" }
    ],
    photos: [
      ["photos/d_bruni_asti.webp", "https://www.vivino.com/", "Bruni Adorazione Asti DOCG, 7,5%, 0,75 л"]
    ]
  },
  {
    key: "d_riunite_doro",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Riunite d'Oro Bianco",
    style: "Белое полусладкое жемчужное (8% Frizzante)",
    grape: "Треббьяно, Гарганега, Мускат (Cantine Riunite)",
    region: "Италия, Эмилия-Романья",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Лёгкое жемчужное Frizzante",
    abv: "8%",
    abvNum: 8.0,
    sweetness: "Полусладкое",
    price: 950,
    max: 1150,
    tag: "Белый брат Riunite",
    profile: "Сладкое жёлтое яблоко, спелая груша, дыня, белые цветы и нежная фруктовая сладость без приторности.",
    why: "Белый «родственник» культового красного Riunite Lambrusco: те же мягкие 8% и деликатные пузырьки, но с лёгким грушево-дынным профилем вместо ягод.",
    note: "Удобная винтовая крышка — не нужен штопор, легко закрыть обратно и убрать в холодильник. Встречается в Перекрёстке и иногда по акциям в Пятёрочке.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-igristoe-riunite-d-oro-beloe-polusladkoe-8-75--3604201", price: 950, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_riunite_doro.webp", "https://decanter.ru/", "Riunite d'Oro Bianco 8%, 0,75 л"]
    ]
  },
  {
    key: "d_marchesini_lambrusco",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Marchesini Lambrusco dell'Emilia",
    style: "Красное, белое и розовое полусладкое игристое (8%)",
    grape: "Ламбруско (Эмилия-Романья)",
    region: "Италия, Эмилия-Романья",
    color: "Красное",
    colors: ["Красное", "Белое", "Розовое"],
    bubbles: "Игристое",
    bubblesLabel: "Мягкие ягодные пузырьки",
    abv: "8%",
    abvNum: 8.0,
    sweetness: "Полусладкое",
    price: 550,
    max: 750,
    tag: "ВинЛаб · До 600 ₽",
    profile: "Спелая вишня, малина и лесные ягоды в красном; груша и свежее яблоко в белом; клубничный оттенок в розовом.",
    why: "Одно из самых бюджетных и при этом аккуратных итальянских Ламбруско 8% в ВинЛабе — можно выбрать любой из трёх цветов.",
    note: "По акциям в ВинЛабе нередко опускается до 450–550 ₽. Обязательно подавать хорошо охлаждённым (6–8 °C).",
    stores: [
      { name: "ВинЛаб", url: "https://www.winelab.ru/product/1000509", price: 550, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_marchesini_lambrusco.webp", "https://www.vivino.com/", "Marchesini Lambrusco dell'Emilia Rosso, 8%, 0,75 л"]
    ]
  },
  {
    key: "d_tall_horse_moscato",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Tall Horse Moscato",
    style: "Белое полусладкое тихое (8% Мускат)",
    grape: "Мускат (Tall Horse Wines)",
    region: "ЮАР, Западный Кейп",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Тихое",
    bubblesLabel: "Тихое (едва заметная свежесть)",
    abv: "8%",
    abvNum: 8.0,
    sweetness: "Полусладкое",
    price: 800,
    max: 950,
    tag: "Евроспар · Тихое 8%",
    profile: "Тропические фрукты, спелый персик, абрикос, цветы апельсина и мягкая медовая сладость без капли спиртовой резкости.",
    why: "Настоящая находка для тех, кто хочет 8% и вкус персикового сока, но НЕ любит пузырьки! Редкий тихий слабоалкогольный мускат на полке Евроспара.",
    note: "Узнаётся с первого взгляда по стильному жирафу с бирюзовыми точками на чёрной этикетке. Шикарно идёт к острым азиатским блюдам, роллам и фруктам.",
    stores: [
      { name: "Евроспар (SPAR)", url: "https://myspar.ru/catalog/vino/vino-toll-khors-moskato-beloe-polusladkoe-8-0-75l/", price: 800, condition: "онлайн-каталог" }
    ],
    photos: [
      ["photos/d_tall_horse_moscato.webp", "https://www.vivino.com/", "Tall Horse Moscato, ЮАР, 8%, 0,75 л"]
    ]
  },
  {
    key: "d_ognigiorno",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "OgniGiorno Lambrusco dell'Emilia Rosso",
    style: "Красное полусладкое жемчужное (8,5% от Zonin)",
    grape: "Ламбруско (Famiglia Zonin)",
    region: "Италия, Эмилия-Романья",
    color: "Красное",
    colors: ["Красное"],
    bubbles: "Игристое",
    bubblesLabel: "Мягкое рубиновое Frizzante",
    abv: "8,5%",
    abvNum: 8.5,
    sweetness: "Полусладкое",
    price: 450,
    max: 599,
    tag: "Евроспар · До 500 ₽",
    profile: "Спелая малина, красная вишня, лесные ягоды и лёгкая освежающая кислинка, которая убирает приторность.",
    why: "Невероятный ценник ~450 ₽ в Евроспаре за честное итальянское Ламбруско 8,5% от знаменитого винного дома Famiglia Zonin!",
    note: "Удобная винтовая крышка (не нужен штопор). Идеальное бюджетное ягодное вино под пиццу, бургеры, сырную тарелку или дружеские посиделки.",
    stores: [
      { name: "Евроспар (SPAR)", url: "https://myspar.ru/catalog/shampanskoe-igristye-vina/vino-igristoe-onidzhorno-lambrusko-del-emiliya-krasnoe-polusladkoe-8-5-0-75l/", price: 450, condition: "онлайн-каталог" }
    ],
    photos: [
      ["photos/d_ognigiorno.webp", "https://www.vivino.com/", "OgniGiorno Lambrusco dell'Emilia Amabile (Zonin), 8,5%, 0,75 л"]
    ]
  },
  {
    key: "d_peter_mertes",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Peter Mertes Liebfraumilch («Молоко любимой женщины»)",
    style: "Немецкое белое полусладкое тихое (9,5%)",
    grape: "Мюллер-Тургау, Рислинг, Сильванер",
    region: "Германия, Рейнхессен",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Тихое",
    bubblesLabel: "Полностью тихое",
    abv: "9,5%",
    abvNum: 9.5,
    sweetness: "Полусладкое",
    price: 699,
    max: 989,
    tag: "Пятёрочка · Тихое 9,5%",
    profile: "Спелая жёлтая груша, персик, белое яблоко и мягкая фруктовая сладость без резкой кислятины и без газа.",
    why: "Классическое лёгкое тихое белое вино (9,5%), которое легко найти в Пятёрочке и Перекрёстке — пьётся очень мягко и дружелюбно.",
    note: "По акциям в Пятёрочке опускается до 540–699 ₽ (в Перекрёстке обычно дороже — ~989 ₽). Подавать охлаждённым до 8–10 °C.",
    stores: [
      { name: "Пятёрочка", url: "https://alkogolikam.ru/kamensk-uralskij/p/5ka-2155855-vino-peter-mertes-liebfraumilch-beloe-polusladkoe-9-5-750ml/", price: 699, condition: "от 540 ₽ по акции" },
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-peter-mertes-liebfraumilch-beloe-polusladkoe--2155855", price: 989, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_peter_mertes.webp", "https://www.vivino.com/", "Peter Mertes Liebfraumilch, Германия, 9,5%, 0,75 л"]
    ]
  },
  {
    key: "d_mare_alta",
    featured: false,
    isMandatory: false,
    isBenchmark: false,
    title: "Maré Alta Vinho Verde DOC",
    style: "Португальское «зелёное» молодое вино с лёгкой газацией",
    grape: "Лоурейру, Тражадура, Аринту (Casa da Fonte Pequena)",
    region: "Португалия, Винью Верде",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Лёгкое природное покалывание",
    abv: "10%",
    abvNum: 10.0,
    sweetness: "Полусухое",
    price: 750,
    max: null,
    tag: "К&Б · Летний хит",
    profile: "Зелёное яблоко, лайм, спелая груша, морская свежесть и живое игривое покалывание на языке.",
    why: "Народный хит Красного&Белого с рейтингом выше 4.0 на Vivino: молодое, хрустящее и идеально освежающее, если хочется свежести вместо приторной сладости.",
    note: "Пейте максимально свежий год урожая и строго холодным (6–8 °C). После открытия быстро выдыхается — лучше не оставлять надолго.",
    stores: [
      { name: "Красное&Белое", url: "https://krasnoeibeloe.ru/catalog/vino/vino-mare-alta/", price: 750, condition: "ориентир" }
    ],
    photos: [
      ["photos/d_mare_alta.webp", "https://www.vivino.com/", "Maré Alta Vinho Verde DOC, 10%, 0,75 л"]
    ]
  },

  // ===== МИРОВЫЕ ЭТАЛОНЫ СТИЛЯ =====
  {
    key: "d_vietti",
    featured: false,
    isMandatory: true,
    isBenchmark: true,
    title: "Vietti Moscato d'Asti DOCG",
    style: "Мировой эталон белого жемчужного сусла (5–5,5%)",
    grape: "Мускат белый (Cascinetta Vietti)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Нежные жемчужные пузырьки",
    abv: "5–5,5%",
    abvNum: 5.2,
    sweetness: "Сладкое",
    price: null,
    max: null,
    tag: "Мировой эталон",
    profile: "Сочный белый персик, лепестки розы, имбирь, свежий шалфей и воздушная кремовая сладость.",
    why: "Один из главных мировых ориентиров Moscato d'Asti: образец того, насколько благородным, лёгким и ароматным может быть 5%-ное вино.",
    note: "Мировой эталон стиля (встречается в винных бутиках и зарубежных картах). В российских супермаркетах ближайшие по профилю — Arione и Prunotto Moscato d'Asti.",
    stores: [],
    photos: [
      ["photos/d_vietti.webp", "https://www.totalwine.com/", "Vietti Moscato d'Asti DOCG, 0,75 л"]
    ]
  },
  {
    key: "d_nivole",
    featured: false,
    isMandatory: true,
    isBenchmark: true,
    title: "Michele Chiarlo Nivole Moscato d'Asti DOCG",
    style: "Мировой эталон белого жемчужного (5%)",
    grape: "Москато Бьянко («Облака» — Nivole)",
    region: "Италия, Пьемонт",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Игристое",
    bubblesLabel: "Воздушные пузырьки",
    abv: "5%",
    abvNum: 5.0,
    sweetness: "Сладкое",
    price: null,
    max: null,
    tag: "Мировой эталон",
    profile: "Спелый абрикос, персиковый цвет, свежий мускат, лёгкие травяные оттенки и сливочное облачко пены.",
    why: "«Nivole» на пьемонтском диалекте означает «облака» — за феноменальную лёгкость, чистоту вкуса и всего 5% алкоголя.",
    note: "Эталонный образец в бутылках 0,375 л и 0,75 л. В сетевой рознице РФ ориентируйтесь на Arione или Prunotto Moscato d'Asti.",
    stores: [],
    photos: [
      ["photos/d_nivole.webp", "https://www.totalwine.com/", "Michele Chiarlo Nivole Moscato d'Asti DOCG"]
    ]
  },
  {
    key: "d_loosen",
    featured: false,
    isMandatory: true,
    isBenchmark: true,
    title: "Dr. Loosen Blue Slate Riesling Kabinett",
    style: "Мировой эталон лёгкого тихого белого (~8%)",
    grape: "Рислинг со сланцевых склонов Мозеля",
    region: "Германия, Мозель",
    color: "Белое",
    colors: ["Белое"],
    bubbles: "Тихое",
    bubblesLabel: "Полностью тихое",
    abv: "8%",
    abvNum: 8.0,
    sweetness: "Полусладкое",
    price: null,
    max: null,
    tag: "Мировой эталон",
    profile: "Спелый белый персик, зелёное яблоко, лайм и искрящаяся кислотность, которая превращает сладость в чистую свежесть.",
    why: "Мировая икона стиля для тех, кто не любит пузырьки: 8% алкоголя, природная сладость и невероятная питкость без тяжести.",
    note: "В российских супермаркетах ищите мозельские Riesling Kabinett крепостью 8–9% (например, Einzig & Artig в Перекрёстке).",
    stores: [],
    photos: [
      ["photos/d_loosen.webp", "https://www.marketviewliquor.com/", "Dr. Loosen Blue Slate Riesling Kabinett, 0,75 л"]
    ]
  },
  {
    key: "d_braida",
    featured: false,
    isMandatory: true,
    isBenchmark: true,
    title: "Braida Brachetto d'Acqui DOCG",
    style: "Мировой эталон красного ягодного сусла (5,5%)",
    grape: "Бракетто (Giacomo Bologna Braida)",
    region: "Италия, Пьемонт",
    color: "Красное",
    colors: ["Красное"],
    bubbles: "Игристое",
    bubblesLabel: "Нежное рубиновое Frizzante",
    abv: "5,5%",
    abvNum: 5.5,
    sweetness: "Сладкое",
    price: null,
    max: null,
    tag: "Мировой эталон",
    profile: "Свежая клубника, малина, лепестки алой розы и лёгкая ароматная рубиновая пена.",
    why: "Самый точный в мире красный аналог сладкого молодого сусла — 5,5% алкоголя и одно из немногих вин, которое идеально подходит даже к тёмному шоколаду.",
    note: "Редкий и дорогой гость винных бутиков (SimpleWine и др.). В российской рознице ближе всего по стилю — Acquesi Brachetto (6,5% в Бристоле) и красные Riunite / OgniGiorno Lambrusco.",
    stores: [],
    photos: [
      ["photos/d_braida.webp", "https://www.vivino.com/it/braida-brachetto-d-acqui/w/15154", "Braida Brachetto d'Acqui DOCG, 0,75 л"]
    ]
  },
  {
    key: "d_banfi",
    featured: false,
    isMandatory: true,
    isBenchmark: true,
    title: "Banfi Rosa Regale Brachetto d'Acqui DOCG",
    style: "Мировой эталон красного игристого (7%)",
    grape: "Бракетто (Castello Banfi)",
    region: "Италия, Пьемонт",
    color: "Красное",
    colors: ["Красное"],
    bubbles: "Игристое",
    bubblesLabel: "Нарядное ягодное игристое",
    abv: "7%",
    abvNum: 7.0,
    sweetness: "Сладкое",
    price: null,
    max: null,
    tag: "Мировой эталон",
    profile: "Спелая малина, земляника, клюква, лепестки роз и сочная ягодная сладость без намёка на терпкость.",
    why: "Знаменитое праздничное Brachetto d'Acqui с ярким рубиновым цветом и ароматом розового сада — классика под ягодные тарты и шоколад.",
    note: "Мировой эталон стиля. Если встретите в винных бутиках или поездках — обязательно попробуйте охлаждённым до 6–8 °C.",
    stores: [],
    photos: [
      ["photos/d_banfi.webp", "https://banfiusa.com/", "Banfi Rosa Regale Brachetto d'Acqui DOCG, 0,75 л"]
    ]
  }
];
