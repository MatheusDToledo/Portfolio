// Mercado da Maré — interações
// Os dados estão em listas no topo para ser fácil mudar produtos, bancas e preços.
// Cada texto tem a versão portuguesa e a inglesa (o botão PT/EN vem de assets/js/idioma.js).

const lingua = () => (window.Idioma ? Idioma.atual : "pt");
const t = (pt, en) => (lingua() === "en" ? en : pt);
const L = (par) => (lingua() === "en" ? par[1] : par[0]);
const locale = () => (lingua() === "en" ? "en-GB" : "pt-PT");
const euro = (v) => new Intl.NumberFormat(locale(), { style: "currency", currency: "EUR" }).format(v);
const kg = (v) => new Intl.NumberFormat(locale(), { maximumFractionDigits: 1 }).format(v);
const un = (u) => (u === "un" ? t("un", "each") : u);

// ---------- Dados ----------
const HORARIO = { 0: [7, 13], 1: null, 2: [6, 14], 3: [6, 14], 4: [6, 14], 5: [6, 14], 6: [6, 14] }; // dia da semana: [abre, fecha]
const DIAS = {
  pt: ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
};

// x, y = posição da banca na planta (em píxeis do desenho, 760 × 360)
// txt e frase: [português, inglês]
// produtos: [nome PT, nome EN, preço, unidade, id do produto no cesto (opcional)]
const BANCAS = [
  { cat: "peixe", icon: "peixe", nome: "Peixaria Maré Viva", quem: "D. Rosa e filhas", num: 3, desde: 1978, x: 30, y: 30,
    txt: ["Peixe da lota da Costa todas as manhãs. Escamamos e amanhamos na hora.", "Fish from the Costa auction every morning. We scale and clean it on the spot."],
    frase: ["Às cinco da manhã já estou na lota. O que chega à banca hoje, ontem ainda estava no mar.", "By five in the morning I’m already at the fish auction. What reaches the stall today was still in the sea yesterday."],
    produtos: [["Sardinha", "Sardines", 8.9, "kg", "sardinha"], ["Carapau", "Horse mackerel", 6.5, "kg", "carapau"], ["Dourada", "Sea bream", 12.5, "kg"], ["Polvo", "Octopus", 14.9, "kg"]] },
  { cat: "peixe", icon: "marisco", nome: "Marisqueira do Zé", quem: "Zé Pescador", num: 5, desde: 1991, x: 170, y: 30,
    txt: ["Amêijoa, berbigão e percebe apanhados na costa, sempre vivos.", "Clams, cockles and goose barnacles caught on the coast, always alive."],
    frase: ["Marisco bom é marisco vivo. Se não mexe, não vendo.", "Good shellfish is live shellfish. If it doesn’t move, I don’t sell it."],
    produtos: [["Amêijoa", "Clams", 15, "kg"], ["Berbigão", "Cockles", 7.5, "kg"], ["Percebe", "Goose barnacles", 32, "kg"]] },
  { cat: "fruta", icon: "fruta", nome: "Frutaria Sol da Terra", quem: "Família Gonçalves", num: 11, desde: 1985, x: 310, y: 30,
    txt: ["Fruta do Oeste e do Algarve, escolhida peça a peça.", "Fruit from the Oeste region and the Algarve, picked piece by piece."],
    frase: ["Provar antes de comprar é a regra da casa. Quem prova, volta.", "Taste before you buy is the house rule. Whoever tastes comes back."],
    produtos: [["Laranja do Algarve", "Algarve oranges", 1.8, "kg", "laranja"], ["Pera Rocha", "Rocha pears", 2.2, "kg"], ["Maçã de Alcobaça", "Alcobaça apples", 1.9, "kg"]] },
  { cat: "fruta", icon: "legumes", nome: "Horta do Ti Manel", quem: "Manuel Costa", num: 14, desde: 2004, x: 450, y: 30,
    txt: ["Legumes de cultivo biológico, colhidos na véspera a 10 km daqui.", "Organic vegetables, picked the day before 10 km from here."],
    frase: ["Colho à tarde, vendo de manhã. Mais fresco só mesmo na horta.", "I pick in the afternoon and sell in the morning. Any fresher and you’d be in the garden."],
    produtos: [["Tomate coração-de-boi", "Oxheart tomatoes", 2.9, "kg", "tomate"], ["Couve-galega", "Portuguese kale", 1.5, "un"], ["Batata-doce", "Sweet potatoes", 1.6, "kg"]] },
  { cat: "talho", icon: "talho", nome: "Talho Central", quem: "Irmãos Ferreira", num: 20, desde: 1962, x: 590, y: 30,
    txt: ["Carne de produtores do Ribatejo e cortes feitos à sua medida.", "Meat from Ribatejo farmers, cut to your order."],
    frase: ["Diga-nos o que vai cozinhar e nós cortamos a peça certa.", "Tell us what you’re cooking and we’ll cut the right piece."],
    produtos: [["Bifes da vazia", "Sirloin steaks", 18.9, "kg"], ["Entrecosto", "Spare ribs", 7.9, "kg"], ["Frango do campo", "Free-range chicken", 5.9, "kg"]] },
  { cat: "padaria", icon: "pao", nome: "Forno da Avó Lurdes", quem: "Lurdes e netos", num: 26, desde: 1970, x: 30, y: 200,
    txt: ["Pão de forno a lenha, broa de milho e bolos do dia.", "Wood-fired bread, corn bread and cakes baked today."],
    frase: ["O forno acende às quatro. A receita da broa é a da minha mãe.", "The oven is lit at four. The corn bread recipe is my mother’s."],
    produtos: [["Pão de forno a lenha", "Wood-fired bread", 2.2, "un", "pao"], ["Broa de milho", "Corn bread", 3, "un"], ["Bolo de laranja", "Orange cake", 6.5, "un"]] },
  { cat: "queijos", icon: "queijo", nome: "Queijaria Serra & Mar", quem: "Ana Marques", num: 29, desde: 1999, x: 170, y: 200,
    txt: ["Queijos de Azeitão, da Serra e de cabra, com prova ao balcão.", "Azeitão, Serra and goat’s cheeses, with tasting at the counter."],
    frase: ["Cada queijo tem a sua história. Pergunte, que eu conto.", "Every cheese has its story. Ask, and I’ll tell you."],
    produtos: [["Queijo de Azeitão", "Azeitão cheese", 9.5, "un", "queijo"], ["Queijo da Serra", "Serra cheese", 24, "kg"], ["Queijo de cabra", "Goat’s cheese", 6, "un"]] },
  { cat: "queijos", icon: "enchidos", nome: "Enchidos da Beira", quem: "Sr. Augusto", num: 31, desde: 1988, x: 310, y: 200,
    txt: ["Chouriço, farinheira e presunto curados ao fumo, receita de família.", "Smoke-cured chouriço, farinheira and ham, a family recipe."],
    frase: ["Fumeiro a lenha de carvalho, três semanas. Não há atalhos.", "Three weeks in an oak-wood smokehouse. There are no shortcuts."],
    produtos: [["Chouriço caseiro", "Homemade chouriço", 4.8, "un", "chourico"], ["Farinheira", "Farinheira sausage", 3.5, "un"], ["Presunto fatiado", "Sliced cured ham", 29, "kg"]] },
  { cat: "flores", icon: "flores", nome: "Flores da Maré", quem: "Inês Lopes", num: 40, desde: 2010, x: 450, y: 200,
    txt: ["Flores da época e plantas aromáticas para a varanda.", "Seasonal flowers and herbs for your balcony."],
    frase: ["Um ramo na mesa muda o dia. E os manjericos chegam em junho!", "Flowers on the table change your day. And the basil pots arrive in June!"],
    produtos: [["Ramo da época", "Seasonal bouquet", 7, "un", "flores"], ["Vaso de alecrim", "Rosemary pot", 3.5, "un"], ["Manjerico", "Basil pot", 4, "un"]] }
];
const COR_CAT = { peixe: "#3d8bb0", fruta: "#f3a712", talho: "#c0392b", padaria: "#c98a3c", queijos: "#e7c54a", flores: "#e4572e" };

