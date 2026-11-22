/* ===================== НАСТРОЙКИ ДЕМО ===================== */
const SPLASH_MS      = 1500;  // сколько показывать заставку
const GOV_LOADING_MS = 2000;  // сколько длится загрузка Госуслуг после ввода кода
const PIN_LENGTH     = 4;     // длина кода (в бета-тесте подходит ЛЮБОЙ код)

/* Картинки на экране документа. Просто замени файлы в папке img/doc/
   (или поменяй пути). Если файла нет — на его месте останется загрузка. */
const DOC_IMAGES = {
    default: ['./img/doc/front.jpeg', './img/doc/back.jpeg'],
    // можно задать свои картинки для каждого документа:
    // 'Паспорт гражданина РК': ['./img/doc/passport1.png', './img/doc/passport2.png'],
};

/* ===================== ДАННЫЕ ===================== */
const ICON = n => `./img/icons/${n}.png`;
const GOS  = n => `./img/gos/${n}.svg`;

const SECTIONS = {
    shop:      { title: 'Магазин',   icon: 'shop',      text: 'Товары с доставкой и в рассрочку.',       items: ['Смартфоны и гаджеты', 'Бытовая техника', 'Одежда и обувь', 'Дом и сад', 'Красота и здоровье'] },
    bank:      { title: 'Мой Банк',  icon: 'bank',      text: 'Карты, счета и депозиты в одном месте.',  items: ['Kaspi Gold', 'Kaspi Red', 'Депозиты', 'Кредиты', 'Выписка по счёту'] },
    payments:  { title: 'Платежи',   icon: 'payments',  text: 'Оплата услуг без комиссии.',              items: ['Мобильная связь', 'Коммунальные услуги', 'Интернет и ТВ', 'Налоги и штрафы', 'Образование'] },
    transfers: { title: 'Переводы',  icon: 'transfers', text: 'Переводы по номеру телефона и на карты.', items: ['По номеру телефона', 'На карту другого банка', 'Между своими счетами', 'История переводов'] },
    magnum:    { title: 'Magnum',    icon: 'magnum',    text: 'Продукты с быстрой доставкой.',           items: ['Акции недели', 'Фрукты и овощи', 'Молочные продукты', 'Хлеб и выпечка', 'Напитки'] },
    travel:    { title: 'Travel',    icon: 'travel',    text: 'Билеты и отели по выгодным ценам.',       items: ['Авиабилеты', 'Ж/д билеты', 'Отели', 'Автобусы'] },
    gov:       { title: 'Госуслуги', icon: 'gov',       text: '', items: [] },
    kasper:    { title: 'Kasper',    icon: 'kasper',    text: 'Ваш умный помощник.',                     items: ['Задать вопрос', 'Подсказки', 'История диалогов'] },
    cart:      { title: 'Корзина',   icon: 'cart',      text: 'Товаров в корзине: 43.',                  items: [] }
};

const MESSAGES = [
    { name: 'Kaspi Банк',    time: '16:02', text: 'Платёж выполнен успешно.',      unread: 3 },
    { name: 'Kaspi Магазин', time: '14:40', text: 'Ваш заказ передан в доставку.', unread: 12 },
    { name: 'Magnum',        time: '11:15', text: 'Скидки на продукты до 30%.',    unread: 8 },
    { name: 'Госуслуги',     time: 'Вчера', text: 'Справка готова к получению.',   unread: 1 },
    { name: 'Kaspi Travel',  time: 'Вчера', text: 'Билеты на ближайшие даты.',     unread: 0 },
    { name: 'Kasper',        time: 'Пн',    text: 'Чем могу помочь сегодня?',      unread: 34 }
];

/* --- Госуслуги --- */
const GOV_DOCS = [
    { title: 'Удостоверение личности', img: 'card_id' },
    { title: 'Паспорт гражданина РК',  img: 'card_passport' },
    { title: 'Студенческий билет',     img: 'card_student' }
];

const GOV_CATS = [
    { id: 'popular', name: 'Популярные', icon: 'cat_popular' },
    { id: 'docs',    name: 'Справки',    icon: 'cat_docs' },
    { id: 'auto',    name: 'Авто',       icon: 'cat_auto' },
    { id: 'home',    name: 'Жильё',      icon: 'cat_home' },
    { id: 'family',  name: 'Семья',      icon: 'cat_family' },
    { id: 'tax',     name: 'Налоги',     icon: 'cat_tax' }
];

