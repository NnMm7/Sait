"use strict";
/* ТЕМА */
const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function setTheme(theme) {
    html.setAttribute("data-theme", theme);
    try { localStorage.setItem("bg-theme", theme); } catch (err) {}
}

(function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem("bg-theme"); } catch (err) {}
    if (saved === "dark" || saved === "light") setTheme(saved);
    else if (window.matchMedia("(prefers-color-scheme: dark)").matches) setTheme("dark");
})();

themeToggle.addEventListener("click", () => {
    setTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

window.matchMedia("(prefers-color-scheme: dark)")
    .addEventListener?.("change", e => {
        let saved = null;
        try { saved = localStorage.getItem("bg-theme"); } catch (err) {}
        if (!saved) setTheme(e.matches ? "dark" : "light");
    });
/* ДАННЫЕ */
const COLLECTIONS = {
    spring: {
        id: "spring",
        title: "Весенний сад",
        tagline: "Украшения с цветочными мотивами",
        description: "Коллекция «Весенний сад» — это история о пробуждении природы. Натуральные хризолиты, серебро 925 пробы и лёгкие цветочные формы создают ощущение свежести и весеннего света. Каждое украшение собирается вручную в нашей мастерской.",
        emoji: "🌷",
        gradient: ["#ffeaa7", "#d6336c"],
        image: "img/floyvers.jpg"
    },
    green: {
        id: "green",
        title: "Зелёный луч",
        tagline: "Украшения с хризолитами",
        description: "Коллекция «Зелёный луч» — о гармонии и спокойствии. Итальянское золото 585 пробы, вставки камней и зелёные акценты. Украшения этой линии подходят на каждый день и на особые случаи.",
        emoji: "🌿",
        gradient: ["#d4f0e0", "#3f8a55"],
        image: "img/greenlych1.jpg"
    },
    citrine: {
        id: "citrine",
        title: "Солнечные цветы",
        tagline: "Украшения с цитрином",
        description: "Коллекция «Солнечные цветы» — тёплое сияние в каждом лепестке. Натуральный цитрин медово-жёлтого оттенка, золото 585 пробы и цветочные мотивы в оправе. Украшения этой линии дарят ощущение солнечного утра и подходят как для повседневных образов, так и для особых случаев.",
        emoji: "🌻",
        gradient: ["#fff8e1", "#e6b93a"],
        image: "img/colnce.jpg"
    },
    pearl: {
        id: "pearl",
        title: "Жемчужный сад",
        tagline: "Украшения с жемчугом",
        description: "Коллекция «Жемчужный сад» — нежность и элегантность. Натуральный жемчуг, серебро и золото, плавные линии. Идеальный выбор для подарка и для повседневного образа.",
        emoji: "🦪",
        gradient: ["#fff8e1", "#d4f0e0"],
        image: "img/gemchyg.jpg"
    }
};

const PROMOTIONS = [
    { id: "spring-sale", title: "Весенняя распродажа", description: "Скидки до 15% на серьги и подвески коллекции «Весенний сад».", emoji: "🌸", discount: 15, filter: { collection: "spring" } },
    { id: "golden-week", title: "Золотая неделя", description: "Скидка 15% на все золотые кольца. Только до конца месяца.", emoji: "💍", discount: 15, filter: { category: "rings" } },
    { id: "citrine-week", title: "Солнечное цветение", description: "Скидка 12% на кольца и браслеты с цитрином из коллекции «Солнечные цветы». Только до конца месяца.", emoji: "🌻", discount: 12, filter: { collection: "citrine" } },
    { id: "pearl-gift", title: "Подарок с жемчугом", description: "При покупке украшения с жемчугом — подарочная упаковка бесплатно.", emoji: "🎁", discount: 0, filter: { collection: "pearl" } }
];

const ARTICLES = [
    {
        id: "gems-guide", title: "Гид по драгоценным камням", tag: "Камни", emoji: "💎",
        excerpt: "Хризолит, рубин, жемчуг — чем они отличаются и как выбрать украшение.",
        image: "",
        content: `
            <p>Драгоценные камни — это сердце любого украшения. В Blooming Garden мы используем натуральные камни, каждый из которых имеет свой характер и историю.</p>
            <h2>Хризолит</h2>
            <p>Хризолит — камень весеннего света. Его зелёный цвет напоминает молодую листву. Хорошо сочетается с серебром 925 пробы и подходит для повседневных украшений.</p>
            <h2>Цитрин</h2>
            <p>Цитрин — камень солнечного света и тепла. Его медово-жёлтый оттенок напоминает спелый лимон и создаёт ощущение уюта. Хорошо сочетается с золотом 585 пробы и подходит как для повседневных, так и для вечерних образов. Мы используем цитрины ручной огранки.</p>
            <h2>Жемчуг</h2>
            <p>Жемчуг — символ нежности и элегантности. Натуральный жемчуг требует бережного ухода: храните его отдельно от других украшений и протирайте мягкой тканью.</p>
            <h2>Как выбрать камень</h2>
            <ul>
                <li>Учитывайте цвет кожи и стиль одежды</li>
                <li>Для повседневных украшений выбирайте хризолит и жемчуг</li>
                <li>Для особых случаев — цитрин и бриллиант</li>
                <li>Проверяйте сертификат на натуральность камня</li>
            </ul>
        `
    },
    {
        id: "silver-care", title: "Как ухаживать за серебром", tag: "Уход", emoji: "✨",
        excerpt: "Простые правила, которые сохранят блеск ваших украшений на годы.",
        image: "",
        content: `
            <p>Серебро 925 пробы — благородный металл, который со временем может тускнеть. Вот несколько простых правил, которые помогут сохранить блеск украшений Blooming Garden.</p>
            <h2>Правила ухода</h2>
            <ul>
                <li>Снимайте украшения перед душем, бассейном и уборкой</li>
                <li>Храните серебро в закрытой коробочке или специальном мешочке</li>
                <li>Протирайте мягкой тканью после каждого использования</li>
                <li>Не используйте агрессивные химические средства</li>
            </ul>
            <h2>Чистка</h2>
            <p>Для чистки используйте специальные салфетки для серебра или мягкий мыльный раствор. После чистки тщательно протрите украшение насухо.</p>
            <h2>Хранение</h2>
            <p>Храните украшения отдельно друг от друга, чтобы избежать царапин. Идеально — в фирменной коробочке Blooming Garden с мягким вкладышем.</p>
        `
    },
    {
        id: "gift-guide", title: "Как выбрать украшение в подарок", tag: "Подарки", emoji: "🎁",
        excerpt: "Советы, которые помогут подобрать украшение, которое действительно порадует.",
        image: "",
        content: `
            <p>Украшение — это личный подарок. Чтобы он действительно порадовал, важно учитывать несколько моментов.</p>
            <h2>Учитывайте стиль</h2>
            <p>Понаблюдайте, какие украшения человек носит каждый день: минималистичные или заметные, серебро или золото. Это поможет выбрать подходящий вариант.</p>
            <h2>Размер имеет значение</h2>
            <p>Для колец важно знать размер. Если не уверены — выбирайте подвеску или серьги: они универсальны.</p>
            <h2>Подарочная упаковка</h2>
            <p>В Blooming Garden каждое украшение кладём в фирменную коробочку с мягким вкладышем. Это делает подарок особенным.</p>
            <h2>Топ-3 идеи</h2>
            <ul>
                <li>Серьги-пусеты — универсальный подарок</li>
                <li>Подвеска с камнем — личный и заметный</li>
                <li>Браслет с жемчугом — нежный и элегантный</li>
            </ul>
        `
    }
];

const PRODUCTS = [
    { id: 1,  name: "Серьги с хризолитами", category: "earrings", collection: "green", price: 4500, oldPrice: 5300, emoji: "💎", desc: "Серебро 925 пробы, натуральные хризолиты.", badge: "Хит",image: "img/sergihriz.jpg" },
    { id: 2, name: "Серебряные пусеты", category: "earrings", collection: "spring", price: 3200, oldPrice: null, emoji: "✨", desc : "Лёгкие пусеты на каждый день.", badge: "", image: "img/pysetaaa.jpg" },
    { id: 3, name: "Серьги «Лепесток»", category: "earrings", collection: "spring", price: 3900, oldPrice: null, emoji: "🌸", desc: "Нежный цветочный дизайн без прокола.", badge: "Новинка", image: "img/sergilepest.jpg" },
    { id: 4, name: "Золотое кольцо с хризолитом", category: "rings", collection: "green", price: 10200, oldPrice: 12000, emoji: "💍", desc: "Золото 585 пробы, точная посадка.", badge: "Хит", image: "img/zolkol.jpg" },
    { id: 5, name: "Кольцо с цитрином", category: "rings", collection: "citrine", price: 12800, oldPrice: 14500, emoji: "🌻", desc: "Светло-жёлтый цитрин в золотой оправе.", badge: "Хит", image: "img/kolcocitrinami.jpg" },
    { id: 6, name: "Кольцо «Жемчужный сад»", category: "rings", collection: "pearl", price: 8330, oldPrice: 9800, emoji: "🦪", desc: "Итальянское золото, жемчужные вставки.", badge: "Скидка 15%", image: "img/kolcisgemch.jpg" },
    { id: 7, name: "Подвеска с хризолитом", category: "pendants", collection: "green", price: 6630, oldPrice: 7800, emoji: "🌿", desc: "Нежная подвеска с цветочными мотивами.", badge: "Хит", image: "img/podvskamnem.jpg" },
    { id: 8, name: "Подвеска с жемчугом", category: "pendants", collection: "pearl", price: 5400, oldPrice: null, emoji: "🫧", desc: "Жемчуг и серебро 925 пробы.", badge: "", image: "img/gemchpod.jpg" },
    { id: 9, name: "Подвеска «Весенний луч»", category: "pendants", collection: "spring", price: 5270, oldPrice: 6200, emoji: "☀️", desc: "Позолоченная подвеска ручной работы.", badge: "Новинка", image: "img/kole.jpg" },
    { id: 10, name: "Браслет с жемчугом", category: "bracelets",collection: "pearl", price: 6500, oldPrice: null, emoji: "📿", desc: "Жемчужный браслет с надёжным креплением.", badge: "", image: "img/gemchbraslet.jpg" },
    { id: 11, name: "Браслет-лепестки", category: "bracelets",collection: "spring", price: 4100, oldPrice: null, emoji: "⛓️", desc: "Тонкая итальянская цепочка.", badge: "Хит", image: "img/lepest.jpg" },
    { id: 12, name: "Браслет «Солнечный луч»", category: "bracelets",collection: "citrine", price: 7200, oldPrice: null, emoji: "🌞", desc: "Цитрины и позолоченные звенья, ручная работа.", badge: "", image: "img/bra.jpg" }
];

const CATEGORY_NAMES = { earrings: "Серьги", rings: "Кольца", pendants: "Подвески", bracelets: "Браслеты" };
/* СОСТОЯНИЕ */
const STORAGE_KEYS = { cart: "bg-cart", wishlist: "bg-wishlist" };

function loadFromStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (err) { return fallback; }
}
function saveToStorage(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) {}
}