const PRODUTOS = [
  { id: "sardinha", icon: "peixe", nome: ["Sardinha", "Sardines"], preco: 8.9, un: "kg", passo: 0.5 },
  { id: "carapau", icon: "peixe", nome: ["Carapau", "Horse mackerel"], preco: 6.5, un: "kg", passo: 0.5 },
  { id: "laranja", icon: "fruta", nome: ["Laranja do Algarve", "Algarve oranges"], preco: 1.8, un: "kg", passo: 1 },
  { id: "tomate", icon: "legumes", nome: ["Tomate coração-de-boi", "Oxheart tomatoes"], preco: 2.9, un: "kg", passo: 0.5 },
  { id: "pao", icon: "pao", nome: ["Pão de forno a lenha", "Wood-fired bread"], preco: 2.2, un: "un", passo: 1 },
  { id: "queijo", icon: "queijo", nome: ["Queijo de Azeitão", "Azeitão cheese"], preco: 9.5, un: "un", passo: 1 },
  { id: "chourico", icon: "enchidos", nome: ["Chouriço caseiro", "Homemade chouriço"], preco: 4.8, un: "un", passo: 1 },
  { id: "flores", icon: "flores", nome: ["Ramo da época", "Seasonal bouquet"], preco: 7, un: "un", passo: 1 }
];
const nomeDe = (p) => L(p.nome);

