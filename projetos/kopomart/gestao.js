// KoPoMart — página de gestão ("bastidores").
// Lê os mesmos dados que a loja guarda no navegador e mostra-os como num back-office.

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const ler = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } };
const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento */ } };
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// Língua: o botão PT/EN vem de assets/js/idioma.js. T("texto pt", "english text")
const T = (pt, en) => (window.Idioma ? Idioma.t(pt, en) : pt);
const loc = () => T("pt-PT", "en-GB");
const euro = (v) => new Intl.NumberFormat(loc(), { style: "currency", currency: "EUR" }).format(v);
const dataHora = (iso) => new Date(iso).toLocaleString(loc(), { dateStyle: "short", timeStyle: "short" });
const dataCurta = (iso) => new Date(iso).toLocaleDateString(loc(), { dateStyle: "medium" });

const METODO = { mb: ["Multibanco", "Multibanco"], mbway: ["MB WAY", "MB WAY"], card: ["Cartão", "Card"] };
const ESTADO_ENC = { "aguarda pagamento": ["Aguarda pagamento", "Awaiting payment"], paga: ["Paga", "Paid"], enviada: ["Enviada", "Shipped"], cancelada: ["Cancelada", "Cancelled"] };
const ESTADO_PAG = { pendente: ["Pendente", "Pending"], pago: ["Pago", "Paid"], recusado: ["Recusado", "Declined"] };
const EVENTO = {
  "multibanco.referencia_criada": ["Referência Multibanco criada", "Multibanco reference created"],
  "multibanco.pagamento_recebido": ["Pagamento Multibanco recebido", "Multibanco payment received"],
  "mbway.pedido_enviado": ["Pedido MB WAY enviado", "MB WAY request sent"],
  "mbway.aceite": ["MB WAY aceite pelo cliente", "MB WAY accepted by the customer"],
  "mbway.recusado": ["MB WAY recusado pelo cliente", "MB WAY declined by the customer"],
  "cartao.autorizado": ["Cartão autorizado", "Card authorised"],
  "loja.notificada": ["Loja notificada (webhook)", "Shop notified (webhook)"],
  "conta.criada": ["Conta criada", "Account created"],
  "conta.apagada": ["Conta apagada", "Account deleted"],
  "sessao.iniciada": ["Sessão iniciada", "Logged in"],
  "sessao.falhada": ["Tentativa de entrada falhada", "Failed login attempt"],
  "sessao.terminada": ["Sessão terminada", "Logged out"]
};
const tr = (par) => (par ? T(par[0], par[1]) : "");
const pill = (classe, texto) => `<span class="pill pill-${classe}">${esc(texto)}</span>`;

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2200);
}

