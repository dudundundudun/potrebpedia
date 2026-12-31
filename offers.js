// Дополнения по ключу из каталога. Магазины и цены относятся к дате исследования.
const retailerNames = {
 'krasnoeibeloe.ru':'Красное&Белое','winelab.ru':'ВинЛаб','perekrestok.ru':'Перекрёсток',
 'online.metro-cc.ru':'METRO','5ka.ru':'Пятёрочка','lenta.com':'Лента','auchan.ru':'Ашан',
 'wildberries.ru':'Wildberries','ozon.ru':'Ozon','magnit.ru':'Магнит','myspar.ru':'Евроспар (SPAR)','spar-online.ru':'Евроспар (SPAR)',
 'market.yandex.ru':'Яндекс Маркет','lavka.yandex.ru':'Яндекс Лавка','vkusvill.ru':'ВкусВилл',
 'chizhik.club':'Чижик','amwine.ru':'Ароматный Мир','korshop.ru':'KorShop','mirlozhek.ru':'Мир ложек',
 'pro-food.su':'ProFood','molecmag.ru':'Molecularmeal','chateautamagne.ru':'Шато Тамань · производитель',
 'alkogolikam.ru':'Пятёрочка','vinofan.ru':'Магнит (обзор)','bristol.ru':'Бристоль','winestyle.ru':'WineStyle'
};
const mentionedShops={
 'Лента':'extrac465d8682e b10_3 b10_4 b11_3 b11_4 extrae336f0e002 extrad9bf7bf87c extraca628d9364 extrabef1765d46 extraf1a7c3e08e extra0413bb67bf extracb371755b5 extra9742f34c2b extrab31ce48b39 extra163a4402de x10_3 x10_4',
 'Перекрёсток':'b11_2 extra8d6199ca31 extra6ed824768c extra1097baba2c extra473d9ef6cc extra4b882c8026 extra20a71a5764 extra066187ea54 extra41463abf2a extra65d32347a5 extra919275797f extrab8bd323424 extrab1af40e4d9 extrac838c6f266 x10_3',
 'Красное&Белое':'extraa5c6258819 extrabb55d525d6 extra91fdd1fbd8 extra871f50f198 extra23a8303a67 extrab8d97a0f65',
 'Пятёрочка':'extra7d0295041c extra841c7c7c1d extra5242f656bc extra974dc94d1b extra34553ee090 extra6bb9aad185 extra6bcf6b8b13 extraa382303bf8',
 'METRO':'extra0e119ff6f3 extra114e7b13ed extra650b24b3c8 x10_3 b11_1',
 'ВинЛаб':'extra3353e54e7a',
 'DNS':'x40_5 x41_1 x41_2 x42_2','М.Видео':'x41_3 x42_3','Ozon':'x42_4 x43_2 x43_5 x02_7 x02_7b',
 'Яндекс Маркет':'b0_1 b0_5 b0_7 b0_12','Wildberries':'b0_1','TalleR':'b0_1 b0_7',
 'Hoff':'b0_8','Порядок':'b0_8','Нытва':'b0_3','АМЕТ':'b0_4','ПЗХМ':'b0_5','WMF':'b0_11'
};
// Цена за бутылку в конкретной сети из декабрьского обзора. Без записи показываем общий ориентир.
const shopPrices={
 "x10_3": {
  "Лента": [
   400,
   "по карте"
  ],
  "ВинЛаб": [
   300,
   "по акции"
  ],
  "Перекрёсток": [
   540,
   "по акции"
  ],
  "METRO": [
   419,
   "по акции"
  ],
  "Магнит": [
   450,
   "онлайн"
  ],
  "Евроспар (SPAR)": [
   450,
   "онлайн"
  ]
 },
 "x10_4": {
  "Лента": [
   590,
   "по карте"
  ],
  "ВинЛаб": [
   570,
   "по акции"
  ],
  "Перекрёсток": [
   430,
   "по акции"
  ],
  "METRO": [
   699,
   "за одну"
  ],
  "Евроспар (SPAR)": [
   700,
   "онлайн"
  ]
 },
 "x10_5": {
  "ВинЛаб": [
   390,
   "по акции"
  ],
  "METRO": [
   379,
   "по акции"
  ],
  "Евроспар (SPAR)": [
   450,
   "онлайн"
  ]
 },
 "b11_1": {
  "ВинЛаб": [
   499,
   "по акции"
  ],
  "METRO": [
   649,
   "ориентир"
  ],
  "Магнит": [
   450,
   "онлайн"
  ],
  "Евроспар (SPAR)": [
   600,
   "онлайн"
  ]
 },
 "extra8d6199ca31": {
  "Лента": [
   1850,
   "по карте",
   3
  ],
  "Перекрёсток": [
   1400,
   "за коробку",
   3
  ]
 },
 "extrac465d8682e": {
  "Лента": [
   490,
   "по карте"
  ],
  "METRO": [
   489,
   "по акции"
  ],
  "Ароматный Мир": [
   490,
   "за бутылку"
  ],
  "Евроспар (SPAR)": [
   700,
   "онлайн"
  ]
 },
 "extra0e119ff6f3": {
  "ВинЛаб": [
   390,
   "по акции"
  ],
  "METRO": [
   379,
   "по акции"
  ],
  "Евроспар (SPAR)": [
   450,
   "онлайн"
  ]
 },
 "b10_4": {
  "Евроспар (SPAR)": [
   500,
   "онлайн"
  ]
 },
 "b11_3": {
  "Евроспар (SPAR)": [
   730,
   "онлайн"
  ]
 },
 "b11_4": {
  "Евроспар (SPAR)": [
   500,
   "онлайн"
  ]
 },
 "extrac997bd1644": {
  "Магнит": [
   450,
   "онлайн"
  ],
  "Евроспар (SPAR)": [
   380,
   "онлайн"
  ]
 },
 "extra76f1970389": {
  "Магнит": [
   700,
   "онлайн"
  ],
  "Евроспар (SPAR)": [
   700,
   "онлайн"
  ]
 },
 "extra473d9ef6cc": {
  "Евроспар (SPAR)": [
   200,
   "онлайн",
   0.187
  ]
 },
 "extra066187ea54": {
  "Евроспар (SPAR)": [
   600,
   "онлайн"
  ]
 },
 "extra114e7b13ed": {
  "Магнит": [
   1100,
   "онлайн",
   3.0
  ],
  "Евроспар (SPAR)": [
   1150,
   "онлайн",
   3.0
  ]
 },
 "extra650b24b3c8": {
  "Магнит": [
   1100,
   "онлайн",
   3.0
  ],
  "Евроспар (SPAR)": [
   1150,
   "онлайн",
   3.0
  ]
 },
 "extraa382303bf8": {
  "Магнит": [
   1000,
   "онлайн"
  ],
  "Евроспар (SPAR)": [
   1200,
   "онлайн"
  ]
 },
 "extrab1af40e4d9": {
  "Магнит": [
   600,
   "онлайн"
  ]
 },
 "extra5f4c8432c3": {
  "Магнит": [
   450,
   "онлайн"
  ],
  "Евроспар (SPAR)": [
   450,
   "онлайн"
  ]
 },
 "s": {
  "Евроспар (SPAR)": [
   83,
   "онлайн",
   0.45
  ]
 },
 "x22_3": {
  "Евроспар (SPAR)": [
   95,
   "онлайн",
   0.45
  ]
 },
 "x22_5": {
  "Магнит": [
   165,
   "онлайн",
   0.45
  ]
 },
 "x22_7": {
  "Магнит": [
   110,
   "онлайн",
   0.45
  ],
  "Евроспар (SPAR)": [
   120,
   "онлайн",
   0.45
  ]
 },
 "x22_10": {
  "Евроспар (SPAR)": [
   100,
   "онлайн",
   0.45
  ]
 },
 "x22_11": {
  "Евроспар (SPAR)": [
   90,
   "онлайн",
   0.5
  ]
 },
 "x22_12": {
  "Евроспар (SPAR)": [
   100,
   "онлайн",
   0.4
  ]
 },
 "x22_13": {
  "Магнит": [
   67,
   "онлайн",
   0.45
  ]
 },
 "x22_15": {
  "Евроспар (SPAR)": [
   55,
   "онлайн",
   0.45
  ]
 },
 "x22_18": {
  "Магнит": [
   258,
   "онлайн",
   0.5
  ]
 },
 "x22_21": {
  "Евроспар (SPAR)": [
   100,
   "онлайн",
   0.45
  ]
 },
 "x22_22": {
  "Магнит": [
   250,
   "онлайн",
   0.5
  ]
 },
 "x22_24": {
  "Магнит": [
   330,
   "онлайн",
   0.5
  ],
  "Евроспар (SPAR)": [
   140,
   "онлайн",
   0.4
  ]
 },
 "extra22a559851b": {
  "Магнит": [
   80,
   "онлайн",
   0.45
  ]
 },
 "extra6cc380585a": {
  "Евроспар (SPAR)": [
   120,
   "онлайн"
  ]
 },
 "extraf1221b755f": {
  "Магнит": [
   110,
   "онлайн"
  ],
  "Евроспар (SPAR)": [
   79,
   "онлайн"
  ]
 }
};
const offerDetails={
 x10_2:['Для болоньезе','Мягкое Мерло не добавит лишней терпкости мясному соусу. За 600 ₽ есть смысл брать именно для деликатного рагу. Для долгого тушения дешевле Каберне.','Проверьте надпись «сухое» на бутылке.'],
 x10_3:['Для тушения','Ягодная кислотность и заметные танины подходят для говядины и густого томатного соуса. Для нежного болоньезе лучше выбрать Мерло.','300 ₽ по акции в ВинЛабе. Обычная цена — 500–630 ₽.'],
 x10_4:['Универсальное красное','Подойдёт для болоньезе, говядины и свинины. Ищите базовое Мерло — у версии с выдержкой в дубе вкус соуса может получиться грубее.','От 430 ₽ в Перекрёстке. ВинЛаб — 570 ₽ по акции, METRO — 699 ₽ за одну бутылку.'],
 x10_5:['Недорого для рагу','Мягкое ягодное вино для смешанного фарша. За 390 ₽ экономит около 210 ₽ на бутылке по сравнению с Мысхако. Независимых дегустаций этой серии мало.','390 ₽ по акции в ВинЛабе, обычно около 522 ₽.'],
 x11_2:['Для рыбы и ризотто','Цитрусовая кислотность освежит сливочный соус. Вино без выраженного дуба не заглушит рыбу. За полную цену выгода теряется.','500 ₽ по акции в ВинЛабе, обычно около 667 ₽.'],
 x11_3:['Для морепродуктов','Лёгкое итальянское белое с травянистыми нотами. Хорошо для ризотто и морепродуктов. Для долгого тушения можно сэкономить 200 ₽ и взять Ркацители.','600 ₽ — верхняя граница бюджета из обзора.'],
 x11_4:['Для светлого соуса','Высокая кислотность и нейтральный аромат пригодятся для свинины или соуса на сковороде. Проверьте, что вино не янтарное и без выраженной терпкости.'],
 x11_5:['Для рыбы','Лёгкий Совиньон с освежающей кислотностью подойдёт к рыбному соусу. По обычной цене есть варианты дешевле.','500 ₽ по карте Ленты, без карты около 916 ₽.'],
 b10_3:['Для говядины','Насыщенный купаж для бургиньона и томатного рагу. В болоньезе вряд ли оправдает доплату к Мерло «Высокий Берег».','Цена по карте Ленты.'],
 b10_4:['Для большой кастрюли','Мерло смягчает терпкость Каберне. При 450 ₽ за бутылку это экономичный вариант для мясного соуса.','Цена по карте Ленты.'],
 b11_1:['Для сливочных соусов','Шардоне можно использовать и для грибного соуса, и для ризотто, птицы или рыбы. Выгоднее дождаться акции.','От 499 ₽ в ВинЛабе. Ориентир METRO — 649 ₽.'],
 b11_3:['Для ризотто',null,'Цена по карте Ленты.'],b11_4:['Бюджетное белое',null,'Цена по карте Ленты.']
};
const extraLinks={
 "extra129fe5ff85": "https://www.perekrestok.ru/cat/2/p/vino-di-caspico-uniqum-sauvignon-beloe-suhoe-12-750ml-4357211",
 "extrad9bf7bf87c": "https://lenta.com/product/vino-merlo-kuban-zgu-rossijjsk-kr-suh-rossiya-0187l-559201/",
 "x10_3": [
  "https://www.perekrestok.ru/product/vino-fanagoria-nomernoy-rezerv-kaberne-krasnoe-suk--3195826",
  "https://magnit.ru/product/1000064748-vino_nr_kaberne_krasnoe_sukhoe_0_75l_fanagoriya",
  "https://myspar.ru/catalog/vino/vino-fanagoriya-kaberne-rezerv-krasnoe-sukhoe-12-14-0-75l/"
 ],
 "x10_4": [
  "https://magnit.ru/product/1000248562",
  "https://myspar.ru/catalog/vino/vino-vysokiy-bereg-merlo-krasnoe-sukhoe-13-14-0-75l/"
 ],
 "x10_5": "https://myspar.ru/catalog/vino/vino-inkerman-krasnoe-sukhoe-11-13-0-75l/",
 "b10_4": "https://myspar.ru/catalog/vino/vino-kantiani-kaberne-sovinon-merlo-krasnoe-sukhoe-12-0-75l/",
 "b11_1": [
  "https://magnit.ru/product/1000240358-1000240358",
  "https://myspar.ru/catalog/vino/vino-chateau-tamagne-shardone-beloe-sukhoe-10-12-0-75l/"
 ],
 "b11_3": "https://myspar.ru/catalog/vino/vino-vysokiy-bereg-gryuner-veltliner-beloe-sukhoe-11-5-0-75l/",
 "b11_4": "https://myspar.ru/catalog/vino/vino-kantiani-aligote-risling-reynskiy-beloe-sukhoe-12-0-75l/",
 "extra0e119ff6f3": "https://myspar.ru/catalog/vino/vino-inkerman-beloe-sukhoe-10-5-12-5-0-75l/",
 "extra6788ed1f79": "https://magnit.ru/product/1000308064-vino_di_caspico_merlo_krasnoe_sukhoe_0_75l_dvk_4",
 "extra8a3d3e69a5": "https://magnit.ru/product/1000308065-vino_di_caspico_risling_beloe_sukhoe_0_75l_dvk_6",
 "extrac997bd1644": [
  "https://magnit.ru/product/8000164297-vino_nr_fanagoriya_beloe_sukhoe_0_75l_fanagoriya_",
  "https://myspar.ru/catalog/vino/vino-shardone-fanagorii-rezerv-b-sukh-12-14-0-75l/"
 ],
 "extra76f1970389": [
  "https://magnit.ru/product/8000006586-vino_vb_zelyenaya_seriya_risling_beloe_sukhoe_0_75l_k_v",
  "https://myspar.ru/catalog/vino/vino-vysokiy-bereg-risling-beloe-sukhoe-12-0-75l/"
 ],
 "extrac465d8682e": [
  "https://magnit.ru/product/1000240351",
  "https://myspar.ru/catalog/vino/vino-shato-taman-kaberne-krasnoe-sukhoe-10-5-14-5-0-75l/"
 ],
 "extra473d9ef6cc": "https://myspar.ru/catalog/vino/vino-shato-taman-blan-beloe-sukhoe-10-12-0-187l/",
 "extra066187ea54": "https://myspar.ru/catalog/vino/vino-shato-taman-natyur-vert-beloe-sukhoe-11-2-0-75l/",
 "extra114e7b13ed": [
  "https://magnit.ru/product/8000002745-vino_good_fish_beloe_sukhoe_3l_beg_boks_olimp",
  "https://myspar.ru/catalog/vino/vino-stolovoe-gud-fish-beloe-sukhoe-10-12-3l/"
 ],
 "extra650b24b3c8": [
  "https://magnit.ru/product/8000002746-vino_good_meat_krasnoe_sukhoe_3l_beg_boks_olimp",
  "https://myspar.ru/catalog/vino/vino-stolovoe-gud-mit-krasnoe-sukhoe-10-12-3l/"
 ],
 "extra1392069e72": "https://magnit.ru/product/1000272934-vino_fleurs_de_sud_krasnoe_tamani_krasnoe_sukhoe_0_75l",
 "extraa382303bf8": [
  "https://magnit.ru/product/1000304423-vino_golubitskoe_estate_shardone_beloe_sukhoe_0_75l_rossiya",
  "https://myspar.ru/catalog/vino/vino-pomeste-golubitskoe-shardone-beloe-sukhoe-13-0-75l/"
 ],
 "extrab1af40e4d9": [
  "https://magnit.ru/product/8000006588-vino_shato_taman_par_la_mer_sovinon_beloe_sukh_0_75l_k_v",
  "https://myspar.ru/catalog/vino/vino-par-la-mer-sovinon-beloe-sukhoe-11-13-0-75l/"
 ],
 "extra5f4c8432c3": [
  "https://magnit.ru/product/1000064753-vino_nr_fanagoriya_krasnoe_p_sl_0_75l_fanagoriya",
  "https://myspar.ru/catalog/vino/vino-nomernoy-rezerv-fanagoriya-krasnoe-p-sl-10-5-12-5-0-75l/"
 ],
 "s": [
  "https://magnit.ru/product/3174070006-makarony_shebekinskie_spagetti_450g",
  "https://myspar.ru/catalog/makarony/makaronnye-izdeliya-shebekinskie-spagetti-tonkie-450g/"
 ],
 "x22_3": [
  "https://magnit.ru/product/1000522017-pasteroni_makaron_izd_spagetti_114_800g",
  "https://myspar.ru/catalog/makarony/makaronnye-izdeliya-pasteroni-spagetti-450-g/"
 ],
 "x22_5": "https://magnit.ru/product/1000373843-la_molisana_makaronnye_izdeliya_0190002_1_spagetti_450g_polietilenovaya_upakovka_24",
 "x22_7": [
  "https://magnit.ru/product/1088920001-makarony_barilla_spagetti_450g",
  "https://myspar.ru/catalog/makarony/makaronnye-izdeliya-barilla-spagetti-5-500-g/"
 ],
 "x22_10": [
  "https://magnit.ru/product/3174070001-makarony-maltagliati-004-spaghetti-450g",
  "https://myspar.ru/catalog/makarony/makaronnye-izdeliya-maltagliati-004-spagetti-450g/"
 ],
 "x22_11": [
  "https://magnit.ru/product/2400009740-pasta_zara_spaghettoni_500g_makprom",
  "https://myspar.ru/catalog/makarony/makaronnye-izdeliya-pasta-zara-spagetti-500g/"
 ],
 "x22_12": [
  "https://magnit.ru/product/1000443805-federici_makaronnye_izdeliya_spagetti_400g",
  "https://myspar.ru/catalog/makarony/makaronnye-izdeliya-federici-spagetti-400g/"
 ],
 "x22_13": [
  "https://magnit.ru/product/1000425470-makaronnye_izd_makfa_spagetti_dlinnaya_gruppa_a_450g",
  "https://myspar.ru/catalog/makarony/makaronnye-izdeliya-makfa-spagetti-500g/"
 ],
 "x22_21": [
  "https://magnit.ru/product/1000425452-grand_di_pasta_makaronnye_izdel_spagetti_450g_fl_p_makfa",
  "https://myspar.ru/catalog/makarony/makaronnye-izdeliya-grand-di-pasta-kampanelle-450g/"
 ],
 "x22_22": "https://magnit.ru/product/1000237227-dececco_makaronnye_izdeliya_spagetini_0sx0011_spagetini_500g_polietilenovaya_upakovka_24",
 "x22_24": [
  "https://magnit.ru/product/1000166512-makarony_barilla_gnezda_fettuchchine_500g",
  "https://myspar.ru/catalog/makarony/makaronnye-izdeliya-barilla-farfalle-500g/"
 ],
 "extra3a069ea736": "https://magnit.ru/product/1000299639-makarony_gusto_di_roma_spaghettini_spagetti_450g",
 "extra22a559851b": [
  "https://magnit.ru/product/3174070007-makarony_shebekinskie_rozhki_450g",
  "https://myspar.ru/catalog/makarony/makaronnye-izdeliya-shebekinskie-rozhok-polubublik-450g/"
 ],
 "extraa228f25fb4": "https://magnit.ru/product/1000151295-granmulino_mak_izd_spiral_gra400g_poli_up_pospelikhinska_20",
 "extra6cc380585a": "https://myspar.ru/catalog/spetsii-pripravy/priprava-knorr-universalnaya-200g/",
 "extraf1221b755f": [
  "https://magnit.ru/product/1000436364-indana_priprava_universalnaya_250g",
  "https://myspar.ru/catalog/spetsii-pripravy/priprava-indana-universalnaya-vkusnaya-75g/"
 ]
};


