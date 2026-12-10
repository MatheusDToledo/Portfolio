// KoPoMart — página de gestão ("bastidores").
// Lê os mesmos dados que a loja guarda no navegador e mostra-os como num back-office.

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const ler = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } };
const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento */ } };
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const euro = (v) => new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR" }).format(v);
const dataHora = (iso) => new Date(iso).toLocaleString("pt-PT", { dateStyle: "short", timeStyle: "short" });
const dataCurta = (iso) => new Date(iso).toLocaleDateString("pt-PT", { dateStyle: "medium" });

const METODO = { mb: "Multibanco", mbway: "MB WAY", card: "Cartão" };
const ESTADO_ENC = { "aguarda pagamento": "Aguarda pagamento", paga: "Paga", enviada: "Enviada", cancelada: "Cancelada" };
const ESTADO_PAG = { pendente: "Pendente", pago: "Pago", recusado: "Recusado" };
const EVENTO = {
  "multibanco.referencia_criada": "Referência Multibanco criada",
  "multibanco.pagamento_recebido": "Pagamento Multibanco recebido",
  "mbway.pedido_enviado": "Pedido MB WAY enviado",
  "mbway.aceite": "MB WAY aceite pelo cliente",
  "mbway.recusado": "MB WAY recusado pelo cliente",
  "cartao.autorizado": "Cartão autorizado",
  "loja.notificada": "Loja notificada (webhook)",
  "conta.criada": "Conta criada",
  "conta.apagada": "Conta apagada",
  "sessao.iniciada": "Sessão iniciada",
  "sessao.falhada": "Tentativa de entrada falhada",
  "sessao.terminada": "Sessão terminada"
};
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
    <li><b>${Object.keys(contas).length}</b><span>contas</span></li>
    <li><b>${encomendas.length}</b><span>encomendas</span></li>
    <li><b>${pendentes.length}</b><span>por pagar</span></li>
    <li><b>${euro(pagas.reduce((s, e) => s + e.total, 0))}</b><span>recebido</span></li>`;

  // Encomendas
  $("#tb-encomendas").innerHTML = encomendas.length ? encomendas.map((e) => `
    <tr>
      <td class="mono">${esc(e.num)}</td>
      <td>${dataHora(e.data)}</td>
      <td>${esc(e.cliente?.nome || "—")}<br><small>${esc(e.conta || "sem conta")}</small></td>
      <td>${e.itens ? `<details><summary>${e.n} artigos</summary><ul class="items">${e.itens.map((i) => `<li>${i.q}× ${esc(i.nome)}</li>`).join("")}</ul></details>` : `${e.n} artigos`}</td>
      <td>${euro(e.total)}</td>
      <td>${METODO[e.pag] || "—"}</td>
      <td>${pill(e.estado?.split(" ")[0] || "aguarda", ESTADO_ENC[e.estado] || "Antiga")}</td>
      <td>${e.estado === "paga" ? `<button class="mini" type="button" data-enviar="${esc(e.num)}">Marcar como enviada</button>` : ""}</td>
    </tr>`).join("") : `<tr><td colspan="8" class="vazio">Ainda não há encomendas. Faça uma na loja ou clique em "Criar dados de exemplo".</td></tr>`;

  // Pagamentos (operadora)
  const comPag = encomendas.filter((e) => e.pagamento);
  $("#tb-pagamentos").innerHTML = comPag.length ? comPag.map((e) => {
    const p = e.pagamento;
    let dados = "", acoes = "";
    if (p.metodo === "mb") {
      dados = `<span class="mono">Ent. ${p.entidade} · Ref. ${Bastidores.formatarRef(p.referencia)}</span><br><small>válida até ${dataCurta(p.validade)}</small>`;
      if (p.estado === "pendente") acoes = `<button class="mini" type="button" data-sim="mb" data-num="${esc(e.num)}">Simular pagamento no multibanco</button>`;
    } else if (p.metodo === "mbway") {
      dados = `<span class="mono">Telemóvel ${esc(p.telemovel)}</span>`;
      if (p.estado === "pendente") acoes = `<button class="mini" type="button" data-sim="aceite" data-num="${esc(e.num)}">Cliente aceita</button> <button class="mini ghost" type="button" data-sim="recusado" data-num="${esc(e.num)}">Cliente recusa</button>`;
    } else {
      dados = `<span class="mono">Autorização ${esc(p.autorizacao)}</span>`;
    }
    return `<tr><td class="mono">${esc(e.num)}</td><td>${METODO[p.metodo]}</td><td>${dados}</td><td>${euro(p.valor)}</td>
      <td>${pill(p.estado, ESTADO_PAG[p.estado])}</td><td>${acoes}</td></tr>`;
  }).join("") : `<tr><td colspan="6" class="vazio">Sem pagamentos ainda.</td></tr>`;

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
    </tr>`).join("") : `<tr><td colspan="6" class="vazio">Ainda não há contas. Crie uma na loja ou clique em "Criar dados de exemplo".</td></tr>`;

  // Registos
  const logHTML = (lista) => lista.length ? lista.map((ev) => `
    <li class="ev ev-${ev.tipo.split(".")[0]}">
      <time datetime="${ev.data}">${dataHora(ev.data)}</time>
      <div><b>${esc(EVENTO[ev.tipo] || ev.tipo)}</b> <code>${esc(ev.tipo)}</code>
        <details><summary>ver dados</summary><pre>${esc(JSON.stringify(ev.dados, null, 2))}</pre></details></div>
    </li>`).join("") : `<li class="vazio">Sem eventos.</li>`;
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
      toast(ok ? `Notificação enviada à loja: ${num}` : "Este pagamento já não está pendente.");
      render();
    }
    const env = e.target.closest("[data-enviar]");
    if (env) {
      const encomendas = ler("kopo-encomendas", []);
      const enc = encomendas.find((x) => x.num === env.dataset.enviar);
      if (enc && enc.estado === "paga") { enc.estado = "enviada"; enc.enviadaEm = new Date().toISOString(); gravar("kopo-encomendas", encomendas); toast(`${enc.num} marcada como enviada`); }
      render();
    }
  });

  $("#wipe").addEventListener("click", () => {
    if (!confirm("Apagar contas, encomendas e registos deste navegador?")) return;
    ["kopo-contas", "kopo-sessao", "kopo-encomendas", "kopo-operadora", "kopo-registo-contas"].forEach((k) => localStorage.removeItem(k));
    toast("Dados apagados"); render();
  });

  $("#seed").addEventListener("click", criarExemplos);

  // quando a loja (noutro separador) grava alguma coisa, esta página atualiza-se
  window.addEventListener("storage", (e) => { if (e.key?.startsWith("kopo-")) render(); });
}

// ---------- Dados de exemplo (clientes fictícios) ----------
async function criarExemplos() {
  if (!window.crypto?.subtle) return toast("Abra a página por https para criar dados de exemplo.");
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
  toast("Dados de exemplo criados (clientes fictícios)");
  render();
}

initTabs();
initActions();
render();
