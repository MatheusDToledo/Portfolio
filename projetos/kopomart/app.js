// KoPoMart — redesign (HTML, CSS e JavaScript, sem bibliotecas)
// Os dados estão em listas no topo para ser fácil mudar produtos, preços e textos.

// ---------- Dados ----------
const CATEGORIAS = [
  { id: "kimchi",  ko: "김치", pt: "Kimchi",              en: "Kimchi",            img: "104146_1.jpg" },
  { id: "ramen",   ko: "라면", pt: "Ramen e massas",      en: "Ramen & noodles",   img: "104128_1.jpg" },
  { id: "tteok",   ko: "떡",   pt: "Tteok e refeições",   en: "Tteok & meals",     img: "104115_1.jpg" },
  { id: "snacks",  ko: "과자", pt: "Snacks e doces",      en: "Snacks & sweets",   img: "104055_2.png" },
  { id: "molhos",  ko: "장",   pt: "Molhos e temperos",   en: "Sauces & seasoning", img: "104138_1.jpg" },
  { id: "arroz",   ko: "밥",   pt: "Arroz e algas",       en: "Rice & seaweed",    img: "104156_1.jpg" },
  { id: "bebidas", ko: "음료", pt: "Bebidas",             en: "Drinks",            img: "104148_1.jpg" },
  { id: "casa",    ko: "집",   pt: "Casa",                en: "Home",              img: "104100_1.jpg" }
];

// id, categoria, nome PT, nome EN, nome coreano, preço (€), peso (g), imagem, extras
const PRODUTOS = [
  ["kimchi-fatiado", "kimchi", "Kimchi fatiado bibigo", "Sliced kimchi bibigo", "썰은 김치", 3.95, 500, "104078_2.jpg", { novo: true }],
  ["kimchi-pogi", "kimchi", "Kimchi tradicional (couve inteira)", "Whole cabbage kimchi", "포기김치", 8.5, 1000, "104146_1.jpg"],
  ["yeolmu", "kimchi", "Kimchi de rabanete jovem", "Young radish kimchi", "열무김치", 5.2, 500, "104144_1.jpg"],
  ["chonggak", "kimchi", "Kimchi de rabanete chonggak", "Ponytail radish kimchi", "총각김치", 5.4, 500, "104143_1.jpg"],
  ["jin-ramen", "ramen", "Jin Ramen picante (copo)", "Jin Ramen spicy (cup)", "진라면", 1.6, 110, "104128_1.jpg"],
  ["buldak", "ramen", "Ramen de frango muito picante", "Extra spicy chicken ramen", "불닭볶음면", 1.9, 140, "104126_1.jpg", { novo: true }],
  ["bulnak", "ramen", "Ramen de polvo e vaca picante", "Spicy octopus & beef ramen", "불낙볶음면", 1.9, 135, "104160_1.png"],
  ["dangmyeon", "ramen", "Massa de batata-doce (japchae)", "Sweet potato glass noodles", "당면", 3.2, 500, "104127_1.png"],
  ["gomtang", "tteok", "Sopa de osso de vaca", "Beef bone soup", "사골곰탕", 2.9, 500, "104154_1.png"],
  ["tteok-queijo", "tteok", "Tteokbokki com queijo", "Cheese tteokbokki", "치즈떡볶이", 4.5, 500, "104115_1.jpg"],
  ["tteok-copo", "tteok", "Tteokbokki instantâneo (copo)", "Instant tteokbokki (cup)", "컵 떡볶이", 2.4, 120, "104119_1.jpg"],
  ["mochi", "tteok", "Mochi de feijão vermelho", "Red bean mochi", "찹쌀떡", 4.2, 300, "104117_1.png"],
  ["abobora", "tteok", "Papa de abóbora bibigo", "Pumpkin porridge bibigo", "단호박죽", 2.9, 280, "104123_1.jpg"],
  ["chocopie", "snacks", "Choco Pie (12 un.)", "Choco Pie (12 pcs)", "초코파이", 4.9, 468, "104055_2.png"],
  ["chocopie-matcha", "snacks", "Choco Pie de matcha", "Matcha Choco Pie", "초코파이 녹차", 4.9, 336, "104054_2.png", { novo: true }],
  ["onion-rings", "snacks", "Snack de cebola Onion Rings", "Onion Rings snack", "양파링", 1.8, 84, "104079_1.png"],
  ["lula-amendoim", "snacks", "Bolinhas de lula e amendoim", "Squid & peanut balls", "오징어땅콩", 2.1, 98, "104102_2.png"],
  ["chocosongi", "snacks", "Cogumelos de chocolate", "Chocolate mushrooms", "초코송이", 1.5, 50, "104134_2.png"],
  ["gorebab", "snacks", "Bolachas em forma de baleia", "Whale-shaped crackers", "고래밥", 1.6, 46, "104131_2.jpg"],
  ["maple-corn", "snacks", "Snack de milho com ácer", "Maple corn snack", "메이플콘", 1.9, 75, "104133_1.jpg"],
  ["gochujang", "molhos", "Gochujang (pasta de pimento)", "Gochujang (chili paste)", "고추장", 4.9, 500, "104138_1.jpg"],
  ["japchae-molho", "molhos", "Molho para japchae", "Japchae sauce", "잡채 소스", 4.6, 480, "104142_1.jpg"],
  ["galbi", "molhos", "Marinada para galbi", "Galbi marinade", "갈비 양념", 4.3, 500, "104139_1.jpg"],
  ["buchim", "molhos", "Farinha para panquecas coreanas", "Korean pancake mix", "부침가루", 2.6, 1000, "104101_1.jpg"],
  ["hetbahn", "arroz", "Arroz cozido Hetbahn", "Cooked rice Hetbahn", "햇반", 1.8, 210, "104058_1.png"],
  ["gim-gimbap", "arroz", "Alga para gimbap (10 folhas)", "Gimbap seaweed (10 sheets)", "김밥김", 3.4, 20, "104156_1.jpg"],
  ["gim-snack", "arroz", "Alga temperada", "Seasoned seaweed", "조미김", 2.2, 20, "104091_1.jpg"],
  ["miyeok", "arroz", "Alga seca para sopa (miyeok)", "Dried seaweed for soup", "미역", 3.1, 50, "104159_1.jpg"],
  ["cass", "bebidas", "Cerveja Cass 330 ml", "Cass beer 330 ml", "카스", 2.2, 400, "104149_1.jpg", { idade: true }],
  ["vita500", "bebidas", "Vita 500 (10 un.)", "Vita 500 (10 pcs)", "비타500", 9.9, 1100, "104148_1.jpg"],
  ["boricha", "bebidas", "Chá de cevada", "Barley tea", "보리차", 3.9, 300, "104151_1.jpg"],
  ["maxim", "bebidas", "Café Maxim Mocha Gold (20 un.)", "Maxim Mocha Gold coffee (20 pcs)", "맥심 모카골드", 5.9, 240, "maxim.jpg"],
  ["chaleira", "casa", "Chaleira dourada para makgeolli", "Golden makgeolli kettle", "주전자", 12.9, 300, "104100_1.jpg"]
].map(([id, cat, pt, en, ko, preco, g, img, extra = {}], i) => ({ id, cat, pt, en, ko, preco, g, img: "img/p/" + img, pop: i, ...extra }));

