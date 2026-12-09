// Mercado da Maré — interações
// Os dados estão em listas no topo para ser fácil mudar produtos, bancas e preços.

const euro = new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" });
const kg = new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 1 });

// ---------- Dados ----------
const HORARIO = { 0: [7, 13], 1: null, 2: [6, 14], 3: [6, 14], 4: [6, 14], 5: [6, 14], 6: [6, 14] }; // dia da semana: [abre, fecha]
const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

const BANCAS = [
  { cat: "peixe", icon: "peixe", nome: "Peixaria Maré Viva", quem: "D. Rosa e filhas", num: 3, txt: "Peixe da lota da Costa todas as manhãs. Escamamos e amanhamos na hora.", desde: 1978 },
  { cat: "peixe", icon: "marisco", nome: "Marisqueira do Zé", quem: "Zé Pescador", num: 5, txt: "Amêijoa, berbigão e percebe apanhados na costa, sempre vivos.", desde: 1991 },
  { cat: "fruta", icon: "fruta", nome: "Frutaria Sol da Terra", quem: "Família Gonçalves", num: 11, txt: "Fruta do Oeste e do Algarve, escolhida peça a peça.", desde: 1985 },
  { cat: "fruta", icon: "legumes", nome: "Horta do Ti Manel", quem: "Manuel Costa", num: 14, txt: "Legumes de cultivo biológico, colhidos na véspera a 10 km daqui.", desde: 2004 },
  { cat: "talho", icon: "talho", nome: "Talho Central", quem: "Irmãos Ferreira", num: 20, txt: "Carne de produtores do Ribatejo e cortes feitos à sua medida.", desde: 1962 },
  { cat: "padaria", icon: "pao", nome: "Forno da Avó Lurdes", quem: "Lurdes e netos", num: 26, txt: "Pão de forno a lenha, broa de milho e bolos do dia.", desde: 1970 },
  { cat: "queijos", icon: "queijo", nome: "Queijaria Serra & Mar", quem: "Ana Marques", num: 29, txt: "Queijos de Azeitão, da Serra e de cabra, com prova ao balcão.", desde: 1999 },
  { cat: "queijos", icon: "enchidos", nome: "Enchidos da Beira", quem: "Sr. Augusto", num: 31, txt: "Chouriço, farinheira e presunto curados ao fumo, receita de família.", desde: 1988 },
  { cat: "flores", icon: "flores", nome: "Flores da Maré", quem: "Inês Lopes", num: 40, txt: "Flores da época e plantas aromáticas para a varanda.", desde: 2010 }
];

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
    <article class="stall" data-cat="${b.cat}">
      <span class="num">Banca ${b.num}</span>
      ${icon(b.icon)}
      <h3>${b.nome}</h3>
      <p class="who">${b.quem}</p>
      <p>${b.txt}</p>
      <span class="since">Desde ${b.desde}</span>
    </article>`).join("");

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("is-on", c === chip);
        c.setAttribute("aria-pressed", String(c === chip));
      });
      const f = chip.dataset.filter;
      document.querySelectorAll(".stall").forEach((s) => s.classList.toggle("is-hidden", f !== "todas" && s.dataset.cat !== f));
    });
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
    if (!btn) return;
    const p = PRODUTOS.find((x) => x.id === btn.dataset.id);
    const q = Math.max(0, Math.round(((cart[p.id] || 0) + p.passo * Number(btn.dataset.d)) * 10) / 10);
    if (q === 0) delete cart[p.id]; else cart[p.id] = q;
    $(`#q-${p.id}`).textContent = fmtQty(p, q);
    saveCart();
    renderSummary(true);
  });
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

function initOrder() {
  const form = $("#order");
  form.addEventListener("submit", (e) => {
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
    // Num site real, aqui a encomenda seria enviada para o servidor (por exemplo, PHP + MySQL).
    $("#order-num").textContent = "#" + Math.floor(1000 + Math.random() * 9000);
    form.hidden = true;
    $("#done").hidden = false;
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
initSeason();
renderProducts();
renderSummary();
initOrder();
$("#year").textContent = new Date().getFullYear();