const TIPO = { fruta: ["fruta", "fruit"], legume: ["legume", "vegetable"], peixe: ["peixe", "fish"] };
const EPOCA = [ // [produto PT, produto EN, tipo]
  [["Laranja", "Oranges", "fruta"], ["Tangerina", "Tangerines", "fruta"], ["Grelos", "Turnip greens", "legume"], ["Couve-galega", "Portuguese kale", "legume"], ["Kiwi", "Kiwi", "fruta"], ["Robalo", "Sea bass", "peixe"]],
  [["Laranja", "Oranges", "fruta"], ["Limão", "Lemons", "fruta"], ["Espinafres", "Spinach", "legume"], ["Couve-flor", "Cauliflower", "legume"], ["Grelos", "Turnip greens", "legume"], ["Lampreia", "Lamprey", "peixe"]],
  [["Morango", "Strawberries", "fruta"], ["Limão", "Lemons", "fruta"], ["Ervilhas", "Peas", "legume"], ["Alcachofra", "Artichokes", "legume"], ["Espinafres", "Spinach", "legume"], ["Sável", "Shad", "peixe"]],
  [["Morango", "Strawberries", "fruta"], ["Nêspera", "Loquats", "fruta"], ["Favas", "Broad beans", "legume"], ["Espargos", "Asparagus", "legume"], ["Ervilhas", "Peas", "legume"], ["Cavala", "Mackerel", "peixe"]],
  [["Cereja", "Cherries", "fruta"], ["Nêspera", "Loquats", "fruta"], ["Morango", "Strawberries", "fruta"], ["Favas", "Broad beans", "legume"], ["Alface", "Lettuce", "legume"], ["Carapau", "Horse mackerel", "peixe"]],
  [["Cereja", "Cherries", "fruta"], ["Pêssego", "Peaches", "fruta"], ["Damasco", "Apricots", "fruta"], ["Tomate", "Tomatoes", "legume"], ["Courgette", "Courgettes", "legume"], ["Sardinha", "Sardines", "peixe"]],
  [["Melancia", "Watermelon", "fruta"], ["Melão", "Melon", "fruta"], ["Ameixa", "Plums", "fruta"], ["Pimento", "Peppers", "legume"], ["Pepino", "Cucumbers", "legume"], ["Sardinha", "Sardines", "peixe"]],
  [["Figo", "Figs", "fruta"], ["Uva", "Grapes", "fruta"], ["Melão", "Melon", "fruta"], ["Tomate", "Tomatoes", "legume"], ["Beringela", "Aubergines", "legume"], ["Sardinha", "Sardines", "peixe"]],
  [["Uva", "Grapes", "fruta"], ["Figo", "Figs", "fruta"], ["Pera Rocha", "Rocha pears", "fruta"], ["Maçã", "Apples", "fruta"], ["Abóbora", "Pumpkin", "legume"], ["Carapau", "Horse mackerel", "peixe"]],
  [["Castanha", "Chestnuts", "fruta"], ["Romã", "Pomegranates", "fruta"], ["Dióspiro", "Persimmons", "fruta"], ["Maçã", "Apples", "fruta"], ["Abóbora", "Pumpkin", "legume"], ["Cavala", "Mackerel", "peixe"]],
  [["Castanha", "Chestnuts", "fruta"], ["Dióspiro", "Persimmons", "fruta"], ["Tangerina", "Tangerines", "fruta"], ["Batata-doce", "Sweet potatoes", "legume"], ["Couve", "Cabbage", "legume"], ["Robalo", "Sea bass", "peixe"]],
  [["Laranja", "Oranges", "fruta"], ["Tangerina", "Tangerines", "fruta"], ["Ananás dos Açores", "Azores pineapple", "fruta"], ["Castanha", "Chestnuts", "fruta"], ["Couve-galega", "Portuguese kale", "legume"], ["Pescada", "Hake", "peixe"]]
];