const RECEITA = ["tteok-queijo", "gochujang", "gim-snack", "boricha"];

// dia da semana (0 = domingo): [abre, fecha] em horas; almoço das 13h às 14h
const HORARIO = { 0: [10.5, 17], 1: [10.5, 19], 2: [10.5, 19], 3: [10.5, 19], 4: [10.5, 19], 5: [10.5, 19], 6: [10.5, 17] };
const ALMOCO = [13, 14];

const PORTES_GRATIS = 60;   // € (valores de demonstração)
const PORTES = (g) => (g <= 5000 ? 4.9 : 7.9);

// ---------- Textos em português e inglês ----------
const T = {
  pt: {
    skip: "Saltar para os produtos", demo: "Redesign para portfólio · não é a loja oficial · encomendas de demonstração",
    shipping: "🚚 Entregas em todo o Portugal", tagline: "supermercado coreano",
    searchLabel: "Pesquisar produtos", searchPh: "Kimchi, ramen, gochujang…", orders: "As minhas encomendas",
    s1k: "Em Lisboa", s1h: "O primeiro supermercado coreano em Portugal.", s1p: "Kimchi, ramen, snacks e molhos, com entrega em todo o país.", s1b: "Ver produtos",
    s2k: "Novidades", s2h: "Sabores de Seul, aqui ao lado.", s2p: "Chegam produtos novos com frequência. Veja o que há de novo.", s2b: "Receita da semana",
    p1: "Produtos coreanos", p1s: "os favoritos na Coreia", p2: "Entregas rápidas", p2s: "em todo o Portugal",
    p3: "MB, MB WAY e cartão", p3s: "pagamento seguro", p4: "Loja em Lisboa", p4s: "Av. Infante Santo",
    catK: "Categorias", catH: "O que lhe apetece hoje?", prodK: "Loja", prodH: "Todos os produtos",
    sortLabel: "Ordenar", sortPop: "Mais vendidos", sortAsc: "Preço: mais baixo", sortDesc: "Preço: mais alto", sortAz: "Nome: A–Z",
    empty: "Não encontrámos nada. Experimente outra pesquisa.", pricesNote: "Preços ilustrativos, apenas para demonstração.",
    recK: "Receita da semana", recH: "Tteokbokki com queijo em 15 minutos",
    r1: "Ferva 400 ml de água com 1 colher de gochujang.", r2: "Junte o tteok e deixe 8 minutos em lume brando.",
    r3: "Acrescente o queijo e mexa até engrossar.", r4: "Sirva com alga temperada por cima.", recB: "Juntar os ingredientes ao cesto",
    aboutK: "Sobre nós", aboutH: "A Coreia à mesa, em Portugal.",
    aboutP1: "A KoPoMart é o primeiro supermercado coreano em Portugal. Tem a maior variedade de produtos coreanos do país e entrega rapidamente em todo o território, ao melhor preço.",
    aboutP2: "Na loja de Lisboa pode pedir conselhos e descobrir sabores novos.",
    f1: "supermercado coreano em Portugal", f2: "produtos no catálogo", f3: "site em duas línguas",
    visitK: "Visite-nos", visitH: "A loja em Lisboa", map: "Abrir no mapa", hoursCap: "Horário",
    footAbout: "O primeiro supermercado coreano em Portugal.", footShop: "Loja", footProducts: "Produtos",
    footCompany: "Empresa", cookies: "Cookies", footPay: "Pagamentos",
    credit: 'Redesign da loja KoPoMart, feito por <a href="../../index.html">Matheus Elias de Toledo</a> para o portfólio, com autorização. Não é a loja oficial: as encomendas são só de demonstração.',
    cartTitle: "O seu cesto", weight: "Peso", subtotal: "Subtotal", delivery: "Entrega", checkout: "Finalizar compra",
    coTitle: "Dados de entrega", coNote: "Demonstração: não introduza dados reais. Nada é enviado nem cobrado.",
    fName: "Nome", fEmail: "Email", fAddr: "Morada", fZip: "Código postal", fCity: "Localidade", fPay: "Pagamento", card: "Cartão",
    placeOrder: "Confirmar encomenda", doneH: "Encomenda recebida!", doneP: "Número da encomenda",
    doneNote: "É uma demonstração: nenhuma encomenda real foi feita. Pode vê-la em \"As minhas encomendas\".", continue: "Continuar a comprar",
    ordersNote: "Guardadas só neste navegador (demonstração).",
    ageQ: "Tem idade legal para consumir bebidas alcoólicas?", ageP: "Só vendemos bebidas alcoólicas a maiores de 18 anos.", yes: "Sim, tenho 18+", no: "Não",
    cookieText: "Usamos apenas o armazenamento essencial do navegador para guardar o seu cesto e o idioma. Não há publicidade nem rastreamento.", cookieOk: "Percebi",
    // textos gerados pelo JavaScript
    all: "Todos", allProducts: "Todos os produtos", results: (q) => `Resultados para "${q}"`,
    count: (n) => `${n} ${n === 1 ? "produto" : "produtos"}`, add: "Juntar", added: (p) => `${p} no cesto`,
    novo: "Novo", idade: "+18", cat: "Categoria", origin: "Origem", korea: "Coreia do Sul", perKg: "por kg",
    emptyCart: "O cesto está vazio.", free: "Grátis", shipLeft: (v) => `Faltam ${v} para portes grátis`, shipFree: "Tem portes grátis! 🎉",
    remove: "Remover", noOrders: "Ainda não fez encomendas.", items: (n) => `${n} ${n === 1 ? "artigo" : "artigos"}`,
    recipeAdded: "Ingredientes juntos ao cesto", needItems: "Junte pelo menos um produto ao cesto.",
    formErr: "Preencha todos os campos (código postal no formato 1234-567) e escolha o pagamento.",
    days: ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"], closed: "Fechado",
    openNow: (h) => `Aberto agora · fecha às ${h}`, lunch: (h) => `Pausa para almoço · reabre às ${h}`,
    closedNow: (d, h) => `Fechado · abre ${d} às ${h}`, today: "hoje", tomorrow: "amanhã", pay: { mb: "Multibanco", mbway: "MB WAY", card: "Cartão" }
  },
  en: {
    skip: "Skip to products", demo: "Portfolio redesign · not the official store · demo orders only",
    shipping: "🚚 Delivery all over Portugal", tagline: "Korean supermarket",
    searchLabel: "Search products", searchPh: "Kimchi, ramen, gochujang…", orders: "My orders",
    s1k: "In Lisbon", s1h: "The first Korean supermarket in Portugal.", s1p: "Kimchi, ramen, snacks and sauces, delivered across the country.", s1b: "Shop now",
    s2k: "New in", s2h: "Seoul flavours, right next door.", s2p: "New products arrive often. See what's new.", s2b: "Recipe of the week",
    p1: "Korean products", p1s: "favourites in Korea", p2: "Fast delivery", p2s: "all over Portugal",
    p3: "MB, MB WAY and card", p3s: "secure payment", p4: "Store in Lisbon", p4s: "Av. Infante Santo",
    catK: "Categories", catH: "What are you craving today?", prodK: "Shop", prodH: "All products",
    sortLabel: "Sort", sortPop: "Best sellers", sortAsc: "Price: low to high", sortDesc: "Price: high to low", sortAz: "Name: A–Z",
    empty: "Nothing found. Try another search.", pricesNote: "Illustrative prices, for demonstration only.",
    recK: "Recipe of the week", recH: "Cheese tteokbokki in 15 minutes",
    r1: "Boil 400 ml of water with 1 spoon of gochujang.", r2: "Add the tteok and simmer for 8 minutes.",
    r3: "Add the cheese and stir until thick.", r4: "Serve topped with seasoned seaweed.", recB: "Add the ingredients to the basket",
    aboutK: "About us", aboutH: "Korea at the table, in Portugal.",
    aboutP1: "KoPoMart is the first Korean food store in Portugal. It has the largest variety of Korean products in the country and delivers quickly nationwide at the lowest price.",
    aboutP2: "At the Lisbon store you can ask for advice and discover new flavours.",
    f1: "Korean supermarket in Portugal", f2: "products in the catalogue", f3: "bilingual website",
    visitK: "Visit us", visitH: "The Lisbon store", map: "Open in maps", hoursCap: "Opening hours",
    footAbout: "The first Korean supermarket in Portugal.", footShop: "Shop", footProducts: "Products",
    footCompany: "Company", cookies: "Cookies", footPay: "Payments",
    credit: 'KoPoMart store redesign, made by <a href="../../index.html">Matheus Elias de Toledo</a> for his portfolio, with permission. Not the official store: orders are demo only.',
    cartTitle: "Your basket", weight: "Weight", subtotal: "Subtotal", delivery: "Delivery", checkout: "Checkout",
    coTitle: "Delivery details", coNote: "Demo: don't enter real data. Nothing is sent or charged.",
    fName: "Name", fEmail: "Email", fAddr: "Address", fZip: "Postcode", fCity: "Town", fPay: "Payment", card: "Card",
    placeOrder: "Place order", doneH: "Order received!", doneP: "Order number",
    doneNote: "This is a demo: no real order was made. You can see it in \"My orders\".", continue: "Keep shopping",
    ordersNote: "Saved only in this browser (demo).",
    ageQ: "Are you of legal age to drink alcohol?", ageP: "We only sell alcoholic drinks to people aged 18 or over.", yes: "Yes, I'm 18+", no: "No",
    cookieText: "We only use essential browser storage to keep your basket and language. No ads, no tracking.", cookieOk: "Got it",
    all: "All", allProducts: "All products", results: (q) => `Results for "${q}"`,
    count: (n) => `${n} ${n === 1 ? "product" : "products"}`, add: "Add", added: (p) => `${p} added`,
    novo: "New", idade: "18+", cat: "Category", origin: "Origin", korea: "South Korea", perKg: "per kg",
    emptyCart: "Your basket is empty.", free: "Free", shipLeft: (v) => `${v} away from free delivery`, shipFree: "You've got free delivery! 🎉",
    remove: "Remove", noOrders: "No orders yet.", items: (n) => `${n} ${n === 1 ? "item" : "items"}`,
    recipeAdded: "Ingredients added to basket", needItems: "Add at least one product to the basket.",
    formErr: "Fill in every field (postcode as 1234-567) and choose a payment method.",
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], closed: "Closed",
    openNow: (h) => `Open now · closes at ${h}`, lunch: (h) => `Lunch break · reopens at ${h}`,
    closedNow: (d, h) => `Closed · opens ${d} at ${h}`, today: "today", tomorrow: "tomorrow", pay: { mb: "Multibanco", mbway: "MB WAY", card: "Card" }
  }
};

