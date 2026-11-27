/* =========================================================
   ГРАНАТ — общая логика прототипа интернет-магазина
   (аналог WooCommerce: товары, вариации, корзина, заказы)
   ========================================================= */

const PRODUCTS = [
  {
    id: 1, name: 'Футболка хлопковая «Red Label»', brand: 'Nike', type: 'brand',
    cat: 'Футболки', price: 500, sale: 400, colors: ['Красный', 'Черный'],
    sizes: ['S', 'M', 'L', 'XL'], img: 'tshirt-red.jpg',
    tags: ['новинка', 'распродажа', 'лето 2024'],
    short: 'Плотный хлопок, свободный крой, яркий красный цвет.',
    desc: 'Футболка из плотного хлопка 100% с мягкой обработкой полотна. Свободный крой, усиленные швы и выразительный красный оттенок — база мужского гардероба на каждый день. Выполнена по лекалам бренда Nike, посадка комфортная и в спорте, и в повседневной носке.'
  },
  {
    id: 2, name: 'Футболка базовая однотонная', brand: '', type: 'ordinary',
    cat: 'Футболки', price: 350, sale: null, colors: ['Белый', 'Черный'],
    sizes: ['S', 'M', 'L', 'XL'], img: 'tshirt-white.jpg',
    tags: ['базовое', 'лето 2024'],
    short: 'Простая футболка без логотипов — достойное качество по доступной цене.',
    desc: 'Обычная базовая футболка без брендовой наценки. Хлопковое полотно 180 г/м², классический ворот, аккуратная строчка. Отлично подходит для повседневной носки и как нижний слой.'
  },
  {
    id: 3, name: 'Рубашка Oxford slim fit', brand: 'Tommy Hilfiger', type: 'brand',
    cat: 'Рубашки', price: 2400, sale: 1900, colors: ['Синий', 'Белый'],
    sizes: ['S', 'M', 'L', 'XL'], img: 'shirt-blue.jpg',
    tags: ['новинка', 'распродажа'],
    short: 'Фирменная рубашка из хлопка с тонкой отделкой и приталенным силуэтом.',
    desc: 'Рубашка из хлопкового оксфорда с приталенным кроем slim fit. Ворот button-down, контрастная строчка и резервные пуговицы в комплекте. Подойдёт и для офиса, и для встреч в городе.'
  },
  {
    id: 4, name: 'Рубашка летняя легкая', brand: '', type: 'ordinary',
    cat: 'Рубашки', price: 1600, sale: 1290, colors: ['Красный', 'Синий'],
    sizes: ['S', 'M', 'L', 'XL'], img: 'shirt-red.jpg',
    tags: ['распродажа', 'лето 2024'],
    short: 'Лёгкая рубашка из смесовой ткани для жарких дней.',
    desc: 'Невесомая рубашка из хлопка с добавлением вискозы. Не мнётся, хорошо дышит и легко стирается. Красный цвет делает образ заметным.'
  },
  {
    id: 5, name: 'Джинсы прямые классические', brand: '', type: 'ordinary',
    cat: 'Брюки', price: 1800, sale: null, colors: ['Синий', 'Черный'],
    sizes: ['S', 'M', 'L', 'XL'], img: 'jeans-blue.jpg',
    tags: ['базовое'],
    short: 'Прямые джинсы из плотного денима без брендового логотипа.',
    desc: 'Классические прямые джинсы из плотного денима 12,5 унций. Умереная посадка, пять карманов, прочная фурнитура. Универсальная вещь, которая сочетается с футболкой и рубашкой.'
  },
  {
    id: 6, name: 'Кроссовки Street Runner', brand: 'Adidas', type: 'brand',
    cat: 'Обувь', price: 4500, sale: 3900, colors: ['Черный', 'Красный'],
    sizes: ['S', 'M', 'L', 'XL'], img: 'sneakers.jpg',
    tags: ['новинка', 'распродажа'],
    short: 'Городские кроссовки с амортизирующей подошвой и контрастными вставками.',
    desc: 'Городские кроссовки Adidas с амортизирующей подошвой и износостойким верхом из экокожи и текстиля. Контрастные красные вставки, удобная колодка и усиленный задник.'
  },
  {
    id: 7, name: 'Куртка-бомбер «Гранат»', brand: 'Levi\'s', type: 'brand',
    cat: 'Верхняя одежда', price: 6900, sale: null, colors: ['Красный', 'Черный'],
    sizes: ['S', 'M', 'L', 'XL'], img: 'jacket-red.jpg',
    tags: ['новинка'],
    short: 'Фирменный бомбер насыщенного красного цвета с водоотталкивающей пропиткой.',
    desc: 'Куртка-бомбер Levi\'s из плотного полиэстера с водоотталкивающей пропиткой. Резинка по низу и манжетам, два боковых кармана, удобная подкладка. Насыщенный красный — главный цвет коллекции.'
  },
  {
    id: 8, name: 'Худи с капюшоном', brand: '', type: 'ordinary',
    cat: 'Верхняя одежда', price: 2200, sale: 1790, colors: ['Черный', 'Красный'],
    sizes: ['S', 'M', 'L', 'XL'], img: 'hoodie.jpg',
    tags: ['распродажа'],
    short: 'Тёплое худи с глубоким капюшоном и карманом-кенгуру.',
    desc: 'Худи из футерованного хлопка с начёсом. Глубокий капюшон на завязках, карман-кенгуру, плотные манжеты. Обычная, но очень удобная вещь на каждый день.'
  },
  {
    id: 9, name: 'Часы наручные хронограф', brand: 'Casio', type: 'brand',
    cat: 'Аксессуары', price: 5600, sale: null, colors: ['Черный'],
    sizes: ['S', 'M', 'L', 'XL'], img: 'watch.jpg',
    tags: ['новинка'],
    short: 'Надёжные наручные часы с хронографом и стальным ремешком.',
    desc: 'Часы Casio с кварцевым механизмом, хронографом и подсветкой. Стальной ремешок, минеральное стекло, водозащита 50 м. Аксессуар, который добавляет образу уверенности.'
  },
  {
    id: 10, name: 'Ремень кожаный классический', brand: '', type: 'ordinary',
    cat: 'Аксессуары', price: 1200, sale: null, colors: ['Черный', 'Красный'],
    sizes: ['S', 'M', 'L', 'XL'], img: 'belt.jpg',
    tags: ['базовое'],
    short: 'Ремень из натуральной кожи с металлической пряжкой.',
    desc: 'Классический ремень из натуральной кожи шириной 35 мм. Простая металлическая пряжка, аккуратная прошивка по краю. Подходит к джинсам и брюкам.'
  },
  {
    id: 11, name: 'Кепка бейсбольная', brand: 'Nike', type: 'brand',
    cat: 'Аксессуары', price: 1500, sale: null, colors: ['Красный', 'Черный'],
    sizes: ['S', 'M', 'L', 'XL'], img: 'cap.jpg',
    tags: ['лето 2024'],
    short: 'Кепка с изогнутым козырьком и регулируемой застёжкой.',
    desc: 'Кепка Nike из хлопкового твила с структурированной передней частью. Изогнутый козырёк, вышитые люверсы и регулируемая застёжка сзади.'
  },
  {
    id: 12, name: 'Рюкзак городской', brand: '', type: 'ordinary',
    cat: 'Аксессуары', price: 2900, sale: 2450, colors: ['Черный'],
    sizes: ['S', 'M', 'L', 'XL'], img: 'backpack.jpg',
    tags: ['распродажа'],
    short: 'Вместительный городской рюкзак с отделением для ноутбука.',
    desc: 'Рюкзак из плотного нейлона с отделением для ноутбука до 15", двумя наружными карманами и удобными лямками. Водоотталкивающее покрытие и светоотражающие элементы.'
  }
];