const $ = (s) => document.querySelector(s);
const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;

// ---------- Aberto agora? ----------
function updateStatus() {
  const now = new Date();
  const day = now.getDay();
  const h = now.getHours() + now.getMinutes() / 60;
  const today = HORARIO[day];
  const el = $("#status");
  let text;
  if (today && h >= today[0] && h < today[1]) {
    el.className = "status open";
    text = t(`Aberto agora · fecha às ${today[1]}h`, `Open now · closes at ${today[1]}:00`);
  } else {
    el.className = "status closed";
    let d = day, add = 0;
    if (today && h < today[0]) {
      text = t(`Fechado · abre hoje às ${today[0]}h`, `Closed · opens today at ${today[0]}:00`);
    } else {
      do { d = (d + 1) % 7; add++; } while (!HORARIO[d]);
      text = t(`Fechado · abre ${add === 1 ? "amanhã" : DIAS.pt[d]} às ${HORARIO[d][0]}h`,
               `Closed · opens ${add === 1 ? "tomorrow" : "on " + DIAS.en[d]} at ${HORARIO[d][0]}:00`);
    }
  }
  $("#status-text").textContent = text;
  document.querySelector(`#hours tr[data-day="${day}"]`)?.classList.add("today");
}

// ---------- Fita de preços ----------
function renderTicker() {
  const items = PRODUTOS.map((p) => `<span class="ticker-item">${icon(p.icon)}${nomeDe(p)} <b>${euro(p.preco)}/${un(p.un)}</b></span>`).join("");
  // duas vezes para o ciclo não ter falhas; a cópia fica escondida dos leitores de ecrã
  $("#ticker").innerHTML = `<div class="ticker-set">${items}</div><div class="ticker-set" aria-hidden="true">${items}</div>`;
}

// ---------- Menu (telemóvel e ecrãs pequenos) ----------
function initMenu() {
  const menu = $("#menu"), btn = $("#menu-toggle");
  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? t("Fechar menu", "Close menu") : t("Abrir menu", "Open menu"));
  };
  btn.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  $("#menu-links").addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) { setOpen(false); btn.focus(); } });
  document.addEventListener("idioma", () => setOpen(menu.classList.contains("open")));
  setOpen(false);
}

// ---------- Horários de levantamento: próximo dia em que o mercado abre ----------
function renderSlots() {
  const sel = $("#slots");
  const escolhido = sel.selectedIndex;
  const now = new Date();
  let d = now.getDay(), add = 0;
  do { d = (d + 1) % 7; add++; } while (!HORARIO[d]);
  const [abre, fecha] = HORARIO[d];
  const dia = lingua() === "en" ? DIAS.en[d] : DIAS.pt[d][0].toUpperCase() + DIAS.pt[d].slice(1);
  const quando = add === 1 ? `${dia} (${t("amanhã", "tomorrow")})` : dia;
  let opts = `<option value="">${t("Escolher horário", "Choose a time")}</option>`;
  for (let h = abre + 1; h + 2 <= fecha; h += 2) opts += `<option>${quando}, ${t(`${h}h – ${h + 2}h`, `${h}:00 – ${h + 2}:00`)}</option>`;
  sel.innerHTML = opts;
  sel.selectedIndex = Math.max(0, escolhido);
}

// ---------- Bancas com filtro ----------
let filtro = "todas";

