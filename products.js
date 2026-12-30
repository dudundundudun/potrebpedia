const groups={
 all:['Все товары','grid'], grinders:['Мясорубки','plug'], pasta:['Макароны','bowl'],cutlery:['Столовые приборы','fork'],wine:['Вино для готовки','wine'],drink:['Вино попить','sparkle'],umami:['Умами','salt']
};
const goods=[
{key:'mou',group:'grinders',title:'Moulinex HV4 ME472832',type:'Электромясорубка',price:8500,max:11000,tag:'Цена / качество',why:'Металлическое соединение шнека и три насадки для овощей. Одна покупка для фарша и салатов.',note:'Если нужны только котлеты пару раз в месяц, дешевле взять GARLYN. У Moulinex в исследовании отмечена производительность до 2,3 кг/мин.',shop:'Moulinex'},
{key:'s',group:'pasta',title:'Шебекинские №002',type:'Спагетти · 450 г',price:67,max:86,unit:'149–191 ₽/кг',tag:'На каждый день',why:'Хорошо держат форму после варки. В пачке — спагетти из твёрдой пшеницы с 13 г белка на 100 г.',note:'Смотрите номер 002 и вес 450 г. Если пачка стоит больше 86 ₽, сравните с GranMulino №4 по цене за килограмм.',shop:'METRO',url:'sh',photo:'Cenza / X5'},
{key:'set',group:'cutlery',title:'TalleR Сомерсет TR-21665',type:'Столовые приборы · 24 предмета',price:5990,unit:'по акции',tag:'Готовый набор',why:'Полный комплект на шесть человек. Сталь 18/10 и толстые ручки 3,5 мм для ежедневного использования.',note:'5 990 ₽ — ориентир для акции на Ozon. В обычной рознице исследование приводит 7 710–8 290 ₽. Докупить один потерянный предмет сложно.',shop:'TalleR',alt:'https://www.ozon.ru/search/?text=TalleR%20TR-21665',altTitle:'Поиск на Ozon'},
{key:'gar',group:'grinders',title:'GARLYN MG-1000',type:'Электромясорубка',price:3200,max:5000,tag:'Бюджетный выбор',why:'Для домашнего фарша хватает двух решёток. Реверс помогает, если жилы намотались на шнек.',note:'Экономия за счёт простой комплектации. Если часто трёте овощи, сравните с Moulinex HV4.',shop:'GARLYN'},
{key:'r',group:'wine',title:'Шато Тамань Каберне–Мерло',type:'Красное сухое · 0,75 л · 18+',price:327,unit:'от 436 ₽/л',tag:'Для тушения',why:'Мягкие танины не дают лишней терпкости, когда соус уваривается. Подойдёт к мясному рагу.',note:'Полное название купажа — Каберне–Мерло–Анчелотта. Ищите сухое. На 200 мл для соуса уйдёт около 87 ₽.',shop:'Красное&Белое',url:'red',altTitle:'Сайт производителя',photo:'Château Tamagne'},
{key:'aji2',group:'umami',title:'Ajinomoto Original',type:'Глутамат натрия · 454 г',price:225,max:280,unit:'496–617 ₽/кг',tag:'Чистый E621',why:'Усиливает вкус бульонов и соусов. В составе только глутамат натрия, без добавленной соли.',note:'Сравните стоимость с доставкой. Для одной пачки обычно выгоднее самовывоз. Сверьте на упаковке AJI-NO-MOTO и вес 454 г.',shop:'KorShop'},
{key:'gr',group:'pasta',title:'GranMulino №4',type:'Спагетти · 400 г',price:50,max:60,unit:'125–150 ₽/кг',tag:'Бюджетный выбор',why:'Недорогие спагетти из твёрдой пшеницы. По белку почти как «Шебекинские» — 12,9 г на 100 г.',note:'Нижняя граница цены относится к покупке в торговом центре METRO. При заказе доставки сравните итог за килограмм.',shop:'METRO'},
{key:'mil',group:'cutlery',title:'Luxstahl Milan',type:'Столовые приборы · 24 предмета',price:5484,unit:'за комплект',tag:'Можно докупить',why:'Серию продают поштучно. Потерянную вилку можно заменить без покупки нового набора.',note:'Цена рассчитана на шесть человек. Соберите по шесть столовых и чайных ложек, вилок и ножей. Проверьте кратность упаковки.',shop:'КЛЕН',url:'milan'},
{key:'w',group:'wine',title:'Шато Тамань Пино Гриджио',type:'Белое сухое · 0,75 л · 18+',price:400,unit:'533 ₽/л',tag:'Для ризотто',why:'Свежая кислотность балансирует сливочное масло в ризотто и белых соусах. На порцию в 200 мл уйдёт 107 ₽.',note:'Ищите купаж Пино Гриджио–Шардоне–Совиньон–Бианка–Платовский. Для готовки важно выбрать сухое вино.',shop:'Красное&Белое',url:'white',altTitle:'Сайт производителя',photo:'Château Tamagne'}
];
const links = {
  "mou": "https://moulinex.ru/product/myasorubka-moulinex-hv4-me472832",
  "gar": "https://garlyn.ru/products/miasorubka-garlyn-mg-1000-11592018",
  "sh": "https://online.metro-cc.ru/products/spagetti-shebekinskie-002-450g",
  "gr": "https://online.metro-cc.ru/products/400g-makarony-spagetti-4-granmulino",
  "set": "https://taller.ru/catalog/tr-21665/",
  "red": "https://krasnoeibeloe.ru/catalog/__2/__854/",
  "white": "https://krasnoeibeloe.ru/catalog/__2/vino_shato_taman_pino_gridzhio_beloe_sukhoe/",
  "r": "https://chateautamagne.ru/catalog/wine/109",
  "w": "https://chateautamagne.ru/catalog/wine/315",
  "s": "https://cenza.io/all/cat/17090/makarony-spagetti-shebekinskie-002-vysshiy-sort-450g-17090",
  "aji2": "https://korshop.ru/catalog/supy_pripravy_maslo_/spetsii/glutamat_natriya_450_gr/",
  "milan": "https://www.klenmarket.ru/shop/cookware/cutlery/milan/"
} ;
const photos = {"aji2": "photos/aji2.webp", "gar": "photos/gar.webp", "gr": "photos/gr.jpg", "mil": "photos/mil.webp", "mou": "photos/mou.jpg", "r": "photos/r.png", "s": "photos/s.jpg", "set": "photos/set.jpg", "w": "photos/w.png"} ;