const CATEGORIES = ['Футболки', 'Рубашки', 'Брюки', 'Обувь', 'Верхняя одежда', 'Аксессуары'];
const ALL_COLORS = ['Красный', 'Синий', 'Черный', 'Белый'];
const ALL_SIZES = ['S', 'M', 'L', 'XL'];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const money = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
const image = file => 'assets/' + file;
const product = id => PRODUCTS.find(p => p.id === Number(id));
const getParam = key => new URLSearchParams(location.search).get(key);

/* ---------- Корзина (localStorage) ---------- */
function loadCart() {
  try { return JSON.parse(localStorage.getItem('granat_cart')) || []; }
  catch (e) { return []; }
}
function saveCart(cart) {
  localStorage.setItem('granat_cart', JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const n = loadCart().reduce((sum, i) => sum + i.qty, 0);
  $$('#cart-count').forEach(el => { el.textContent = n; });
}
function addToCart(id, size, color, qty = 1) {
  const p = product(id);
  if (!p) return;
  const cart = loadCart();
  const line = cart.find(i => i.id === p.id && i.size === size && i.color === color);
  if (line) line.qty += qty;
  else cart.push({ id: p.id, size: size || p.sizes[0], color: color || p.colors[0], qty: qty });
  saveCart(cart);
  toast('«' + p.name + '» добавлен в корзину');
}
function cartSubtotal() {
  return loadCart().reduce((sum, i) => {
    const p = product(i.id);
    return sum + (p ? (p.sale || p.price) * i.qty : 0);
  }, 0);
}
function shippingCost(subtotal) { return subtotal >= 2000 ? 0 : 300; }
function deliveryCost(subtotal, method) {
  if (method === 'pickup') return 0;
  if (method === 'paid') return 300;
  return subtotal >= 2000 ? 0 : 300; // бесплатная доступна только от 2000 ₽
}

let toastTimer;
function toast(message) {
  let el = $('#toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* ---------- Карточка товара ---------- */
function cardHTML(p) {
  const sale = p.sale ? `<span class="price-old">${money(p.price)}</span><strong>${money(p.sale)}</strong>`
                      : `<strong>${money(p.price)}</strong>`;
  const badges = (p.sale ? `<span class="badge badge-sale">−${Math.round((1 - p.sale / p.price) * 100)}%</span>` : '') +
                 (p.tags.includes('новинка') ? '<span class="badge badge-new">Новинка</span>' : '');
  const label = p.type === 'brand' ? p.brand : 'обычная вещь';
  return `<article class="card">
    <a class="card-img-wrap" href="product.html?id=${p.id}">
      <img src="${image(p.img)}" alt="${p.name}">
    </a>
    <div class="card-badges">${badges}</div>
    <div class="card-body">
      <span class="card-cat">${p.cat} · ${label}</span>
      <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <div class="card-price">${sale}</div>
      <button class="btn btn--red btn--sm" data-add="${p.id}">В корзину</button>
    </div>
  </article>`;
}

/* ---------- Главная ---------- */
function renderHome() {
  $('#featured-grid').innerHTML = PRODUCTS.slice(0, 8).map(cardHTML).join('');
  $('#sale-grid').innerHTML = PRODUCTS.filter(p => p.sale).slice(0, 4).map(cardHTML).join('');
  const catPhotos = {
    'Футболки': 'tshirt-red.jpg', 'Рубашки': 'shirt-blue.jpg', 'Брюки': 'jeans-blue.jpg',
    'Обувь': 'sneakers.jpg', 'Верхняя одежда': 'jacket-red.jpg', 'Аксессуары': 'watch.jpg'
  };
  const plural = (n, one, few, many) => {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  };
  $('#home-cats').innerHTML = CATEGORIES.map(c => {
    const count = PRODUCTS.filter(p => p.cat === c).length;
    return `<a class="cat-tile reveal" href="catalog.html?cat=${encodeURIComponent(c)}"
      style="background-image:linear-gradient(90deg,rgba(255,255,255,.92),rgba(255,255,255,.62)),url('assets/${catPhotos[c]}')">
      <h3>${c}</h3><span>${count} ${plural(count, 'товар', 'товара', 'товаров')}</span><span class="arrow">→</span>
    </a>`;
  }).join('');
}

/* ---------- Каталог ---------- */
function renderCatalog() {
  const params = new URLSearchParams(location.search);
  const initialCat = params.get('cat');
  const search = (params.get('s') || '').trim().toLowerCase();

  $('#filter-cats').innerHTML = CATEGORIES.map(c =>
    `<label><input type="checkbox" name="cat" value="${c}" ${initialCat === c ? 'checked' : ''}> ${c}<span class="count">${PRODUCTS.filter(p => p.cat === c).length}</span></label>`
  ).join('');
  $('#filter-types').innerHTML = `
    <label><input type="checkbox" name="type" value="brand"> Брендовые</label>
    <label><input type="checkbox" name="type" value="ordinary"> Обычные</label>`;
  $('#filter-colors').innerHTML = ALL_COLORS.map(c =>
    `<label><input type="checkbox" name="color" value="${c}"> ${c}</label>`).join('');
  $('#filter-sizes').innerHTML = ALL_SIZES.map(s =>
    `<label><input type="checkbox" name="size" value="${s}"> ${s}</label>`).join('');

  if (search) {
    $('#catalog-title').textContent = 'Результаты поиска';
    $('#search-note').innerHTML = `По запросу «<b>${escapeHTML(search)}</b>» найдено товаров: <span id="catalog-count-inline">0</span>`;
  }

  const grid = $('#catalog-grid');
  function apply() {
    const cats = $$('input[name="cat"]:checked').map(i => i.value);
    const types = $$('input[name="type"]:checked').map(i => i.value);
    const colors = $$('input[name="color"]:checked').map(i => i.value);
    const sizes = $$('input[name="size"]:checked').map(i => i.value);
    const min = parseFloat($('#price-min').value) || 0;
    const max = parseFloat($('#price-max').value) || Infinity;
    const sort = $('#sort').value;

    let list = PRODUCTS.filter(p => {
      const price = p.sale || p.price;
      if (cats.length && !cats.includes(p.cat)) return false;
      if (types.length && !types.includes(p.type)) return false;
      if (colors.length && !colors.some(c => p.colors.includes(c))) return false;
      if (sizes.length && !sizes.some(s => p.sizes.includes(s))) return false;
      if (price < min || price > max) return false;
      if (search && !(p.name + ' ' + p.desc + ' ' + p.brand + ' ' + p.tags.join(' ')).toLowerCase().includes(search)) return false;
      return true;
    });

    if (sort === 'cheap') list.sort((a, b) => (a.sale || a.price) - (b.sale || b.price));
    if (sort === 'expensive') list.sort((a, b) => (b.sale || b.price) - (a.sale || a.price));
    if (sort === 'new') list.sort((a, b) => Number(b.tags.includes('новинка')) - Number(a.tags.includes('новинка')));

    grid.innerHTML = list.length ? list.map(cardHTML).join('')
      : '<div class="empty">Товары не найдены. Попробуйте изменить фильтры.</div>';
    $('#catalog-count').textContent = list.length;
    const inline = $('#catalog-count-inline');
    if (inline) inline.textContent = list.length;

    const chips = [];
    [...cats, ...types, ...colors, ...sizes].forEach(v => chips.push(`<span class="chip">${v}</span>`));
    $('#active-filters').innerHTML = chips.join('');
  }
  $$('.sidebar input, #sort').forEach(el => el.addEventListener('change', apply));
  $('#reset-filters').addEventListener('click', () => {
    $$('.sidebar input[type="checkbox"]').forEach(i => { i.checked = false; });
    $('#price-min').value = '';
    $('#price-max').value = '';
    apply();
  });
  apply();
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- Страница товара ---------- */
function renderProduct() {
  const p = product(getParam('id') || 1);
  if (!p) return;
  document.title = p.name + ' — ГРАНАТ';
  $('#p-title').textContent = p.name;
  $('#p-img').src = image(p.img);
  $('#p-img').alt = p.name;
  $('#p-thumbs').innerHTML = [p.img, 'jacket-red.jpg', 'store.jpg'].map((f, i) =>
    `<button class="${i === 0 ? 'active' : ''}" data-img="${f}"><img src="${image(f)}" alt="Фото ${i + 1}"></button>`).join('');
  $('#p-cat').textContent = p.cat;
  $('#p-brand').innerHTML = p.type === 'brand' ? `Бренд: <b>${p.brand}</b>` : 'Обычная вещь (без бренда)';
  $('#p-price').innerHTML = p.sale
    ? `<span class="price-old">${money(p.price)}</span><strong>${money(p.sale)}</strong>`
    : `<strong>${money(p.price)}</strong>`;
  $('#p-short').textContent = p.short;
  $('#p-desc').textContent = p.desc;
  $('#p-sizes').innerHTML = p.sizes.map((s, i) =>
    `<label><input type="radio" name="p-size" value="${s}" ${i === 0 ? 'checked' : ''}><span>${s}</span></label>`).join('');
  $('#p-color').innerHTML = p.colors.map((c, i) =>
    `<option value="${c}" ${i === 0 ? 'selected' : ''}>${c}</option>`).join('');
  $('#p-sku').textContent = 'GR-' + String(p.id).padStart(4, '0');
  $('#p-attrs').innerHTML = `
    <tr><th>Категория</th><td>${p.cat}</td></tr>
    <tr><th>Бренд</th><td>${p.type === 'brand' ? p.brand : 'обычная вещь'}</td></tr>
    <tr><th>Цвет</th><td>${p.colors.join(', ')}</td></tr>
    <tr><th>Размер</th><td>${p.sizes.join(', ')}</td></tr>
    <tr><th>Артикул (SKU)</th><td>GR-${String(p.id).padStart(4, '0')}</td></tr>
    <tr><th>Наличие</th><td>В наличии в магазине, г. Абакан</td></tr>`;
  $('#p-tags').innerHTML = p.tags.map(t => `<a href="catalog.html">${t}</a>`).join('');
  $('#p-related').innerHTML = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4).map(cardHTML).join('');
  $('#p-breadcrumb').textContent = p.name;
  $('#p-cat-link').textContent = p.cat;
  $('#p-cat-link').href = 'catalog.html?cat=' + encodeURIComponent(p.cat);

  $('#p-thumbs').addEventListener('click', e => {
    const btn = e.target.closest('[data-img]');
    if (!btn) return;
    $('#p-img').src = image(btn.dataset.img);
    $$('#p-thumbs button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
  $('#p-add').addEventListener('click', () => {
    const size = ($('input[name="p-size"]:checked') || {}).value || p.sizes[0];
    const color = $('#p-color').value;
    const qty = Math.max(1, parseInt($('#p-qty').value, 10) || 1);
    addToCart(p.id, size, color, qty);
  });
  $$('.tab-nav button').forEach(btn => btn.addEventListener('click', () => {
    $$('.tab-nav button').forEach(b => b.classList.remove('active'));
    $$('.tab-panel').forEach(panel => panel.classList.remove('active'));
    btn.classList.add('active');
    $('#tab-' + btn.dataset.tab).classList.add('active');
  }));
}

/* ---------- Корзина ---------- */
let cartListenersAttached = false;
function renderCart() {
  const cart = loadCart();
  const wrap = $('#cart-items');
  if (!cart.length) {
    wrap.innerHTML = '<div class="empty">Корзина пуста. <a href="catalog.html" style="color:var(--red);font-weight:700">Перейти в каталог →</a></div>';
    $('#cart-summary').innerHTML = '';
    return;
  }
  wrap.innerHTML = cart.map((line, index) => {
    const p = product(line.id);
    if (!p) return '';
    const price = p.sale || p.price;
    return `<div class="cart-item">
      <a href="product.html?id=${p.id}"><img class="cart-item-img" src="${image(p.img)}" alt="${p.name}"></a>
      <div><h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <div class="attrs">${p.cat} · Цвет: ${line.color} · Размер: ${line.size}</div></div>
      <div class="qty-control">
        <button data-dec="${index}">−</button>
        <input type="number" min="1" value="${line.qty}" data-qty="${index}">
        <button data-inc="${index}">+</button>
      </div>
      <div class="price">${money(price * line.qty)}</div>
      <button class="remove-btn" data-remove="${index}" title="Удалить">×</button>
    </div>`;
  }).join('');

  const subtotal = cartSubtotal();
  const ship = shippingCost(subtotal);
  $('#cart-summary').innerHTML = `
    <h3>Итого</h3>
    <div class="summary-row"><span>Товары (${cart.reduce((s, i) => s + i.qty, 0)} шт.)</span><span>${money(subtotal)}</span></div>
    <div class="summary-row"><span>Доставка</span><span>${ship ? money(ship) : 'Бесплатно'}</span></div>
    <div class="shipping-hint">${ship
      ? `До бесплатной доставки осталось ${money(2000 - subtotal)}`
      : 'Вы получили бесплатную доставку — заказ от 2000 ₽'}</div>
    <div class="summary-row total"><span>Итого</span><b>${money(subtotal + ship)}</b></div>
    <a href="checkout.html" class="btn btn--red btn--block" style="margin-top:18px">Оформить заказ</a>
    <a href="catalog.html" class="btn btn--outline btn--block" style="margin-top:10px">Продолжить покупки</a>`;

  if (cartListenersAttached) return;
  cartListenersAttached = true;
  wrap.addEventListener('click', e => {
    const c = loadCart();
    const dec = e.target.closest('[data-dec]');
    const inc = e.target.closest('[data-inc]');
    const rem = e.target.closest('[data-remove]');
    if (dec) c[dec.dataset.dec].qty = Math.max(1, c[dec.dataset.dec].qty - 1);
    if (inc) c[inc.dataset.inc].qty += 1;
    if (rem) c.splice(rem.dataset.remove, 1);
    if (dec || inc || rem) { saveCart(c); renderCart(); }
  });
  wrap.addEventListener('change', e => {
    const input = e.target.closest('[data-qty]');
    if (!input) return;
    const c = loadCart();
    c[input.dataset.qty].qty = Math.max(1, parseInt(input.value, 10) || 1);
    saveCart(c);
    renderCart();
  });
}

/* ---------- Оформление заказа ---------- */
function renderCheckout() {
  const cart = loadCart();
  if (!cart.length) {
    $('#checkout-content').innerHTML = '<div class="empty">Корзина пуста. <a href="catalog.html" style="color:var(--red);font-weight:700">Вернуться в каталог →</a></div>';
    return;
  }
  $('#checkout-lines').innerHTML = cart.map(line => {
    const p = product(line.id);
    const price = p.sale || p.price;
    return `<div class="order-line"><span>${p.name}<br><small class="muted">${line.color}, ${line.size} · ${line.qty} шт.</small></span><span>${money(price * line.qty)}</span></div>`;
  }).join('');

  function selectedDelivery() {
    const radio = $('input[name="delivery"]:checked');
    return radio ? radio.value : 'free';
  }
  function updateTotals() {
    const subtotal = cartSubtotal();
    const ship = deliveryCost(subtotal, selectedDelivery());
    $('#order-subtotal').textContent = money(subtotal);
    $('#order-shipping').textContent = ship ? money(ship) : 'Бесплатно';
    $('#order-total').textContent = money(subtotal + ship);
  }
  $$('input[name="delivery"]').forEach(r => r.addEventListener('change', updateTotals));
  updateTotals();

  $('#checkout-form').addEventListener('submit', e => {
    e.preventDefault();
    const orders = loadOrders();
    const number = 'ГР-' + String(Date.now()).slice(-6);
    const fd = new FormData(e.target);
    const subtotal = cartSubtotal();
    const ship = deliveryCost(subtotal, fd.get('delivery'));
    orders.unshift({
      number: number,
      date: new Date().toLocaleString('ru-RU'),
      customer: fd.get('first') + ' ' + fd.get('last'),
      phone: fd.get('phone'),
      email: fd.get('email'),
      city: fd.get('city'),
      address: fd.get('address'),
      delivery: fd.get('delivery'),
      payment: fd.get('payment'),
      items: cart.map(i => ({ name: product(i.id).name, qty: i.qty, color: i.color, size: i.size })),
      total: subtotal + ship,
      status: 'Новый'
    });
    localStorage.setItem('granat_orders', JSON.stringify(orders));
    saveCart([]);
    $('#checkout-content').innerHTML = `
      <div class="success-box">
        <div class="tick">✓</div>
        <h2>Заказ № ${number} принят!</h2>
        <p class="muted">Мы свяжемся с вами по указанному телефону для подтверждения.<br>
        Адрес магазина: г. Абакан, ул. Северная, 17, ТЦ «Абакан Плаза», 2 этаж.</p>
        <a href="account.html" class="btn btn--red">Посмотреть заказ</a>
        <a href="index.html" class="btn btn--outline">На главную</a>
      </div>`;
  });
}

function loadOrders() {
  try { return JSON.parse(localStorage.getItem('granat_orders')) || []; }
  catch (e) { return []; }
}

/* ---------- Личный кабинет / заказы ---------- */
let accountListenersAttached = false;
function renderAccount() {
  const orders = loadOrders();
  const box = $('#orders-box');
  if (!orders.length) {
    box.innerHTML = '<div class="empty">Заказов пока нет. <a href="catalog.html" style="color:var(--red);font-weight:700">Сделать первый заказ →</a></div>';
    return;
  }
  box.innerHTML = `<table class="order-table">
    <thead><tr><th>Заказ</th><th>Дата</th><th>Покупатель</th><th>Состав</th><th>Сумма</th><th>Статус</th><th></th></tr></thead>
    <tbody>${orders.map((o, i) => `<tr>
      <td><b>${o.number}</b></td>
      <td>${o.date}</td>
      <td>${escapeHTML(o.customer)}<br><small class="muted">${escapeHTML(o.phone)}</small></td>
      <td>${o.items.map(it => `${it.name} ×${it.qty}`).join('<br>')}</td>
      <td><b>${money(o.total)}</b></td>
      <td><span class="status ${o.status === 'Выполнен' ? 'done' : ''}">${o.status}</span></td>
      <td><button class="status-btn" data-order="${i}">${o.status === 'Выполнен' ? 'Вернуть в новые' : 'Выполнен'}</button></td>
    </tr>`).join('')}</tbody>
  </table>`;
  if (accountListenersAttached) return;
  accountListenersAttached = true;
  box.addEventListener('click', e => {
    const btn = e.target.closest('[data-order]');
    if (!btn) return;
    const all = loadOrders();
    const i = btn.dataset.order;
    all[i].status = all[i].status === 'Выполнен' ? 'Новый' : 'Выполнен';
    localStorage.setItem('granat_orders', JSON.stringify(all));
    toast('Статус заказа обновлён');
    renderAccount();
  });
}

/* ---------- Форма обратной связи ---------- */
function initFeedback() {
  const form = $('#feedback-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    $('#feedback-message').textContent = 'Спасибо! Ваше сообщение отправлено — мы ответим в ближайшее время.';
    form.reset();
  });
}

/* ---------- Запуск ---------- */
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  const toggle = $('.mobile-toggle');
  if (toggle) toggle.addEventListener('click', () => $('.main-nav').classList.toggle('open'));

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-add]');
    if (btn) addToCart(btn.dataset.add);
  });

  const page = document.body.dataset.page;
  if (page === 'home') renderHome();
  if (page === 'catalog') renderCatalog();
  if (page === 'product') renderProduct();
  if (page === 'cart') renderCart();
  if (page === 'checkout') renderCheckout();
  if (page === 'account') renderAccount();
  initFeedback();
});