const state = {
    filter: "all",
    collection: "all",
    onlySale: false,
    sort: "default",
    search: "",
    cart: loadFromStorage(STORAGE_KEYS.cart, []),
    cartFilter: "all",
    cartCollection: "all",
    wishlist: loadFromStorage(STORAGE_KEYS.wishlist, [])
};
/* УТИЛИТЫ */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const formatPrice = n => n.toLocaleString("ru-RU") + " ₽";

function showToast(message) {
    const area = $("#toastArea");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    area.appendChild(toast);
    setTimeout(() => {
        toast.classList.add("out");
        toast.addEventListener("animationend", () => toast.remove(), { once: true });
    }, 2600);
}
/* СЛОТ ДЛЯ КАРТИНКИ ИЛИ ЭМОДЗИ */
function mediaSlotHTML(item, opts = {}) {
    const alt = opts.alt || item.name || item.title || "";

    if (item.image && item.image.trim() !== "") {
        return `
            <div class="media-slot">
                <img src="${item.image}"
                     alt="${alt}"
                     loading="lazy"
                     decoding="async"
                     onerror="this.style.display='none'; this.parentElement.innerHTML='<span class=\\'emoji-fallback\\'>${item.emoji || '💎'}</span>';">
            </div>
        `;
    }
    return `
        <div class="media-slot">
            <span class="emoji-fallback" aria-hidden="true">${item.emoji || "💎"}</span>
        </div>
    `;
}
/* КАРТОЧКА ТОВАРА */
function productCardHTML(p) {
    const badges = [];
    if (p.badge === "Хит") badges.push('<span class="product-badge bestseller">Хит</span>');
    if (p.badge === "Новинка") badges.push('<span class="product-badge new">Новинка</span>');
    if (p.oldPrice) badges.push('<a href="#/catalog" data-sale-link="1" class="product-badge sale">Скидка</a>');
    if (p.badge && !["Хит","Новинка"].includes(p.badge) && !p.oldPrice)
        badges.push(`<span class="product-badge">${p.badge}</span>`);

    const priceHTML = p.oldPrice
        ? `<div class="product-price-wrap"><span class="product-price-old">${formatPrice(p.oldPrice)}</span><span class="product-price">${formatPrice(p.price)}</span></div>`
        : `<div class="product-price-wrap"><span class="product-price">${formatPrice(p.price)}</span></div>`;

    const isWished = state.wishlist.some(item => item.id === p.id);
    const wishIcon = isWished ? "♥" : "♡";
    const wishColor = isWished ? "red" : "var(--pink)";

    return `
        <div class="product-media">
            ${mediaSlotHTML(p, { alt: p.name })}
            <div class="product-badges">${badges.join("")}</div>
        </div>
        <div class="product-body">
            <div class="product-cat">${CATEGORY_NAMES[p.category]} · ${COLLECTIONS[p.collection].title}</div>
            <h3 class="product-name">${p.name}</h3>
            <p class="product-desc">${p.desc}</p>
            <div class="product-footer">
                ${priceHTML}
                <div style="display:flex; gap:0.5rem; align-items:center;">
                    <button class="wish-btn" data-id="${p.id}" aria-label="В избранное" style="background:none; border:none; font-size:1.2rem; cursor:pointer; color:${wishColor};">${wishIcon}</button>
                    <button class="add-btn" data-id="${p.id}">В корзину</button>
                </div>
            </div>
        </div>
    `;
}
/* ФИЛЬТР КАТАЛОГА */
function getVisibleProducts(extraFilter = null) {
    let list = PRODUCTS.slice();
    const f = extraFilter || {};
    const catFilter = f.category || state.filter;
    const collFilter = f.collection || state.collection;
    const saleOnly = f.onlySale !== undefined ? f.onlySale : state.onlySale;

    if (catFilter && catFilter !== "all") list = list.filter(p => p.category === catFilter);
    if (collFilter && collFilter !== "all") list = list.filter(p => p.collection === collFilter);
    if (saleOnly) list = list.filter(p => p.oldPrice);

    if (state.search.trim()) {
        const q = state.search.trim().toLowerCase();
        list = list.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.desc.toLowerCase().includes(q) ||
            CATEGORY_NAMES[p.category].toLowerCase().includes(q) ||
            COLLECTIONS[p.collection].title.toLowerCase().includes(q)
        );
    }
    const sort = f.sort || state.sort;
    switch (sort) {
        case "price-asc":  list.sort((a, b) => a.price - b.price); break;
        case "price-desc": list.sort((a, b) => b.price - a.price); break;
        case "hits":       list.sort((a, b) => (b.badge === "Хит" ? 1 : 0) - (a.badge === "Хит" ? 1 : 0)); break;
    }
    return list;
}
/* КОРЗИНА */
function addToCart(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;
    const existing = state.cart.find(item => item.id === id);
    if (existing) existing.qty++;
    else state.cart.push({
        id, name: product.name, price: product.price, qty: 1,
        emoji: product.emoji, image: product.image,
        category: product.category, collection: product.collection
    });
    saveToStorage(STORAGE_KEYS.cart, state.cart);
    renderCart(); animateBadge();
    showToast(`«${product.name}» добавлено в корзину`);
}

