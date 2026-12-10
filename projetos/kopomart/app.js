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
    doneNote: "É uma demonstração: nenhuma encomenda real foi feita. Pode vê-la em \"A sua conta\".", continue: "Continuar a comprar",
    fTel: "Telemóvel MB WAY", mbTitle: "Pague no Multibanco ou no homebanking", ent: "Entidade", ref: "Referência", val: "Valor", until: "Válido até",
    mbwayMsg: (tel) => `Enviámos um pedido de pagamento para ${tel}. Confirme na app MB WAY (simulado).`, cardMsg: (a) => `Pagamento autorizado (simulado) · autorização ${a}`,
    seeBackstage: "Ver o que aconteceu nos bastidores →",
    estados: { "aguarda pagamento": "Aguarda pagamento", paga: "Paga", enviada: "Enviada", cancelada: "Cancelada" },
    accTitle: "A sua conta", signIn: "Entrar", signUp: "Criar conta", logout: "Terminar sessão", deleteAcc: "Apagar conta",
    accNote: "Demonstração: as contas ficam guardadas só neste navegador. Não use uma palavra-passe verdadeira.",
    fPass: "Palavra-passe", fPass2: "Repetir palavra-passe", passHint: "Pelo menos 8 caracteres, com letras e números.",
    terms: "Aceito os termos e a política de privacidade (demonstração).", coSignIn: "Tem conta? Entre para preencher os seus dados.",
    hello: (n) => `Olá, ${n}!`, welcome: (n) => `Bem-vindo(a), ${n}!`, bye: "Sessão terminada.", deleted: "Conta apagada.",
    confirmDelete: "Apagar esta conta e as suas encomendas deste navegador?",
    errFields: "Preencha todos os campos com dados válidos.", errLogin: "Email ou palavra-passe errados.",
    errEmailUsed: "Já existe uma conta com este email. Experimente entrar.", errPassWeak: "A palavra-passe precisa de 8 caracteres, com letras e números.",
    errPassMatch: "As palavras-passe não são iguais.", errTerms: "Tem de aceitar os termos.", noCrypto: "Este navegador não permite criar contas aqui (abra o site por https).",
    ageQ: "Tem idade legal para consumir bebidas alcoólicas?", ageP: "Só vendemos bebidas alcoólicas a maiores de 18 anos.", yes: "Sim, tenho 18+", no: "Não",
    cookieText: "Usamos apenas o armazenamento essencial do navegador para guardar o seu cesto, a sua conta e o idioma. Não há publicidade nem rastreamento.", cookieOk: "Percebi",
    // textos gerados pelo JavaScript
    all: "Todos", allProducts: "Todos os produtos", results: (q) => `Resultados para "${q}"`,
    count: (n) => `${n} ${n === 1 ? "produto" : "produtos"}`, add: "Juntar", added: (p) => `${p} no cesto`,
    novo: "Novo", idade: "+18", cat: "Categoria", origin: "Origem", korea: "Coreia do Sul", perKg: "por kg",
    emptyCart: "O cesto está vazio.", free: "Grátis", shipLeft: (v) => `Faltam ${v} para portes grátis`, shipFree: "Tem portes grátis! 🎉",
    remove: "Remover", noOrders: "Ainda não fez encomendas.", items: (n) => `${n} ${n === 1 ? "artigo" : "artigos"}`,
    recipeAdded: "Ingredientes juntos ao cesto", needItems: "Junte pelo menos um produto ao cesto.",
    formErr: "Preencha todos os campos (código postal no formato 1234-567; telemóvel MB WAY com 9 algarismos) e escolha o pagamento.",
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
    doneNote: "This is a demo: no real order was made. You can see it in \"Your account\".", continue: "Keep shopping",
    fTel: "MB WAY phone number", mbTitle: "Pay at an ATM (Multibanco) or homebanking", ent: "Entity", ref: "Reference", val: "Amount", until: "Valid until",
    mbwayMsg: (tel) => `We sent a payment request to ${tel}. Confirm it in the MB WAY app (simulated).`, cardMsg: (a) => `Payment authorised (simulated) · authorisation ${a}`,
    seeBackstage: "See what happened behind the scenes →",
    estados: { "aguarda pagamento": "Awaiting payment", paga: "Paid", enviada: "Shipped", cancelada: "Cancelled" },
    accTitle: "Your account", signIn: "Sign in", signUp: "Create account", logout: "Sign out", deleteAcc: "Delete account",
    accNote: "Demo: accounts are saved only in this browser. Don't use a real password.",
    fPass: "Password", fPass2: "Repeat password", passHint: "At least 8 characters, with letters and numbers.",
    terms: "I accept the terms and privacy policy (demo).", coSignIn: "Have an account? Sign in to fill in your details.",
    hello: (n) => `Hi, ${n}!`, welcome: (n) => `Welcome, ${n}!`, bye: "Signed out.", deleted: "Account deleted.",
    confirmDelete: "Delete this account and its orders from this browser?",
    errFields: "Fill in every field with valid details.", errLogin: "Wrong email or password.",
    errEmailUsed: "There's already an account with this email. Try signing in.", errPassWeak: "The password needs 8 characters, with letters and numbers.",
    errPassMatch: "The passwords don't match.", errTerms: "You need to accept the terms.", noCrypto: "This browser can't create accounts here (open the site over https).",
    ageQ: "Are you of legal age to drink alcohol?", ageP: "We only sell alcoholic drinks to people aged 18 or over.", yes: "Yes, I'm 18+", no: "No",
    cookieText: "We only use essential browser storage to keep your basket, account and language. No ads, no tracking.", cookieOk: "Got it",
    all: "All", allProducts: "All products", results: (q) => `Results for "${q}"`,
    count: (n) => `${n} ${n === 1 ? "product" : "products"}`, add: "Add", added: (p) => `${p} added`,
    novo: "New", idade: "18+", cat: "Category", origin: "Origin", korea: "South Korea", perKg: "per kg",
    emptyCart: "Your basket is empty.", free: "Free", shipLeft: (v) => `${v} away from free delivery`, shipFree: "You've got free delivery! 🎉",
    remove: "Remove", noOrders: "No orders yet.", items: (n) => `${n} ${n === 1 ? "item" : "items"}`,
    recipeAdded: "Ingredients added to basket", needItems: "Add at least one product to the basket.",
    formErr: "Fill in every field (postcode as 1234-567; MB WAY phone with 9 digits) and choose a payment method.",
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