// ---------- Utilitários ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const store = {
  get(k, def) { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento: não faz mal */ } }
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const byId = (id) => PRODUTOS.find((p) => p.id === id);
const horas = (h) => `${Math.floor(h)}h${h % 1 ? String(Math.round((h % 1) * 60)).padStart(2, "0") : ""}`;

let lang = store.get("kopo-lang", "pt");
let cart = store.get("kopo-cesto", {});
let estado = { cat: "todas", q: "", sort: "pop" };
const t = (k, ...a) => { const v = T[lang][k]; return typeof v === "function" ? v(...a) : v; };
const nome = (p) => p[lang];
const euro = (v) => new Intl.NumberFormat(lang === "pt" ? "pt-PT" : "en-GB", { style: "currency", currency: "EUR" }).format(v);
const peso = (g) => (g >= 1000 ? `${(g / 1000).toLocaleString(lang === "pt" ? "pt-PT" : "en-GB", { maximumFractionDigits: 2 })} kg` : `${g} g`);

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2200);
}

// ---------- Idioma ----------
function applyLang() {
  document.documentElement.lang = lang === "pt" ? "pt-PT" : "en";
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $$("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  $$("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nLabel)));
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = T[lang][el.dataset.i18nHtml])); // textos fixos nossos, não do utilizador
  $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  renderCats(); renderGrid(); renderCart(); renderRecipe(); renderHours();
}
function initLang() {
  $$(".lang button").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.lang; store.set("kopo-lang", lang); applyLang(); }));
}