const GOV_SERVICES = {
    popular: [
        { t: 'Стать самозанятым',          s: 'Открыть счет и начать принимать оплату в Kaspi.kz', i: 's_self' },
        { t: 'Переоформление автомобиля',  s: '',                                                   i: 's_car' },
        { t: 'Прописка',                   s: 'Временная и постоянная',                             i: 's_reg' },
        { t: 'Справка о несудимости',      s: 'Получить онлайн за пару минут',                      i: 's_doc' },
        { t: 'Замена водительских прав',   s: '',                                                   i: 's_car' }
    ],
    docs: [
        { t: 'Справка о несудимости',      s: 'Получить онлайн за пару минут', i: 's_doc' },
        { t: 'Справка о доходах',          s: '',                              i: 's_doc' },
        { t: 'Справка с места жительства', s: '',                              i: 's_reg' },
        { t: 'Справка о составе семьи',    s: '',                              i: 's_family' }
    ],
    auto: [
        { t: 'Переоформление автомобиля',  s: '',                                i: 's_car' },
        { t: 'Замена водительских прав',   s: '',                                i: 's_car' },
        { t: 'Регистрация автомобиля',     s: 'Постановка на учёт',              i: 's_car' },
        { t: 'Штрафы ПДД',                 s: 'Проверить и оплатить',            i: 's_tax' }
    ],
    home: [
        { t: 'Прописка',                   s: 'Временная и постоянная',          i: 's_reg' },
        { t: 'Выписка из ЕГРН',            s: 'Сведения о недвижимости',         i: 's_doc' },
        { t: 'Регистрация аренды',         s: '',                                i: 's_reg' }
    ],
    family: [
        { t: 'Рождение ребёнка',           s: 'Свидетельство и пособия',         i: 's_family' },
        { t: 'Регистрация брака',          s: '',                                i: 's_family' },
        { t: 'Пособия и выплаты',          s: '',                                i: 's_tax' }
    ],
    tax: [
        { t: 'Налоговая задолженность',    s: 'Проверить и оплатить',            i: 's_tax' },
        { t: 'Налоговый вычет',            s: '',                                i: 's_tax' },
        { t: 'Стать самозанятым',          s: 'Открыть счет и начать принимать оплату в Kaspi.kz', i: 's_self' }
    ]
};

/* ===================== ПОМОЩНИКИ ===================== */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let toastTimer;
function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('toast--show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('toast--show'), 1800);
}

/* ===================== ЗАСТАВКА ===================== */
window.addEventListener('load', () => {
    const splash = $('#splash');
    setTimeout(() => {
        splash.classList.add('splash--hide');
        setTimeout(() => splash.remove(), 400);
    }, SPLASH_MS);
});

/* ===================== СТЕК ЭКРАНОВ (работает с кнопкой «Назад») ===================== */
const layers = [];   // функции закрытия открытых экранов, верхний — последний

function pushLayer(closeFn) {
    layers.push(closeFn);
    history.pushState({ layer: layers.length }, '');
}
function swapTopLayer(closeFn) {
    layers[layers.length - 1] = closeFn;
    history.replaceState({ layer: layers.length }, '');
}
function backOne()        { if (layers.length) history.back(); }
function closeAllLayers() { if (layers.length) history.go(-layers.length); }

window.addEventListener('popstate', e => {
    const depth = (e.state && e.state.layer) || 0;
    while (layers.length > depth) layers.pop()();
});

/* ===================== ВКЛАДКИ ===================== */
function showTab(name) {
    $$('.view').forEach(v => v.classList.toggle('view--active', v.id === 'view-' + name));
    $$('.tab').forEach(tab => {
        const on = tab.dataset.tab === name;
        tab.classList.toggle('tab--active', on);
        const img = $('img', tab);
        img.src = on ? img.dataset.on : img.dataset.off;
    });
    window.scrollTo(0, 0);
}
$$('.tab').forEach(tab => tab.addEventListener('click', () => {
    closeAllLayers();
    showTab(tab.dataset.tab);
}));

/* ===================== СПИСКИ (сообщения, сервисы) ===================== */
$('#messagesList').innerHTML = MESSAGES.map((m, i) => `
    <li><button class="list__item" data-msg="${i}">
        <span class="list__ico list__ico--dot">${esc(m.name[0])}</span>
        <span class="list__main">
            <div class="list__title">${esc(m.name)}</div>
            <div class="list__sub">${esc(m.text)}</div>
        </span>
        <span class="list__side">
            <span class="list__time">${esc(m.time)}</span>
            ${m.unread ? `<span class="list__unread">${m.unread}</span>` : '<span class="list__unread list__unread--empty"></span>'}
        </span>
    </button></li>`).join('');