// A língua é partilhada com o resto do portfólio (chave "idioma", ver assets/js/idioma.js).
// ?lang=en no endereço também funciona.
const lerLingua = () => {
  const m = /[?&]lang=(pt|en)/.exec(location.search);
  if (m) return m[1];
  try { const l = localStorage.getItem("idioma"); if (l === "pt" || l === "en") return l; } catch { /* sem armazenamento */ }
  return store.get("kopo-lang", "pt");
};
const gravarLingua = (l) => { store.set("kopo-lang", l); try { localStorage.setItem("idioma", l); } catch { /* sem armazenamento */ } };
let lang = lerLingua();
gravarLingua(lang);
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
  renderCats(); renderGrid(); renderCart(); renderRecipe(); renderHours(); renderAccount();
}
function initLang() {
  $$(".lang button").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.lang; gravarLingua(lang); applyLang(); }));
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
  $("#open-account").addEventListener("click", () => { renderAccount(); $("#account").showModal(); });
  $("#age-yes").addEventListener("click", () => {
    sessionStorage.setItem("kopo-18", "1");
    $("#age").close();
    if (pendente) { changeQty(pendente, 1); pendente = null; }
  });
  $("#age").addEventListener("close", () => (pendente = null));
}

// ---------- Checkout (demonstração) ----------
// O campo do telemóvel só aparece (e só é obrigatório) com MB WAY
function toggleTel() {
  const form = $("#co-form"), mbway = form.pag.value === "mbway";
  $("#tel-field").hidden = !mbway;
  form.tel.required = mbway;
  if (!mbway) form.tel.setAttribute("aria-invalid", "false");
}
function pagamentoHTML(p) {
  if (!p) return "";
  const data = (iso) => new Date(iso).toLocaleDateString(lang === "pt" ? "pt-PT" : "en-GB", { dateStyle: "medium" });
  if (p.metodo === "mb") return `
    <div class="mb-box">
      <p class="mb-title">${t("mbTitle")}</p>
      <dl><dt>${t("ent")}</dt><dd>${p.entidade}</dd><dt>${t("ref")}</dt><dd>${Bastidores.formatarRef(p.referencia)}</dd>
      <dt>${t("val")}</dt><dd>${euro(p.valor)}</dd><dt>${t("until")}</dt><dd>${data(p.validade)}</dd></dl>
    </div>`;
  if (p.metodo === "mbway") return `<p class="pay-msg">📱 ${t("mbwayMsg", p.telemovel)}</p>`;
  return `<p class="pay-msg">💳 ${t("cardMsg", p.autorizacao)}</p>`;
}
function initCheckout() {
  const form = $("#co-form");
  $$("[name=pag]", form).forEach((r) => r.addEventListener("change", toggleTel));
  $("#go-checkout").addEventListener("click", () => {
    if (!totais().linhas.length) return toast(t("needItems"));
    $("#cart").close();
    form.hidden = false; $("#co-done").hidden = true; $("#co-error").textContent = "";
    const u = utilizador();
    $("#co-login").hidden = !!u;
    if (u) { if (!form.nome.value) form.nome.value = u.nome; if (!form.email.value) form.email.value = u.email; }
    $("#checkout").showModal();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    $$("input:not([type=radio])", form).forEach((f) => { if (!f.closest("[hidden]")) f.setAttribute("aria-invalid", String(!f.checkValidity())); });
    if (!form.checkValidity()) {
      $("#co-error").textContent = t("formErr");
      (form.querySelector('[aria-invalid="true"]') || form.querySelector("[type=radio]")).focus();
      return;
    }
    const { linhas, n, total } = totais();
    const enc = {
      num: "KP-" + Math.floor(10000 + Math.random() * 90000),
      data: new Date().toISOString(), n, total, pag: form.pag.value, conta: sessao(),
      cliente: { nome: form.nome.value.trim(), email: form.email.value.trim(), localidade: form.local.value.trim() },
      itens: linhas.map((p) => ({ nome: p.pt, q: cart[p.id], preco: p.preco })),
      estado: "aguarda pagamento"
    };
    // a "operadora" cria a referência MB, o pedido MB WAY ou a autorização do cartão
    enc.pagamento = Bastidores.criarPagamento(enc, enc.pag, form.tel.value);
    if (enc.pagamento.estado === "pago") enc.estado = "paga";
    const encomendas = store.get("kopo-encomendas", []);
    encomendas.unshift(enc);
    store.set("kopo-encomendas", encomendas.slice(0, 50));
    cart = {}; store.set("kopo-cesto", cart);
    renderCart(); renderGrid();
    form.reset(); toggleTel();
    $("#co-num").textContent = enc.num;
    $("#co-pay").innerHTML = pagamentoHTML(enc.pagamento);
    form.hidden = true; $("#co-done").hidden = false;
  });
}
function renderOrders() {
  const encomendas = store.get("kopo-encomendas", []).filter((o) => (o.conta || null) === sessao());
  const fmt = (iso) => new Date(iso).toLocaleString(lang === "pt" ? "pt-PT" : "en-GB", { dateStyle: "medium", timeStyle: "short" });
  $("#orders-list").innerHTML = encomendas.length
    ? encomendas.map((o) => `<li><header><span>${esc(o.num)}</span><span>${euro(o.total)}</span></header>
        <p>${fmt(o.data)} · ${t("items", o.n)} · ${T[lang].pay[o.pag] || ""}${o.estado ? ` · <b class="est est-${o.estado.split(" ")[0]}">${T[lang].estados[o.estado]}</b>` : ""}</p>
        ${o.pagamento?.metodo === "mb" && o.pagamento.estado === "pendente" ? `<p>${t("ent")} ${o.pagamento.entidade} · ${t("ref")} ${Bastidores.formatarRef(o.pagamento.referencia)}</p>` : ""}</li>`).join("")
    : `<li>${t("noOrders")}</li>`;
}