function changeQty(id, delta) {
    const item = state.cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty < 1) state.cart = state.cart.filter(i => i.id !== id);
    saveToStorage(STORAGE_KEYS.cart, state.cart);
    renderCart();
}

function removeFromCart(id) {
    state.cart = state.cart.filter(i => i.id !== id);
    saveToStorage(STORAGE_KEYS.cart, state.cart);
    renderCart();
}

function getFilteredCartItems() {
    return state.cart.filter(item => {
        if (state.cartFilter !== "all" && item.category !== state.cartFilter) return false;
        if (state.cartCollection !== "all" && item.collection !== state.cartCollection) return false;
        return true;
    });
}

function renderCart() {
    const body  = $("#cartItems");
    const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const count = state.cart.reduce((s, i) => s + i.qty, 0);

    $("#cartBadge").textContent = count;
    $("#cartTotal").textContent = formatPrice(total);

    if (state.cart.length === 0) {
        body.innerHTML = `<p class="cart-empty">Корзина пуста.<br>Добавьте украшения из каталога 🌸</p>`;
        return;
    }
    const visibleItems = getFilteredCartItems();
    if (visibleItems.length === 0) {
        body.innerHTML = `<p class="cart-empty-hint">По выбранным фильтрам в корзине ничего нет.<br>Измените фильтры или добавьте украшения.</p>`;
        return;
    }
    body.innerHTML = visibleItems.map(item => `
        <div class="cart-item">
            <span class="cart-item-emoji">${item.emoji}</span>
            <div class="cart-item-info">
                <strong>${item.name}</strong>
                <span>${formatPrice(item.price)}</span>
                <div class="cart-item-cat">${CATEGORY_NAMES[item.category]} · ${COLLECTIONS[item.collection]?.title || ""}</div>
            </div>
            <div class="cart-qty">
                <button data-act="minus" data-id="${item.id}" aria-label="Уменьшить количество">−</button>
                <strong>${item.qty}</strong>
                <button data-act="plus" data-id="${item.id}" aria-label="Увеличить количество">+</button>
            </div>
            <button class="cart-remove" data-act="remove" data-id="${item.id}" aria-label="Удалить из корзины">🗑</button>
        </div>
    `).join("");
}

function animateBadge() {
    const b = $("#cartBadge");
    b.classList.remove("pop");
    void b.offsetWidth;
    b.classList.add("pop");
    setTimeout(() => b.classList.remove("pop"), 500);
}

function renderWishlistBadge() {
    $("#wishlistBadge").textContent = state.wishlist.length;
}
/* ОБРАБОТЧИК ИЗБРАННОГО/КОРЗИНЫ (делегирование) */
function handleProductActionClick(e) {
    const wishBtn = e.target.closest(".wish-btn");
    if (wishBtn) {
        const id = Number(wishBtn.dataset.id);
        const exists = state.wishlist.find(i => i.id === id);
        if (exists) {
            state.wishlist = state.wishlist.filter(i => i.id !== id);
            wishBtn.textContent = "♡";
            wishBtn.style.color = "var(--pink)";
            showToast("Удалено из избранного");
        } else {
            state.wishlist.push(PRODUCTS.find(p => p.id === id));
            wishBtn.textContent = "♥";
            wishBtn.style.color = "red";
            showToast("Добавлено в избранное");
        }
        saveToStorage(STORAGE_KEYS.wishlist, state.wishlist);
        renderWishlistBadge();
        return true;
    }

    const addBtn = e.target.closest(".add-btn");
    if (addBtn) {
        addToCart(Number(addBtn.dataset.id));
        addBtn.textContent = "Добавлено ✓";
        addBtn.classList.add("added");
        setTimeout(() => { addBtn.textContent = "В корзину"; addBtn.classList.remove("added"); }, 1200);
        return true;
    }

    const saleLink = e.target.closest("[data-sale-link]");
    if (saleLink) {
        setTimeout(() => {
            const el = $("#saleFilter");
            if (el) el.click();
        }, 100);
    }
    return false;
}
/* РОУТЕР */
const app = $("#app");

const routes = {
    "/": renderHome,
    "/collections": renderCollectionsPage,
    "/catalog": renderCatalogPage,
    "/promotions": renderPromotionsPage,
    "/articles": renderArticlesPage,
    "/boutiques": renderBoutiquesPage
};

