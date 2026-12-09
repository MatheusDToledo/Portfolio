// Mercado da Maré — interações
// Os dados estão em listas no topo para ser fácil mudar produtos, bancas e preços.

const euro = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" });
const kg = new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 1 });

// ---------- Dados ----------
const HORARIO = { 0: [7, 13], 1: null, 2: [6, 14], 3: [6, 14], 4: [6, 14], 5: [6, 14], 6: [6, 14] }; // dia da semana: [abre, fecha]
const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

// x, y = posição da banca na planta (em píxeis do desenho, 760 × 360)
// produtos: [nome, preço, unidade, id do produto no cesto (opcional)]
const BANCAS = [
  { cat: "peixe", icon: "peixe", nome: "Peixaria Maré Viva", quem: "D. Rosa e filhas", num: 3, desde: 1978, x: 30, y: 30,
    txt: "Peixe da lota da Costa todas as manhãs. Escamamos e amanhamos na hora.",
    frase: "Às cinco da manhã já estou na lota. O que chega à banca hoje, ontem ainda estava no mar.",
    produtos: [["Sardinha", 8.9, "kg", "sardinha"], ["Carapau", 6.5, "kg", "carapau"], ["Dourada", 12.5, "kg"], ["Polvo", 14.9, "kg"]] },
  { cat: "peixe", icon: "marisco", nome: "Marisqueira do Zé", quem: "Zé Pescador", num: 5, desde: 1991, x: 170, y: 30,
    txt: "Amêijoa, berbigão e percebe apanhados na costa, sempre vivos.",
    frase: "Marisco bom é marisco vivo. Se não mexe, não vendo.",
    produtos: [["Amêijoa", 15, "kg"], ["Berbigão", 7.5, "kg"], ["Percebe", 32, "kg"]] },
  { cat: "fruta", icon: "fruta", nome: "Frutaria Sol da Terra", quem: "Família Gonçalves", num: 11, desde: 1985, x: 310, y: 30,
    txt: "Fruta do Oeste e do Algarve, escolhida peça a peça.",
    frase: "Provar antes de comprar é a regra da casa. Quem prova, volta.",
    produtos: [["Laranja do Algarve", 1.8, "kg", "laranja"], ["Pera Rocha", 2.2, "kg"], ["Maçã de Alcobaça", 1.9, "kg"]] },
  { cat: "fruta", icon: "legumes", nome: "Horta do Ti Manel", quem: "Manuel Costa", num: 14, desde: 2004, x: 450, y: 30,
    txt: "Legumes de cultivo biológico, colhidos na véspera a 10 km daqui.",
    frase: "Colho à tarde, vendo de manhã. Mais fresco só mesmo na horta.",
    produtos: [["Tomate coração-de-boi", 2.9, "kg", "tomate"], ["Couve-galega", 1.5, "un"], ["Batata-doce", 1.6, "kg"]] },
  { cat: "talho", icon: "talho", nome: "Talho Central", quem: "Irmãos Ferreira", num: 20, desde: 1962, x: 590, y: 30,
    txt: "Carne de produtores do Ribatejo e cortes feitos à sua medida.",
    frase: "Diga-nos o que vai cozinhar e nós cortamos a peça certa.",
    produtos: [["Bifes da vazia", 18.9, "kg"], ["Entrecosto", 7.9, "kg"], ["Frango do campo", 5.9, "kg"]] },
  { cat: "padaria", icon: "pao", nome: "Forno da Avó Lurdes", quem: "Lurdes e netos", num: 26, desde: 1970, x: 30, y: 200,
    txt: "Pão de forno a lenha, broa de milho e bolos do dia.",
    frase: "O forno acende às quatro. A receita da broa é a da minha mãe.",
    produtos: [["Pão de forno a lenha", 2.2, "un", "pao"], ["Broa de milho", 3, "un"], ["Bolo de laranja", 6.5, "un"]] },
  { cat: "queijos", icon: "queijo", nome: "Queijaria Serra & Mar", quem: "Ana Marques", num: 29, desde: 1999, x: 170, y: 200,
    txt: "Queijos de Azeitão, da Serra e de cabra, com prova ao balcão.",
    frase: "Cada queijo tem a sua história. Pergunte, que eu conto.",
    produtos: [["Queijo de Azeitão", 9.5, "un", "queijo"], ["Queijo da Serra", 24, "kg"], ["Queijo de cabra", 6, "un"]] },
  { cat: "queijos", icon: "enchidos", nome: "Enchidos da Beira", quem: "Sr. Augusto", num: 31, desde: 1988, x: 310, y: 200,
    txt: "Chouriço, farinheira e presunto curados ao fumo, receita de família.",
    frase: "Fumeiro a lenha de carvalho, três semanas. Não há atalhos.",
    produtos: [["Chouriço caseiro", 4.8, "un", "chourico"], ["Farinheira", 3.5, "un"], ["Presunto fatiado", 29, "kg"]] },
  { cat: "flores", icon: "flores", nome: "Flores da Maré", quem: "Inês Lopes", num: 40, desde: 2010, x: 450, y: 200,
    txt: "Flores da época e plantas aromáticas para a varanda.",
    frase: "Um ramo na mesa muda o dia. E os manjericos chegam em junho!",
    produtos: [["Ramo da época", 7, "un", "flores"], ["Vaso de alecrim", 3.5, "un"], ["Manjerico", 4, "un"]] }
];
const COR_CAT = { peixe: "#3d8bb0", fruta: "#f3a712", talho: "#c0392b", padaria: "#c98a3c", queijos: "#e7c54a", flores: "#e4572e" };