// ---------- Contas (demonstração, guardadas neste navegador) ----------
// A palavra-passe nunca é guardada: guarda-se só um hash PBKDF2 com um "salt" aleatório.
// Num site real isto seria feito no servidor (como na versão original em ASP.NET, que usava BCrypt).
const contas = () => store.get("kopo-contas", {});
const sessao = () => store.get("kopo-sessao", null);
const utilizador = () => { const e = sessao(); const c = contas()[e]; return c ? { email: e, nome: c.nome } : null; };
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function hashPass(pass, saltHex) {
  const salt = new Uint8Array(saltHex.match(/../g).map((h) => parseInt(h, 16)));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" }, key, 256));
}
// compara sem parar no primeiro carácter diferente
const iguais = (a, b) => a.length === b.length && [...a].reduce((d, c, i) => d | (c.charCodeAt(0) ^ b.charCodeAt(i)), 0) === 0;

let voltarAoCheckout = false;

function renderAccount() {
  const u = utilizador();
  const label = $("#account-label");
  label.textContent = u ? u.nome.split(" ")[0] : t("signIn");
  $("#open-account").classList.toggle("on", !!u);
  $("#open-account").setAttribute("aria-label", u ? `${t("accTitle")}: ${u.nome}` : t("signIn"));
  $("#ac-guest").hidden = !!u;
  $("#ac-user").hidden = !u;
  if (u) {
    $("#ac-hello").textContent = t("hello", u.nome.split(" ")[0]);
    $("#ac-email").textContent = u.email;
  }
  renderOrders();
}