function navigate() {
    state.collection = "all";

    if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }

    const hash = window.location.hash.replace(/^#/, "") || "/";
    const parts = hash.split("/").filter(Boolean);
    const path = parts.length > 0 ? "/" + parts[0] : "/";
    const param = parts[1] || null;

    if (path === "/collection" && param) return renderCollectionDetail(param);
    if (path === "/article" && param) return renderArticleDetail(param);
    if (path === "/promotion" && param) return renderPromotionDetail(param);

    const fn = routes[path] || renderHome;
    fn();
    window.scrollTo({ top: 0, behavior: "instant" });
    updateActiveNav(path);
}

function updateActiveNav(path) {
    $$(".main-nav a").forEach(a => {
        a.classList.remove("active");
        a.removeAttribute("aria-current");
    });
    const map = { "/": "home", "/collections": "collections", "/catalog": "catalog", "/promotions": "promotions", "/articles": "articles", "/boutiques": "boutiques" };
    const key = map[path];
    if (key) {
        const link = $(`.main-nav a[data-nav="${key}"]`);
        if (link) { link.classList.add("active"); link.setAttribute("aria-current", "page"); }
    }
}

window.addEventListener("hashchange", navigate);
window.addEventListener("DOMContentLoaded", () => {
    initPetals();
    navigate();
    renderCart();
    renderWishlistBadge();
});
/* ПАДАЮЩИЕ ЛЕПЕСТКИ */
function initPetals() {
    const container = $("#petals");
    if (!container) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const width = window.innerWidth;
    let count = 16;
    if (width < 720) count = 7;
    else if (width < 1024) count = 11;
    const colors = [
        "rgba(255, 234, 167, .75)",
        "rgba(255, 217, 192, .65)",
        "rgba(229, 212, 240, .70)",
        "rgba(212, 240, 224, .65)",
        "rgba(246, 198, 208, .65)",
        "rgba(214, 51, 108, .40)",
        "rgba(255, 248, 225, .80)"
    ];

    for (let i = 0; i < count; i++) {
        const petal = document.createElement("span");
        petal.className = "petal";
        const size = 10 + Math.random() * 10;
        const duration = 9 + Math.random() * 8;
        const delay = -Math.random() * duration;
        const left = Math.random() * 100;
        const color = colors[Math.floor(Math.random() * colors.length)];
        petal.style.cssText = `
            left: ${left}%;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
        `;
        container.appendChild(petal);
    }
}
/* СТРАНИЦЫ */
function renderHome() {
    app.innerHTML = `
        <section class="hero" id="hero" role="region" aria-roledescription="carousel" aria-label="Витрина коллекций">
            <div class="hero-slides" aria-live="polite" aria-atomic="true">
                <div class="hero-slide active" data-slide="0" role="group" aria-roledescription="slide" aria-label="Слайд 1 из 3">
                    <div class="hero-overlay"></div>
                    <div class="container hero-content">
                        <p class="hero-kicker">Ювелирный дом</p>
                        <h1 class="hero-title">Blooming Garden</h1>
                        <p class="hero-subtitle">Авторские украшения, в которых драгоценные камни встречаются с цветочными мотивами.</p>
                        <a href="#/catalog" class="btn btn-primary">Смотреть украшения</a>
                    </div>
                </div>
                <div class="hero-slide" data-slide="1" role="group" aria-roledescription="slide" aria-label="Слайд 2 из 3">
                    <div class="hero-overlay"></div>
                    <div class="container hero-content">
                        <p class="hero-kicker">Коллекция «Весенний сад»</p>
                        <h2 class="hero-title">Цветение в камне</h2>
                        <p class="hero-subtitle">Серьги и подвески с хризолитами, жемчугом и цитринами ручной работы.</p>
                        <a href="#/collections" class="btn btn-ghost">Открыть коллекцию</a>
                    </div>
                </div>
                <div class="hero-slide" data-slide="2" role="group" aria-roledescription="slide" aria-label="Слайд 3 из 3">
                    <div class="hero-overlay"></div>
                    <div class="container hero-content">
                        <p class="hero-kicker">High Jewelry</p>
                        <h2 class="hero-title">Искусство в каждой грани</h2>
                        <p class="hero-subtitle">Эксклюзивные украшения с редкими камнями — от эскиза до готового изделия.</p>
                        <a href="#/articles" class="btn btn-ghost">Читать статьи</a>
                    </div>
                </div>
            </div>
            <div class="hero-dots" id="heroDots" role="tablist" aria-label="Выбор слайда"></div>
            <button class="hero-arrow hero-prev" id="heroPrev" aria-label="Предыдущий слайд">‹</button>
            <button class="hero-arrow hero-next" id="heroNext" aria-label="Следующий слайд">›</button>
        </section>

        <section class="collections" id="collections">
            <div class="container">
                <header class="section-head"><h2>Коллекции</h2><p>Каждая коллекция — это история, рассказанная драгоценными камнями.</p></header>
                <div class="collections-grid">
                    ${Object.values(COLLECTIONS).map(c => `
                        <a href="#/collection/${c.id}" class="collection-card">
                            <div class="collection-media" style="--g1:${c.gradient[0]};--g2:${c.gradient[1]};">
                                ${mediaSlotHTML(c, { alt: c.title })}
                            </div>
                            <div class="collection-body"><h3>${c.title}</h3><p>${c.tagline}</p><span class="collection-link">Смотреть →</span></div>
                        </a>
                    `).join("")}
                </div>
            </div>
        </section>

        <section class="promotions-home">
            <div class="container">
                <header class="section-head"><h2>Акции</h2><p>Специальные предложения Blooming Garden.</p></header>
                <div class="promo-list">
                    ${PROMOTIONS.map(pr => `
                        <div class="promo-banner">
                            <div class="promo-banner-icon">${pr.emoji}</div>
                            <div class="promo-banner-text">
                                <h3 class="promo-title-link" data-promo-open="${pr.id}">${pr.title}</h3>
                                <p>${pr.description}</p>
                            </div>
                            <div class="promo-banner-cta">
                                <button class="btn btn-ghost btn-small" data-promo-modal="${pr.id}">Подробнее</button>
                            </div>
                        </div>
                    `).join("")}
                </div>
            </div>
        </section>

        <section class="articles-home">
            <div class="container">
                <header class="section-head"><h2>Статьи о камнях и украшениях</h2><p>Полезные материалы от Blooming Garden.</p></header>
                <div class="articles-grid">
                    ${ARTICLES.map(a => `
                        <article class="article-card" data-article-open="${a.id}">
                            <div class="article-icon">${a.emoji}</div>
                            <span class="article-tag">${a.tag}</span>
                            <h3>${a.title}</h3>
                            <p>${a.excerpt}</p>
                            <span class="article-read">Читать →</span>
                        </article>
                    `).join("")}
                </div>
            </div>
        </section>

        <section class="about" id="about">
            <div class="container about-inner">
                <div class="about-text">
                    <header class="section-head section-head-left"><h2>О Blooming Garden</h2></header>
                    <p>Blooming Garden — ювелирный дом, основанный в 2019 году. Мы создаём украшения, которые подчёркивают индивидуальность и подходят на каждый день.</p>
                    <p>В работе используем серебро 925 пробы, золото 585 пробы, итальянские цепочки, жемчуг и натуральные камни.</p>
                    <ul class="about-list"><li>✿ Более 200 моделей в наличии</li><li>✿ Индивидуальный подбор по размеру</li><li>✿ Ремонт и чистка украшений</li></ul>
                </div>
                <div class="about-stats">
                    <div class="stat-card"><strong>7</strong><span>лет на рынке</span></div>
                    <div class="stat-card"><strong>12k+</strong><span>клиентов</span></div>
                    <div class="stat-card"><strong>200+</strong><span>моделей</span></div>
                    <div class="stat-card"><strong>4.9</strong><span>рейтинг</span></div>
                </div>
            </div>
        </section>

        <section class="reviews">
            <div class="container">
                <header class="section-head"><h2>Отзывы</h2><p>Нам доверяют более 12 000 клиентов.</p></header>
                <div class="reviews-grid">
                    <article class="review-card"><div class="review-stars">★★★★★</div><p>«Серьги с хризолитами — просто восторг! Лёгкие, красиво играют на свете.»</p><footer><strong>Анна К.</strong><span>Москва</span></footer></article>
                    <article class="review-card"><div class="review-stars">★★★★★</div><p>«Кольцо с хризолитом пришло быстро, качество отличное.»</p><footer><strong>Мария С.</strong><span>Санкт-Петербург</span></footer></article>
                    <article class="review-card"><div class="review-stars">★★★★☆</div><p>«Браслет очень нежный, доставка быстрая. Рекомендую!»</p><footer><strong>Ольга В.</strong><span>Казань</span></footer></article>
                </div>
            </div>
        </section>

        <section class="order-section" id="order">
            <div class="container">
                <header class="section-head"><h2>Оформить заказ</h2><p>Оставьте контакты — мы свяжемся с вами.</p></header>
                <form class="order-form" id="orderForm" novalidate>
                    <div class="form-row">
                        <label>Ваше имя<input type="text" id="orderName" placeholder="Введите имя" required minlength="2"></label>
                        <label>Телефон<input type="tel" id="orderPhone" placeholder="+7 (___) ___-__-__" required></label>
                    </div>
                    <div class="form-row">
                        <label>Email<input type="email" id="orderEmail" placeholder="you@example.com" required></label>
                        <label>Категория<select id="orderCategory">
                            <option value="earrings">Серьги</option><option value="rings">Кольца</option>
                            <option value="pendants">Подвески</option><option value="bracelets">Браслеты</option>
                        </select></label>
                    </div>
                    <label class="full">Комментарий<textarea id="orderComment" rows="4" maxlength="500" placeholder="Ваши пожелания…"></textarea></label>
                    <label class="checkbox-label"><input type="checkbox" id="orderGift" checked> Подарочная упаковка</label>
                    <button type="submit" class="btn btn-primary btn-block">Отправить заказ</button>
                    <p class="form-status" id="formStatus" role="status"></p>
                </form>
            </div>
        </section>

        <section class="newsletter">
            <div class="container newsletter-inner">
                <h2>Будьте в курсе</h2>
                <p>Новые коллекции, тренды и специальные предложения — в вашей почте.</p>
                <form class="newsletter-form" id="newsletterForm">
                    <input type="email" id="newsletterEmail" placeholder="Ваш email" required>
                    <button type="submit" class="btn btn-primary">Подписаться</button>
                </form>
                <p class="newsletter-status" id="newsletterStatus"></p>
            </div>
        </section>
    `;

    initHeroSlider();
    bindHomeForms();
    initReveal();
}