// ---------- Banner rotativo ----------
function initSlides() {
  const slides = $$(".slide");
  let i = 0, timer;
  $("#dots").innerHTML = slides.map((_, n) => `<button type="button" aria-label="${n + 1}"></button>`).join("");
  const dots = $$("#dots button");
  const go = (n) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle("is-on", k === i); s.setAttribute("aria-hidden", String(k !== i)); });
    dots.forEach((d, k) => d.setAttribute("aria-current", String(k === i)));
  };
  const auto = () => { clearInterval(timer); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(() => go(i + 1), 6000); };
  $("#prev").addEventListener("click", () => { go(i - 1); auto(); });
  $("#next").addEventListener("click", () => { go(i + 1); auto(); });
  dots.forEach((d, k) => d.addEventListener("click", () => { go(k); auto(); }));
  $(".hero").addEventListener("mouseenter", () => clearInterval(timer));
  $(".hero").addEventListener("mouseleave", auto);
  go(0); auto();
}

// ---------- Categorias ----------
function renderCats() {
  const n = (id) => PRODUTOS.filter((p) => p.cat === id).length;
  $("#cats-nav").innerHTML = [{ id: "todas", [lang]: t("all") }, ...CATEGORIAS]
    .map((c) => `<button type="button" data-cat="${c.id}" aria-pressed="${estado.cat === c.id}">${esc(c[lang])}</button>`).join("");
  $("#cat-grid").innerHTML = CATEGORIAS.map((c) => `
    <button class="cat" type="button" data-cat="${c.id}" data-ko="${c.ko}">
      <span><b>${esc(c[lang])}</b><small>${t("count", n(c.id))}</small></span>
      <img src="img/p/${c.img}" alt="" loading="lazy">
    </button>`).join("");
}
function setCat(id, scroll = true) {
  estado.cat = id; estado.q = ""; $("#q").value = "";
  renderCats(); renderGrid();
  if (scroll) $("#produtos").scrollIntoView();
}
function initCats() {
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (b) setCat(b.dataset.cat);
  });
}