function mostrarSeparador(qual) {
  const login = qual === "login";
  $("#tab-login").setAttribute("aria-selected", String(login));
  $("#tab-signup").setAttribute("aria-selected", String(!login));
  $("#login-form").hidden = !login;
  $("#signup-form").hidden = login;
  $$("#ac-guest .form-error").forEach((el) => (el.textContent = ""));
}

function entrou(u, msg) {
  store.set("kopo-sessao", u.email);
  $$("#ac-guest form").forEach((f) => { f.reset(); $$("input", f).forEach((i) => i.removeAttribute("aria-invalid")); });
  renderAccount();
  toast(msg);
  if (voltarAoCheckout) { voltarAoCheckout = false; $("#account").close(); $("#go-checkout").click(); }
}

function initAccount() {
  $("#tab-login").addEventListener("click", () => mostrarSeparador("login"));
  $("#tab-signup").addEventListener("click", () => mostrarSeparador("signup"));
  $("#account").addEventListener("close", () => (voltarAoCheckout = false));
  $("#co-signin").addEventListener("click", () => {
    $("#checkout").close();
    renderAccount(); mostrarSeparador("login");
    $("#account").showModal();
    voltarAoCheckout = true;
  });

  const erro = (form, msg) => { form.querySelector(".form-error").textContent = msg; };
  const validar = (form) => {
    $$("input", form).forEach((i) => i.setAttribute("aria-invalid", String(!i.checkValidity())));
    return form.checkValidity();
  };

  $("#signup-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    if (!window.crypto?.subtle) return erro(f, t("noCrypto"));
    const nome = f.nome.value.trim(), email = f.email.value.trim().toLowerCase(), pass = f.pass.value;
    if (!f.termos.checked) { validar(f); return erro(f, t("errTerms")); }
    if (!validar(f) || !nome) return erro(f, t("errFields"));
    if (pass.length < 8 || !/[A-Za-z]/.test(pass) || !/\d/.test(pass)) { f.pass.setAttribute("aria-invalid", "true"); return erro(f, t("errPassWeak")); }
    if (pass !== f.pass2.value) { f.pass2.setAttribute("aria-invalid", "true"); return erro(f, t("errPassMatch")); }
    const todas = contas();
    if (todas[email]) return erro(f, t("errEmailUsed"));
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    todas[email] = { nome, salt, hash: await hashPass(pass, salt), criada: new Date().toISOString() };
    store.set("kopo-contas", todas);
    Bastidores.registoContas("conta.criada", { email, nome, hash_guardado: todas[email].hash.slice(0, 12) + "…" });
    entrou({ email, nome }, t("welcome", nome.split(" ")[0]));
  });

  $("#login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    if (!window.crypto?.subtle) return erro(f, t("noCrypto"));
    if (!validar(f)) return erro(f, t("errFields"));
    const email = f.email.value.trim().toLowerCase();
    const c = contas()[email];
    // calcula sempre o hash, para a resposta demorar o mesmo com ou sem conta
    const h = await hashPass(f.pass.value, c ? c.salt : "00".repeat(16));
    if (!c || !iguais(h, c.hash)) {
      Bastidores.registoContas("sessao.falhada", { email, motivo: c ? "palavra-passe errada" : "conta inexistente" });
      f.pass.value = ""; return erro(f, t("errLogin"));
    }
    Bastidores.registoContas("sessao.iniciada", { email });
    entrou({ email, nome: c.nome }, t("welcome", c.nome.split(" ")[0]));
  });

  $("#logout").addEventListener("click", () => {
    Bastidores.registoContas("sessao.terminada", { email: sessao() });
    store.set("kopo-sessao", null);
    renderAccount(); mostrarSeparador("login");
    toast(t("bye"));
  });
  $("#delete-account").addEventListener("click", () => {
    if (!confirm(t("confirmDelete"))) return;
    const e = sessao(), todas = contas();
    delete todas[e];
    store.set("kopo-contas", todas);
    store.set("kopo-encomendas", store.get("kopo-encomendas", []).filter((o) => o.conta !== e));
    Bastidores.registoContas("conta.apagada", { email: e });
    store.set("kopo-sessao", null);
    renderAccount(); mostrarSeparador("login");
    toast(t("deleted"));
  });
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
initAccount();
initCookies();
applyLang();
setInterval(renderHours, 60000);