function renderCatalogPage() {
    state.collection = "all";

    app.innerHTML = `
        <div class="page-hero">
            <div class="container">
                <div class="breadcrumbs"><a href="#/">Главная</a> / Каталог</div>
                <h1>Каталог украшений</h1>
                <p>Выберите категорию, коллекцию или акцию и добавьте понравившееся украшение в корзину.</p>
            </div>
        </div>
        <section class="catalog">
            <div class="container">
                <div class="catalog-toolbar">
                    <div class="filter-buttons" id="filterButtons">
                        <button class="filter-btn active" data-filter="all">Все</button>
                        <button class="filter-btn" data-filter="earrings">Серьги</button>
                        <button class="filter-btn" data-filter="rings">Кольца</button>
                        <button class="filter-btn" data-filter="pendants">Подвески</button>
                        <button class="filter-btn" data-filter="bracelets">Браслеты</button>
                    </div>
                    <label class="sort-label">Сортировка:
                        <select id="sortSelect">
                            <option value="default">По умолчанию</option>
                            <option value="price-asc">Цена: по возрастанию</option>
                            <option value="price-desc">Цена: по убыванию</option>
                            <option value="hits">Сначала хиты</option>
                        </select>
                    </label>
                </div>
                <div class="filter-row-secondary">
                    <div class="filter-group">
                        <span>Коллекция:</span>
                        <select id="collectionFilter">
                            <option value="all">Все</option>
                            ${Object.values(COLLECTIONS).map(c => `<option value="${c.id}">${c.title}</option>`).join("")}
                        </select>
                    </div>
                    <label class="filter-checkbox" id="saleFilterLabel">
                        <input type="checkbox" id="saleFilter"> Только со скидкой
                    </label>
                    <button class="btn btn-ghost btn-small" id="resetFilters" style="margin-left:auto;">Сбросить</button>
                </div>
                <div class="product-grid" id="productGrid"></div>
                <p class="catalog-empty" id="catalogEmpty" hidden>Ничего не найдено. Попробуйте изменить фильтры.</p>
            </div>
        </section>
    `;
    bindCatalog();
    renderProductGrid();
}

function bindCatalog() {
    $("#filterButtons").addEventListener("click", e => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        $$(".filter-btn").forEach(b => b.classList.toggle("active", b === btn));
        state.filter = btn.dataset.filter;
        renderProductGrid();
    });
    $("#sortSelect").addEventListener("change", e => { state.sort = e.target.value; renderProductGrid(); });
    $("#collectionFilter").addEventListener("change", e => { state.collection = e.target.value; renderProductGrid(); });
    $("#saleFilter").addEventListener("change", e => {
        state.onlySale = e.target.checked;
        $("#saleFilterLabel").classList.toggle("checked", e.target.checked);
        renderProductGrid();
    });
    $("#resetFilters").addEventListener("click", () => {
        state.filter = "all"; state.collection = "all"; state.onlySale = false; state.sort = "default";
        $$(".filter-btn").forEach(b => b.classList.toggle("active", b.dataset.filter === "all"));
        $("#collectionFilter").value = "all";
        $("#saleFilter").checked = false;
        $("#saleFilterLabel").classList.remove("checked");
        $("#sortSelect").value = "default";
        renderProductGrid();
    });
}

