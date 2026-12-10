// KoPoMart — "bastidores" partilhados pela loja (index.html) e pela gestão (gestao.html).
//
// Simula o que, numa loja real, acontece no servidor:
//  - a OPERADORA DE PAGAMENTOS (no site original era a Easypay): cria referências Multibanco,
//    envia pedidos MB WAY, autoriza cartões e avisa a loja quando um pagamento é feito;
//  - o REGISTO DE CONTAS: cada conta criada, cada entrada (certa ou errada), cada saída.
//
// Aqui tudo fica no localStorage deste navegador. A entidade Multibanco 99999 é fictícia
// e nenhum pagamento é real.

const Bastidores = (() => {
  const ler = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch { return def; } };
  const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento */ } };
  const id = (prefixo) => prefixo + "_" + Math.random().toString(36).slice(2, 10);
  const agora = () => new Date().toISOString();

  const ENTIDADE = "99999";       // fictícia
  const VALIDADE_DIAS = 3;

  // ---------- Registos (logs) ----------
  function registar(chave, tipo, dados) {
    const lista = ler(chave, []);
    lista.unshift({ id: id("ev"), data: agora(), tipo, dados });
    gravar(chave, lista.slice(0, 300));
  }
  const registoOperadora = (tipo, dados) => registar("kopo-operadora", tipo, dados);
  const registoContas = (tipo, dados) => registar("kopo-registo-contas", tipo, dados);

  // ---------- Pagamentos ----------
  // Referência de 9 algarismos; o último é um dígito de controlo simples (soma ponderada).
  function novaReferencia() {
    const base = Array.from({ length: 8 }, () => Math.floor(Math.random() * 10));
    const controlo = base.reduce((s, d, i) => s + d * (i + 2), 0) % 10;
    return [...base, controlo].join("");
  }
  const formatarRef = (r) => r.replace(/(\d{3})(?=\d)/g, "$1 ");
  const mascararTel = (t) => t.slice(0, 1) + "•• ••• " + t.slice(-3);

  function criarPagamento(enc, metodo, tel) {
    const base = { id: id("pay"), metodo, valor: enc.total, criadoEm: agora() };
    let pag;
    if (metodo === "mb") {
      const validade = new Date(Date.now() + VALIDADE_DIAS * 864e5).toISOString();
      pag = { ...base, entidade: ENTIDADE, referencia: novaReferencia(), validade, estado: "pendente" };
      registoOperadora("multibanco.referencia_criada", { encomenda: enc.num, pagamento: pag.id, entidade: pag.entidade, referencia: pag.referencia, valor: pag.valor, validade });
    } else if (metodo === "mbway") {
      pag = { ...base, telemovel: mascararTel(tel), estado: "pendente" };
      registoOperadora("mbway.pedido_enviado", { encomenda: enc.num, pagamento: pag.id, telemovel: pag.telemovel, valor: pag.valor });
    } else {
      pag = { ...base, autorizacao: String(Math.floor(100000 + Math.random() * 900000)), estado: "pago", pagoEm: agora() };
      registoOperadora("cartao.autorizado", { encomenda: enc.num, pagamento: pag.id, autorizacao: pag.autorizacao, valor: pag.valor });
    }
    return pag;
  }

  // A operadora avisa a loja (num site real: um pedido POST ao servidor da loja, um "webhook").
  function mudarEstado(num, estadoPagamento, tipoEvento, extra = {}) {
    const encomendas = ler("kopo-encomendas", []);
    const enc = encomendas.find((e) => e.num === num);
    if (!enc || !enc.pagamento || enc.pagamento.estado !== "pendente") return false;
    enc.pagamento.estado = estadoPagamento;
    if (estadoPagamento === "pago") { enc.pagamento.pagoEm = agora(); enc.estado = "paga"; }
    else enc.estado = "cancelada";
    gravar("kopo-encomendas", encomendas);
    registoOperadora(tipoEvento, { encomenda: num, pagamento: enc.pagamento.id, valor: enc.pagamento.valor, ...extra });
    registoOperadora("loja.notificada", { encomenda: num, novo_estado: enc.estado, resposta: "200 OK" });
    return true;
  }
  const simularPagamentoMB = (num) => mudarEstado(num, "pago", "multibanco.pagamento_recebido", { terminal: "ATM simulado" });
  const simularMBWayAceite = (num) => mudarEstado(num, "pago", "mbway.aceite");
  const simularMBWayRecusado = (num) => mudarEstado(num, "recusado", "mbway.recusado");

  return { ENTIDADE, criarPagamento, formatarRef, registoOperadora, registoContas, simularPagamentoMB, simularMBWayAceite, simularMBWayRecusado };
})();