// ---------- Desenho das tabelas ----------
function render() {
  const encomendas = ler("kopo-encomendas", []);
  const contas = ler("kopo-contas", {});
  const opLog = ler("kopo-operadora", []);
  const ctLog = ler("kopo-registo-contas", []);
  const pagas = encomendas.filter((e) => e.pagamento?.estado === "pago");
  const pendentes = encomendas.filter((e) => e.pagamento?.estado === "pendente");

  $("#stats").innerHTML = `
    <li><b>${Object.keys(contas).length}</b><span>${T("contas", "accounts")}</span></li>
    <li><b>${encomendas.length}</b><span>${T("encomendas", "orders")}</span></li>
    <li><b>${pendentes.length}</b><span>${T("por pagar", "unpaid")}</span></li>
    <li><b>${euro(pagas.reduce((s, e) => s + e.total, 0))}</b><span>${T("recebido", "received")}</span></li>`;

  // Encomendas
  $("#tb-encomendas").innerHTML = encomendas.length ? encomendas.map((e) => `
    <tr>
      <td class="mono">${esc(e.num)}</td>
      <td>${dataHora(e.data)}</td>
      <td>${esc(e.cliente?.nome || "—")}<br><small>${esc(e.conta || T("sem conta", "no account"))}</small></td>
      <td>${e.itens ? `<details><summary>${e.n} ${T("artigos", "items")}</summary><ul class="items">${e.itens.map((i) => `<li>${i.q}× ${esc(i.nome)}</li>`).join("")}</ul></details>` : `${e.n} ${T("artigos", "items")}`}</td>
      <td>${euro(e.total)}</td>
      <td>${tr(METODO[e.pag]) || "—"}</td>
      <td>${pill(e.estado?.split(" ")[0] || "aguarda", tr(ESTADO_ENC[e.estado]) || T("Antiga", "Old"))}</td>
      <td>${e.estado === "paga" ? `<button class="mini" type="button" data-enviar="${esc(e.num)}">${T("Marcar como enviada", "Mark as shipped")}</button>` : ""}</td>
    </tr>`).join("") : `<tr><td colspan="8" class="vazio">${T('Ainda não há encomendas. Faça uma na loja ou clique em "Criar dados de exemplo".', 'No orders yet. Place one in the shop or click "Create sample data".')}</td></tr>`;

  // Pagamentos (operadora)
  const comPag = encomendas.filter((e) => e.pagamento);
  $("#tb-pagamentos").innerHTML = comPag.length ? comPag.map((e) => {
    const p = e.pagamento;
    let dados = "", acoes = "";
    if (p.metodo === "mb") {
      dados = `<span class="mono">Ent. ${p.entidade} · Ref. ${Bastidores.formatarRef(p.referencia)}</span><br><small>${T("válida até", "valid until")} ${dataCurta(p.validade)}</small>`;
      if (p.estado === "pendente") acoes = `<button class="mini" type="button" data-sim="mb" data-num="${esc(e.num)}">${T("Simular pagamento no multibanco", "Simulate ATM payment")}</button>`;
    } else if (p.metodo === "mbway") {
      dados = `<span class="mono">${T("Telemóvel", "Mobile")} ${esc(p.telemovel)}</span>`;
      if (p.estado === "pendente") acoes = `<button class="mini" type="button" data-sim="aceite" data-num="${esc(e.num)}">${T("Cliente aceita", "Customer accepts")}</button> <button class="mini ghost" type="button" data-sim="recusado" data-num="${esc(e.num)}">${T("Cliente recusa", "Customer declines")}</button>`;
    } else {
      dados = `<span class="mono">${T("Autorização", "Authorisation")} ${esc(p.autorizacao)}</span>`;
    }
    return `<tr><td class="mono">${esc(e.num)}</td><td>${tr(METODO[p.metodo])}</td><td>${dados}</td><td>${euro(p.valor)}</td>
      <td>${pill(p.estado, tr(ESTADO_PAG[p.estado]))}</td><td>${acoes}</td></tr>`;
  }).join("") : `<tr><td colspan="6" class="vazio">${T("Sem pagamentos ainda.", "No payments yet.")}</td></tr>`;

  // Contas
  const lista = Object.entries(contas);
  $("#tb-contas").innerHTML = lista.length ? lista.map(([email, c]) => `
    <tr>
      <td>${esc(c.nome)}</td>
      <td>${esc(email)}</td>
      <td>${dataHora(c.criada)}</td>
      <td class="mono" title="${esc(c.salt)}">${esc(c.salt.slice(0, 8))}…</td>
      <td class="mono" title="${esc(c.hash)}">${esc(c.hash.slice(0, 16))}…</td>
      <td>${encomendas.filter((e) => e.conta === email).length}</td>
    </tr>`).join("") : `<tr><td colspan="6" class="vazio">${T('Ainda não há contas. Crie uma na loja ou clique em "Criar dados de exemplo".', 'No accounts yet. Create one in the shop or click "Create sample data".')}</td></tr>`;

  // Registos
  const logHTML = (lista) => lista.length ? lista.map((ev) => `
    <li class="ev ev-${ev.tipo.split(".")[0]}">
      <time datetime="${ev.data}">${dataHora(ev.data)}</time>
      <div><b>${esc(tr(EVENTO[ev.tipo]) || ev.tipo)}</b> <code>${esc(ev.tipo)}</code>
        <details><summary>${T("ver dados", "see data")}</summary><pre>${esc(JSON.stringify(ev.dados, null, 2))}</pre></details></div>
    </li>`).join("") : `<li class="vazio">${T("Sem eventos.", "No events.")}</li>`;
  $("#log-operadora").innerHTML = logHTML(opLog);
  $("#log-contas").innerHTML = logHTML(ctLog);
}

// ---------- Separadores ----------
function initTabs() {
  const tabs = $$(".admin-tabs [role=tab]");
  const abrir = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
  };
  tabs.forEach((t) => t.addEventListener("click", () => abrir(t)));
  const pedido = location.hash.replace("#", "");
  const inicial = tabs.find((t) => t.id === "t-" + pedido);
  if (inicial) abrir(inicial);
}