const morePhotos={
  "x10_3": [
    "photos/x10_3.webp",
    "https://moivinoteki.ru/item/fanagoriya-nomernoy-rezerv-kaberne-sukhoe.htm"
  ],
  "x10_4": [
    "photos/x10_4.png",
    "https://vysokiyberegwine.ru/catalog/merlot"
  ],
  "x10_5": [
    "photos/x10_5.jpeg",
    "https://www.mastervinshop.ru/catalog/product/vino-kaleydoskop-nastroeniy-inkermanskiy-zmv-kras-sukh-10-5-12-5-0-75l/"
  ],
  "x11_2": [
    "photos/x11_2.png",
    "https://www.derbentwine.ru/catalog/dicaspico/special-edition/sovinon/"
  ],
  "x11_3": [
    "photos/x11_3.jpeg",
    "https://garryspirit.ru/2024/08/16/tenute-del-neccio-orvieto-classico-2023/"
  ],
  "x11_4": [
    "photos/x11_4.jpeg",
    "https://decanter.ru/product/vazian-rkatsiteli-id109069"
  ],
  "b11_3": [
    "photos/b11_3.png",
    "https://vysokiyberegwine.ru/catalog/grunerveltliner"
  ],
  "extra0e119ff6f3": [
    "photos/extra0e119ff6f3.jpeg",
    "https://decanter.ru/product/inkerman-kalejdoskop-nastroenij-white-dry-id277312"
  ],
  "extrad9bf7bf87c": [
    "photos/extrad9bf7bf87c.webp",
    "https://www.vinowine.ru/item/Good-Steak-Merlot-187.htm"
  ],
  "x40_2": [
    "photos/x40_2.webp",
    "https://www.ptstores.ru/catalog/myasorubki/aksion_m_31_05/specs/"
  ],
  "x40_3": [
    "photos/x40_3.webp",
    "https://axion-tnp.ru/catalog/dlya-kukhni/elektromyasorubki/m31-aksion/m31-02-aksion/"
  ],
  "x40_4": [
    [
      "photos/x40_4_1.webp",
      "https://kitfort.ru/catalog/myasorubki/myasorubka-kitfort-kt-2101-1-carnivora-golubaya/",
      "Вариант расцветки: голубая (KT-2101-1)"
    ],
    [
      "photos/x40_4_2.webp",
      "https://kitfort.ru/catalog/myasorubki/myasorubka-kitfort-kt-2101-2-carnivora-zelyenaya/",
      "Вариант расцветки и комплектация (KT-2101-2)"
    ]
  ],
  "x40_5": [
    "photos/x40_5.webp",
    "https://multivarka.pro/catalog/myasorubki/myasorubka-redmond-mg507-belyy-chernyy/"
  ],
  "x41_1": [
    "photos/x41_1.webp",
    "https://axion-tnp.ru/catalog/dlya-kukhni/elektromyasorubki/m41/m41-02-aksion/"
  ],
  "x41_2": [
    "photos/x41_2.webp",
    "https://axion-tnp.ru/catalog/dlya-kukhni/elektromyasorubki/m43/m43.01/"
  ],
  "x41_3": [
    "photos/x41_3.webp",
    "https://axion-tnp.ru/catalog/dlya-kukhni/elektromyasorubki/m35/m35-02-aksion/"
  ],
  "x41_4": [
    "photos/x41_4.webp",
    "https://www.bosch-home.com/de/de/product/kunden-sortimente-d/MFW2510W"
  ],
  "x41_5": [
    "photos/x41_5.webp",
    "https://moulinex.ru/product/myasorubka-3v1-moulinex-hv1-me106832"
  ],
  "x42_2": [
    "photos/x42_2.webp",
    "https://garlyn.ru/products/miasorubka-garlyn-mg-3000-1792018"
  ],
  "x42_3": [
    "photos/x42_3.webp",
    "https://www.ptstores.ru/catalog/myasorubki/aksion_m_42_02/specs/"
  ],
  "x42_4": [
    "photos/x42_4.webp",
    "https://moulinex.ru/product/myasorubka-moulinex-hv8-plus-me684832-2"
  ],
  "x42_5": [
    "photos/x42_5.webp",
    "https://kitfort.ru/catalog/myasorubki/myasorubka-kitfort-kt-2104/"
  ],
  "x43_1": [
    "photos/x43_1.webp",
    "https://www.bosch-home.com/kz/ru/product/kuhonnaya-tehnika/mjasorubka/propower/MFW67440"
  ],
  "x43_2": [
    "photos/x43_2.webp",
    "https://www.bosch-home.com/uz/ru/mkt-product/kuhonnaja-utvar/mjasorubka/MFW68640"
  ],
  "x43_3": [
    "photos/x43_3.webp",
    "https://spb.astromstore.ru/catalog/melkaya_tekhnika_dlya_kukhni/myasorubki_elektricheskie/panasonic_mk_gx1710ktq_myasorubka/"
  ],
  "x43_4": [
    "photos/x43_4.webp",
    "https://moulinex.ru/product/myasorubka-moulinex-hv8-me626132"
  ],
  "x43_5": [
    "photos/x43_5.webp",
    "https://shop-polaris.ru/myasorubki/polaris-pmg-2292al-silent/"
  ],
  "x30_1": [
    [
      "photos/x30_1_1.webp",
      "https://www.globus.ru/products/glutamat-natriya-ajinomoto-v-granulax-454g-521636_ST",
      "Китайская фасовка Ajinomoto 454 г"
    ],
    [
      "photos/x30_1_2.webp",
      "https://www.beagleycopperman.com/en_US/p/ajinomoto-monosodium-glutamate-454g/319/",
      "Оригинальная пачка AJI-NO-MOTO 454 г"
    ]
  ],
  "x30_2": [
    "photos/x30_2.webp",
    "https://molecmag.ru/drugie-pishchevye-dobavki/glutamat-natriya-catalog/glutamate-1000gr"
  ],
  "x30_4": [
    "photos/x30_4.webp",
    "https://resmarket.pro/products/glutamat-natriya-v-granulah-lotus-paket-454-gr-50-shtkor-kitaj-f028bd9e-3750-11ee-b42a-e718967162bc"
  ],
  "x30_5": [
    "photos/x30_5.webp",
    "https://100ing.ru/product/glutamat-natriia-e621-500gr/"
  ],
  "x31_3": [
    "photos/x31_3.webp",
    "https://www.weee.com/en/product/Ajinomoto-Umami-Stock-High-Mee-Bottle-65g/2891644"
  ],
  "x31_4": [
    [
      "photos/x31_4_1.webp",
      "https://shopozz.ru/items/157133145293-ajinomoto-plus-concentrated-msg-thai-seasoning-powder-cooking-powder-210g-pack-2",
      "Упаковка 210 г (Таиланд)"
    ],
    [
      "photos/x31_4_2.webp",
      "https://www.ajinomoto.co.th/en/our-product/food-service/aji-no-moto-plus/aji-no-moto-plus-1/",
      "Упаковка 840 г (Таиланд)"
    ]
  ],
  "x31_7": [
    "photos/x31_7.webp",
    "https://www.indiamart.com/proddetail/i-g-ribonucleotides-cj-tide-2849784622891.html"
  ],
  "x31_9": [
    "photos/x31_9.webp",
    "https://fruitpowder.en.made-in-china.com/product/bOSGhpMClHAK/China-Premium-Flavor-Enhancer-E627-Disodium-Guanylate.html"
  ],
  "x31_10": [
    [
      "photos/x31_10_1.webp",
      "https://www.ingredientsnetwork.com/disodium-5-ribonucleotidei-g-e635-prod1328926.html",
      "Оптовые короба I+G по 10 кг (Meihua)"
    ],
    [
      "photos/x31_10_2.webp",
      "https://formulafood.ru/usiliteli-vkusa/ribotid-ribotajd/",
      "Кристаллический порошок Риботид (E635)"
    ]
  ],
  "extraa5a2e1ca17": [
    "photos/extraa5a2e1ca17.webp",
    "https://molecmag.ru/drugie-pishchevye-dobavki/glutamat-natriya-catalog/glutamate-1000gr"
  ],
  "extra271f625fe5": [
    "photos/extra271f625fe5.webp",
    "https://fruitpowder.en.made-in-china.com/product/tOxfwFiKncAD/China-High-Purity-Flavor-Enhancer-E631-Disodium-Inosinate.html"
  ],
  "extrafaceaa85a6": [
    [
      "photos/extrafaceaa85a6_1.webp",
      "https://www.pro-food.su/collection/glutamat-natriya/product/glutamat-natriya-e621-krupnyy-30-60-mesh-fufeng",
      "Крупная фракция 30–60 mesh (ProFood)"
    ],
    [
      "photos/extrafaceaa85a6_2.webp",
      "https://ingremart.biz/pischevye-ingredienty/fufeng-glutamat-natriya-24-60-mesh-e621/",
      "Заводской мешок сырья Fufeng (крупная фракция)"
    ]
  ],
  "extra7e052aae69": [
    [
      "photos/extra7e052aae69_1.webp",
      "https://www.pro-food.su/collection/glutamat-natriya/product/glutamat-natriya-e621-melkiy-80-120-mesh-fufeng",
      "Мелкая фракция 80–120 mesh (ProFood)"
    ],
    [
      "photos/extra7e052aae69_2.webp",
      "https://fufengs.en.made-in-china.com/product/qzTYLvJyapkH/China-Fufeng-E621-Monosodium-Glutamate-Msg-Food-Industry-Additive-99-.html",
      "Заводские мешки сырья Fufeng"
    ]
  ],
  "extra0477d0cf1c": [
    "photos/extra0477d0cf1c.webp",
    "https://www.resfood.ru/brands/genso/glutamat-natriya-v-granulakh/"
  ],
  "extra51eb175d2a": [
    "photos/extra51eb175d2a.webp",
    "https://karavan92.ru/catalog/vesovye/glutamat-natriya-pertsov-1-kg/"
  ],
  "extra3681b0fe30": [
    "photos/extra3681b0fe30.webp",
    "https://kraspanda.ru/product/glutamat-natriya-pearl-river-bridge-msg-454g/"
  ],
  "extra0bfdc5083b": [
    [
      "photos/extra0bfdc5083b_1.webp",
      "https://www.storro.ru/product/glutamat-natriya-vedan-400-g",
      "Вьетнамская фасовка Vedan 400 г"
    ],
    [
      "photos/extra0bfdc5083b_2.webp",
      "https://mrpanda.co.za/products/vedan-msg-monosodium-glutamate-seasoning-454g",
      "Классическая фасовка Vedan 454 г"
    ]
  ],
  "extra9da760fd93": [
    [
      "photos/extra9da760fd93_1.webp",
      "https://korshop.ru/catalog/supy_pripravy_maslo_/spetsii/glutamat_natriya_hongmei_kitay_400_g/",
      "Пакет Hongmei 400 г (как в KorShop)"
    ],
    [
      "photos/extra9da760fd93_2.webp",
      "https://www.weee.com/en/product/Hongmei-Monosodium-Glutamate/3100988",
      "Дой-пак Hongmei 400 г с носиком"
    ]
  ],
  "extrabfb7419782": [
    "photos/extrabfb7419782.webp",
    "https://www.tradekey.com/product-free/25kg-99-up-Monosodium-Glutamate-Msg-6571368.html"
  ],
  "extraa424a5dcbb": [
    [
      "photos/extraa424a5dcbb_1.webp",
      "https://www.weee.com/en/grocery-near-me/lang-en/explore/hondashi-powder",
      "Ajinomoto Hondashi — коробка 120 г (2×60 г)"
    ],
    [
      "photos/extraa424a5dcbb_2.webp",
      "https://www.weee.com/en/grocery-near-me/lang-en/explore/hondashi-powder",
      "Ajinomoto Hondashi — банка 60 г"
    ]
  ],
  "extra89094135d2": [
    [
      "photos/extra89094135d2_1.webp",
      "https://www.weee.com/en/product/CJ-CheilJedang-Sogogi-Dasida-100g/2106990",
      "Упаковка CJ Dashida 100 г"
    ],
    [
      "photos/extra89094135d2_2.webp",
      "https://reddragon-spb.ru/store/vasabi-pripravy/koreyskie-pripravy/priprava-dashida-dasida-so-vkusom-govyadiny/",
      "Профессиональная пачка CJ Dashida 1 кг"
    ]
  ],
  "extra8cbbedf18b": [
    [
      "photos/extra8cbbedf18b_1.webp",
      "https://www.weee.com/zh/product/Master-Kong-Chicken-Flavor-Seasoning-200g-1-Pack-/2999819",
      "Пакет Totole Цзицзин 200 г"
    ],
    [
      "photos/extra8cbbedf18b_2.webp",
      "https://www.weee.com/zh/product/Totole-Granulated-Chicken-Flavor-Soup-Base-Mix/97791",
      "Банка Totole Цзицзин 454 г"
    ]
  ],
  "extra6cc380585a": [
    "photos/extra6cc380585a.webp",
    "https://www.globus.ru/products/priprava-universalnaya-knorr-ovoshhi-i-travy-delikat-200g-22350_ST"
  ],
  "extraf1221b755f": [
    "photos/extraf1221b755f.webp",
    "https://indana.ru/catalog/pripravy-v-paketakh/priprava-universalnaya-vkusnaya-75-g/"
  ],
  "extra3a4bed8253": [
    [
      "photos/extra3a4bed8253_1.webp",
      "https://www.arikon.ru/products/pripravi/7373/",
      "Арикон Profi — универсальная с овощами"
    ],
    [
      "photos/extra3a4bed8253_2.webp",
      "https://dolphin-horeca.ru/catalog/muka_spetsii_sakhar_sol/pripravy_i_spetsii/priprava_universalnaya_ovoshchnaya_500gr_6_arikon/",
      "Арикон «Овощная» 500 г"
    ]
  ],
  "x22_3": [
    [
      "photos/x22_3_1.webp",
      "https://cenza.io/all/cat/7158/makaronnye-izdeliya-pasteroni-spagetti-114-450g-7158",
      "Спагетти №114"
    ],
    [
      "photos/x22_3_2.webp",
      "https://cenza.io/all/cat/42627/makarony-pasteroni-farfalle-170-iz-tverdykh-sortov-pshenitsy-400g-42627",
      "Фарфалле №170"
    ]
  ],
  "x22_4": [
    [
      "photos/x22_4_1.webp",
      "https://ru.openfoodfacts.org/product/8003740190040",
      "Спагетти"
    ],
    [
      "photos/x22_4_2.webp",
      "https://world.openfoodfacts.org/product/8003740191580",
      "Фарфалле"
    ]
  ],
  "x22_5": [
    [
      "photos/x22_5_1.webp",
      "https://rskrf.ru/goods/izdeliya-makaronnye-iz-tverdykh-sortov-pshenitsy-spagetti-gruppa-a-vysshiy-sort-/",
      "Спагетти №15"
    ],
    [
      "photos/x22_5_2.webp",
      "https://www.piccantino.com/la-molisana/spaghetti-quadrati-al-bronzo",
      "Спагетто Квадрато №1"
    ]
  ],
  "x22_6": [
    [
      "photos/x22_6_1.webp",
      "https://kompas.ge/ru/product/makaroni-delverde-spageti-n4-500g",
      "Спагетти №4"
    ],
    [
      "photos/x22_6_2.webp",
      "https://cenza.io/all/cat/10299/makarony-delverde-spaghettini-3-500g-10299",
      "Спагеттини №3"
    ]
  ],
  "x22_7": [
    [
      "photos/x22_7_1.webp",
      "https://www.globus.ru/products/makaronnye-izdeliya-barilla-spagetti-5-iz-tvyordyx-sortov-pshenicy-450g-550548_ST",
      "Спагетти №5"
    ],
    [
      "photos/x22_7_2.webp",
      "https://www.globus.ru/products/makaronnye-izdeliya-barilla-penne-rigate-73-iz-tvyordyx-sortov-pshenicy-450g-550549_ST",
      "Пенне Ригате №73"
    ]
  ],
  "x22_8": [
    [
      "photos/x22_8_1.webp",
      "https://possy.ru/catalog/bakaleya-i-krupy/metro-chef-makarony-spagetti-spaghetti-vysshiy-sort-450-g/",
      "Спагетти 450 г"
    ],
    [
      "photos/x22_8_2.webp",
      "https://cenza.io/all/cat/74673/metro-chef-makarony-perya-penne-rigate-riflenye-vysshiy-sort-450g-74673",
      "Перья Penne Rigate 450 г"
    ]
  ],
  "x22_9": [
    [
      "photos/x22_9_1.webp",
      "https://3259404.ru/catalog/metro-chef-makarony-spagetti-3kg",
      "Спагетти 3 кг"
    ],
    [
      "photos/x22_9_2.webp",
      "https://cenza.io/all/cat/22487/metro-chef-makarony-spirali-fusilli-3kg-22487",
      "Спирали Fusilli 3 кг"
    ]
  ],
  "x22_10": [
    [
      "photos/x22_10_1.webp",
      "https://www.globus.ru/products/makaronnye-izdeliya-maltagliati-spaghetti-iz-tvyordyx-sortov-pshenicy-450g-673975_ST",
      "Спагетти №004"
    ],
    [
      "photos/x22_10_2.webp",
      "https://www.zakaz.s-globus.ru/produkty/bakaleya/makaronnye-izdeliya/70226",
      "Капеллини №002"
    ]
  ],
  "x22_11": [
    [
      "photos/x22_11_1.webp",
      "https://rskrf.ru/goods/makaronnye-izdeliya-gruppy-a-vysshego-sorta-spaghettoni/",
      "Спагеттони №4"
    ],
    [
      "photos/x22_11_2.webp",
      "https://gcc.luluhypermarket.com/en-om/pasta-zara-capellini-spaghetti-no-1-500-g/p/320426/",
      "Капеллини №1"
    ]
  ],
  "x22_12": [
    [
      "photos/x22_12_1.webp",
      "https://myfederici.ru/prod/federici-9-ziti-500-g/",
      "Классические №9"
    ],
    [
      "photos/x22_12_2.webp",
      "https://rskrf.ru/goods/federici-3-spagetti-/",
      "Спагетти №3"
    ]
  ],
  "x22_13": [
    "photos/x22_13.webp",
    "https://cenza.io/all/cat/928/makarony-spagetti-makfa-16-vysshiy-sort-450g-928"
  ],
  "x22_14": [
    "photos/x22_14.webp",
    "https://calorizator.ru/product/meal/spaghetti-2"
  ],
  "x22_15": [
    "photos/x22_15.webp",
    "https://myspar.ru/catalog/makarony/makaronnye-izdeliya-spar-spagetti-450g/"
  ],
  "x22_16": [
    "photos/x22_16.webp",
    "https://rskrf.ru/goods/makaronnye-izdeliya-iz-tverdykh-sortov-pshenitsy-gruppy-a-vysshego-sorta-spagetti-spaghetti/"
  ],
  "x22_18": [
    [
      "photos/x22_18_1.webp",
      "https://www.gourmet-versand.com/en/article19032/spaghetti-le-classiche-durum-wheat-semolina-pasta-rummo-500g.html",
      "Спагетти №3"
    ],
    [
      "photos/x22_18_2.webp",
      "https://www.piccantino.com/rummo/le-classiche-linguine-ndeg13",
      "Лингвини №13"
    ]
  ],
  "x22_19": [
    "photos/x22_19.webp",
    "https://www.dobrodeya.ru/product/spaghetti-5"
  ],
  "x22_20": [
    [
      "photos/x22_20_1.webp",
      "https://rskrf.ru/goods/izdeliya-makaronnye-spagetti-gruppa-a-vysshiy-sort/",
      "Спагетти гр. А"
    ],
    [
      "photos/x22_20_2.webp",
      "https://rskrf.ru/goods/izdeliya-makaronnye-perya-gruppa-a-sort-vysshiy-rollton/",
      "Перья гр. А"
    ]
  ],
  "x22_21": [
    [
      "photos/x22_21_1.webp",
      "https://rskrf.ru/goods/izdeliya-makaronnye-gruppa-a-vysshiy-sort-spaghetti-spagetti/",
      "Спагетти"
    ],
    [
      "photos/x22_21_2.webp",
      "https://cenza.io/all/cat/76312/makarony-figurnye-grand-di-pasta-campanelle-vysshiy-sort-450g-76312",
      "Кампанелле"
    ]
  ],
  "x22_22": [
    [
      "photos/x22_22_1.webp",
      "https://www.globus.ru/products/makaronnye-izdeliya-de-cecco-spaghetti-n.12-500g-283063_ST",
      "Спагетти №12"
    ],
    [
      "photos/x22_22_2.webp",
      "https://www.globus.ru/products/makaronnye-izdeliya-de-cecco-linguine-7-500g-436123_ST",
      "Лингвини №7"
    ]
  ],
  "x22_24": [
    [
      "photos/x22_24_1.webp",
      "https://www.globus.ru/products/makaronnye-izdeliya-barilla-farfalle-65-iz-tvyordyx-sortov-pshenicy-400g-550543_ST",
      "Фарфалле №65"
    ],
    [
      "photos/x22_24_2.webp",
      "https://produkte.globus.de/nudeln-reis-konserven/nudeln-reis-getreide/nudeln-pasta/8076809580144/farfalle-pasta",
      "Collezione Farfalle №65"
    ]
  ],
  "x22_25": [
    "photos/x22_25.webp",
    "https://rskrf.ru/goods/izdeliya-makaronnye-iz-muki-tverdoy-pshenitsy-gruppy-a-vysshego-sorta-nitevidnye-spagetti/"
  ],
  "x22_26": [
    [
      "photos/x22_26_1.webp",
      "https://rskrf.ru/goods/makaronnye-izdeliya-gruppy-a-vysshego-sorta-spagetti-b964da/",
      "Новый дизайн пачки"
    ],
    [
      "photos/x22_26_2.webp",
      "https://world.openfoodfacts.org/product/4607001852872/%D1%81%D0%BF%D0%B0%D0%B3%D0%B5%D1%82%D1%82%D0%B8-%D0%B8%D0%B7-%D1%82%D0%B2%D0%B5%D1%80%D0%B4%D1%8B%D1%85-%D1%81%D0%BE%D1%80%D1%82%D0%BE%D0%B2-%D0%BF%D1%88%D0%B5%D0%BD%D0%B8%D1%86%D1%8B-%D0%BC%D0%B0%D1%80%D0%BA%D0%B5%D1%82-%D0%BF%D0%B5%D1%80%D0%B5%D0%BA%D1%80%D0%B5%D1%81%D1%82%D0%BE%D0%BA",
      "Прежний дизайн пачки"
    ]
  ],
  "x22_27": [
    "photos/x22_27.webp",
    "https://lavka.yandex.ru/good/makarony-spagetti-iz-lavki-5-400-gram"
  ],
  "x22_28": [
    "photos/x22_28.webp",
    "https://rskrf.ru/goods/izdeliya-makaronnye-iz-pshenichnoy-muki-gruppa-a-vysshiy-sort/"
  ],
  "x22_29": [
    "photos/x22_29.webp",
    "https://www.gourmet-versand.com/en/article3786/granoro-vermicelli-spaghetti-16mm-no13-500g.html"
  ],
  "x22_31": [
    "photos/x22_31.webp",
    "https://royalegourmet.com/product/garofalo-n-9-spaghetti/"
  ],
  "x22_32": [
    [
      "photos/x22_32_1.webp",
      "https://wiltonwholefoods.com/3057-granoro-spaghetti-dedicato-500g-8007290931801.html",
      "Спагетти №180 Dedicato, 500 г (студийное фото)"
    ],
    [
      "photos/x22_32_2.webp",
      "https://world.openfoodfacts.org/product/8007290931801/spaghetti-granoro",
      "Итальянская упаковка n. 180 (100% Апулия)"
    ]
  ],
  "x22_33": [
    "photos/x22_33.webp",
    "https://rskrf.ru/goods/3-glocken-genuss-pur-spaghetti/"
  ],
  "x22_34": [
    "photos/x22_34.webp",
    "https://www.divella.it/it/prodotti/8-spaghetti-ristorante/"
  ],
  "x22_35": [
    "photos/x22_35.webp",
    "https://rskrf.ru/goods/izdeliya-makaronnye-iz-muki-tverdoy-pshenitsy-gruppy-a-vysshego-sorta-nitevidnye-spagetti-dc36a6/"
  ],
  "x22_36": [
    "photos/x22_36.webp",
    "https://rskrf.ru/goods/izdeliya-makaronnye-gruppy-a-vysshego-sorta-3-spagetti-c32afa/"
  ],
  "x22_37": [
    "photos/x22_37.webp",
    "https://rskrf.ru/goods/izdeliya-makaronnye-gruppa-a-vysshiy-sort-spagetti/"
  ],
  "x22_38a": [
    [
      "photos/x22_38a_1.webp",
      "https://ru.openfoodfacts.org/продукт/4660000320629/спагетти-высший-сорт-красная-цена",
      "Спагетти высший сорт, 400 г (группа В)"
    ],
    [
      "photos/x22_38a_2.webp",
      "https://world.openfoodfacts.org/product/4602481800467/рожки-высший-сорт-красная-цена",
      "Рожки высший сорт, 400 г (группа В)"
    ]
  ],
  "x22_38b": [
    [
      "photos/x22_38b_1.webp",
      "https://semeiniy.kz/makarony-kazhdyy-den-spagetti-500gr-m-u/",
      "Спагетти, 500 г (группа В)"
    ],
    [
      "photos/x22_38b_2.webp",
      "https://semeiniy.kz/makarony-kazhdyy-den-spagetti-400gr-m-u/",
      "Спагетти, 400 г (группа В)"
    ]
  ],
  "x22_38c": [
    "photos/x22_38c.webp",
    "https://cenza.io/all/cat/190706/aro-makarony-spagetti-3kg-190706"
  ],
  "extra78bfe17dcc": [
    "photos/extra78bfe17dcc.webp",
    "https://www.globus.ru/products/makaronnye-izdeliya-globus-perya-riflyonye-450g-272740_ST"
  ],
  "extraf6f36257ff": [
    [
      "photos/extraf6f36257ff_1.webp",
      "https://www.bestbazaar.ca/products/filiz-spaghetti-pasta-500g-cubuk-makarna",
      "Спагетти (Spagetti), 500 г"
    ],
    [
      "photos/extraf6f36257ff_2.webp",
      "https://www.bestbazaar.ca/products/filiz-rotini-pasta-500g-burgu-makarna",
      "Спирали (Burgu), 500 г"
    ]
  ],
  "extra4e072265e7": [
    [
      "photos/extra4e072265e7_1.webp",
      "https://ameria.ru/products/003-spagetti-2/",
      "Спагетти №3, 900 г"
    ],
    [
      "photos/extra4e072265e7_2.webp",
      "https://ameria.ru/products/021-perya-gladkie/",
      "Перья гладкие №21, 400 г"
    ]
  ],
  "extrac8cb1ad05c": [
    [
      "photos/extrac8cb1ad05c_1.webp",
      "https://spp.ru/catalog/pasta/makaronnye-izdeliya_255.html",
      "Спагетти «Честный продукт» (группа В)"
    ],
    [
      "photos/extrac8cb1ad05c_2.webp",
      "https://spp.ru/catalog/pasta/makaronnye-izdeliya_247.html",
      "Рожки «Честный продукт», 400 г (группа В)"
    ]
  ],
  "extradf5f45b00a": [
    [
      "photos/extradf5f45b00a_1.webp",
      "https://tornado.shop/bakaleya/makaronnye-izdeliya/makaronnye-izdeliya-spagetti-4-400g/",
      "Спагетти №4, 400 г (классическая упаковка)"
    ],
    [
      "photos/extradf5f45b00a_2.webp",
      "https://fstok.ru/catalog/bakaleya/krupy/makarony-ekstra-m-rozhki-400-g/",
      "Рожки, 400 г (обновлённый дизайн)"
    ]
  ],
  "extra87f51bc1f6": [
    "photos/extra87f51bc1f6.webp",
    "https://rskrf.ru/goods/makaronnye-izdeliya-gruppa-a-vysshiy-sort/"
  ],
  "extrae5c27adc43": [
    [
      "photos/extrae5c27adc43_1.webp",
      "https://catalog-ceny.ru/makaroni-dolce-albero-spaghettini-spagetti-tverdie-sorta-450g-531816-len",
      "Спагеттини (Spaghettini), 450 г"
    ],
    [
      "photos/extrae5c27adc43_2.webp",
      "https://catalog-ceny.ru/makaroni-dolce-albero-linguine-tverdie-sorta-450g-531774-len",
      "Лингвини (Linguine), 450 г"
    ]
  ],
  "extrabe0b006c7f": [
    [
      "photos/extrabe0b006c7f_1.webp",
      "https://otzovik.com/review_18309498.html",
      "Рожки из твёрдых сортов, 400 г (новая упаковка)"
    ],
    [
      "photos/extrabe0b006c7f_2.webp",
      "https://pabliko.ru/@pravosl/obzor_na_makarony_samokat_fusilli_tselnozernovye_spirali-245262/",
      "Спирали цельнозерновые (Fusilli), 400 г"
    ]
  ],
  "extra13e55cd98a": [
    [
      "photos/extra13e55cd98a_1.webp",
      "https://world.openfoodfacts.org/product/4690363211937",
      "Перья, 500 г (российская линейка, группа А)"
    ],
    [
      "photos/extra13e55cd98a_2.webp",
      "https://world.openfoodfacts.org/product/3596710516124",
      "Penne Rigate Tavola in Italia, 500 г (Италия)"
    ]
  ],
  "extra3a069ea736": [
    [
      "photos/extra3a069ea736_1.webp",
      "https://catalog-ceny.ru/makaroni-gusto-di-roma-spaghetti-spagetti-450g-magnit",
      "Спагетти (Spaghetti), 450 г"
    ],
    [
      "photos/extra3a069ea736_2.webp",
      "https://catalog-ceny.ru/makaroni-gusto-di-roma-fettuccine-gnezda-450g-magnit",
      "Феттуччине гнёзда (Fettuccine), 450 г"
    ]
  ],
  "extraa33955a388": [
    "photos/extraa33955a388.webp",
    "https://www.depotwpf.ru/portfolio/premiere_of_taste_magnit/"
  ],
  "extra6bb732289c": [
    "photos/extra6bb732289c.webp",
    "https://lestrez.com/product/oba-makarna-spaghetti-500g-100-durum-wheat/"
  ],
  "extra4bfa664602": [
    [
      "photos/extra4bfa664602_1.webp",
      "https://vkusmart.vmv.kz/catalog/makarony-pasta/9079/",
      "Спагетти Особые, 400 г"
    ],
    [
      "photos/extra4bfa664602_2.webp",
      "https://semeiniy.kz/makarony-sultan-perya-5-m145-400gr-m-u/",
      "Перья №5 Особые, 400 г"
    ]
  ],
  "extra64faa7c917": [
    [
      "photos/extra64faa7c917_1.webp",
      "https://vkusmart.vmv.kz/catalog/makarony-pasta/83561/",
      "Спагетти, 400 г"
    ],
    [
      "photos/extra64faa7c917_2.webp",
      "https://semeiniy.kz/makarony-tsesna-rozhki-gladkie-400gr-m-u/",
      "Рожки гладкие, 400 г"
    ]
  ],
  "extraa45d39e690": [
    [
      "photos/extraa45d39e690_1.webp",
      "https://spp.ru/catalog/pasta/makaronnye-izdeliya_293.html",
      "Перья, 3 кг"
    ],
    [
      "photos/extraa45d39e690_2.webp",
      "https://spp.ru/catalog/pasta/makaronnye-izdeliya_296.html",
      "Рожки, 3 кг"
    ]
  ],
  "extra03e876cb4e": [
    "photos/extra03e876cb4e.webp",
    "https://uk.area-gourmet.com/italian-pasta-spaghetti-n-3-500g-agnesi-b3c40/"
  ],
  "extra22a559851b": [
    "photos/extra22a559851b.webp",
    "https://tornado.shop/bakaleya/makaronnye-izdeliya/makarony-shebekinskie-450g-rozhok-polubublik/"
  ],
  "extraf7a82614cb": [
    [
      "photos/extraf7a82614cb_1.webp",
      "https://rskrf.ru/goods/makaronnye-izdeliya-perya-granmulino/",
      "Перья (классическая линейка), 400 г"
    ],
    [
      "photos/extraf7a82614cb_2.webp",
      "https://td-aurora.ru/12398/",
      "Premium Перья большие (коробка), 400 г"
    ]
  ],
  "extraa228f25fb4": [
    [
      "photos/extraa228f25fb4_1.webp",
      "https://tornado.shop/bakaleya/makaronnye-izdeliya/makarony-granmulino-400g-spiral/",
      "Спираль (классическая линейка), 400 г"
    ],
    [
      "photos/extraa228f25fb4_2.webp",
      "https://dom-product.ru/catalog/makaronnye-izdeliya/rossiya-pasta/688/",
      "Premium Спираль тонкая (коробка), 400 г"
    ]
  ],
  "x10_2": [
    [
      "photos/x10_2_1.webp",
      "https://www.vivino.com/en/myskhako-myskhako-quintessence-collection-merlot-kasanie/w/13258406",
      "Общий вид бутылки (в К&Б встречается под URL «сухое», на этикетке — Semi-Dry Red)"
    ],
    [
      "photos/x10_2_2.webp",
      "https://www.vivino.com/en/myskhako-myskhako-quintessence-collection-merlot-kasanie/w/13258406",
      "Этикетка крупно: указано Semi-Dry Red — сверяйте сахар на контрэтикетке"
    ]
  ],
  "x11_5": [
    "photos/x11_5.webp",
    "https://lenta.com/product/vino-maola-spa-sauvignon-blanc-varietal-bel-suh-chili-075l-719080/"
  ],
  "b10_3": [
    "photos/b10_3.webp",
    "https://amwine.ru/catalog/vino/kaberne_sovinon_merlo_kyuve/"
  ],
  "b10_4": [
    "photos/b10_4.webp",
    "https://bestwine24.ru/vino-cantiani-cabernet-sauvignon-merlot-075-l/"
  ],
  "b11_1": [
    [
      "photos/b11_1_1.webp",
      "https://amwine.ru/catalog/vino/chateau_tamagne_chardonnay/",
      "Обновлённая этикетка"
    ],
    [
      "photos/b11_1_2.webp",
      "https://decanter.ru/product/chateau-tamagne-chardonnay-de-tamagne-id83218",
      "Классическая этикетка"
    ]
  ],
  "b11_4": [
    [
      "photos/b11_4_1.webp",
      "https://norman-retail.ru/catalog/10964/catl11770/17692/",
      "Обновлённая этикетка (голубая)"
    ],
    [
      "photos/b11_4_2.webp",
      "https://www.vinowine.ru/vino/reynrisling/",
      "Прежний дизайн этикетки (золотая)"
    ]
  ],
  "extra129fe5ff85": [
    "photos/extra129fe5ff85.webp",
    "https://lf-wines.ru/catalog/belye-vina-rossiya/derbent-wine-di-caspico-unigum-sauvignon/"
  ],
  "extra71be56aed6": [
    "photos/extra71be56aed6.webp",
    "https://www.vivino.com/en/derbent-wine-company-di-caspico-uniqum-shardone-chardonnay/w/13660291"
  ],
  "extra682d9e1145": [
    "photos/extra682d9e1145.webp",
    "https://www.vivino.com/en/derbent-wine-company-di-caspico-uniqum-merlot/w/12730924"
  ],
  "extra6788ed1f79": [
    "photos/extra6788ed1f79.webp",
    "https://derbentwine.ru/catalog/dicaspico/di-caspico/vino-krasnoe-sukhoe-merlot/"
  ],
  "extra8a3d3e69a5": [
    "photos/extra8a3d3e69a5.webp",
    "https://derbentwine.ru/catalog/dicaspico/di-caspico/vino-beloe-sukhoe-riesling/"
  ],
  "extra3353e54e7a": [
    "photos/extra3353e54e7a.webp",
    "https://derbentwine.ru/catalog/dicaspico/special-edition/risling/"
  ],
  "extra5130ee374b": [
    "photos/extra5130ee374b.webp",
    "https://inkerman.ru/catalog/classic-collection/aligote-krymskoe/"
  ],
  "extra6ed824768c": [
    [
      "photos/extra6ed824768c_1.webp",
      "https://www.fanagoria.ru/collection/avtorskoe-vino/avtorskoe-vino-shardone-aligote",
      "Обновлённая этикетка"
    ],
    [
      "photos/extra6ed824768c_2.webp",
      "https://www.gorilka.ru/catalog/vina/vino_f_avtorskoe_shardone_aligote_zgu_bel_sukh_13_0_75l/",
      "Прежний дизайн этикетки"
    ]
  ],
  "extra7d0295041c": [
    "photos/extra7d0295041c.webp",
    "https://www.fanagoria.ru/collection/avtorskoe-vino/avtorskoe-vino-chardonnay"
  ],
  "extra841c7c7c1d": [
    "photos/extra841c7c7c1d.webp",
    "https://amwine.ru/catalog/vino/shardone_aligote_sovinon_avtorskoe/"
  ],
  "extrabdb9a9959b": [
    [
      "photos/extrabdb9a9959b_1.webp",
      "https://www.vivino.com/en/fanagoria-fanagoriia-avtorskii-stil-tsimlianskii-chiornyi-krasnostop-saperavi-author-s-style-tsimlyansky-black-krasnostop-saperavi/w/8760925",
      "Серия «Авторский стиль» (чёрная этикетка, К&Б)"
    ],
    [
      "photos/extrabdb9a9959b_2.webp",
      "https://www.fanagoria.ru/collection/avtorskoe-vino/avtorskoe-vino-saperavi-krasnostop",
      "Серия «Авторское вино» Саперави–Красностоп"
    ]
  ],
  "extrac997bd1644": [
    [
      "photos/extrac997bd1644_1.webp",
      "https://www.fanagoria.ru/collection/nr/nr-shardone",
      "Обновлённая этикетка"
    ],
    [
      "photos/extrac997bd1644_2.webp",
      "https://fortwine.ru/product/vino-fanagoria-nr-chardonnay-2022-0-75/",
      "Прежний дизайн этикетки"
    ]
  ],
  "extraae9aa50dc1": [
    [
      "photos/extraae9aa50dc1_1.webp",
      "https://www.fanagoria.ru/collection/nr/nr-merlo",
      "Обновлённая этикетка"
    ],
    [
      "photos/extraae9aa50dc1_2.webp",
      "https://amwine.ru/catalog/vino/fanagoria_nr_merlo/",
      "Прежний дизайн этикетки"
    ]
  ],
  "extraff36b38b1b": [
    "photos/extraff36b38b1b.webp",
    "https://vysokiyberegwine.ru/catalog/eko-saperavi-merlo"
  ],
  "extra99db1fe523": [
    "photos/extra99db1fe523.webp",
    "https://vysokiyberegwine.ru/catalog/eko-shardone-sovinon"
  ],
  "extra1097baba2c": [
    "photos/extra1097baba2c.webp",
    "https://amwine.ru/catalog/vino/vysokiy_bereg_kaberne_sovinon/"
  ],
  "extra76f1970389": [
    "photos/extra76f1970389.webp",
    "https://amwine.ru/catalog/vino/vysokiy_bereg_risling_/"
  ],
  "extrabb55d525d6": [
    "photos/extrabb55d525d6.webp",
    "https://www.vivino.com/en/cremaschi-furlotti-waylla-pinot-grigio/w/13978377"
  ],
  "extra5242f656bc": [
    "photos/extra5242f656bc.webp",
    "https://chateautamagne.ru/catalog/wine/130"
  ],
  "extra974dc94d1b": [
    "photos/extra974dc94d1b.webp",
    "https://alkogolikam.ru/kashira/p/5ka-4456132-vino-myshako-mode-merlo-kaberne-sovinon-krasnoe-suhoe-14-750ml/"
  ],
  "extra34553ee090": [
    "photos/extra34553ee090.webp",
    "https://winemore.ru/catalog/vino/vino_cinandali_dugladze_075_l_act/"
  ],
  "extra5beb366b89": [
    [
      "photos/extra5beb366b89_1.webp",
      "https://decanter.ru/product/chateau-tamagne-rkatsiteli-id83205",
      "Классическая линейка Ркацители"
    ],
    [
      "photos/extra5beb366b89_2.webp",
      "https://amwine.ru/catalog/vino/chateau_tamagne_nude_rkatsiteli/",
      "Линейка Nude Ркацители"
    ]
  ],
  "extra4c0368d71d": [
    "photos/extra4c0368d71d.webp",
    "https://www.metro-cc.ru/wine/vino-abrau-dyurso-vremya-abrau-beloe-suhoe-0-75l-218580"
  ],
  "extra785d9050f5": [
    "photos/extra785d9050f5.webp",
    "https://bestwine24.ru/vino-trozo-dry-red-075-l/"
  ],
  "extra5306cbaf4e": [
    [
      "photos/extra5306cbaf4e_1.webp",
      "https://abraudurso-studio.ru/catalog/tikhie-vina/vyu-vino-sukhoe-beloe-kupazh-abrau-0-75-2024-vintovoy-kolpak/",
      "Обновлённая этикетка (Купаж светлый)"
    ],
    [
      "photos/extra5306cbaf4e_2.webp",
      "https://decanter.ru/product/abrau-blend-blanc-id106349",
      "Классическая этикетка"
    ]
  ],
  "extra8d6199ca31": [
    "photos/extra8d6199ca31.webp",
    "https://citydrinks.com/p/pearly-bay-dry-white-bag-in-box-4x3ltr-2493"
  ],
  "extra7250f69f92": [
    "photos/extra7250f69f92.webp",
    "https://luding.ru/collection/item/pearly-bay-red-dry-kwv--472697/"
  ],
  "extra0c50f61a7d": [
    "photos/extra0c50f61a7d.webp",
    "https://lenta.com/product/vino-tinto-ordin-kr-suh-argentina-1l-727445/"
  ],
  "extrae336f0e002": [
    "photos/extrae336f0e002.webp",
    "https://volgograd.luding.ru/collection/item/good-steak-chardonnay-kuban--186910/"
  ],
  "extra473d9ef6cc": [
    "photos/extra473d9ef6cc.webp",
    "https://amwine.ru/catalog/vino/chateau_tamagne_blanc_0187/"
  ],
  "extraa228e18f69": [
    "photos/extraa228e18f69.webp",
    "https://bestwine24.ru/vino-maola-cana-white-dry-valle-central-do-0187-l/"
  ],
  "extraef959cd957": [
    [
      "photos/extraef959cd957_1.webp",
      "https://www.alcoplaza.ru/Wine/undurraga-carmenere-0187-krasnoe-suhoe",
      "Красное сухое (Карменер, 0,187 л)"
    ],
    [
      "photos/extraef959cd957_2.webp",
      "https://www.alcoplaza.ru/Wine/undurraga-sauvignon-blanc-0187-beloe-suhoe",
      "Белое сухое (Совиньон Блан, 0,187 л)"
    ]
  ],
  "extra4b882c8026": [
    "photos/extra4b882c8026.webp",
    "https://www.vivino.com/en/bodegas-latue-airen-castilla-la-mancha/w/1545734"
  ],
  "extraca628d9364": [
    "photos/extraca628d9364.webp",
    "https://mavt.ru/catalog/id/597649/"
  ],
  "extra20a71a5764": [
    "photos/extra20a71a5764.webp",
    "https://www.saq.com/en/10530283"
  ],
  "extra066187ea54": [
    "photos/extra066187ea54.webp",
    "https://amwine.ru/catalog/vino/chateau_tamagne_nature_vert/"
  ],
  "extra91fdd1fbd8": [
    "photos/extra91fdd1fbd8.webp",
    "https://www.vivino.com/en/fanagoria-fanagoriia-avtorskii-stil-risling-sovin-on-shardone-aligote-author-s-style-riesling-sauvignon-chardonnay-aligote/w/8763244"
  ],
  "extra6bb9aad185": [
    "photos/extra6bb9aad185.webp",
    "https://decanter.ru/product/villa-krim-author-s-collection-cabernet-merlot-id152189"
  ],
  "extra6bcf6b8b13": [
    [
      "photos/extra6bcf6b8b13_1.webp",
      "https://decanter.ru/product/chateau-tamagne-rkatsiteli-muller-thurgau-2018-id146559",
      "Купаж Ркацители–Мюллер-Тургау"
    ],
    [
      "photos/extra6bcf6b8b13_2.webp",
      "https://chateautamagne.ru/catalog/wine/131",
      "Обновлённый купаж с Шардоне"
    ]
  ],
  "extra114e7b13ed": [
    "photos/extra114e7b13ed.webp",
    "https://winemore.ru/catalog/vino/vino_gud_fish_beloe_suhoe_3_l_ld/"
  ],
  "extra650b24b3c8": [
    "photos/extra650b24b3c8.webp",
    "https://luding.ru/collection/item/good-meat--28640/"
  ],
  "extrabef1765d46": [
    [
      "photos/extrabef1765d46_1.webp",
      "https://alkogolikam.ru/moskva/p/lenta-746019-vino-pinotage-kr-suhoe-yuar-3l/",
      "Красное сухое (Пинотаж, 3 л)"
    ],
    [
      "photos/extrabef1765d46_2.webp",
      "https://sa-beverage.com/product/fives-reserve-chenin-blanc-2024-box-3l",
      "Белое сухое (Шенен Блан, 3 л)"
    ]
  ],
  "extra8ae99b3ccf": [
    "photos/extra8ae99b3ccf.webp",
    "https://alkogolikam.ru/moskva/p/lenta-689474-vino-blan-304-kuban-tamanskijj-p-ov-zgu-rossijjsk-bel-suh-rossiya-075l/"
  ],
  "extra871f50f198": [
    "photos/extra871f50f198.webp",
    "https://newelitalco.kz/ru/catalog/calmeda-sauvignon-blanc---moscatel-125-075l_90"
  ],
  "extra23a8303a67": [
    [
      "photos/extra23a8303a67_1.webp",
      "https://www.vivino.com/es/kuumba-chardonnay/w/11316480",
      "Белое сухое (Шардоне)"
    ],
    [
      "photos/extra23a8303a67_2.webp",
      "https://www.vivino.com/en/kuumba-sauvignon-blanc/w/11306499?year=2022",
      "Белое сухое (Совиньон Блан)"
    ]
  ],
  "extra41463abf2a": [
    "photos/extra41463abf2a.webp",
    "https://alkogolikam.ru/samara/p/5ka-3668090-vino-solano-verdejo-beloe-suhoe-12-750ml/"
  ],
  "extrac312b1c0ba": [
    "photos/extrac312b1c0ba.webp",
    "https://okolo.market/product/vino-beloe-polusladkoe-trozo-verdejo-ordinarnoe-sortovoe-10-13-0-75-l/"
  ],
  "extraf1a7c3e08e": [
    "photos/extraf1a7c3e08e.webp",
    "https://krymwine.ru/catalog/vino/tikhie-vina/kokur_solnechnoy_doliny_beloe_sukhoe.html"
  ],
  "extraeab4526fb8": [
    "photos/extraeab4526fb8.webp",
    "https://rskrf.ru/goods/rossiyskoe-vino-s-zgu-kuban-tamanskiy-poluostrov-sukhoe-krasnoe-shato-taman-krasnyy-blend-2021/"
  ],
  "extra57e936a4bf": [
    "photos/extra57e936a4bf.webp",
    "https://garryspirit.ru/2025/04/09/whispering-pines-2024/"
  ],
  "extrab8d97a0f65": [
    "photos/extrab8d97a0f65.webp",
    "https://newelitalco.kz/ru/catalog/calmeda--cabernet-franc---carmenere-125-075l_56"
  ],
  "extra67a4c02f97": [
    "photos/extra67a4c02f97.webp",
    "https://garryspirit.ru/2024/11/12/sol-de-plata-malbec-2023/"
  ],
  "extra1392069e72": [
    "photos/extra1392069e72.webp",
    "https://amwine.ru/catalog/vino/shato_taman_krasnoe_tamani/"
  ],
  "extra0413bb67bf": [
    "photos/extra0413bb67bf.webp",
    "https://coopacasa.coopetruria.coop.it/vini-birre-e-liquori/vini-tipici/rossi/158692.html"
  ],
  "extraa382303bf8": [
    "photos/extraa382303bf8.webp",
    "https://amwine.ru/catalog/vino/golubitskoe_estate_chardonnay_white_dry/"
  ],
  "extra2b599025c9": [
    "photos/extra2b599025c9.webp",
    "https://ladogawine.ru/catalog/wine/_075_199/"
  ],
  "extra6db0e7952a": [
    "photos/extra6db0e7952a.webp",
    "https://www.vivino.com/es/myskhako-myskhako-oks-redoks-merlo-kaberne-fran-sukhoe-krasnoe-molecular-line-ox-redux/w/13815038"
  ],
  "extra65d32347a5": [
    "photos/extra65d32347a5.webp",
    "https://amwine.ru/catalog/vino/gato_negro_carmenere/"
  ],
  "extra919275797f": [
    "photos/extra919275797f.webp",
    "https://winemore.ru/catalog/vino/vino_g7_carmenere_075_l_ld/"
  ],
  "extrab8bd323424": [
    "photos/extrab8bd323424.webp",
    "https://ulyanovsk.vinotheque.ru/catalog/vino/krasnoe/vino_red_las_casitas_2016_0_75_l/"
  ],
  "extrab1af40e4d9": [
    "photos/extrab1af40e4d9.webp",
    "https://winemore.ru/catalog/vino/vino_chateau_tamagne_par_la_mer_sauvignon_075_l_act/"
  ],
  "extrac838c6f266": [
    "photos/extrac838c6f266.webp",
    "https://winemore.ru/catalog/vino/vino_chateau_tamagne_terroir_chardonnay_075_l/"
  ],
  "extrae4ad0b0d46": [
    "photos/extrae4ad0b0d46.webp",
    "https://atomoconviene.com/atomo-ecommerce/vino-blanco/25600-vino-de-mesa-toro-blanco-1000-cc---7790314071843.html"
  ],
  "extracb371755b5": [
    "photos/extracb371755b5.webp",
    "https://winestyle.co.uk/products/Kazayak-Vin-Sauvignon-Blanc.html"
  ],
  "extra9742f34c2b": [
    "photos/extra9742f34c2b.webp",
    "https://amwine.ru/catalog/vino/frontera_cabernet_sauvignon_red_semi_dry/"
  ],
  "extrab31ce48b39": [
    "photos/extrab31ce48b39.webp",
    "https://www.vivino.com/en/cl-frontera-carmenere/w/1135109"
  ],
  "extra163a4402de": [
    "photos/extra163a4402de.webp",
    "https://www.vivino.com/en/cl-frontera-chardonnay/w/1135142"
  ],
  "extra5f4c8432c3": [
    [
      "photos/extra5f4c8432c3_1.webp",
      "https://bestwine24.ru/vino-fanagoriya-nomernoy-rezerv-1957-beloe-polusladkoe/",
      "Белое полусладкое (NR 1957)"
    ],
    [
      "photos/extra5f4c8432c3_2.webp",
      "https://bestwine24.ru/vino-fanagoriya-nomernoy-rezerv-1957-krasnoe-polusladkoe/",
      "Красное полусладкое (NR 1957)"
    ]
  ],
  "x02_1": [
    "photos/x02_1.webp",
    "https://igooods.ru/products/491688-lozhka-stolovaya-metro-professional-oxford-3-sht"
  ],
  "x02_3": [
    "photos/x02_3.webp",
    "https://www.pinti.it/en/cutlery/stresa-steel-cutlery-set"
  ],
  "x02_4": [
    "photos/x02_4.webp",
    "https://posydaopt.ru/product/nabor-stolovyj-mondial-m9-24-predmeta-v-dekorativnoj-korobke/"
  ],
  "x02_5": [
    [
      "photos/x02_5_1.webp",
      "https://poryadok.ru/catalog/stolovye_pribory/10497/",
      "Набор в коробке"
    ],
    [
      "photos/x02_5_2.webp",
      "https://poryadok.ru/catalog/stolovye_pribory/10497/",
      "Приборы крупно"
    ]
  ],
  "x02_7": [
    "photos/x02_7.webp",
    "https://tvoydom.ru/catalog/1002626768/"
  ],
  "x02_7b": [
    "photos/x02_7b.webp",
    "https://tvoydom.ru/catalog/1002626766/"
  ],
  "x02_8": [
    "photos/x02_8.webp",
    "https://posuda-pro.ru/catalog/stolovye-pribory-our/pl-proff-cuisine-kitay/seriya-priborov-new-york-noble/"
  ],
  "x02_9": [
    "photos/x02_9.webp",
    "https://positronica.ru/product/stolovye-pribory-24-predm-bridget-rondell-rd-1854-2034973/"
  ],
  "x02_11": [
    [
      "photos/x02_11_1.webp",
      "https://usmall.ru/product/8664127-haware-60-piece-silverware-set-for-12-stainless-steel-flatware-heavy-duty-haware",
      "Классический контур (18/0)"
    ],
    [
      "photos/x02_11_2.webp",
      "https://usmall.ru/product/8664295-haware-1810-stainless-steel-flatware-40-piece-silverware-set-for-8-haware",
      "Гладкий минимализм"
    ]
  ],
  "x02_12": [
    "photos/x02_12.webp",
    "https://posudapskov.ru/4394/"
  ],
  "b0_1": [
    "photos/b0_1.webp",
    "https://taller.ru/catalog/tr-21624/"
  ],
  "b0_2": [
    "photos/b0_2.webp",
    "https://global.tramontina.com/en/p/tramontina-buzios-stainless-steel-flatware-set-with-table-knives-24-pieces-23799071"
  ],
  "b0_3": [
    "photos/b0_3.webp",
    "https://poryadok.ru/catalog/stolovye_pribory/10502/"
  ],
  "b0_4": [
    "photos/b0_4.webp",
    "https://amethome.ru/catalog/cutlery/nabory/nabory-stolovye/sofiya9/nabor_stolovyy_24_pr_c_nozhom_v_k_k_1s2451/"
  ],
  "b0_5": [
    "photos/b0_5.webp",
    "https://tdbt.ru/product/nabor-stolovykh-priborov-pavlovskiy-zavod-im-kirova-m-18-posolskiy-sn-24m18tsmg/"
  ],
  "b0_7": [
    "photos/b0_7.webp",
    "https://taller.ru/catalog/tr-21626/"
  ],
  "b0_8": [
    "photos/b0_8.webp",
    "https://poryadok.ru/catalog/stolovye_pribory/2868011/"
  ],
  "b0_9": [
    "photos/b0_9.webp",
    "https://www.kitchentime.com/brands/amefa/moderno-cutlery-set-24-pieces/"
  ],
  "b0_10": [
    "photos/b0_10.webp",
    "https://www.eternum.com/en/cutlery/signature/oslo"
  ],
  "b0_11": [
    "photos/b0_11.webp",
    "https://www.wmf.com/de/en/cutlery-set-boston-cromargan-high-quality-stainless-steel-30-piece-3201112492.html"
  ],
  "b0_12": [
    "photos/b0_12.webp",
    "https://www.weddingpresentco.com/product/robert-welch-24-piece-cutlery-set-radford-by-robert-welch-596001"
  ],
  "extra5bfd457c11": [
    "photos/extra5bfd457c11.webp",
    "https://www.v-b.ru/catalog/stolovye-pribory/victor-nabor-stolovykh-priborov-24-predmeta/"
  ],
  "extraa0bd745273": [
    "photos/extraa0bd745273.webp",
    "https://www.buzzcateringsupplies.com/villeroy-boch-24-piece-oscar-cutlery-set.html"
  ],
  "extra969b38f95e": [
    "photos/extra969b38f95e.webp",
    "https://www.zbozi.cz/vyrobek/zwilling-bela-7143-305-24-ks/"
  ],
  "extra84390e875f": [
    "photos/extra84390e875f.webp",
    "https://www.knivesandtools.com/en/pt/-amefa-metropole-1170-24-piece-cutlery-set.htm"
  ],
  "extradb26922e8d": [
    "photos/extradb26922e8d.webp",
    "https://yomamaz.ru/product/nabor-stolovyh-priborov-amefa-cosmos-24-predmeta-iz-stali-18-10"
  ],
  "extra52468307d0": [
    "photos/extra52468307d0.webp",
    "https://megasam24.pl/amefa-modena-zestaw-sztuccow-24el-komplet-24-sztuk-dla-6-osob"
  ],
  "extraa33a0b6a2b": [
    "photos/extraa33a0b6a2b.webp",
    "https://www.representable.nl/en/Cutlery-Barcelona"
  ],
  "extra9de4797efe": [
    "photos/extra9de4797efe.webp",
    "https://taller.ru/catalog/tr-21605/"
  ],
  "extra75fba7949a": [
    "photos/extra75fba7949a.webp",
    "https://taller.ru/catalog/tr-21606/"
  ],
  "extra472754aa55": [
    "photos/extra472754aa55.webp",
    "https://atann.ru/shop/posuda/dlya-servirovki/stolovye-pribory/nabory-stolovyx-priborov/nabor-stolovyx-priborov-24-pr-sonet/"
  ],
  "extrab26c00e959": [
    "photos/extrab26c00e959.webp",
    "https://kramet-shop.by/product/nabor-24-h-predmetniy-etyud"
  ],
  "extraeb1e474784": [
    "photos/extraeb1e474784.webp",
    "https://kramet-shop.by/product/logka-stolovaya-modern"
  ],
  "extra0b100970f0": [
    "photos/extra0b100970f0.webp",
    "https://kramet-shop.by/product/nabor-24-predmetniy-stoloviy-vostorg"
  ],
  "extra82c25decee": [
    [
      "photos/extra82c25decee_1.webp",
      "https://kyxap.by/product/14245/nabor-stolovykh-priborov-24sht-b14/",
      "Серия Б14 (приборы)"
    ],
    [
      "photos/extra82c25decee_2.webp",
      "https://kyxap.by/product/14245/nabor-stolovykh-priborov-24sht-b14/",
      "Набор 24 предмета в коробке"
    ]
  ],
  "extra6b1d72b943": [
    "photos/extra6b1d72b943.webp",
    "https://gipfel.ru/catalog/50685/"
  ],
  "extra8b680c86bf": [
    "photos/extra8b680c86bf.webp",
    "https://gipfel.ru/catalog/52523/"
  ],
  "extraa873246ba1": [
    "photos/extraa873246ba1.webp",
    "https://gipfel.ru/catalog/51402/"
  ],
  "extrab6e8203e15": [
    "photos/extrab6e8203e15.webp",
    "https://gipfel.ru/catalog/51560/"
  ],
  "extra600fc209f7": [
    "photos/extra600fc209f7.webp",
    "https://fissman.ua/ru/catalog/serviruvannya-stolu/stolovi-pribori/nabir_stoiovih_priboriv_fissman_24_pridmeti_fortin_nerzaviuca_stai_3221/"
  ],
  "extraa042e77054": [
    "photos/extraa042e77054.webp",
    "https://fissman.ru/catalog/servirovka-stola/stolovye-pribory/nabory-stolovykh-priborov/nabor-stolovykh-priborov-24-pr-iz-nerzhaveyushchey-stali-ferno/"
  ],
  "extraf753856db9": [
    "photos/extraf753856db9.webp",
    "https://fissman.ru/catalog/servirovka-stola/stolovye-pribory/nabory-stolovykh-priborov/nabor-stolovykh-priborov-24-pr-iz-nerzhaveyushchey-stali-la-plata/"
  ],
  "extra61679a4f8b": [
    "photos/extra61679a4f8b.webp",
    "https://www.kuchenland.ru/product/stolovye-pribory-6-pers-24-pr-stal-rome/"
  ],
  "extrad80c91014d": [
    "photos/extrad80c91014d.webp",
    "https://www.kuchenland.ru/product/stolovye-pribory-6-pers-24-pr-stal-madrid/"
  ],
  "extra4cf60366b1": [
    "photos/extra4cf60366b1.webp",
    "https://www.kuchenland.ru/product/stolovye-pribory-6-pers-24-pr-stal-nizza/"
  ],
  "extra08a3879733": [
    "photos/extra08a3879733.webp",
    "https://r-komplekt.ru/catalog/stolovye_pribory/lozhka-stolovaya-kunstwerk-elit-d031-1/"
  ],
  "extraf6a0448778": [
    "photos/extraf6a0448778.webp",
    "https://cookhouse.ru/store/product/W0000845802/"
  ],
  "extra7a2abab846": [
    "photos/extra7a2abab846.webp",
    "https://www.domovid.ru/catalog/kukhonnaya_utvar/naveska_pomoshchniki_stolovye_pribory/stolovye_pribory_nabory/nabory_stolovykh_priborov/apollo_petals_nabor_stolovykh_priborov_24pr_ptl_24/"
  ],
  "extra3415ea3dbf": [
    "photos/extra3415ea3dbf.webp",
    "https://amethome.ru/catalog/cutlery/nabory/nabory-stolovye/slavyana18/nabor_stolovyy_24_pr_v_k_k_1s722/"
  ],
  "extra761d6f0179": [
    "photos/extra761d6f0179.webp",
    "https://electrosakr.com/p/berghoff-balance-moonmist-24-piece-flatware-set-320"
  ],
  "extraeecd893c3c": [
    "photos/extraeecd893c3c.webp",
    "https://global.tramontina.com/en/p/tramontina-laguna-stainless-steel-flatware-set-with-steak-knives-mirror-finish-24-pc-set/66906840"
  ],
  "extra86f9aa55b3": [
    "photos/extra86f9aa55b3.webp",
    "https://yarmarka-podarkov.ru/catalog/Vilki/vilka-stolovaya-dolyana-vart-dlina-18-4-sm-tolshchina-1-2-mm-tsvet-serebryanyy/"
  ],
  "extraec585d9b64": [
    "photos/extraec585d9b64.webp",
    "https://www.sima-land.ru/5462272/nabor-stolovyh-priborov-iz-nerzhaveyuschey-stali-dolyana-24-predmeta-v-korobke-cvet-serebryanyy/"
  ],
  "extracb4ef9824f": [
    "photos/extracb4ef9824f.webp",
    "https://voronezh.poryadok.ru/catalog/stolovye_pribory/442113/"
  ],
  "extraf05e4f5415": [
    "photos/extraf05e4f5415.webp",
    "https://le-meiler.ru/stolovye-pribory/nabor-stolovyh-priborov-24-predmeta-fs-270.html"
  ],
  "extrae17975155c": [
    "photos/extrae17975155c.webp",
    "https://shen.market/nabor-stolovykh-priborov-24-predmeta-daniks-classic/"
  ],
  "extra623bdc46ed": [
    "photos/extra623bdc46ed.webp",
    "https://poryadok.ru/catalog/stolovye_pribory/800570/"
  ],
  "extraad32411fb8": [
    "photos/extraad32411fb8.webp",
    "https://posuda40.ru/catalog/model/6042/stolovyie-priboryi-tescoma-classic-24-predmeta-39140600/"
  ],
  "extracf534b2c1a": [
    "photos/extracf534b2c1a.webp",
    "https://www.ikea.com/ee/ru/p/foernuft-stolovyy-nabor-24-predmeta-nerzhaveyushch-stal-70014999/"
  ],
  "extra7469da59cf": [
    [
      "photos/extra7469da59cf_1.webp",
      "https://www.domfarfora.ru/product/nabor-stolovyy-v-futlyare-kolchuginskiy-melkhior-plamya-24-predmeta-poserebrenie-p-k-141529",
      "Серия «Пламя» в подарочном футляре"
    ],
    [
      "photos/extra7469da59cf_2.webp",
      "https://kolmelhior.ru/catalog/stolovye-pribory/pribory-iz-melkhiora/nabory-na-6-12-person/24-predmeta/",
      "Классический набор на 24 предмета"
    ]
  ],
  "extra0bd72b8616": [
    "photos/extra0bd72b8616.webp",
    "https://www.maxidom.ru/catalog/lozhki-stolovye/1001429818/"
  ],
  "extrac79ec1a3df": [
    "photos/extrac79ec1a3df.webp",
    "https://gipfel.ru/catalog/52537/"
  ],
  "extra08dc019f02": [
    "photos/extra08dc019f02.webp",
    "https://fissman-ua.com/p/nabor-stolovyih-priborov-fissman-piemont-24-pr-3216-192703"
  ],
  "extra6186981da0": [
    "photos/extra6186981da0.webp",
    "https://www.sambonet.com/en-it/cutlery-set,-24-pieces-/52563-81_vg.html"
  ],
  "extra0cd40c4ffd": [
    "photos/extra0cd40c4ffd.webp",
    "https://williams-oliver.ru/product/nabor-stolovyh-priborov-zwilling-aberdeen-na-6-person-30-predmetov-stal-glancevaa-00010763349/"
  ],
  "extracd6c60b31e": [
    "photos/extracd6c60b31e.webp",
    "https://homeconcept.ru/catalog/product/set-24-of-cutlery-pieces-ellade-wooden-box/"
  ],
  "extrae7222208d7": [
    "photos/extrae7222208d7.webp",
    "https://www.klenmarket.ru/shop/cookware/cutlery/dresden/lozhka-stolovaia-dresden-luxstahl-kl-28/"
  ],
  "extra6527327fce": [
    "photos/extra6527327fce.webp",
    "https://www.klenmarket.ru/shop/cookware/cutlery/parma/spoon-table-parma-luxstahl-dj-05235/"
  ],
  "extrab8dc6113e9": [
    "photos/extrab8dc6113e9.webp",
    "https://www.profposuda.ru/serie.php?id=1226"
  ],
  "extrac2924d0651": [
    "photos/extrac2924d0651.webp",
    "https://www.homeadore.ru/products/hisar-h35633"
  ],
  "extraf524cfeb64": [
    "photos/extraf524cfeb64.webp",
    "https://megatex.by/product/nabor-nozhej-stolovyh-2-sht-seriya-akdeniz-hisar-optima/"
  ],
  "extra70012d0cc1": [
    "photos/extra70012d0cc1.webp",
    "https://www.wmf.com/de/en/cutlery-set-kent-plus-cromargan-protect-high-quality-stainless-steel-30-piece-3201112521.html"
  ],
  "extra8407eae49d": [
    "photos/extra8407eae49d.webp",
    "https://www.wmf.com/de/en/cutlery-set-wmf-sentic-cromargan-protect-high-quality-stainless-steel-66-piece-3201113583.html"
  ],
  "extrab5efa64293": [
    "photos/extrab5efa64293.webp",
    "https://www.wmf.com/de/en/cutlery-set-corvo-cromargan-protect-high-quality-stainless-steel-66-piece-3201112525.html"
  ],
  "extra79c60c402f": [
    "photos/extra79c60c402f.webp",
    "https://www.v-b.ru/catalog/stolovye-pribory1/virginia-stolovye-pribory-30-predmetov-wmf/"
  ],
  "extra4b21f45f97": [
    "photos/extra4b21f45f97.webp",
    "https://yourest.ru/catalog/item/148"
  ],
  "extra70bc099336": [
    [
      "photos/extra70bc099336_1.webp",
      "https://crystalco.info/product/nabor-stolovih-priborov-kaplya-24",
      "Серия «Капля» (сталь 18/10)"
    ],
    [
      "photos/extra70bc099336_2.webp",
      "https://crystalco.info/product/nabor-stolovih-priborov-rose-gold-24",
      "Серия Imperial Rose Gold"
    ]
  ],
  "extra0ce2e213aa": [
    "photos/extra0ce2e213aa.webp",
    "https://assets.tramontina.com.br/upload/tramon/imagens/FAR/66960035PDM001G.jpg"
  ],
  "extraab17fc9e26": [
    "photos/extraab17fc9e26.webp",
    "https://global.tramontina.com/en/p/tramontina-century-5-steak-knife-with-stainless-steel-blade-and-polycarbonate-and-fiberglass-handle-24004105"
  ],
  "extra52441550e9": [
    [
      "photos/extra52441550e9_1.webp",
      "https://www.ferramentavanoli.com/opera-coltello-tavola-eme-posaterie",
      "Цельнометаллический столовый нож Opera"
    ],
    [
      "photos/extra52441550e9_2.webp",
      "https://www.napoleonbestek.nl/en/steak-knife-transparent.html",
      "Столовый нож серии Napoleon"
    ]
  ],
  "extra748fabe79e": [
    "photos/extra748fabe79e.webp",
    "https://www.posudov.ru/product/12736"
  ],
  "extraa847798e4a": [
    "photos/extraa847798e4a.webp",
    "https://domarket.ru/catalog/posuda/stolovye-pribory/nabory-stolovykh-priborov/nabor-24-kh-predmetnyy-stolovyy-appetit/"
  ],
  "extra2927d6bc48": [
    "photos/extra2927d6bc48.webp",
    "https://www.barista-ltd.ru/magazin/pribory-trud-3110806.html"
  ],
  "extra49630b33b3": [
    "photos/extra49630b33b3.webp",
    "https://global.tramontina.com/en/p/tramontina-tradicional-24-piece-flatware-set-with-stainless-steel-blades-and-natural-wood-handles/22299050"
  ],
  "extradb145ee89f": [
    "photos/extradb145ee89f.webp",
    "https://global.tramontina.com/en/p/tramontina-maresias-stainless-steel-flatware-set-with-steak-knives-mirror-finish-24-pc-set/66902840"
  ],
  "extra16bdf0f307": [
    "photos/extra16bdf0f307.webp",
    "https://www.nordicnest.com/brands/amefa/austin-cutlery-set-24-pieces/"
  ],
  "extrac65204ccd7": [
    "photos/extrac65204ccd7.webp",
    "https://www.domovid.ru/catalog/kukhonnaya_utvar/naveska_pomoshchniki_stolovye_pribory/stolovye_pribory_nabory/nabory_stolovykh_priborov/apollo_genio_estetique_nabor_stolovykh_priborov_24pr_est_24/"
  ],
  "extrab8ff2f40cd": [
    "photos/extrab8ff2f40cd.webp",
    "https://technolider.com/catalog/nabor_stolovykh_priborov_regent_82_124_24pr_linea_luxor_nerzh_stal.html"
  ],
  "extra0eeba825d5": [
    "photos/extra0eeba825d5.webp",
    "https://saray.ru/catalog/posuda/stolovye-pribory/nabory-stolovykh-priborov/nabor-stolovykh-priborov-regent-arcadia-na-6-person-24-predmeta-93-cu-ad-24s/"
  ],
  "extra9b78e370e3": [
    "photos/extra9b78e370e3.webp",
    "https://tuganhome.ru/catalog/kukhnya/pribory/nabor-stolovykh-priborov-24-pr-iz-nerzhaveyushchey-stali-fiano-art-3220/"
  ],
  "extraf29d594d70": [
    "photos/extraf29d594d70.webp",
    "https://farfor-chrustal.ru/product/nabor-stolovyh-priborov-bristol-panorama-246-pinti-1929/"
  ],
  "extra8b1e5e3b09": [
    "photos/extra8b1e5e3b09.webp",
    "https://spoonka.ru/654-1/"
  ],
  "extraec7c2d3b87": [
    "photos/extraec7c2d3b87.webp",
    "https://www.v-b.ru/kollektsii/piemont_cutlery/stolovye-pribory/piemont-nabor-stolovykh-priborov-24-predmeta/"
  ]
};
const cookingNotes={
 'Di Caspico Uniqum Sauvignon':'Для рыбы и ризотто. За 600 ₽ это запасной вариант, если в ВинЛабе нет Special Edition за 500 ₽.',
 'Di Caspico Uniqum Шардоне':'Для сливочного соуса. Если рядом есть базовое Шардоне «Шато Тамань» за 499 ₽, на бутылке можно сэкономить около 100 ₽.',
 'Di Caspico Рислинг':'Для соуса к птице или рыбе. В METRO стоит брать по акции за 499 ₽, при 599 ₽ сравните с белым Инкерманом.',
 'Di Caspico Special Edition Рислинг':'Для рыбы, если нужен сухой вариант с кислотностью. Цену Совиньона той же серии на эту бутылку переносить нельзя.',
 'Фанагория Авторское Шардоне–Алиготе':'Для ризотто или соуса к курице. Около 440 ₽ за купаж — разумная замена более дорогому сортовому Шардоне.',
 'Фанагория Авторское вино Шардоне':'Для грибов и сливочных соусов. Проверьте год и цену на полке — акционная цена в исследовании относится к весне.',
 'Высокий Берег ЭКО Саперави–Мерло':'Без выдержки в дубе. Для говядины и густого рагу можно брать по акции, особенно около 300 ₽.',
 'Высокий Берег Каберне Совиньон':'Для плотного мясного соуса. При цене около 590 ₽ сначала проверьте, есть ли в продаже более дешёвая Фанагория NR.',
 'Шато Тамань Rouge Красностоп–Анчелотта':'Запасной вариант для тушения. 499 ₽ — июльская акция, поэтому проверьте ценник до покупки.',
 'Мысхако Mode Мерло–Каберне Совиньон':'Для густого рагу, если нужно купить рядом с домом. За 700 ₽ заметно дороже базовых вариантов для тушения.',
 'Dugladze Цинандали':'За 360 ₽ стоит рассмотреть для белого соуса. Это ориентир по акции, проверьте сухость и цену на полке.',
 'Шато Тамань Ркацители':'Для соуса на сковороде. При 569 ₽ дороже Вазиани примерно на 170 ₽, поэтому берите, если тот недоступен.',
 'Trozo Tempranillo':'Для тушения мяса. За 580 ₽ это запасной вариант из Ленты, если нет более дешёвого Каберне NR.',
 'Абрау Купаж Совиньон–Рислинг':'Для курицы и рыбы. Около 400 ₽ по карте Ленты — разумная замена более дорогому Совиньону.',
 'Chateau Tamagne Nature Vert':'Для белого соуса, если нет базового Шардоне. За те же 520 ₽ в Перекрёстке есть и купаж Ркацители–Мюллер-Тургау–Шардоне.',
 'Фанагория Авторский стиль белое':'Запасной вариант для белого соуса из К&Б. Уточните купаж, сахар и цену — у серии несколько вариантов.',
 'Шато Тамань Sauvignon Blanc':'Резерв для рыбы или ризотто. Сравните ценник с Di Caspico за 500 ₽, отдельной цены в исследовании нет.',
 'Chateau Tamagne Rkatsiteli–Müller-Thurgau':'Для светлого соуса. Сверьте контрэтикетку, у похожей бутылки с Шардоне другой состав и своя цена.'
};