function renderStalls() {
  $("#stalls").innerHTML = BANCAS.map((b) => `
    <article class="stall" data-cat="${b.cat}" data-num="${b.num}">
      <span class="num">${t("Banca", "Stall")} ${b.num}</span>
      ${icon(b.icon)}
      <h3>${b.nome}</h3>
      <p class="who">${b.quem}</p>
      <p>${L(b.txt)}</p>
      <span class="since">${t("Desde", "Since")} ${b.desde}</span>
      <button class="stall-open" type="button" data-num="${b.num}">${t("Ver produtos", "See products")} <span aria-hidden="true">→</span><span class="sr-only">: ${b.nome}</span></button>
    </article>`).join("");
  aplicarFiltro();
}

function aplicarFiltro() {
  document.querySelectorAll(".stall, .map-stall").forEach((s) => s.classList.toggle("is-hidden", filtro !== "todas" && s.dataset.cat !== filtro));
}

function initStalls() {
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("is-on", c === chip);
        c.setAttribute("aria-pressed", String(c === chip));
      });
      filtro = chip.dataset.filter;
      aplicarFiltro();
    });
  });

  // Um clique em qualquer sítio do cartão abre a janela da banca
  $("#stalls").addEventListener("click", (e) => {
    const card = e.target.closest(".stall");
    if (card) openStall(Number(card.dataset.num));
  });

  // Planta ⇄ cartões: passar o rato (ou o foco) acende os dois.
  // Os eventos ficam nos contentores, por isso continuam a funcionar depois de mudar de língua.
  const light = (num, on) => document.querySelectorAll(`[data-num="${num}"]`).forEach((el) => el.classList.toggle("is-lit", on));
  const parte = (e) => e.target.closest(".stall, .map-stall");
  ["#stalls", "#floor-map"].forEach((sel) => {
    const box = $(sel);
    box.addEventListener("mouseover", (e) => { const p = parte(e); if (p) light(p.dataset.num, true); });
    box.addEventListener("mouseout", (e) => { const p = parte(e); if (p && !p.contains(e.relatedTarget)) light(p.dataset.num, false); });
    box.addEventListener("focusin", (e) => { const p = parte(e); if (p) light(p.dataset.num, true); });
    box.addEventListener("focusout", (e) => { const p = parte(e); if (p) light(p.dataset.num, false); });
  });
  $("#floor-map").addEventListener("click", (e) => {
    const g = e.target.closest(".map-stall");
    if (g) openStall(Number(g.dataset.num));
  });
  $("#floor-map").addEventListener("keydown", (e) => {
    const g = e.target.closest(".map-stall");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openStall(Number(g.dataset.num)); }
  });
}

// ---------- Planta do mercado ----------
function renderMap() {
  const W = 120, H = 70; // tamanho de cada banca no desenho
  const stalls = BANCAS.map((b) => `
    <g class="map-stall" data-num="${b.num}" data-cat="${b.cat}" tabindex="0" role="button" aria-label="${t("Banca", "Stall")} ${b.num}, ${b.nome}">
      <rect x="${b.x}" y="${b.y}" width="${W}" height="${H}" rx="10" style="--c:${COR_CAT[b.cat]}"/>
      <use href="#i-${b.icon}" x="${b.x + 10}" y="${b.y + 17}" width="36" height="36"/>
      <text x="${b.x + W - 14}" y="${b.y + 44}" text-anchor="end">${b.num}</text>
    </g>`).join("");

  $("#floor-map").innerHTML = `
    <rect class="map-hall" x="10" y="10" width="740" height="280" rx="22"/>
    <path class="map-aisle" d="M40 150 H720" />
    <text class="map-label" x="380" y="155" text-anchor="middle">${t("Corredor central", "Central aisle")}</text>
    <g class="map-pickup"><rect x="590" y="200" width="140" height="70" rx="10"/>
      <text x="660" y="231" text-anchor="middle">${t("Levantamentos", "Pick-up")}</text><text x="660" y="251" text-anchor="middle" class="small">${t("encomendas online", "online orders")}</text></g>
    <g class="map-door"><rect x="330" y="280" width="100" height="20" rx="4"/><text x="380" y="295" text-anchor="middle">${t("Entrada", "Entrance")}</text></g>
    ${stalls}`;
  aplicarFiltro();
}

// ---------- Janela de cada banca ----------
let bancaAberta = null;

function openStall(num) {
  const dlg = $("#stall-dialog");
  bancaAberta = num;
  desenharBanca();
  if (!dlg.open) dlg.showModal();
}