const PRODUTOS = [
  { id: "sardinha", icon: "peixe", nome: "Sardinha", preco: 8.9, un: "kg", passo: 0.5 },
  { id: "carapau", icon: "peixe", nome: "Carapau", preco: 6.5, un: "kg", passo: 0.5 },
  { id: "laranja", icon: "fruta", nome: "Laranja do Algarve", preco: 1.8, un: "kg", passo: 1 },
  { id: "tomate", icon: "legumes", nome: "Tomate coração-de-boi", preco: 2.9, un: "kg", passo: 0.5 },
  { id: "pao", icon: "pao", nome: "Pão de forno a lenha", preco: 2.2, un: "un", passo: 1 },
  { id: "queijo", icon: "queijo", nome: "Queijo de Azeitão", preco: 9.5, un: "un", passo: 1 },
  { id: "chourico", icon: "enchidos", nome: "Chouriço caseiro", preco: 4.8, un: "un", passo: 1 },
  { id: "flores", icon: "flores", nome: "Ramo da época", preco: 7, un: "un", passo: 1 }
];

const EPOCA = [ // [produto, tipo]
  [["Laranja", "fruta"], ["Tangerina", "fruta"], ["Grelos", "legume"], ["Couve-galega", "legume"], ["Kiwi", "fruta"], ["Robalo", "peixe"]],
  [["Laranja", "fruta"], ["Limão", "fruta"], ["Espinafres", "legume"], ["Couve-flor", "legume"], ["Grelos", "legume"], ["Lampreia", "peixe"]],
  [["Morango", "fruta"], ["Limão", "fruta"], ["Ervilhas", "legume"], ["Alcachofra", "legume"], ["Espinafres", "legume"], ["Sável", "peixe"]],
  [["Morango", "fruta"], ["Nêspera", "fruta"], ["Favas", "legume"], ["Espargos", "legume"], ["Ervilhas", "legume"], ["Cavala", "peixe"]],
  [["Cereja", "fruta"], ["Nêspera", "fruta"], ["Morango", "fruta"], ["Favas", "legume"], ["Alface", "legume"], ["Carapau", "peixe"]],
  [["Cereja", "fruta"], ["Pêssego", "fruta"], ["Damasco", "fruta"], ["Tomate", "legume"], ["Courgette", "legume"], ["Sardinha", "peixe"]],
  [["Melancia", "fruta"], ["Melão", "fruta"], ["Ameixa", "fruta"], ["Pimento", "legume"], ["Pepino", "legume"], ["Sardinha", "peixe"]],
  [["Figo", "fruta"], ["Uva", "fruta"], ["Melão", "fruta"], ["Tomate", "legume"], ["Beringela", "legume"], ["Sardinha", "peixe"]],
  [["Uva", "fruta"], ["Figo", "fruta"], ["Pera Rocha", "fruta"], ["Maçã", "fruta"], ["Abóbora", "legume"], ["Carapau", "peixe"]],
  [["Castanha", "fruta"], ["Romã", "fruta"], ["Dióspiro", "fruta"], ["Maçã", "fruta"], ["Abóbora", "legume"], ["Cavala", "peixe"]],
  [["Castanha", "fruta"], ["Dióspiro", "fruta"], ["Tangerina", "fruta"], ["Batata-doce", "legume"], ["Couve", "legume"], ["Robalo", "peixe"]],
  [["Laranja", "fruta"], ["Tangerina", "fruta"], ["Ananás dos Açores", "fruta"], ["Castanha", "fruta"], ["Couve-galega", "legume"], ["Pescada", "peixe"]]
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
    text = `Aberto agora · fecha às ${today[1]}h`;
  } else {
    el.className = "status closed";
    let d = day, add = 0;
    if (today && h < today[0]) {
      text = `Fechado · abre hoje às ${today[0]}h`;
    } else {
      do { d = (d + 1) % 7; add++; } while (!HORARIO[d]);
      text = `Fechado · abre ${add === 1 ? "amanhã" : DIAS[d]} às ${HORARIO[d][0]}h`;
    }
  }
  $("#status-text").textContent = text;
  document.querySelector(`#hours tr[data-day="${day}"]`)?.classList.add("today");
}