// ---------- Ações ----------
function initActions() {
  document.addEventListener("click", (e) => {
    const sim = e.target.closest("[data-sim]");
    if (sim) {
      const num = sim.dataset.num;
      const ok = { mb: Bastidores.simularPagamentoMB, aceite: Bastidores.simularMBWayAceite, recusado: Bastidores.simularMBWayRecusado }[sim.dataset.sim](num);
      toast(ok ? T(`Notificação enviada à loja: ${num}`, `Notice sent to the shop: ${num}`) : T("Este pagamento já não está pendente.", "This payment is no longer pending."));
      render();
    }
    const env = e.target.closest("[data-enviar]");
    if (env) {
      const encomendas = ler("kopo-encomendas", []);
      const enc = encomendas.find((x) => x.num === env.dataset.enviar);
      if (enc && enc.estado === "paga") { enc.estado = "enviada"; enc.enviadaEm = new Date().toISOString(); gravar("kopo-encomendas", encomendas); toast(T(`${enc.num} marcada como enviada`, `${enc.num} marked as shipped`)); }
      render();
    }
  });

  $("#wipe").addEventListener("click", () => {
    if (!confirm(T("Apagar contas, encomendas e registos deste navegador?", "Delete accounts, orders and logs from this browser?"))) return;
    ["kopo-contas", "kopo-sessao", "kopo-encomendas", "kopo-operadora", "kopo-registo-contas"].forEach((k) => localStorage.removeItem(k));
    toast(T("Dados apagados", "Data deleted")); render();
  });

  $("#seed").addEventListener("click", criarExemplos);

  // quando a loja (noutro separador) grava alguma coisa, esta página atualiza-se
  window.addEventListener("storage", (e) => { if (e.key?.startsWith("kopo-")) render(); });
  document.addEventListener("idioma", render);
}

// ---------- Dados de exemplo (clientes fictícios) ----------
async function criarExemplos() {
  if (!window.crypto?.subtle) return toast(T("Abra a página por https para criar dados de exemplo.", "Open the page over https to create sample data."));
  const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  async function hash(pass, saltHex) {
    const salt = new Uint8Array(saltHex.match(/../g).map((h) => parseInt(h, 16)));
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveBits"]);
    return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 150000, hash: "SHA-256" }, key, 256));
  }
  const pessoas = [
    { nome: "Ana Silva", email: "ana.silva@exemplo.pt", local: "Lisboa" },
    { nome: "Rui Costa", email: "rui.costa@exemplo.pt", local: "Porto" },
    { nome: "Marta Lopes", email: "marta.lopes@exemplo.pt", local: "Coimbra" }
  ];
  const contas = ler("kopo-contas", {});
  for (const p of pessoas) {
    if (contas[p.email]) continue;
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    contas[p.email] = { nome: p.nome, salt, hash: await hash("Exemplo123", salt), criada: new Date().toISOString() };
    Bastidores.registoContas("conta.criada", { email: p.email, nome: p.nome, hash_guardado: contas[p.email].hash.slice(0, 12) + "…" });
  }
  gravar("kopo-contas", contas);
  Bastidores.registoContas("sessao.falhada", { email: "rui.costa@exemplo.pt", motivo: "palavra-passe errada" });
  Bastidores.registoContas("sessao.iniciada", { email: "rui.costa@exemplo.pt" });

  const pedidos = [
    [pessoas[0], "mb", [["Kimchi tradicional (couve inteira)", 1, 8.5], ["Gochujang (pasta de pimento)", 1, 4.9]]],
    [pessoas[1], "mbway", [["Ramen de frango muito picante", 4, 1.9], ["Choco Pie (12 un.)", 1, 4.9]]],
    [pessoas[2], "card", [["Tteokbokki com queijo", 2, 4.5], ["Alga temperada", 3, 2.2]]],
    [pessoas[0], "mb", [["Café Maxim Mocha Gold (20 un.)", 2, 5.9]]]
  ];
  const encomendas = ler("kopo-encomendas", []);
  const novas = [];
  for (const [p, metodo, itens] of pedidos) {
    const sub = itens.reduce((s, [, q, pr]) => s + q * pr, 0);
    const total = Math.round((sub + (sub >= 60 ? 0 : 4.9)) * 100) / 100;
    const enc = {
      num: "KP-" + Math.floor(10000 + Math.random() * 90000), data: new Date().toISOString(),
      n: itens.reduce((s, [, q]) => s + q, 0), total, pag: metodo, conta: p.email,
      cliente: { nome: p.nome, email: p.email, localidade: p.local },
      itens: itens.map(([nome, q, preco]) => ({ nome, q, preco })), estado: "aguarda pagamento"
    };
    enc.pagamento = Bastidores.criarPagamento(enc, metodo, "912345678");
    if (enc.pagamento.estado === "pago") enc.estado = "paga";
    novas.push(enc);
  }
  gravar("kopo-encomendas", [...novas.reverse(), ...encomendas]);
  Bastidores.simularPagamentoMB(novas[novas.length - 1].num); // a primeira encomenda da Ana já foi paga
  toast(T("Dados de exemplo criados (clientes fictícios)", "Sample data created (fictional customers)"));
  render();
}

initTabs();
initActions();
render();