function desenharBanca() {
  const b = BANCAS.find((x) => x.num === bancaAberta);
  if (!b) return;
  $("#sd-body").innerHTML = `
    <div class="sd-head" style="--cat:${COR_CAT[b.cat]}">
      ${icon(b.icon)}
      <div><p class="kicker">${t("Banca", "Stall")} ${b.num} · ${t("desde", "since")} ${b.desde}</p><h2 id="sd-title">${b.nome}</h2><p class="who">${b.quem}</p></div>
    </div>
    <blockquote class="sd-quote">“${L(b.frase)}”<cite>— ${b.quem}</cite></blockquote>
    <ul class="sd-list">
      ${b.produtos.map(([pt, en, preco, u, id]) => {
        const nome = t(pt, en);
        return `
        <li><span>${nome}</span><b>${euro(preco)}/${un(u)}</b>
        ${id ? `<button class="sd-add" type="button" data-id="${id}" aria-label="${t(`Juntar ${nome} ao cesto`, `Add ${nome} to the basket`)}">${t("+ cesto", "+ basket")}</button>` : `<span class="tiny muted">${t("só ao balcão", "counter only")}</span>`}</li>`;
      }).join("")}
    </ul>`;
}

function initDialog() {
  const dlg = $("#stall-dialog");
  $("#sd-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // clique fora fecha
  $("#sd-body").addEventListener("click", (e) => {
    const btn = e.target.closest(".sd-add");
    if (!btn) return;
    changeQty(btn.dataset.id, 1);
    btn.textContent = t("✓ no cesto", "✓ in basket");
  });
}

// ---------- Da época ----------
let mes = new Date().getMonth();

function renderSeason() {
  const name = new Date(2026, mes, 1).toLocaleDateString(locale(), { month: "long" });
  $("#season-title").textContent = t(`Em ${name}, está no ponto:`, `In ${name}, it’s at its best:`);
  $("#season-list").innerHTML = EPOCA[mes].map(([pt, en, tipo], i) => `<li style="animation-delay:${i * 60}ms">${t(pt, en)}<small>${L(TIPO[tipo])}</small></li>`).join("");
  document.querySelectorAll("#months button").forEach((b, i) => {
    b.classList.toggle("is-on", i === mes);
    b.setAttribute("aria-pressed", String(i === mes));
  });
}
function renderMonths() {
  $("#months").innerHTML = Array.from({ length: 12 }, (_, i) =>
    `<button type="button">${new Date(2026, i, 1).toLocaleDateString(locale(), { month: "short" }).replace(".", "")}</button>`).join("");
  renderSeason();
}
function initSeason() {
  $("#months").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    mes = [...$("#months").children].indexOf(b);
    renderSeason();
  });
  renderMonths();
}

// ---------- Cesto ----------
let cart = {};
try { cart = JSON.parse(localStorage.getItem("mercado-cesto")) || {}; } catch { cart = {}; }

const fmtQty = (p, q) => (p.un === "kg" ? `${kg(q)} kg` : `${q} ${un("un")}`);

function saveCart() {
  try { localStorage.setItem("mercado-cesto", JSON.stringify(cart)); } catch { /* sem armazenamento: não faz mal */ }
}

function renderProducts() {
  $("#products").innerHTML = PRODUTOS.map((p) => `
    <li class="product">
      ${icon(p.icon)}
      <h3>${nomeDe(p)}</h3>
      <p class="price">${euro(p.preco)} / ${un(p.un)}</p>
      <div class="qty">
        <span class="muted tiny">${t("Quantidade", "Quantity")}</span>
        <div class="qty-ctrl">
          <button type="button" data-id="${p.id}" data-d="-1" aria-label="${t("Tirar", "Remove")} ${nomeDe(p)}">−</button>
          <output id="q-${p.id}" aria-live="polite">${fmtQty(p, cart[p.id] || 0)}</output>
          <button type="button" data-id="${p.id}" data-d="1" aria-label="${t("Juntar", "Add")} ${nomeDe(p)}">+</button>
        </div>
      </div>
    </li>`).join("");
}

function initProducts() {
  $("#products").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-id]");
    if (btn) changeQty(btn.dataset.id, Number(btn.dataset.d));
  });
}