$('#servicesList').innerHTML = Object.entries(SECTIONS).filter(([k]) => k !== 'cart').map(([k, s]) => `
    <li><button class="list__item" data-open="${k}">
        <span class="list__ico"><img src="${ICON(s.icon)}" alt="" style="height:30px;width:auto"></span>
        <span class="list__main"><div class="list__title">${esc(s.title)}</div></span>
        <span class="list__chev"></span>
    </button></li>`).join('');

/* ===================== ВНУТРЕННЯЯ СТРАНИЦА ===================== */
const page = $('#page');
let pageOpen = false;
let govTimer = null;

function skeletonLines(n = 4) {
    return `<div class="page__sk">${Array.from({ length: n }, (_, i) =>
        `<div class="skeleton sk-line" style="width:${100 - i * 12}%"></div>`).join('')}</div>`;
}

function showPage(title, html, { tabs = false, center = false, swap = false } = {}) {
    $('#pageTitle').textContent = title;
    $('#pageBody').innerHTML = html;
    page.classList.toggle('page--tabs', tabs);
    page.classList.toggle('page--center', center);
    page.scrollTop = 0;
    page.classList.add('page--open');
    page.setAttribute('aria-hidden', 'false');
    if (!pageOpen) {
        pageOpen = true;
        swap ? swapTopLayer(hidePage) : pushLayer(hidePage);
    }
}

function hidePage() {
    clearTimeout(govTimer);
    page.classList.remove('page--open');
    page.setAttribute('aria-hidden', 'true');
    pageOpen = false;
}

function openSection(key) {
    if (key === 'gov') { openPin(); return; }
    const s = SECTIONS[key];
    if (!s) return;
    const rows = s.items.map(it => `
        <li><button class="list__item" data-soon="${esc(it)}">
            <span class="list__main"><div class="list__title">${esc(it)}</div></span>
            <span class="list__chev"></span>
        </button></li>`).join('');
    showPage(s.title, `
        <div class="page__hero"><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></div>
        ${rows ? `<ul class="list" style="margin-top:14px">${rows}</ul>` : skeletonLines(6)}
    `);
}

function openMessage(i) {
    const m = MESSAGES[i];
    showPage(m.name, `
        <div class="page__hero"><h2>${esc(m.name)}</h2><p>${esc(m.time)}</p></div>
        <div class="page__hero"><p style="color:#222;font-size:16px">${esc(m.text)}</p></div>
        ${skeletonLines(3)}
    `);
}

$('#backBtn').addEventListener('click', backOne);

/* ===================== КОД ДОСТУПА ===================== */
const pinEl = $('#pin');
let pinCode = '';
let pinBusy = false;

(function buildPad() {
    const keys = ['1','2','3','4','5','6','7','8','9','fp','0','bs'];
    $('#pinPad').innerHTML = keys.map(k => {
        if (k === 'fp') return `<button class="pin__key" data-k="fp" type="button" aria-label="Отпечаток пальца"><img src="${GOS('fingerprint')}" alt=""></button>`;
        if (k === 'bs') return `<button class="pin__key pin__key--bs" data-k="bs" type="button" aria-label="Стереть"><img src="${GOS('backspace')}" alt=""></button>`;
        return `<button class="pin__key" data-k="${k}" type="button">${k}</button>`;
    }).join('');
})();

function renderDots() {
    $$('#pinDots i').forEach((d, i) => d.classList.toggle('on', i < pinCode.length));
}

function openPin() {
    pinCode = ''; pinBusy = false; renderDots();
    pinEl.classList.add('pin--open');
    pinEl.setAttribute('aria-hidden', 'false');
    pushLayer(hidePin);
}
function hidePin() {
    pinEl.classList.remove('pin--open');
    pinEl.setAttribute('aria-hidden', 'true');
}

function pinInput(k) {
    if (pinBusy) return;
    if (k === 'bs') { pinCode = pinCode.slice(0, -1); renderDots(); return; }
    if (k === 'fp') { pinCode = '0'.repeat(PIN_LENGTH); }       // отпечаток = вход
    else if (pinCode.length < PIN_LENGTH) { pinCode += k; }
    renderDots();
    if (pinCode.length === PIN_LENGTH) {
        pinBusy = true;
        setTimeout(pinSuccess, 260);   // бета-тест: подходит любой код
    }
}

function pinSuccess() {
    if (!pinEl.classList.contains('pin--open')) return;
    hidePin();
    startGov();
}