// ---------- Fita de preços ----------
function renderTicker() {
  const items = PRODUTOS.map((p) => `<span class="ticker-item">${icon(p.icon)}${p.nome} <b>${euro.format(p.preco)}/${p.un}</b></span>`).join("");
  // duas vezes para o ciclo não ter falhas; a cópia fica escondida dos leitores de ecrã
  $("#ticker").innerHTML = `<div class="ticker-set">${items}</div><div class="ticker-set" aria-hidden="true">${items}</div>`;
}

// ---------- Menu (telemóvel e ecrãs pequenos) ----------
function initMenu() {
  const menu = $("#menu"), btn = $("#menu-toggle");
  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };
  btn.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  $("#menu-links").addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) { setOpen(false); btn.focus(); } });
}

// ---------- Horários de levantamento: próximo dia em que o mercado abre ----------
function renderSlots() {
  const now = new Date();
  let d = now.getDay(), add = 0;
  do { d = (d + 1) % 7; add++; } while (!HORARIO[d]);
  const [abre, fecha] = HORARIO[d];
  const nome = DIAS[d][0].toUpperCase() + DIAS[d].slice(1);
  const quando = add === 1 ? `${nome} (amanhã)` : nome;
  let opts = "";
  for (let h = abre + 1; h + 2 <= fecha; h += 2) opts += `<option>${quando}, ${h}h – ${h + 2}h</option>`;
  $("#slots").insertAdjacentHTML("beforeend", opts);
}

// ---------- Bancas com filtro ----------
function renderStalls() {
  $("#stalls").innerHTML = BANCAS.map((b) => `
    <article class="stall" data-cat="${b.cat}" data-num="${b.num}">
      <span class="num">Banca ${b.num}</span>
      ${icon(b.icon)}
      <h3>${b.nome}</h3>
      <p class="who">${b.quem}</p>
      <p>${b.txt}</p>
      <span class="since">Desde ${b.desde}</span>
      <button class="stall-open" type="button" data-num="${b.num}">Ver produtos <span aria-hidden="true">→</span><span class="sr-only"> da ${b.nome}</span></button>
    </article>`).join("");

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("is-on", c === chip);
        c.setAttribute("aria-pressed", String(c === chip));
      });
      const f = chip.dataset.filter;
      document.querySelectorAll(".stall, .map-stall").forEach((s) => s.classList.toggle("is-hidden", f !== "todas" && s.dataset.cat !== f));
    });
  });

  // Um clique em qualquer sítio do cartão abre a janela da banca
  $("#stalls").addEventListener("click", (e) => {
    const card = e.target.closest(".stall");
    if (card) openStall(Number(card.dataset.num));
  });
}

