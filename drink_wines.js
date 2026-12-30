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
    title: "Angelica Ламбруско",
    style: "Красное полусладкое игристое",
    grape: "Ламбруско",
    region: "Италия, Эмилия-Романья",
    color: "Красное",
    colors: ["Красное"],
    bubbles: "Игристое",
    bubblesLabel: "Мягкие ягодные пузырьки",
    abv: "8%",
    abvNum: 8.0,
    sweetness: "Полусладкое",
    price: 550,
    max: 680,
    tag: "В Пятёрочке у дома",
    profile: "Сладкая красная смородина, вишня, ежевика и лёгкий освежающий финиш.",
    why: "Самый доступный способ взять красное полусладкое Ламбруско 8% в обычной Пятёрочке по дороге домой. По акциям бывает от 310 ₽.",
    note: "Внимательно смотрите на обычную и акционную цену — выгоднее всего брать по жёлтому ценнику. Подавать сильно охлаждённым.",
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
    note: "По акциям в Перекрёстке и Магните опускается до 1 150–1 350 ₽. Без скидки стоит 1 600–1 999 ₽, тогда выгоднее сравнить с IL Mossiere или Gancia.",
    stores: [
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-igristoe-martini-asti-beloe-sladkoe-7-5-750ml--1219", price: 1499, condition: "по акции от 1 139 ₽" }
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
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/product/vino-igristoe-mondoro-asti-docg-beloe-sladkoe-7-5--17891", price: 1699, condition: "по акции" }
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
      { name: "Перекрёсток", url: "https://www.perekrestok.ru/tags/vino-igristoe-asti", price: 1499, condition: "ориентир" }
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
    note: "Редкий и дорогой гость винных бутиков (SimpleWine и др.). В обычных супермаркетах ближе всего к нему Riunite и Chiarli Lambrusco.",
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