$('#pinPad').addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (b) pinInput(b.dataset.k);
});
$('#pinClose').addEventListener('click', backOne);
$('#pinLogout').addEventListener('click', backOne);
$('#pinForgot').addEventListener('click', () => toast('Бета-тест: подойдёт любой код из 4 цифр'));
document.addEventListener('keydown', e => {
    if (!pinEl.classList.contains('pin--open')) return;
    if (/^[0-9]$/.test(e.key)) pinInput(e.key);
    else if (e.key === 'Backspace') pinInput('bs');
});

/* ===================== ГОСУСЛУГИ: загрузка → экран услуг ===================== */
function govSkeleton() {
    const widths = [86, 78, 90, 72, 84, 80, 88];
    return `<div class="gl">
        <div class="skeleton gl__bar" style="height:36px"></div>
        <div class="skeleton gl__bar" style="height:42px;margin-top:12px"></div>
        <div class="gl__cards"><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>
        <div class="gl__sep"></div>
        ${widths.map(w => `<div class="gl__row"><div class="skeleton"></div><div class="skeleton" style="width:${w}%"></div></div>`).join('')}
    </div>`;
}

function startGov() {
    // заменяем экран кода экраном загрузки (в истории остаётся один шаг)
    showPage('Госуслуги', govSkeleton(), { tabs: true, center: true, swap: true });
    clearTimeout(govTimer);
    govTimer = setTimeout(() => {
        $('#pageBody').innerHTML = govHTML();
        initGov();
    }, GOV_LOADING_MS);
}

function govHTML() {
    return `
    <div class="seg" id="govSeg">
        <button class="seg__btn seg__btn--on" data-g="all" type="button">Все услуги</button>
        <button class="seg__btn" data-g="mine" type="button">Мои заявки</button>
    </div>
    <div id="govAll">
        <label class="gsearch"><img src="${GOS('search_s')}" alt=""><input id="govSearch" type="search" placeholder="Поиск по Госуслугам" autocomplete="off"></label>
        <div class="gdocs">${GOV_DOCS.map(d => `
            <button class="gdoc" data-doc="${esc(d.title)}" type="button"><img src="${GOS(d.img)}" alt=""><span>${esc(d.title)}</span></button>`).join('')}
        </div>
        <button class="gall" data-soon="Все документы" type="button">Все документы<i></i></button>
        <div class="gsep"></div>
        <div class="gcats" id="govCats">${GOV_CATS.map((c, i) => `
            <button class="gcat${i === 0 ? ' gcat--on' : ''}" data-cat="${c.id}" type="button"><span class="gcat__ico"><img src="${GOS(c.icon)}" alt=""></span>${esc(c.name)}</button>`).join('')}
        </div>
        <h2 class="gtitle" id="govTitle">Популярные услуги</h2>
        <div id="govList"></div>
    </div>
    <div id="govMine" hidden>
        <div class="gempty">У вас пока нет заявок.<br>Оформите услугу — она появится здесь.</div>
    </div>`;
}

function initGov() {
    let cat = 'popular';
    let query = '';

    const renderList = () => {
        const q = query.trim().toLowerCase();
        let items;
        if (q) {
            const all = Object.values(GOV_SERVICES).flat();
            const seen = new Set();
            items = all.filter(s => s.t.toLowerCase().includes(q) && !seen.has(s.t) && seen.add(s.t));
            $('#govTitle').textContent = 'Результаты поиска';
        } else {
            items = GOV_SERVICES[cat];
            $('#govTitle').textContent = cat === 'popular' ? 'Популярные услуги' : GOV_CATS.find(c => c.id === cat).name;
        }
        $('#govList').innerHTML = items.length ? items.map(s => `
            <button class="gitem" data-soon="${esc(s.t)}" type="button">
                <span class="gitem__ico"><img src="${GOS(s.i)}" alt=""></span>
                <span class="gitem__main"><div class="gitem__t">${esc(s.t)}</div>${s.s ? `<div class="gitem__s">${esc(s.s)}</div>` : ''}</span>
                <span class="gitem__chev"></span>
            </button>`).join('') : '<div class="gempty">Ничего не найдено</div>';
    };
    renderList();

    $('#govSeg').addEventListener('click', e => {
        const b = e.target.closest('[data-g]');
        if (!b) return;
        $$('#govSeg .seg__btn').forEach(x => x.classList.toggle('seg__btn--on', x === b));
        $('#govAll').hidden  = b.dataset.g !== 'all';
        $('#govMine').hidden = b.dataset.g !== 'mine';
    });

    $('#govCats').addEventListener('click', e => {
        const b = e.target.closest('[data-cat]');
        if (!b) return;
        cat = b.dataset.cat; query = ''; $('#govSearch').value = '';
        $$('#govCats .gcat').forEach(x => x.classList.toggle('gcat--on', x === b));
        renderList();
    });

    $('#govSearch').addEventListener('input', e => { query = e.target.value; renderList(); });
}