function renderProductGrid() {
    const grid = $("#productGrid");
    const empty = $("#catalogEmpty");
    if (!grid) return;
    const list = getVisibleProducts();
    grid.innerHTML = "";
    empty.hidden = list.length > 0;
    list.forEach((p, i) => {
        const card = document.createElement("article");
        card.className = "product-card";
        card.style.animationDelay = (i * 50) + "ms";
        card.innerHTML = productCardHTML(p);
        grid.appendChild(card);
    });
}

function renderCollectionsPage() {
    app.innerHTML = `
        <div class="page-hero">
            <div class="container">
                <div class="breadcrumbs"><a href="#/">Главная</a> / Коллекции</div>
                <h1>Коллекции Blooming Garden</h1>
                <p>Истории, рассказанные драгоценными камнями.</p>
            </div>
        </div>
        <section class="collections">
            <div class="container">
                <div class="collections-grid">
                    ${Object.values(COLLECTIONS).map(c => `
                        <a href="#/collection/${c.id}" class="collection-card">
                            <div class="collection-media" style="--g1:${c.gradient[0]};--g2:${c.gradient[1]};">
                                ${mediaSlotHTML(c, { alt: c.title })}
                            </div>
                            <div class="collection-body"><h3>${c.title}</h3><p>${c.tagline}</p><span class="collection-link">Смотреть →</span></div>
                        </a>
                    `).join("")}
                </div>
            </div>
        </section>
    `;
}

function renderCollectionDetail(id) {
    const c = COLLECTIONS[id];
    if (!c) return renderCollectionsPage();
    const items = PRODUCTS.filter(p => p.collection === id);
    app.innerHTML = `
        <div class="page-hero">
            <div class="container">
                <div class="breadcrumbs"><a href="#/">Главная</a> / <a href="#/collections">Коллекции</a> / ${c.title}</div>
                <h1>${c.emoji} ${c.title}</h1>
                <p>${c.tagline}</p>
            </div>
        </div>
        <section>
            <div class="container">
                <p style="max-width:70ch;margin:0 auto 2rem;text-align:center;color:var(--text-soft);">${c.description}</p>
                <header class="section-head"><h2>Украшения коллекции</h2></header>
                <div class="product-grid" id="collectionGrid"></div>
            </div>
        </section>
    `;
    const grid = $("#collectionGrid");
    if (items.length === 0) {
        grid.innerHTML = `<p class="catalog-empty">В этой коллекции пока нет товаров.</p>`;
    } else {
        items.forEach((p, i) => {
            const card = document.createElement("article");
            card.className = "product-card";
            card.style.animationDelay = (i * 60) + "ms";
            card.innerHTML = productCardHTML(p);
            grid.appendChild(card);
        });
    }
}

function renderPromotionsPage() {
    app.innerHTML = `
        <div class="page-hero">
            <div class="container">
                <div class="breadcrumbs"><a href="#/">Главная</a> / Акции</div>
                <h1>Акции и скидки</h1>
                <p>Специальные предложения Blooming Garden — успейте до конца месяца.</p>
            </div>
        </div>
        <section>
            <div class="container">
                <div class="promo-list">
                    ${PROMOTIONS.map(pr => `
                        <div class="promo-banner">
                            <div class="promo-banner-icon">${pr.emoji}</div>
                            <div class="promo-banner-text">
                                <h3 class="promo-title-link" data-promo-open="${pr.id}">${pr.title}</h3>
                                <p>${pr.description}</p>
                            </div>
                            <div class="promo-banner-cta">
                                <button class="btn btn-ghost btn-small" data-promo-modal="${pr.id}">Подробнее</button>
                            </div>
                        </div>
                    `).join("")}
                </div>
            </div>
        </section>
    `;
}

window.openPromoModal = function(id) {
    const pr = PROMOTIONS.find(p => p.id === id);
    if (!pr) return;
    const modalContent = `
        <h2>${pr.emoji} Условия акции «${pr.title}»</h2>
        <p style="font-size:1.1rem; margin-top:1rem;">${pr.description}</p>
        <ul style="margin-top:1rem; color:var(--text-soft); padding-left:1.2rem;">
            <li>Акция действует до конца текущего месяца.</li>
            <li>Скидка применяется автоматически при добавлении в корзину.</li>
            <li>Не суммируется с другими специальными предложениями.</li>
        </ul>
    `;
    $("#modalContent").innerHTML = modalContent;
    $("#modal").classList.add("open");
};

function renderPromotionDetail(id) {
    const pr = PROMOTIONS.find(p => p.id === id);
    if (!pr) return renderPromotionsPage();
    const items = getVisibleProducts({ category: "all", collection: "all", onlySale: false, ...pr.filter });
    app.innerHTML = `
        <div class="page-hero">
            <div class="container">
                <div class="breadcrumbs"><a href="#/">Главная</a> / <a href="#/promotions">Акции</a> / ${pr.title}</div>
                <h1>${pr.emoji} ${pr.title}</h1>
                <p>${pr.description}</p>
            </div>
        </div>
        <section>
            <div class="container">
                <header class="section-head"><h2>Украшения, участвующие в акции</h2></header>
                <div class="product-grid" id="promoGrid"></div>
            </div>
        </section>
    `;
    const grid = $("#promoGrid");
    if (items.length === 0) {
        grid.innerHTML = `<p class="catalog-empty">Пока нет товаров в этой акции.</p>`;
    } else {
        items.forEach((p, i) => {
            const card = document.createElement("article");
            card.className = "product-card";
            card.style.animationDelay = (i * 60) + "ms";
            card.innerHTML = productCardHTML(p);
            grid.appendChild(card);
        });
    }
}

function renderArticlesPage() {
    app.innerHTML = `
        <div class="page-hero">
            <div class="container">
                <div class="breadcrumbs"><a href="#/">Главная</a> / Статьи</div>
                <h1>Статьи о камнях и украшениях</h1>
                <p>Полезные материалы от Blooming Garden.</p>
            </div>
        </div>
        <section>
            <div class="container">
                <div class="articles-grid">
                    ${ARTICLES.map(a => `
                        <article class="article-card" data-article-open="${a.id}">
                            <div class="article-icon">${a.emoji}</div>
                            <span class="article-tag">${a.tag}</span>
                            <h3>${a.title}</h3>
                            <p>${a.excerpt}</p>
                            <span class="article-read">Читать →</span>
                        </article>
                    `).join("")}
                </div>
            </div>
        </section>
    `;
}