// ---------- Produtos ----------
function lista() {
  const q = estado.q.trim().toLowerCase();
  let r = PRODUTOS.filter((p) => (estado.cat === "todas" || p.cat === estado.cat) &&
    (!q || [p.pt, p.en, p.ko].some((s) => s.toLowerCase().includes(q))));
  const ord = { pop: (a, b) => a.pop - b.pop, asc: (a, b) => a.preco - b.preco, desc: (a, b) => b.preco - a.preco, az: (a, b) => nome(a).localeCompare(nome(b), lang) };
  return r.sort(ord[estado.sort]);
}
function buyHTML(p) {
  const q = cart[p.id] || 0;
  return q
    ? `<div class="stepper"><button type="button" data-qty="${p.id}" data-d="-1" aria-label="−1 ${esc(nome(p))}">−</button><output>${q}</output><button type="button" data-qty="${p.id}" data-d="1" aria-label="+1 ${esc(nome(p))}">+</button></div>`
    : `<button class="add" type="button" data-qty="${p.id}" data-d="1" aria-label="${t("add")} ${esc(nome(p))}">+ ${t("add")}</button>`;
}
function renderGrid() {
  const r = lista();
  const cat = CATEGORIAS.find((c) => c.id === estado.cat);
  $("#prod-title").textContent = estado.q ? t("results", estado.q) : cat ? cat[lang] : t("allProducts");
  $("#prod-count").textContent = t("count", r.length);
  $("#empty").hidden = r.length > 0;
  $("#grid").innerHTML = r.map((p, i) => `
    <li class="card" style="animation-delay:${Math.min(i, 12) * 30}ms">
      ${p.idade ? `<span class="badge age">${t("idade")}</span>` : p.novo ? `<span class="badge">${t("novo")}</span>` : ""}
      <button class="pic" type="button" data-open="${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" loading="lazy"></button>
      <p class="ko" lang="ko">${p.ko}</p>
      <h3><button type="button" data-open="${p.id}">${esc(nome(p))}</button></h3>
      <p class="meta">${peso(p.g)}</p>
      <div class="buy"><span class="price">${euro(p.preco)}</span><span data-buy="${p.id}">${buyHTML(p)}</span></div>
    </li>`).join("");
}
function initGrid() {
  $("#sort").addEventListener("change", (e) => { estado.sort = e.target.value; renderGrid(); });
  document.addEventListener("click", (e) => {
    const q = e.target.closest("[data-qty]");
    if (q) changeQty(q.dataset.qty, Number(q.dataset.d));
    const o = e.target.closest("[data-open]");
    if (o) openProduct(o.dataset.open);
  });
}