/* ===================== ДОКУМЕНТ: вечная загрузка ===================== */
const docEl = $('#doc');
let docOpen = false;

function docBody(kind, title) {
    if (kind === 'req') return skeletonLines(6);
    const imgs = DOC_IMAGES[title] || DOC_IMAGES.default;
    return imgs.map(src => `<div class="doc__card skeleton"><img src="${esc(src)}" alt=""></div>`).join('');
}

function bindDocImages() {
    $$('#docBody .doc__card img').forEach(img => {
        const done = () => img.parentElement.classList.remove('skeleton');
        if (img.complete && img.naturalWidth) done();
        else img.addEventListener('load', done, { once: true });   // нет файла = остаётся загрузка
    });
}

function openDoc(title) {
    $('#docTitle').textContent = title;
    $$('#docSeg .seg__btn').forEach((b, i) => b.classList.toggle('seg__btn--on', i === 0));
    $('#docBody').innerHTML = docBody('doc', title);
    bindDocImages();
    docEl.classList.add('doc--open');
    docEl.setAttribute('aria-hidden', 'false');
    if (!docOpen) { docOpen = true; pushLayer(hideDoc); }
}
function hideDoc() {
    docEl.classList.remove('doc--open');
    docEl.setAttribute('aria-hidden', 'true');
    docOpen = false;
}

$('#docBack').addEventListener('click', backOne);
$('#docSeg').addEventListener('click', e => {
    const b = e.target.closest('[data-d]');
    if (!b) return;
    $$('#docSeg .seg__btn').forEach(x => x.classList.toggle('seg__btn--on', x === b));
    $('#docBody').innerHTML = docBody(b.dataset.d, $('#docTitle').textContent);
    bindDocImages();
});
$('#docShow').addEventListener('click', () => toast('Документ загружается…'));
$('#docSend').addEventListener('click', () => toast('Документ загружается…'));

/* ===================== ОБЩИЙ ОБРАБОТЧИК КЛИКОВ ===================== */
document.addEventListener('click', e => {
    const open = e.target.closest('[data-open]');
    if (open) { openSection(open.dataset.open); return; }

    const msg = e.target.closest('[data-msg]');
    if (msg) { openMessage(+msg.dataset.msg); return; }

    const doc = e.target.closest('[data-doc]');
    if (doc) { openDoc(doc.dataset.doc); return; }

    const soon = e.target.closest('[data-soon]');
    if (soon) { toast(`«${soon.dataset.soon}» — скоро будет доступно`); }
});

/* ===================== ПОИСК И КАМЕРА (главная) ===================== */
$('#searchForm').addEventListener('submit', e => {
    e.preventDefault();
    const q = $('#searchInput').value.trim();
    if (!q) { toast('Введите запрос'); return; }
    $('#searchInput').blur();
    showPage('Поиск', `
        <div class="page__hero"><h2>Результаты по запросу</h2><p>«${esc(q)}»</p></div>
        <div class="skeleton wide" style="margin-top:20px"></div>
        ${skeletonLines(5)}
    `);
});

$('#cameraBtn').addEventListener('click', () => $('#cameraInput').click());
$('#cameraInput').addEventListener('change', e => {
    const f = e.target.files[0];
    if (f) toast('Фото выбрано: ' + f.name);
    e.target.value = '';
});

$('#qrBtn').addEventListener('click', async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast('Камера недоступна в этом браузере'); return; }
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        stream.getTracks().forEach(t => t.stop());
        toast('Камера доступна');
    } catch {
        toast('Нет доступа к камере');
    }
});

/* ===================== ПОЛНЫЙ ЭКРАН (без адресной строки браузера) ===================== */
// 1) Если приложение установлено на главный экран — браузерных панелей уже нет (см. manifest.webmanifest).
// 2) В обычной вкладке (Chrome на Android) разворачиваем на весь экран по первому касанию.
const isInstalled = ['fullscreen', 'standalone'].some(m => matchMedia(`(display-mode: ${m})`).matches);
if (!isInstalled) {
    document.addEventListener('pointerup', () => {
        const el = document.documentElement;
        const req = el.requestFullscreen || el.webkitRequestFullscreen;
        if (!req || document.fullscreenElement) return;
        try { const p = req.call(el, { navigationUI: 'hide' }); if (p && p.catch) p.catch(() => {}); } catch {}
    }, { once: true });
}

// service worker (работает только на https:// или localhost, при открытии файла просто пропускается)
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
}