// Junta (d = 1) ou tira (d = -1) um "passo" de um produto: 0,5 kg ou 1 unidade
function changeQty(id, d) {
  const p = PRODUTOS.find((x) => x.id === id);
  const q = Math.max(0, Math.round(((cart[p.id] || 0) + p.passo * d) * 10) / 10);
  if (q === 0) delete cart[p.id]; else cart[p.id] = q;
  $(`#q-${p.id}`).textContent = fmtQty(p, q);
  saveCart();
  renderSummary(true);
}

function renderSummary(bump = false) {
  const lines = PRODUTOS.filter((p) => cart[p.id]);
  const total = lines.reduce((s, p) => s + p.preco * cart[p.id], 0);
  $("#sum-lines").innerHTML = lines.length
    ? lines.map((p) => `<li><span>${nomeDe(p)} · ${fmtQty(p, cart[p.id])}</span><span>${euro(p.preco * cart[p.id])}</span></li>`).join("")
    : `<li class="muted">${t("Ainda está vazio. Junte produtos à esquerda.", "It’s still empty. Add products from the list.")}</li>`;
  $("#total").textContent = euro(total);
  $("#cart-count").textContent = lines.length;
  if (bump) {
    const cta = $(".menu-cta");
    cta.classList.remove("bump"); void cta.offsetWidth; cta.classList.add("bump");
  }
}

// Com PHP (ex.: XAMPP em localhost) as encomendas vão para a base de dados.
// No GitHub Pages não há PHP, por isso o site funciona em modo de demonstração.
const API = "api/encomenda.php";
const TEM_PHP = location.protocol.startsWith("http") && !location.hostname.endsWith("github.io");

async function enviarEncomenda(form) {
  if (!TEM_PHP) {
    return { numero: Math.floor(1000 + Math.random() * 9000), demo: true };
  }
  const resposta = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome: form.nome.value, tel: form.tel.value, hora: form.hora.value, itens: cart })
  });
  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok || !dados.ok) throw new Error(dados.erro || t("Não foi possível enviar. Tente outra vez.", "The order could not be sent. Please try again."));
  return dados;
}

function initOrder() {
  const form = $("#order");
  const btn = form.querySelector('[type="submit"]');
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = $("#form-error");
    form.querySelectorAll("input, select").forEach((f) => f.setAttribute("aria-invalid", String(!f.checkValidity())));
    if (!Object.keys(cart).length) { err.textContent = t("Junte pelo menos um produto ao cesto.", "Add at least one product to the basket."); return; }
    if (!form.checkValidity()) {
      err.textContent = t("Preencha o nome, um telemóvel válido (9 dígitos) e o horário.", "Fill in your name, a valid Portuguese mobile number (9 digits) and the time.");
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    err.textContent = "";
    btn.disabled = true; btn.textContent = t("A enviar…", "Sending…");
    try {
      const r = await enviarEncomenda(form);
      $("#order-num").textContent = "#" + r.numero;
      $("#demo-note").hidden = !r.demo;
      form.hidden = true;
      $("#done").hidden = false;
    } catch (falha) {
      err.textContent = falha.message;
    } finally {
      btn.disabled = false; btn.textContent = t("Enviar encomenda", "Send order");
    }
  });
  $("#new-order").addEventListener("click", () => {
    cart = {}; saveCart();
    PRODUTOS.forEach((p) => ($(`#q-${p.id}`).textContent = fmtQty(p, 0)));
    renderSummary();
    form.reset(); form.hidden = false; $("#done").hidden = true;
  });
}

// ---------- Mudar de língua: volta a desenhar o que vem do JavaScript ----------
document.addEventListener("idioma", () => {
  updateStatus();
  renderTicker();
  renderSlots();
  renderStalls();
  renderMap();
  if ($("#stall-dialog").open) desenharBanca();
  renderMonths();
  renderProducts();
  renderSummary();
  $("#form-error").textContent = "";
});

// ---------- Arranque ----------
updateStatus();
setInterval(updateStatus, 60000);
renderTicker();
initMenu();
renderSlots();
renderStalls();
renderMap();
initStalls();
initDialog();
initSeason();
renderProducts();
initProducts();
renderSummary();
initOrder();
$("#year").textContent = new Date().getFullYear();