// ---------- Janela do produto ----------
function openProduct(id) {
  const p = byId(id);
  const cat = CATEGORIAS.find((c) => c.id === p.cat);
  $("#pd-body").innerHTML = `
    <div class="pd">
      <div class="pd-pic"><img src="${p.img}" alt="${esc(nome(p))}"></div>
      <div>
        <p class="ko" lang="ko">${p.ko}</p>
        <h2 id="pd-name">${esc(nome(p))}</h2>
        <dl>
          <dt>${t("cat")}</dt><dd>${esc(cat[lang])}</dd>
          <dt>${t("weight")}</dt><dd>${peso(p.g)}</dd>
          <dt>${t("origin")}</dt><dd>${t("korea")}</dd>
          <dt>€/kg</dt><dd>${euro(p.preco / (p.g / 1000))}</dd>
        </dl>
        <span class="price">${euro(p.preco)}</span>
        <span data-buy="${p.id}">${buyHTML(p)}</span>
      </div>
    </div>`;
  $("#product").showModal();
}

// ---------- Cesto ----------
let pendente = null; // produto à espera da confirmação de idade
function changeQty(id, d, silencioso = false) {
  const p = byId(id);
  if (d > 0 && p.idade && !sessionStorage.getItem("kopo-18")) {
    pendente = id;
    $("#age").showModal();
    return;
  }
  const q = Math.max(0, (cart[id] || 0) + d);
  if (q === 0) delete cart[id]; else cart[id] = Math.min(q, 99);
  store.set("kopo-cesto", cart);
  $$(`[data-buy="${id}"]`).forEach((el) => (el.innerHTML = buyHTML(p)));
  renderCart();
  if (d > 0 && !silencioso) {
    toast(t("added", nome(p)));
    const b = $("#open-cart"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  }
}
function totais() {
  const linhas = PRODUTOS.filter((p) => cart[p.id]);
  const sub = linhas.reduce((s, p) => s + p.preco * cart[p.id], 0);
  const g = linhas.reduce((s, p) => s + p.g * cart[p.id], 0);
  const portes = !linhas.length || sub >= PORTES_GRATIS ? 0 : PORTES(g);
  return { linhas, sub, g, portes, total: sub + portes, n: linhas.reduce((s, p) => s + cart[p.id], 0) };
}
function renderCart() {
  const { linhas, sub, g, portes, total, n } = totais();
  $("#cart-count").textContent = n;
  $("#cart-total").textContent = euro(total);
  $("#cart-lines").innerHTML = linhas.length
    ? linhas.map((p) => `
      <li>
        <img src="${p.img}" alt="">
        <div><b>${esc(nome(p))}</b><small>${euro(p.preco)} · ${peso(p.g)}</small></div>
        <div class="right"><strong>${euro(p.preco * cart[p.id])}</strong><span data-buy="${p.id}">${buyHTML(p)}</span></div>
      </li>`).join("")
    : `<li class="empty-cart">${t("emptyCart")}</li>`;
  const falta = Math.max(0, PORTES_GRATIS - sub);
  $("#ship-text").textContent = falta > 0 ? t("shipLeft", euro(falta)) : t("shipFree");
  $("#ship-bar").style.width = `${Math.min(100, (sub / PORTES_GRATIS) * 100)}%`;
  $("#sum-weight").textContent = peso(g);
  $("#sum-sub").textContent = euro(sub);
  $("#sum-ship").textContent = linhas.length && portes === 0 ? t("free") : euro(portes);
  $("#sum-total").textContent = euro(total);
  $("#co-total").textContent = euro(total);
}

// ---------- Receita ----------
function renderRecipe() {
  $("#recipe-items").innerHTML = RECEITA.map(byId).map((p) =>
    `<li><img src="${p.img}" alt=""><div><b>${esc(nome(p))}</b><span>${euro(p.preco)}</span></div></li>`).join("");
}
function initRecipe() {
  $("#recipe-add").addEventListener("click", () => {
    RECEITA.forEach((id) => { if (!cart[id]) changeQty(id, 1, true); });
    toast(t("recipeAdded"));
    $("#cart").showModal();
  });
}

// ---------- Pesquisa com sugestões ----------
function initSearch() {
  const input = $("#q"), box = $("#suggest");
  let idx = -1, itens = [];
  const fechar = () => { box.hidden = true; input.setAttribute("aria-expanded", "false"); idx = -1; };
  const mostrar = () => {
    const q = input.value.trim().toLowerCase();
    itens = q ? PRODUTOS.filter((p) => [p.pt, p.en, p.ko].some((s) => s.toLowerCase().includes(q))).slice(0, 6) : [];
    if (!itens.length) return fechar();
    box.innerHTML = itens.map((p, i) => `
      <li role="option" id="sg-${i}" data-open="${p.id}" aria-selected="false">
        <img src="${p.img}" alt=""><span>${esc(nome(p))}<br><small lang="ko">${p.ko}</small></span><b>${euro(p.preco)}</b>
      </li>`).join("");
    box.hidden = false; input.setAttribute("aria-expanded", "true"); idx = -1;
  };
  const marcar = () => {
    $$("li", box).forEach((li, i) => li.setAttribute("aria-selected", String(i === idx)));
    input.setAttribute("aria-activedescendant", idx >= 0 ? `sg-${idx}` : "");
  };
  input.addEventListener("input", mostrar);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" && itens.length) { e.preventDefault(); idx = (idx + 1) % itens.length; marcar(); }
    else if (e.key === "ArrowUp" && itens.length) { e.preventDefault(); idx = (idx - 1 + itens.length) % itens.length; marcar(); }
    else if (e.key === "Escape") fechar();
    else if (e.key === "Enter") {
      e.preventDefault();
      if (idx >= 0) openProduct(itens[idx].id);
      else { estado.q = input.value; estado.cat = "todas"; renderCats(); renderGrid(); $("#produtos").scrollIntoView(); }
      fechar();
    }
  });
  box.addEventListener("click", fechar);
  document.addEventListener("click", (e) => { if (!e.target.closest(".search")) fechar(); });
}