function renderArticleDetail(id) {
    const a = ARTICLES.find(x => x.id === id);
    if (!a) return renderArticlesPage();
    app.innerHTML = `
        <div class="page-hero">
            <div class="container">
                <div class="breadcrumbs"><a href="#/">Главная</a> / <a href="#/articles">Статьи</a> / ${a.title}</div>
                <h1>${a.emoji} ${a.title}</h1>
                <p>${a.excerpt}</p>
            </div>
        </div>
        <section>
            <div class="container">
                <div class="article-full">
                    ${a.image ? `<div style="margin-bottom:1.5rem;border-radius:var(--radius);overflow:hidden;"><img src="${a.image}" alt="${a.title}" loading="lazy" decoding="async" style="width:100%;display:block;"></div>` : ""}
                    <p class="article-meta">${a.tag} · Blooming Garden</p>
                    ${a.content}
                    <p style="margin-top:2rem;"><a href="#/articles" class="btn btn-ghost">← Все статьи</a></p>
                </div>
            </div>
        </section>
    `;
}

function renderBoutiquesPage() {
    app.innerHTML = `
        <div class="page-hero">
            <div class="container">
                <div class="breadcrumbs"><a href="#/">Главная</a> / Бутики</div>
                <h1>Бутики Blooming Garden</h1>
                <p>Приглашаем посетить наши пространства. Нажмите на карточку, чтобы увидеть её на карте.</p>
            </div>
        </div>
        <section>
            <div class="container">
                <div class="boutiques-grid" id="boutiquesGrid" style="margin-bottom: 2rem;">
                    <article class="boutique-card" data-map="https://yandex.ru/map-widget/v1/?text=Москва,%20улица%20Петровка,%2015/13,%20стр.%201&z=16" style="cursor:pointer;">
                        <h3>Москва</h3>
                        <p>ул. Петровка, 15/13, стр. 1</p>
                        <p class="boutique-phone">+7 (925) 837-93-34</p>
                        <p>Ежедневно 10:00–21:00</p>
                    </article>
                    <article class="boutique-card" data-map="https://yandex.ru/map-widget/v1/?text=Санкт-Петербург,%20Невский%20проспект,%2060&z=16" style="cursor:pointer;">
                        <h3>Санкт-Петербург</h3>
                        <p>Невский проспект, 60</p>
                        <p class="boutique-phone">+7 (812) 949-98-00</p>
                        <p>Ежедневно 11:00–20:00</p>
                    </article>
                    <article class="boutique-card" data-map="https://yandex.ru/map-widget/v1/?text=Дубай,%20Dubai%20Mall%20Fashion%20Avenue&z=16" style="cursor:pointer;">
                        <h3>Дубай</h3>
                        <p>Dubai Mall, Fashion Avenue, 2nd Floor</p>
                        <p class="boutique-phone">+971 4 000 00 00</p>
                        <p>Ежедневно 10:00–24:00</p>
                    </article>
                </div>
                <div id="mapContainer" style="display:none; border-radius: var(--radius); overflow: hidden; border: 2px solid var(--border); box-shadow: var(--shadow);">
                    <iframe id="mapFrame" src="" width="100%" height="450" frameborder="0" allowfullscreen></iframe>
                </div>
            </div>
        </section>
    `;

    const grid = $("#boutiquesGrid");
    const mapContainer = $("#mapContainer");
    const mapFrame = $("#mapFrame");
    const cards = $$(".boutique-card", grid);

    cards.forEach(card => {
        card.addEventListener("click", () => {
            cards.forEach(c => c.style.borderColor = "var(--border)");
            card.style.borderColor = "var(--pink)";

            mapFrame.src = card.dataset.map;
            mapContainer.style.display = "block";

            setTimeout(() => {
                mapContainer.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 100);
        });
    });
}

let heroTimer = null;
function initHeroSlider() {
    const slides = $$(".hero-slide");
    const dotsWrap = $("#heroDots");
    let current = 0;
    if (!slides.length) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.setAttribute("aria-label", "Слайд " + (i + 1));
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-selected", i === 0 ? "true" : "false");
        if (i === 0) dot.classList.add("active");
        dot.addEventListener("click", () => goTo(i));
        dotsWrap.appendChild(dot);
    });
    const dots = $$("button", dotsWrap);

    slides.forEach((s, i) => s.setAttribute("aria-hidden", i === 0 ? "false" : "true"));

    function goTo(index) {
        slides[current].classList.remove("active");
        slides[current].setAttribute("aria-hidden", "true");
        dots[current].classList.remove("active");
        dots[current].setAttribute("aria-selected", "false");
        current = (index + slides.length) % slides.length;
        slides[current].classList.add("active");
        slides[current].setAttribute("aria-hidden", "false");
        dots[current].classList.add("active");
        dots[current].setAttribute("aria-selected", "true");
    }
    function next() { goTo(current + 1); }

    $("#heroNext").addEventListener("click", next);
    $("#heroPrev").addEventListener("click", () => goTo(current - 1));

    if (reduceMotion) return;
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(next, 5500);

    const hero = $(".hero");
    hero.addEventListener("mouseenter", () => { if (heroTimer) clearInterval(heroTimer); heroTimer = null; });
    hero.addEventListener("mouseleave", () => { if (!heroTimer) heroTimer = setInterval(next, 5500); });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) { if (heroTimer) clearInterval(heroTimer); heroTimer = null; }
        else if (!heroTimer) heroTimer = setInterval(next, 5500);
    });
    let touchStartX = 0;
    let touchEndX = 0;

    hero.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    hero.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    function handleSwipe() {
        const threshold = 40;
        if (touchEndX < touchStartX - threshold) { next(); }
        if (touchEndX > touchStartX + threshold) { goTo(current - 1); }
    }
}

function bindHomeForms() {
    const orderForm = $("#orderForm");
    if (orderForm) {
        orderForm.addEventListener("submit", e => {
            e.preventDefault();
            const name = $("#orderName").value.trim();
            const phone = $("#orderPhone").value.trim();
            const email = $("#orderEmail").value.trim();
            const status = $("#formStatus");
            if (name.length < 2) { status.textContent = "Введите имя (мин. 2 символа)."; status.className = "form-status err"; return; }
            if (!/^\+?[0-9\s\-()]{10,18}$/.test(phone)) { status.textContent = "Введите корректный телефон."; status.className = "form-status err"; return; }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status.textContent = "Введите корректный email."; status.className = "form-status err"; return; }
            status.textContent = "Спасибо! Заказ отправлен. Мы свяжемся с вами.";
            status.className = "form-status ok";
            showToast("Заказ оформлен — спасибо! 🌸");
            orderForm.reset();
            $("#orderGift").checked = true;
        });
    }
    const newsletterForm = $("#newsletterForm");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", e => {
            e.preventDefault();
            const email = $("#newsletterEmail").value.trim();
            const status = $("#newsletterStatus");
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status.textContent = "Введите корректный email."; status.style.color = "var(--pink-dark)"; return; }
            status.textContent = "Спасибо! Вы подписаны на новости.";
            status.style.color = "var(--green)";
            $("#newsletterEmail").value = "";
        });
    }
}