// ---------- Planta do mercado ----------
function renderMap() {
  const W = 120, H = 70; // tamanho de cada banca no desenho
  const stalls = BANCAS.map((b) => `
    <g class="map-stall" data-num="${b.num}" data-cat="${b.cat}" tabindex="0" role="button" aria-label="Banca ${b.num}, ${b.nome}">
      <rect x="${b.x}" y="${b.y}" width="${W}" height="${H}" rx="10" style="--c:${COR_CAT[b.cat]}"/>
      <use href="#i-${b.icon}" x="${b.x + 10}" y="${b.y + 17}" width="36" height="36"/>
      <text x="${b.x + W - 14}" y="${b.y + 44}" text-anchor="end">${b.num}</text>
    </g>`).join("");

  $("#floor-map").innerHTML = `
    <rect class="map-hall" x="10" y="10" width="740" height="280" rx="22"/>
    <path class="map-aisle" d="M40 150 H720" />
    <text class="map-label" x="380" y="155" text-anchor="middle">Corredor central</text>
    <g class="map-pickup"><rect x="590" y="200" width="140" height="70" rx="10"/>
      <text x="660" y="231" text-anchor="middle">Levantamentos</text><text x="660" y="251" text-anchor="middle" class="small">encomendas online</text></g>
    <g class="map-door"><rect x="330" y="280" width="100" height="20" rx="4"/><text x="380" y="295" text-anchor="middle">Entrada</text></g>
    ${stalls}`;

  // Ligar planta ⇄ cartões: passar o rato acende os dois
  const light = (num, on) => document.querySelectorAll(`[data-num="${num}"]`).forEach((el) => el.classList.toggle("is-lit", on));
  const parts = document.querySelectorAll(".map-stall, .stall");
  parts.forEach((el) => {
    const n = el.dataset.num;
    el.addEventListener("mouseenter", () => light(n, true));
    el.addEventListener("mouseleave", () => light(n, false));
    el.addEventListener("focusin", () => light(n, true));
    el.addEventListener("focusout", () => light(n, false));
  });
  document.querySelectorAll(".map-stall").forEach((g) => {
    g.addEventListener("click", () => openStall(Number(g.dataset.num)));
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openStall(Number(g.dataset.num)); } });
  });
}

// ---------- Janela de cada banca ----------
function openStall(num) {
  const b = BANCAS.find((x) => x.num === num);
  const dlg = $("#stall-dialog");
  $("#sd-body").innerHTML = `
    <div class="sd-head" style="--cat:${COR_CAT[b.cat]}">
      ${icon(b.icon)}
      <div><p class="kicker">Banca ${b.num} · desde ${b.desde}</p><h2 id="sd-title">${b.nome}</h2><p class="who">${b.quem}</p></div>
    </div>
    <blockquote class="sd-quote">“${b.frase}”<cite>— ${b.quem}</cite></blockquote>
    <ul class="sd-list">
      ${b.produtos.map(([nome, preco, un, id]) => `
        <li><span>${nome}</span><b>${euro.format(preco)}/${un}</b>
        ${id ? `<button class="sd-add" type="button" data-id="${id}" aria-label="Juntar ${nome} ao cesto">+ cesto</button>` : `<span class="tiny muted">só ao balcão</span>`}</li>`).join("")}
    </ul>`;
  dlg.showModal();
}