// ---------- Janelas: abrir e fechar ----------
function initDialogs() {
  $$("dialog").forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); })); // clique fora fecha
  document.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) e.target.closest("dialog").close(); });
  $("#open-cart").addEventListener("click", () => $("#cart").showModal());
  $("#open-orders").addEventListener("click", () => { renderOrders(); $("#orders").showModal(); });
  $("#age-yes").addEventListener("click", () => {
    sessionStorage.setItem("kopo-18", "1");
    $("#age").close();
    if (pendente) { changeQty(pendente, 1); pendente = null; }
  });
  $("#age").addEventListener("close", () => (pendente = null));
}

// ---------- Checkout (demonstração) ----------
function initCheckout() {
  const form = $("#co-form");
  $("#go-checkout").addEventListener("click", () => {
    if (!totais().linhas.length) return toast(t("needItems"));
    $("#cart").close();
    form.hidden = false; $("#co-done").hidden = true; $("#co-error").textContent = "";
    $("#checkout").showModal();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    $$("input:not([type=radio])", form).forEach((f) => f.setAttribute("aria-invalid", String(!f.checkValidity())));
    if (!form.checkValidity()) {
      $("#co-error").textContent = t("formErr");
      (form.querySelector('[aria-invalid="true"]') || form.querySelector("[type=radio]")).focus();
      return;
    }
    const { n, total } = totais();
    const num = "KP-" + Math.floor(10000 + Math.random() * 90000);
    const encomendas = store.get("kopo-encomendas", []);
    encomendas.unshift({ num, data: new Date().toISOString(), n, total, pag: form.pag.value });
    store.set("kopo-encomendas", encomendas.slice(0, 20));
    cart = {}; store.set("kopo-cesto", cart);
    renderCart(); renderGrid();
    form.reset();
    $("#co-num").textContent = num;
    form.hidden = true; $("#co-done").hidden = false;
  });
}
function renderOrders() {
  const encomendas = store.get("kopo-encomendas", []);
  const fmt = (iso) => new Date(iso).toLocaleString(lang === "pt" ? "pt-PT" : "en-GB", { dateStyle: "medium", timeStyle: "short" });
  $("#orders-list").innerHTML = encomendas.length
    ? encomendas.map((o) => `<li><header><span>${esc(o.num)}</span><span>${euro(o.total)}</span></header>
        <p>${fmt(o.data)} · ${t("items", o.n)} · ${T[lang].pay[o.pag] || ""}</p></li>`).join("")
    : `<li>${t("noOrders")}</li>`;
}

