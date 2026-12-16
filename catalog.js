const $=s=>document.querySelector(s);
const paths={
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
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ё/g,'е').replace(/[^a-zа-я0-9]/g,'');
const aliases={chateau:'шато',tamagne:'тамань',merlot:'мерло',chardonnay:'шардоне',sauvignon:'совиньон',cabernet:'каберне',riesling:'рислинг',rkatsiteli:'ркацители',myskhako:'мысхако',gruner:'грюнер',spaghetti:'спагетти',makfa:'макфа',barilla:'барилла',fanagoria:'фанагория',vino:'вино'};
for(const p of goods){
 p.featured=picks.includes(p);
 p.segment=p.segment||({r:'Красное',w:'Белое',s:'Группа А',gr:'Группа А',mil:'Наборы и серии',set:'Наборы и серии',aji2:'E621',mou:'Универсальные',gar:'До 6 тыс.'})[p.key];
 p.image=p.image||photos[p.key];
 p.sortPrice=p.price;
 if(p.group==='wine'&&p.price){
  p.sortPrice=null;
  const vol=p.type.match(/([0-9,]+) л/);
  if(vol){
   p.sortPrice=Math.round(p.price/Number(vol[1].replace(',','.')));
   if(!p.unit)p.unit=(p.max?'от ':'')+p.sortPrice+' ₽/л';
  }
 }
 if(p.group==='pasta'&&p.featured)p.sortPrice=p.key==='s'?149:125;
 p.query=p.title+' '+({grinders:'мясорубка',wine:'вино '+p.segment,cutlery:'столовые приборы',pasta:'макароны',umami:'приправа'})[p.group];
 p.search=norm([groups[p.group][0],p.title,p.type,p.why,p.shop,p.tag,p.segment,p.title.replaceAll("М","M"),p.title.replaceAll("M","М"),p.key==='s'?'Шебекинские №2':'',p.key==='w'?'Шардоне Совиньон Бианка Платовский':'',p.key==='r'?'Анчелотта':''].join(' '));
 for(const [a,b] of Object.entries(aliases)){
  if(p.search.includes(a))p.search+=b;
  else if(p.search.includes(b))p.search+=a;
 }
}
const money=n=>n.toLocaleString('ru-RU');
const price=p=>p.price?`<div class="price">${p.key==='r'?'от ':''}${money(p.price)}${p.max?'–'+money(p.max):''} ₽ <small>${esc(p.unit)}</small></div>`:'<small>Цена не указана</small>';
const link=(url,name)=>`<a class="buy" target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(name)} ${icon('arrow')}</a>`;
const domain=url=>new URL(url).hostname.replace(/^www\./,'');
const shop=p=>p.featured?link(links[p.url||p.key],p.shop):p.urls.length?link(p.urls[0],domain(p.urls[0])):link('https://yandex.ru/search/?text='+encodeURIComponent('купить '+p.query+' Москва'),'Поиск цен');
const photo=p=>`<img loading="lazy" src="${esc(p.image)}" alt="${esc(p.title)}">`;
const mark=p=>`<button class="mark" aria-label="В избранное — ${esc(p.title)}" data-save="${p.key}" aria-pressed="${saved.has(p.key)}">${icon('save')}</button>`;
const q=$('#query'),dialog=$('dialog'),grid=$('#grid'),order=$('#order'),mode=$('#mode'),wine=$('#wine');
function card(p){
 return `<article class="${p.key}">
 <button class="pic" data-open="${p.key}">${photo(p)}</button>
 <span class="tag">${icon('star')}${p.tag}</span>${mark(p)}
 <div class="body"><div class="type">${p.type}</div><h2><button data-open="${p.key}">${p.title}</button></h2>${price(p)}<p>${p.why}</p>
 <div class="actions">${shop(p)}<button data-open="${p.key}">Подробнее</button></div></div></article>`
}
function row(p){
 return `<article class="entry ${p.group}"><button class="thumb" data-open="${p.key}" aria-label="Подробнее о товаре ${esc(p.title)}">${p.image?photo(p):icon(groups[p.group][1])}</button>
 <div class="summary"><div class="type">${esc(p.type)}${p.tag==='Есть оговорки'?'<b>Есть оговорки</b>':''}</div>
 <h2><button data-open="${p.key}">${esc(p.title)}</button></h2><p>${esc(p.why)}</p></div>
 <div class="cost">${price(p)}<button data-open="${p.key}">Подробнее →</button></div>${mark(p)}</article>`
}
function render(){
 $('#count').textContent=saved.size;
 $('#favorites').setAttribute('aria-pressed',only);
 $('#filters').innerHTML=Object.entries(groups).map(([id,[name,i]])=>`<button data-group="${id}" aria-pressed="${id===group}">${icon(i)}${name}</button>`).join('');
 wine.hidden=group!=='wine';
 const words=q.value.trim().split(/\s+/).map(norm);
 let rows=goods.filter(p=>(group==='all'||group===p.group)&&(!only||saved.has(p.key))&&words.every(w=>p.search.includes(w))&&(!wine.value||p.segment===wine.value)&&(!mode.value||({picks:p.featured,warn:p.tag==='Есть оговорки',price:p.price,photos:p.image})[mode.value]));
 const unit=group==='wine'?'л':group==='pasta'?'кг':'';
 order.options[1].text=unit?'Дешевле за '+unit:'Сначала дешевле';
 order.options[2].text=unit?'Дороже за '+unit:'Сначала дороже';
 const sortBy=unit?'sortPrice':'price';
 if(order.selectedIndex)rows.sort((a,b)=>a[sortBy]&&b[sortBy]?(a[sortBy]-b[sortBy])*(order.selectedIndex===1?1:-1):Number(!a[sortBy])-Number(!b[sortBy]));
 $('#status').innerHTML=`<strong>${only?'Избранное':'Найдено'} · ${rows.length}</strong>`+(only||q.value||group!=='all'||mode.value||order.selectedIndex?'<button data-reset>Сбросить</button>':'');
 const cards=order.selectedIndex?[]:rows.filter(p=>p.featured);
 const list=order.selectedIndex?rows:rows.filter(p=>!p.featured);
 grid.innerHTML=cards.map(card).join('')+(list.length?`<div class="listhead"><h2>${cards.length?'Другие товары из исследований':'Товары из исследований'} · ${list.length}</h2><small>Включая альтернативы и исключённые из рейтинга позиции. Откройте товар, чтобы увидеть ссылки.</small></div><div class="entries">${list.map(row).join('')}</div>`:'');
 if(cards.length&&list.length)$('#status').insertAdjacentHTML('beforeend','<button data-jump>К списку ↓</button>');
 if(!rows.length)grid.innerHTML=`<section class="empty">${only&&!saved.size?'Нажмите на закладку в карточке, чтобы сохранить товар.':'Товаров не нашлось. Попробуйте другую категорию или запрос.'}</section>`;
}
function show(p){
 const more=p.featured?(p.altTitle?link(p.alt||links[p.key],p.altTitle):''):p.urls.slice(1).map(u=>link(u,domain(u))).join('');
 const source=p.credit||links[p.photo?p.key:p.url||p.key];
 $('#detail').innerHTML=`${p.image?`<div class="zoom">${photo(p)}</div>`:''}<div class="type">${esc(p.type)} · ${esc(p.tag)}</div><h2>${esc(p.title)}</h2>${price(p)}<p>${esc(p.why)}</p><strong>Перед покупкой</strong><p>${esc(p.note)}</p>
 <div class="actions">${shop(p)}${more}${!p.image?link('https://yandex.ru/images/search?text='+encodeURIComponent(p.query),'Поиск фото'):''}</div>
 <p><a href="ПотребПедия.html#${p.group}${p.brief?'/brief':''}">${icon('book')} Читать исследование →</a></p>
 <small>${p.image?`Фото — <a target="_blank" rel="noopener" href="${esc(source)}">${esc(p.photo||p.shop||domain(source))}</a> · `:''}Москва, декабрь 2026</small>`;
 dialog.showModal();dialog.scrollTop=0;
}

function reset(){only=false;group='all';q.value='';order.selectedIndex=0;wine.value=mode.value='';render()}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(e.target===dialog||btn?.classList.contains('close'))dialog.close();
 if(!btn)return;
 const d=btn.dataset;
 if(d.jump!==undefined)return $('.listhead').scrollIntoView();
 if(d.top!==undefined)return window.scrollTo(0,0);
 if(d.open)return show(goods.find(p=>p.key===d.open));
 if(d.reset!==undefined)return reset();
 if(d.group){group=d.group;wine.value=''}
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
document.addEventListener('keydown',e=>{if(e.key==='/'&&!dialog.open&&document.activeElement!==q){e.preventDefault();q.focus()}});
render();