function initReveal() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); }
        });
    }, { threshold: 0.12 });
    $$(".collections-grid, .articles-grid, .about-inner, .reviews-grid, .order-form, .promo-list")
        .forEach(el => { el.classList.add("reveal"); observer.observe(el); });
}

let lastFocusedElement = null;
function openCart() {
    lastFocusedElement = document.activeElement;
    const panel = $("#cartPanel");
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    $("#overlay").classList.add("show");
    document.body.style.overflow = "hidden";
    setTimeout(() => $("#cartClose")?.focus(), 50);
}
function closeCart() {
    const panel = $("#cartPanel");
    if (!panel.classList.contains("open")) return;
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    $("#overlay").classList.remove("show");
    document.body.style.overflow = "";
    if (lastFocusedElement) lastFocusedElement.focus();
}

$("#cartToggle").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);

$("#cartPanel").addEventListener("keydown", e => {
    if (e.key !== "Tab") return;
    const focusable = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', $("#cartPanel"))
        .filter(el => !el.disabled && el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

$("#cartCategoryFilter").addEventListener("change", e => { state.cartFilter = e.target.value; renderCart(); });
$("#cartCollectionFilter").addEventListener("change", e => { state.cartCollection = e.target.value; renderCart(); });

$("#cartItems").addEventListener("click", e => {
    const btn = e.target.closest("button[data-act]");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const act = btn.dataset.act;
    if (act === "plus") changeQty(id, 1);
    if (act === "minus") changeQty(id, -1);
    if (act === "remove") removeFromCart(id);
});

$("#clearCartBtn").addEventListener("click", () => { state.cart = []; saveToStorage(STORAGE_KEYS.cart, state.cart); renderCart(); showToast("Корзина очищена"); });
$("#checkoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) { showToast("Корзина пуста"); return; }
    closeCart();
    location.hash = "#/";
    setTimeout(() => { const el = $("#order"); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 300);
    showToast("Заполните форму заказа 🌸");
});

$("#searchToggle").addEventListener("click", () => {
    $("#searchBar").classList.toggle("open");
    if ($("#searchBar").classList.contains("open")) $("#searchInput").focus();
});
let searchDebounce = null;
$("#searchInput").addEventListener("input", e => {
    state.search = e.target.value;
    if (location.hash !== "#/catalog") location.hash = "#/catalog";
    else { clearTimeout(searchDebounce); searchDebounce = setTimeout(renderProductGrid, 150); }
});
$("#searchClear").addEventListener("click", () => {
    $("#searchInput").value = ""; state.search = ""; renderProductGrid();
});

const burger = $("#burger");
const mainNav = $(".main-nav");
burger.addEventListener("click", () => {
    const opened = mainNav.classList.toggle("open");
    burger.classList.toggle("open", opened);
    burger.setAttribute("aria-expanded", opened ? "true" : "false");
});
mainNav.addEventListener("click", e => {
    if (e.target.closest("a")) {
        mainNav.classList.remove("open");
        burger.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
    }
});

const toTop = $("#toTop");
window.addEventListener("scroll", () => { toTop.classList.toggle("show", window.scrollY > 500); }, { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

$("#contactToggle").addEventListener("click", () => {
    const bar = $("#contactBar");
    bar.classList.toggle("is-hidden");
});

$("#modalClose").addEventListener("click", () => {
    $("#modal").classList.remove("open");
});

$("#modal").addEventListener("click", (e) => {
    if (e.target.id === "modal") {
        $("#modal").classList.remove("open");
    }
});

$("#wishlistToggle").addEventListener("click", () => {
    let html = `<h2>♥ Избранное</h2>`;
    if (state.wishlist.length === 0) {
        html += `<p style="margin-top:1rem;">Ваш список избранного пуст. Нажимайте на ♡, чтобы добавить товары.</p>`;
    } else {
        html += `<div style="margin-top:1rem;">` + state.wishlist.map(item => `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:1rem 0; border-bottom:1px solid var(--border);">
                <div style="display:flex; align-items:center; gap:1rem;">
                    ${item.image ? `<img src="${item.image}" style="width:50px; height:50px; object-fit:cover; border-radius:8px;" alt="${item.name}">` : `<span style="font-size:2rem;">${item.emoji}</span>`}
                    <div>
                        <strong style="display:block; font-size:0.95rem;">${item.name}</strong>
                        <span style="color:var(--pink); font-weight:600;">${formatPrice(item.price)}</span>
                    </div>
                </div>
                <button class="btn btn-primary btn-small" data-wish-add="${item.id}">В корзину</button>
            </div>
        `).join("") + `</div>`;
    }
    $("#modalContent").innerHTML = html;
    $("#modal").classList.add("open");
});

$("#modalContent").addEventListener("click", e => {
    const btn = e.target.closest("[data-wish-add]");
    if (!btn) return;
    addToCart(Number(btn.dataset.wishAdd));
    btn.textContent = "✓";
    btn.disabled = true;
    btn.style.opacity = "0.7";
});

$("#loginBtn").addEventListener("click", () => {
    $("#modalContent").innerHTML = `
        <h2>Вход в аккаунт</h2>
        <form id="loginForm" style="margin-top:1.5rem; display:flex; flex-direction:column; gap:1rem;">
            <input type="email" placeholder="Email" required style="padding:0.8rem; border:2px solid var(--border); border-radius:var(--radius-sm); background:var(--bg); color:var(--text);">
            <input type="password" placeholder="Пароль" required style="padding:0.8rem; border:2px solid var(--border); border-radius:var(--radius-sm); background:var(--bg); color:var(--text);">
            <button type="submit" class="btn btn-primary">Войти</button>
        </form>
    `;
    $("#modal").classList.add("open");
    $("#loginForm").addEventListener("submit", ev => {
        ev.preventDefault();
        showToast("Вы успешно вошли!");
        $("#modal").classList.remove("open");
    });
});
/* Делегирование кликов по товарам в #app */
app.addEventListener("click", e => {
    if (handleProductActionClick(e)) return;

    const promoOpen = e.target.closest("[data-promo-open]");
    if (promoOpen) { location.hash = `#/promotion/${promoOpen.dataset.promoOpen}`; return; }

    const promoModal = e.target.closest("[data-promo-modal]");
    if (promoModal) { window.openPromoModal(promoModal.dataset.promoModal); return; }

    const articleOpen = e.target.closest("[data-article-open]");
    if (articleOpen) { location.hash = `#/article/${articleOpen.dataset.articleOpen}`; return; }
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
        closeCart();
        $("#searchBar").classList.remove("open");
        mainNav.classList.remove("open");
        burger.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        $("#modal").classList.remove("open");
        $("#contactBar").classList.add("is-hidden");
    }
});