// ---------- Horário da loja ----------
function renderHours() {
  const hoje = new Date().getDay();
  const ordem = [1, 2, 3, 4, 5, 6, 0]; // segunda primeiro
  $("#hours tbody").innerHTML = ordem.map((d) => {
    const h = HORARIO[d];
    return `<tr class="${d === hoje ? "today" : ""}"><th scope="row">${T[lang].days[d]}</th>
      <td>${h ? `${horas(h[0])} – ${horas(ALMOCO[0])} · ${horas(ALMOCO[1])} – ${horas(h[1])}` : t("closed")}</td></tr>`;
  }).join("");
  // aberto agora?
  const now = new Date(), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60, hj = HORARIO[d];
  const el = $("#status");
  let txt;
  if (hj && h >= hj[0] && h < hj[1] && !(h >= ALMOCO[0] && h < ALMOCO[1])) { el.className = "status open"; txt = t("openNow", horas(hj[1])); }
  else if (hj && h >= ALMOCO[0] && h < ALMOCO[1]) { el.className = "status"; txt = t("lunch", horas(ALMOCO[1])); }
  else {
    el.className = "status";
    if (hj && h < hj[0]) txt = t("closedNow", t("today"), horas(hj[0]));
    else { let nd = d, add = 0; do { nd = (nd + 1) % 7; add++; } while (!HORARIO[nd]); txt = t("closedNow", add === 1 ? t("tomorrow") : T[lang].days[nd].toLowerCase(), horas(HORARIO[nd][0])); }
  }
  $("#status-text").textContent = txt;
}

// ---------- Cookies ----------
function initCookies() {
  const bar = $("#cookie-bar");
  if (!store.get("kopo-cookies", false)) bar.hidden = false;
  $("#cookie-ok").addEventListener("click", () => { store.set("kopo-cookies", true); bar.hidden = true; });
  $("#cookie-reopen").addEventListener("click", () => (bar.hidden = false));
}

// ---------- Arranque ----------
initLang();
initSlides();
initCats();
initGrid();
initSearch();
initRecipe();
initDialogs();
initCheckout();
initCookies();
applyLang();
setInterval(renderHours, 60000);
