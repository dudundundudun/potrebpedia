const $=s=>document.querySelector(s);
const paths={
shop:'M3 10l2-7h14l2 7a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0M5 13v8h14v-8M10 21v-5h4v5',
prompt:'M4 3h16v14H9l-5 4zM8 7l3 3-3 3m5 0h3',
search:'M17 17l5 5M18 10A8 8 0 1 1 2 10a8 8 0 1 1 16 0',
book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
save:'M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-5z',
pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
plug:'M6 8h12v4a6 6 0 0 1-12 0zM9 3v5m6-5v5m-3 10v4',
bowl:'M2 12h20q-2 9-10 9T2 12M6 9V5q2-5 4 0v4m0-3 11-4M10 9l12-3',
fork:'M3 2v6q0 5 4 5t4-5V2M7 2v20m13 0V2q-5 3-5 12h5',
wine:'M7 2h10l1 6a6 6 0 1 1-12 0zM6 8h12m-6 7v7m-5 0h10',
sparkle:'M8 2h8l1 6a5 5 0 1 1-10 0zM12 13v9m-4 0h8M19 3v3m-1.5-1.5h3M5 4v2m-1-1h2',
salt:'M8 8V4q4-3 8 0v4M7 8h10l3 13H4zM11 5v.1m2-.1v.1',
sort:'M7 20V4L3 8m14-4v16l4-4',
arrow:'M5 19 19 5M6 5h13v13',
star:'m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'
};
const icon=n=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`;
document.querySelectorAll('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i));
let saved=new Set(),group='all',only=false;
try{saved=new Set(JSON.parse(localStorage.getItem('pp-saved')))}catch{}
const picks=goods.slice();
goods.push(...extended);
if(typeof DRINK_WINES!=='undefined'){
 for(const w of DRINK_WINES){
  const item={
   key:w.key,group:'drink',title:w.title,
   type:`${w.color} · ${w.sweetness.toLowerCase()} · ${w.bubbles.toLowerCase()} · ${w.abv} · 0,75 л · 18+`,
   price:w.price,max:w.max,unit:w.price?Math.round(w.price/0.75)+' ₽/л':'',
   tag:w.tag,why:w.why,note:w.note,
   urls:w.stores.map(s=>s.url),
   shop:w.stores[0]?.name||(w.isBenchmark?'Мировой эталон':''),
   segment:w.color,colors:w.colors||[w.color],bubbles:w.bubbles,abv:w.abv,
   isBenchmark:!!w.isBenchmark,drinkData:w,featured:!!w.featured
  };
  if(w.featured){picks.push(item);if(w.stores[0])links[w.key]=w.stores[0].url;}
  if(w.photos?.length)morePhotos[w.key]=w.photos;
  if(w.stores?.length){
   shopPrices[w.key]=shopPrices[w.key]||{};
   for(const s of w.stores){
    const baseName=s.name.split(' · ')[0];
    if(s.price&&!shopPrices[w.key][baseName])shopPrices[w.key][baseName]=[s.price,s.condition||'ориентир',0.75];
   }
  }
  goods.push(item);
 }
}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ё/g,'е').replace(/[^a-zа-я0-9]/g,'');
const aliases={chateau:'шато',tamagne:'тамань',merlot:'мерло',chardonnay:'шардоне',sauvignon:'совиньон',cabernet:'каберне',riesling:'рислинг',rkatsiteli:'ркацители',myskhako:'мысхако',gruner:'грюнер',spaghetti:'спагетти',makfa:'макфа',barilla:'барилла',fanagoria:'фанагория',vino:'вино',moscato:'москато',asti:'асти',lambrusco:'ламбруско',brachetto:'бракетто',vinho:'винью',kindzmarauli:'киндзмараули',tvishi:'твиши',martini:'мартини',mondoro:'мондоро',gancia:'ганча',cinzano:'чинзано',riunite:'риуните',chiarli:'кьярли',gazela:'газела',prunotto:'прунотто',arione:'арионе',vietti:'вьетти',braida:'брайда',frizzante:'жемчужное',сусло:'москато',castello:'кастелло',poggio:'поджо',patrizi:'патрици',bosio:'бозио',lamarenca:'ламаренка',pizzolato:'пиццолато',giacobazzi:'джакобацци',scanavino:'сканавино',alberone:'альбероне',acquesi:'аквези',valli:'валли',canti:'канти',tosti:'тости',santorsola:'санторсола',platino:'платино',bruni:'бруни',marchesini:'маркезини',tallhorse:'толлхорс',ognigiorno:'ониджорно',liebfraumilch:'либфраумильх',mertes:'мертес',marealta:'мареальта'};
for(const p of goods){
 p.featured=picks.includes(p);
 p.segment=p.segment||({r:'Красное',w:'Белое',s:'Группа А',gr:'Группа А',mil:'Наборы и серии',set:'Наборы и серии',aji2:'E621',mou:'Универсальные',gar:'До 6 тыс.'})[p.key];
 p.image=p.image||photos[p.key];
 p.sortPrice=p.price;
 if((p.group==='wine'||p.group==='drink')&&p.price){
  p.sortPrice=null;
  const vol=p.type.match(/([0-9,]+) л/);
  if(vol){
   p.sortPrice=Math.round(p.price/Number(vol[1].replace(',','.')));
   if(!p.unit)p.unit=(p.max?'от ':'')+p.sortPrice+' ₽/л';
  }
 }
 if(p.group==='pasta'&&p.featured)p.sortPrice=p.key==='s'?149:125;
 p.query=p.title+' '+({grinders:'мясорубка',wine:'вино '+p.segment,drink:'вино '+p.segment,cutlery:'столовые приборы',pasta:'макароны',umami:'приправа'})[p.group];
 p.search=norm([groups[p.group][0],p.title,p.type,p.why,p.shop,p.tag,p.segment,(p.colors||[]).join(' '),p.drinkData?.profile||'',p.drinkData?.grape||'',p.drinkData?.region||'',p.drinkData?.style||'',p.drinkData?'сусло маджари федервайсер бурчак тулбурел штурм':'',p.title.replaceAll("М","M"),p.title.replaceAll("M","М"),p.key==='s'?'Шебекинские №2':'',p.key==='w'?'Шардоне Совиньон Бианка Платовский':'',p.key==='r'?'Анчелотта':''].join(' '));
 for(const [a,b] of Object.entries(aliases)){
  if(p.search.includes(a))p.search+=b;
  else if(p.search.includes(b))p.search+=a;
 }
}
const money=n=>n.toLocaleString('ru-RU');
const price=p=>p.price?`<div class="price">${p.key==='r'?'от ':''}${money(p.price)}${p.max?'–'+money(p.max):''} ₽ <small>${esc(p.unit)}</small>${p.priceLabel?`<small class="price-label">${esc(p.priceLabel)}</small>`:''}</div>`:'<small>Цена не указана</small>';
const link=(url,name)=>`<a class="buy" target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(name)} ${icon('arrow')}</a>`;
const domain=url=>new URL(url).hostname.replace(/^www\./,'');
const shop=p=>p.featured?link(links[p.url||p.key],p.shop):p.urls.length?link(p.urls[0],domain(p.urls[0])):link('https://yandex.ru/search/?text='+encodeURIComponent('купить '+p.query+' Москва'),'Поиск цен');
const slideIndex=new Map();
const currentSlide=p=>{
 if(!p.images?.length)return null;
 const i=((slideIndex.get(p.key)||0)%p.images.length+p.images.length)%p.images.length;
 return {idx:i,...p.images[i]};
};
const photo=(p,src)=>{
 const s=src||currentSlide(p)?.src||p.image;
 return `<img loading="lazy" src="${esc(s)}" alt="${esc(p.title)}">`;
};
const mark=p=>`<button class="mark" aria-label="В избранное — ${esc(p.title)}" data-save="${p.key}" aria-pressed="${saved.has(p.key)}">${icon('save')}</button>`;
const q=$('#query'),dialog=$('dialog'),grid=$('#grid'),order=$('#order'),mode=$('#mode'),wine=$('#wine');
function photoButton(p,style){
 const cur=currentSlide(p);
 const btn=`<button class="${style}" data-photo="${p.key}" aria-haspopup="dialog" aria-label="Увеличить фото — ${esc(p.title)}">${photo(p,cur?.src)}</button>`;
 if(!p.images||p.images.length<=1||style==='zoom')return btn;
 const wrapClass=style==='pic'?'pic-carousel':'thumb-carousel';
 return `<div class="${wrapClass}" data-car-box="${p.key}">${btn}<button class="car-arrow prev" type="button" data-car="${p.key}" data-step="-1" aria-label="Предыдущее фото — ${esc(p.title)}">‹</button><button class="car-arrow next" type="button" data-car="${p.key}" data-step="1" aria-label="Следующее фото — ${esc(p.title)}">›</button><span class="car-badge">${cur.idx+1}/${p.images.length}</span></div>`;
}
function card(p){
 return `<article class="${p.key}">
 ${photoButton(p,'pic')}
 <span class="tag">${icon('star')}${p.tag}</span>${mark(p)}
 <div class="body"><div class="type">${p.type}</div><h2><button data-open="${p.key}">${p.title}</button></h2>${price(p)}<p>${p.why}</p>
 <div class="actions">${shop(p)}<button data-open="${p.key}">Подробнее</button></div></div></article>`
}
const sellerName=u=>retailerNames[domain(u)]||domain(u);
const offers=p=>{
 const named=new Map();
 if(p.drinkData){
  for(const s of (p.drinkData.stores||[])){
   const baseName=s.name.split(' · ')[0];
   if(!named.has(baseName))named.set(baseName,s.url);
  }
  if(p.drinkData.isBenchmark&&!named.has('Мировые эталоны'))named.set('Мировые эталоны',null);
  return Array.from(named,([name,url])=>({name,url}));
 }
 if(p.featured){
  named.set(p.shop,links[p.url||p.key]);
  for(const u of (p.urls||[])){
   const name=sellerName(u);
   if(!named.has(name))named.set(name,u);
  }
 }else{
  for(const u of (p.urls||[])){
   const name=sellerName(u);
   if(!named.has(name))named.set(name,u);
  }
 }
 for(const [name,ids] of Object.entries(mentionedShops)){
  if(ids.split(' ').includes(p.key)&&!named.has(name))named.set(name,null);
 }
 return Array.from(named,([name,url])=>({name,url}));
};
for(const p of goods){
 if(morePhotos[p.key]){
  const raw=morePhotos[p.key];
  const list=Array.isArray(raw[0])?raw:[raw];
  p.images=list.map(([src,credit,caption])=>({src,credit:credit||'',caption:caption||''}));
  p.image=p.images[0]?.src||'';
  p.credit=p.images[0]?.credit||'';
 }else if(p.image){
  const source=p.credit||links[p.photo?p.key:p.url||p.key]||'';
  p.images=[{src:p.image,credit:source,caption:''}];
 }else{
  p.images=[];
 }
 const extra=extraLinks[p.key];
 if(extra){
  const add=Array.isArray(extra)?extra:[extra];
  p.urls=[...new Set([...(p.urls||[]),...add])];
 }
 const [label,why,hint]=offerDetails[p.key]||[];
 p.label=label||((p.featured||p.tag==='Есть оговорки')?p.tag:'');
 p.why=why||cookingNotes[p.title]||p.why;
 p.hint=hint||'';
 if(p.title.startsWith('Fufeng')){p.unavailable=true;p.label='Распродано в обзоре'}
 if(p.key==='x31_2'){p.unavailable=true;p.label='Архивная цена'}
 if(p.key==='x30_1')p.label='Проверьте упаковку';
 p.sellers=offers(p);
 if(p.group==='wine'&&!p.label&&p.why.startsWith('В обзоре недостаточно'))p.label='Мало данных';
 p.search+=norm([p.why,p.hint,...p.sellers.map(s=>s.name)].join(' '));
}
const store=$('#store');
const matchesStore=(p,name)=>!name||p.sellers.some(s=>s.name===name);
function atStore(p){
 const name=store.value;
 if(!name)return p;
 const offer=shopPrices[p.key]?.[name];
 const item={...p,sellers:p.sellers.filter(s=>s.name===name),priceLabel:'Ориентир обзора'};
 if(offer){
  const [amount,condition,qty]=offer;
  if(p.group==='wine'||p.group==='drink'){
   const liters=qty||0.75;
   const perLiter=Math.round(amount/liters);
   Object.assign(item,{hint:"",price:amount,max:null,sortPrice:perLiter,unit:perLiter+' ₽/л',priceLabel:name+' · '+condition});
  }else if(p.group==='pasta'&&qty){
   const perKg=Math.round(amount/qty);
   Object.assign(item,{hint:"",price:amount,max:null,sortPrice:perKg,unit:perKg+' ₽/кг',priceLabel:name+' · '+condition});
  }else{
   Object.assign(item,{hint:"",price:amount,max:null,sortPrice:amount,unit:'',priceLabel:name+' · '+condition});
  }
 }
 return item;
}
function storeOptions(items){
 const counts=new Map();
 for(const p of items)for(const s of p.sellers){
  if(s.url && domain(s.url)==='chateautamagne.ru')continue;
  counts.set(s.name,(counts.get(s.name)||0)+1);
 }
 if(store.value&&!counts.has(store.value))counts.set(store.value,0);
 const options=[...counts].sort(([a],[b])=>a.localeCompare(b,'ru'));
 return '<option value="">Все магазины</option>'+options.map(([name,n])=>
  `<option value="${esc(name)}"${store.value===name?' selected':''}>${esc(name)} · ${n}</option>`).join('');
}
function outlet(p){
 const names=p.sellers.map(({name,url})=>{
  if(!url)return `<span class="shopname" title="Упоминается в исследовании без прямой ссылки">${esc(name)}</span>`;
  const general=/\/(categories|category|tags|brands)\//.test(url)||url.endsWith('/spagetti/');
  return `<a class="shopname" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}${general?' · каталог':''} ${icon('arrow')}</a>`;
 });
 if(!p.sellers.some(s=>s.url))names.push(`<a class="lookup" target="_blank" rel="noopener noreferrer" href="https://yandex.ru/search/?text=${encodeURIComponent('купить '+p.query+' '+store.value+' Москва')}">Поиск цен ${icon('arrow')}</a>`);
 return `<div class="shops"><span>${p.sellers.length?'В обзоре':'Магазин не указан'}</span>${names.join('')}</div>`;
}
function row(p){
 const warn=p.unavailable||p.tag==='Есть оговорки';
 return `<article class="entry ${p.group} ${p.image?'haspic':''}">${p.image?photoButton(p,'thumb'):`<button class="thumb" data-open="${p.key}" aria-label="Подробнее о товаре ${esc(p.title)}">${icon(groups[p.group][1])}</button>`}
 <div class="summary"><div class="type">${esc(p.type)}${p.label?`<b class="${warn?'caution':''}">${esc(p.label)}</b>`:''}</div>
 <h2><button data-open="${p.key}">${esc(p.title)}</button></h2><p>${esc(p.why)}</p>${p.hint?`<p class="hint">${esc(p.hint)}</p>`:''}${outlet(p)}</div>
 <div class="cost">${price(p)}<button data-open="${p.key}">Подробнее →</button></div>${mark(p)}</article>`
}

const category=$('#category');
const totals=Object.fromEntries(Object.keys(groups).map(k=>[k,goods.filter(p=>k==='all'||p.group===k).length]));
category.innerHTML=Object.entries(groups).map(([k,[name]])=>`<option value="${k}">${name} · ${totals[k]}</option>`).join('');
category.onchange=()=>{group=category.value;wine.value='';render()};
function render(){
 const selected=store.value;
 const counts=selected?Object.fromEntries(Object.keys(groups).map(k=>[k,goods.filter(p=>(k==='all'||p.group===k)&&matchesStore(p,selected)).length])):totals;
 for(const opt of category.options)opt.textContent=groups[opt.value][0]+' · '+counts[opt.value];
 category.value=group;
 $('#count').textContent=saved.size;
 $('#favorites').setAttribute('aria-pressed',only);
 $('#filters').innerHTML=Object.entries(groups).map(([id,[name,i]])=>`<button data-group="${id}" aria-pressed="${id===group}">${icon(i)}${name}<span>${counts[id]}</span></button>`).join('');
 wine.hidden=group!=='wine'&&group!=='drink';
 const words=q.value.trim().split(/\s+/).map(norm);
 let rows=goods.filter(p=>(group==='all'||group===p.group)&&(!only||saved.has(p.key))&&words.every(w=>p.search.includes(w))&&(!wine.value||p.segment===wine.value||(p.colors&&p.colors.includes(wine.value)))&&(!mode.value||({picks:p.featured,warn:p.tag==='Есть оговорки',price:p.price,photos:p.image})[mode.value]));
 const options=storeOptions(rows);
 store.innerHTML=options;
 store.classList.toggle('chosen',!!selected);
 if(selected)rows=rows.filter(p=>matchesStore(p,selected)).map(atStore);
 const unit=(group==='wine'||group==='drink')?'л':group==='pasta'?'кг':'';
 order.options[1].text=unit?'Дешевле за '+unit:'Сначала дешевле';
 order.options[2].text=unit?'Дороже за '+unit:'Сначала дороже';
 const sortBy=unit?'sortPrice':'price';
 if(order.selectedIndex)rows.sort((a,b)=>Number(!!a.unavailable)-Number(!!b.unavailable)||(a[sortBy]&&b[sortBy]?(a[sortBy]-b[sortBy])*(order.selectedIndex===1?1:-1):Number(!a[sortBy])-Number(!b[sortBy])));
 $('#status').innerHTML=`<strong>${only?'Избранное':'Найдено'} · ${rows.length}</strong>`+(selected||only||q.value||group!=='all'||mode.value||order.selectedIndex?'<button data-reset>Сбросить</button>':'');
 const compact=order.selectedIndex||selected;
 const cards=compact?[]:rows.filter(p=>p.featured);
 const list=compact?rows:rows.filter(p=>!p.featured);
 const heading=selected?esc(selected):cards.length?'Другие товары из исследований':'Товары из исследований';
 const info=selected?'По данным исследований за декабрь 2026. Цены с пометкой «Ориентир обзора» могут относиться к другой сети. Наличие в конкретном магазине не проверено.':'Магазины и цены указаны на дату исследования. Проверьте наличие и условия акции перед покупкой.';
 const drinkBanner=group==='drink'?`<section class="drink-banner"><div><span class="db-badge">18+ · Гид и подборщик</span><h3>Не знаете, какую бутылку взять? Пройдите 3-шаговый квиз!</h3><p>Полный гид по молодому суслу (Маджари, Федервайсер, Бурчак), сравнение с обычным вином, осенний календарь, чек-лист у полки и фильтры по газации.</p></div><div class="db-actions"><a class="buy" href="wine-drink.html#quiz">Подобрать за 3 шага ${icon('arrow')}</a><a class="db-sec" href="wine-drink.html">Открыть полный гид</a></div></section>`:'';
 grid.innerHTML=drinkBanner+cards.map(card).join('')+(list.length?`<div class="listhead"><h2>${heading} · ${list.length}</h2><label class="store-picker">${icon('shop')}<select id="list-store" aria-label="Магазин в списке товаров">${options}</select></label><small>${info}</small></div><div class="entries">${list.map(row).join('')}</div>`:'');
 if(cards.length&&list.length)$('#status').insertAdjacentHTML('beforeend','<button data-jump>К списку ↓</button>');
 if(!rows.length)grid.innerHTML=`<section class="empty">${only&&!saved.size?'Нажмите на закладку в карточке, чтобы сохранить товар.':'Товаров не нашлось. Попробуйте другую категорию или запрос.'}</section>`;
}
const viewer=$('#viewer'),stage=$('.photo-stage'),magnify=$('#magnify');
const vPrev=$('#viewer-prev'),vNext=$('#viewer-next'),vCount=$('#viewer-counter'),vStrip=$('#viewer-strip'),vThumbs=$('#viewer-thumbs'),vSub=$('#viewer-sub'),vCredit=$('#photo-credit');
let activeViewerProduct=null,activeDetailProduct=null;

function formatCredit(p,slide){
 const source=slide?.credit||p.credit||links[p.photo?p.key:p.url||p.key];
 if(!source)return '';
 try{
  const label=(!slide?.credit&&p.photo)||(!slide?.credit&&p.shop)||domain(source);
  return `Фото — <a target="_blank" rel="noopener noreferrer" href="${esc(source)}">${esc(label)}</a>`;
 }catch{return '';}
}

function syncCardCarousel(key){
 const p=goods.find(x=>x.key===key);
 if(!p||!p.images.length)return;
 const cur=currentSlide(p);
 document.querySelectorAll(`[data-car-box="${CSS.escape(key)}"]`).forEach(box=>{
  const img=box.querySelector('img');
  if(img)img.src=cur.src;
  const badge=box.querySelector('.car-badge');
  if(badge)badge.textContent=`${cur.idx+1}/${p.images.length}`;
 });
}

function setSlide(key,idx){
 const p=goods.find(x=>x.key===key);
 if(!p||!p.images.length)return;
 const n=p.images.length;
 const next=((idx%n)+n)%n;
 slideIndex.set(key,next);
 syncCardCarousel(key);
 if(activeDetailProduct?.key===key&&dialog.open)updateDetailCarousel(p);
 if(activeViewerProduct?.key===key&&viewer.open)updateViewerSlide(p);
}

function stepSlide(key,delta){
 const cur=slideIndex.get(key)||0;
 setSlide(key,cur+delta);
}

function updateViewerSlide(product){
 const p=atStore(product);
 const cur=currentSlide(p);
 if(!cur)return;
 const multi=p.images.length>1;
 $('#photo-full').src=cur.src;
 $('#photo-full').alt=p.title+(cur.caption?' — '+cur.caption:'');
 magnify.setAttribute('aria-pressed','false');
 stage.scrollTop=stage.scrollLeft=0;
 vPrev.hidden=vNext.hidden=vCount.hidden=vStrip.hidden=!multi;
 if(multi){
  vCount.textContent=`${cur.idx+1} / ${p.images.length}`;
  vSub.textContent=cur.caption||`Вариант фото ${cur.idx+1} из ${p.images.length}`;
  vThumbs.innerHTML=p.images.map((im,i)=>`<button class="car-thumb" type="button" data-car-set="${p.key}" data-idx="${i}" aria-label="Фото ${i+1}${im.caption?' — '+esc(im.caption):''}" aria-current="${i===cur.idx}"><img src="${esc(im.src)}" alt=""></button>`).join('');
 }
 vCredit.innerHTML=formatCredit(p,cur);
}

function showPhoto(product){
 if(!product?.images?.length)return;
 activeViewerProduct=product;
 const p=atStore(product);
 $('#photo-title').textContent=p.title;
 $('#photo-type').textContent=[p.type,p.label].filter(Boolean).join(' · ');
 $('#photo-price').innerHTML=price(p);
 $('#photo-note').textContent=p.why;
 updateViewerSlide(product);
 viewer.showModal();
 viewer.scrollTop=stage.scrollTop=stage.scrollLeft=0;
}
vPrev.onclick=()=>activeViewerProduct&&stepSlide(activeViewerProduct.key,-1);
vNext.onclick=()=>activeViewerProduct&&stepSlide(activeViewerProduct.key,1);
magnify.onclick=e=>{
 const rect=magnify.getBoundingClientRect();
 const x=e.detail?(e.clientX-rect.left)/rect.width:0.5;
 const y=e.detail?(e.clientY-rect.top)/rect.height:0.5;
 const enlarge=magnify.getAttribute('aria-pressed')==='false';
 magnify.setAttribute('aria-pressed',String(enlarge));
 stage.scrollLeft=enlarge?x*magnify.offsetWidth-stage.clientWidth/2:0;
 stage.scrollTop=enlarge?y*magnify.offsetHeight-stage.clientHeight/2:0;
};
viewer.addEventListener('click',e=>{
 e.stopPropagation();
 const thumbBtn=e.target.closest('[data-car-set]');
 if(thumbBtn)return setSlide(thumbBtn.dataset.carSet,Number(thumbBtn.dataset.idx));
 if(e.target.closest('.close'))return viewer.close();
 if(e.target===viewer){
  const r=viewer.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();
 }
});
viewer.addEventListener('close',()=>{activeViewerProduct=null});
dialog.addEventListener('close',()=>{activeDetailProduct=null});

function updateDetailCarousel(p){
 const cur=currentSlide(p);
 if(!cur)return;
 const img=$('#detail .zoom img');
 if(img){img.src=cur.src;img.alt=p.title+(cur.caption?' — '+cur.caption:'');}
 const cnt=$('#detail .car-counter');
 if(cnt)cnt.textContent=`${cur.idx+1} / ${p.images.length}`;
 const cap=$('#detail .detail-car-caption');
 if(cap)cap.textContent=cur.caption||`Фото ${cur.idx+1} из ${p.images.length} — листайте, чтобы сравнить варианты`;
 $('#detail').querySelectorAll('.car-thumb').forEach((b,i)=>b.setAttribute('aria-current',String(i===cur.idx)));
 const foot=$('#detail-credit');
 if(foot){
  const cr=formatCredit(p,cur);
  foot.innerHTML=(cr?cr+' · ':'')+'Москва, декабрь 2026';
 }
}

function detailMedia(p){
 if(!p.images.length)return '';
 const cur=currentSlide(p);
 if(p.images.length===1)return photoButton(p,'zoom');
 return `<div class="detail-carousel" data-detail-car="${p.key}">
  <div class="detail-stage">
   ${photoButton(p,'zoom')}
   <button class="car-arrow prev" type="button" data-car="${p.key}" data-step="-1" aria-label="Предыдущее фото">‹</button>
   <button class="car-arrow next" type="button" data-car="${p.key}" data-step="1" aria-label="Следующее фото">›</button>
   <span class="car-counter">${cur.idx+1} / ${p.images.length}</span>
  </div>
  <div class="detail-car-meta">
   <div class="car-thumbs">${p.images.map((im,i)=>`<button class="car-thumb" type="button" data-car-set="${p.key}" data-idx="${i}" aria-label="Фото ${i+1}${im.caption?' — '+esc(im.caption):''}" aria-current="${i===cur.idx}"><img src="${esc(im.src)}" alt=""></button>`).join('')}</div>
   <p class="detail-car-caption">${esc(cur.caption||`Фото ${cur.idx+1} из ${p.images.length} — листайте, чтобы сравнить варианты`)}</p>
  </div>
 </div>`;
}

function show(product){
 activeDetailProduct=product;
 const p=atStore(product);
 const cur=currentSlide(p);
 const extraFeatured=p.featured?(p.drinkData?p.urls.slice(1):(p.urls||[])).map(u=>link(u,sellerName(u))).join(''):'';
 const more=p.featured?(p.altTitle?link(p.alt||links[p.key],p.altTitle):'')+extraFeatured:p.urls.slice(1).map(u=>link(u,sellerName(u))).join('');
 const creditHtml=p.images.length?formatCredit(p,cur):'';
 $('#detail').innerHTML=`${detailMedia(p)}<div class="type">${esc(p.type)} · ${esc(p.tag)}</div><h2>${esc(p.title)}</h2>${price(p)}<p>${esc(p.why)}</p>${p.hint?'<p>'+esc(p.hint)+'</p>':''}<strong>Перед покупкой</strong><p>${esc(p.note)}</p>
 ${store.value?outlet(p):''}
 <div class="actions">${store.value?'':shop(p)+more}${!p.image?link('https://yandex.ru/images/search?text='+encodeURIComponent(p.query),'Поиск фото'):''}</div>
 <p><a href="ПотребПедия.html#${p.group}${p.brief?'/brief':''}">${icon('book')} Читать исследование →</a>${p.group==='drink'?` &nbsp;·&nbsp; <a href="wine-drink.html#quiz">${icon('sparkle')} Подобрать в гиде →</a>`:''}</p>
 <small id="detail-credit">${creditHtml?creditHtml+' · ':''}Москва, декабрь 2026</small>`;
 dialog.showModal();dialog.scrollTop=0;
}

// Свайп для карусели на сенсорных экранах
function bindSwipe(el,getProduct){
 let sx=0,sy=0;
 el.addEventListener('touchstart',e=>{
  if(e.touches.length!==1)return;
  sx=e.touches[0].clientX;sy=e.touches[0].clientY;
 },{passive:true});
 el.addEventListener('touchend',e=>{
  const p=getProduct();
  if(!p||p.images.length<=1||!e.changedTouches.length)return;
  if(el===stage&&magnify.getAttribute('aria-pressed')==='true')return;
  const dx=e.changedTouches[0].clientX-sx;
  const dy=e.changedTouches[0].clientY-sy;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)stepSlide(p.key,dx<0?1:-1);
 },{passive:true});
}
bindSwipe(stage,()=>activeViewerProduct);
bindSwipe(dialog,()=>activeDetailProduct);

function reset(){only=false;group='all';q.value='';order.selectedIndex=0;store.value=wine.value=mode.value='';render()}
store.onchange=render;
grid.addEventListener('change',e=>{
 if(e.target.id!=='list-store')return;
 store.value=e.target.value;
 render();
 const target=store.value?$('.listhead'):$('.results');
 target.scrollIntoView({block:'start'});
 ($('#list-store')||store).focus({preventScroll:true});
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(btn?.classList.contains('close'))return dialog.close();
 if(e.target===dialog){
  const rect=dialog.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
  return;
 }
 if(!btn)return;
 const d=btn.dataset;
 if(d.car!==undefined)return stepSlide(d.car,Number(d.step));
 if(d.carSet!==undefined)return setSlide(d.carSet,Number(d.idx));
 if(d.jump!==undefined)return $('.listhead').scrollIntoView();
 if(d.top!==undefined)return window.scrollTo(0,0);
 if(d.photo)return showPhoto(goods.find(p=>p.key===d.photo));
 if(d.open)return show(goods.find(p=>p.key===d.open));
 if(d.reset!==undefined)return reset();
 if(d.group){group=d.group;wine.value='';if($('.results').getBoundingClientRect().top<0)$('.results').scrollIntoView()}
 if(btn.id==='favorites'){only=!only;wine.value=mode.value='';group='all';q.value=''}
 if(d.save){
  saved.has(d.save)?saved.delete(d.save):saved.add(d.save);
  try{localStorage.setItem('pp-saved',JSON.stringify([...saved]))}catch{}
 }
 render();
 if(d.save||d.group)document.querySelector(d.save?'[data-save="'+d.save+'"]':'[data-group="'+group+'"]')?.focus({preventScroll:true});
});
window.addEventListener('scroll',()=>{$('[data-top]').hidden=scrollY<650},{passive:true});
q.oninput=wine.onchange=mode.onchange=order.onchange=render;
document.addEventListener('keydown',e=>{
 if(viewer.open&&activeViewerProduct?.images.length>1&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
  e.preventDefault();return stepSlide(activeViewerProduct.key,e.key==='ArrowRight'?1:-1);
 }
 if(dialog.open&&!viewer.open&&activeDetailProduct?.images.length>1&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){
  e.preventDefault();return stepSlide(activeDetailProduct.key,e.key==='ArrowRight'?1:-1);
 }
 if(e.key==='/'&&!dialog.open&&!viewer.open&&document.activeElement!==q){e.preventDefault();q.focus()}
});
if(location.hash&&groups[location.hash.slice(1)])group=location.hash.slice(1);
render();