function initDialog() {
  const dlg = $("#stall-dialog");
  $("#sd-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // clique fora fecha
  $("#sd-body").addEventListener("click", (e) => {
    const btn = e.target.closest(".sd-add");
    if (!btn) return;
    changeQty(btn.dataset.id, 1);
    btn.textContent = "✓ no cesto";
  });
}

// ---------- Da época ----------
function renderSeason(month) {
  const name = new Date(2026, month, 1).toLocaleDateString("pt-PT", { month: "long" });
  $("#season-title").textContent = `Em ${name}, está no ponto:`;
  $("#season-list").innerHTML = EPOCA[month].map(([p, t], i) => `<li style="animation-delay:${i * 60}ms">${p}<small>${t}</small></li>`).join("");
  document.querySelectorAll("#months button").forEach((b, i) => {
    b.classList.toggle("is-on", i === month);
    b.setAttribute("aria-pressed", String(i === month));
  });
}
function initSeason() {
  $("#months").innerHTML = Array.from({ length: 12 }, (_, i) =>
    `<button type="button">${new Date(2026, i, 1).toLocaleDateString("pt-PT", { month: "short" }).replace(".", "")}</button>`).join("");
  document.querySelectorAll("#months button").forEach((b, i) => b.addEventListener("click", () => renderSeason(i)));
  renderSeason(new Date().getMonth());
}

// ---------- Cesto ----------
let cart = {};
try { cart = JSON.parse(localStorage.getItem("mercado-cesto")) || {}; } catch { cart = {}; }

const fmtQty = (p, q) => (p.un === "kg" ? `${kg.format(q)} kg` : `${q} un`);

function saveCart() {
  try { localStorage.setItem("mercado-cesto", JSON.stringify(cart)); } catch { /* sem armazenamento: não faz mal */ }
}

function renderProducts() {
  $("#products").innerHTML = PRODUTOS.map((p) => `
    <li class="product">
      ${icon(p.icon)}
      <h3>${p.nome}</h3>
      <p class="price">${euro.format(p.preco)} / ${p.un}</p>
      <div class="qty">
        <span class="muted tiny">Quantidade</span>
        <div class="qty-ctrl">
          <button type="button" data-id="${p.id}" data-d="-1" aria-label="Tirar ${p.nome}">−</button>
          <output id="q-${p.id}" aria-live="polite">${fmtQty(p, cart[p.id] || 0)}</output>
          <button type="button" data-id="${p.id}" data-d="1" aria-label="Juntar ${p.nome}">+</button>
        </div>
      </div>
    </li>`).join("");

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
    ? lines.map((p) => `<li><span>${p.nome} · ${fmtQty(p, cart[p.id])}</span><span>${euro.format(p.preco * cart[p.id])}</span></li>`).join("")
    : `<li class="muted">Ainda está vazio. Junte produtos à esquerda.</li>`;
  $("#total").textContent = euro.format(total);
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
  if (!resposta.ok || !dados.ok) throw new Error(dados.erro || "Não foi possível enviar. Tente outra vez.");
  return dados;
}

function initOrder() {
  const form = $("#order");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = $("#form-error");
    form.querySelectorAll("input, select").forEach((f) => f.setAttribute("aria-invalid", String(!f.checkValidity())));
    if (!Object.keys(cart).length) { err.textContent = "Junte pelo menos um produto ao cesto."; return; }
    if (!form.checkValidity()) {
      err.textContent = "Preencha o nome, um telemóvel válido (9 dígitos) e o horário.";
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    err.textContent = "";
    const btn = form.querySelector('[type="submit"]');
    btn.disabled = true; btn.textContent = "A enviar…";
    try {
      const r = await enviarEncomenda(form);
      $("#order-num").textContent = "#" + r.numero;
      $("#demo-note").hidden = !r.demo;
      form.hidden = true;
      $("#done").hidden = false;
    } catch (falha) {
      err.textContent = falha.message;
    } finally {
      btn.disabled = false; btn.textContent = "Enviar encomenda";
    }
  });
  $("#new-order").addEventListener("click", () => {
    cart = {}; saveCart();
    PRODUTOS.forEach((p) => ($(`#q-${p.id}`).textContent = fmtQty(p, 0)));
    renderSummary();
    form.reset(); form.hidden = false; $("#done").hidden = true;
  });
}

// ---------- Arranque ----------
updateStatus();
setInterval(updateStatus, 60000);
renderTicker();
initMenu();
renderSlots();
renderStalls();
renderMap();
initDialog();
initSeason();
renderProducts();
renderSummary();
initOrder();
$("#year").textContent = new Date().getFullYear();
