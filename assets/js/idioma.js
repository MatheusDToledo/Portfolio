/* ==========================================================
   Idioma PT / EN — partilhado pelo portfólio e pelos projetos.

   Como se usa numa página:
   1. Carrega este ficheiro no <head> (sem defer), para a página não "piscar".
   2. Texto curto:    <h2 data-en="Projects">Projetos</h2>
      Atributos:      data-en-alt, data-en-content, data-en-aria-label,
                      data-en-placeholder, data-en-title
   3. Blocos grandes: um bloco com data-lang="pt" e outro com data-lang="en".
                      Só se vê o da língua escolhida.
   4. O botão aparece onde houver <span data-idioma-botao></span>.
   5. Em JavaScript:  Idioma.t("Olá", "Hello") e o evento "idioma" no document.

   A escolha fica guardada no navegador (chave "idioma") e vale para todos os
   sites do portfólio. Também se pode forçar com ?lang=en ou ?lang=pt.
   ========================================================== */
(function () {
  "use strict";
  var CHAVE = "idioma";
  var raiz = document.documentElement;

  function guardar(l) { try { localStorage.setItem(CHAVE, l); } catch (e) { /* sem armazenamento */ } }
  function lerEscolha() {
    var m = /[?&]lang=(pt|en)\b/.exec(location.search);
    if (m) { guardar(m[1]); return m[1]; }
    try { return localStorage.getItem(CHAVE) === "en" ? "en" : "pt"; } catch (e) { return "pt"; }
  }

  var atual = lerEscolha();

  // Esconder o bloco da outra língua logo no <head>, antes de a página aparecer.
  var estilo = document.createElement("style");
  estilo.textContent = 'html:not(.en) [data-lang="en"], html.en [data-lang="pt"] { display: none !important; }';
  document.head.appendChild(estilo);
  aplicarClasse();

  function aplicarClasse() {
    raiz.classList.toggle("en", atual === "en");
    raiz.lang = atual === "en" ? "en" : "pt-PT";
  }

  var ATRIBUTOS = ["alt", "content", "aria-label", "placeholder", "title"];

  function traduzirTextos() {
    var en = atual === "en";
    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (el.dataset.pt === undefined) el.dataset.pt = el.innerHTML;
      el.innerHTML = en ? el.dataset.en : el.dataset.pt;
    });
    ATRIBUTOS.forEach(function (a) {
      var nomeEn = "data-en-" + a, nomePt = "data-pt-" + a;
      document.querySelectorAll("[" + nomeEn + "]").forEach(function (el) {
        if (!el.hasAttribute(nomePt)) el.setAttribute(nomePt, el.getAttribute(a) || "");
        el.setAttribute(a, el.getAttribute(en ? nomeEn : nomePt));
      });
    });
  }

  var GLOBO = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';

  // Seletor com as duas opções visíveis: a língua atual fica destacada (aria-pressed="true").
  var OPCOES = [
    { l: "pt", lang: "pt-PT", texto: "PT", nome: "Português" },
    { l: "en", lang: "en", texto: "EN", nome: "English" }
  ];

  function desenharBotoes() {
    document.querySelectorAll("[data-idioma-botao]").forEach(function (sitio) {
      sitio.innerHTML =
        '<div class="idioma" role="group" aria-label="Idioma / Language">' + GLOBO +
        OPCOES.map(function (o) {
          return '<button type="button" data-l="' + o.l + '" lang="' + o.lang + '" aria-label="' + o.nome +
            '" aria-pressed="' + (o.l === atual) + '">' + o.texto + "</button>";
        }).join("") + "</div>";
      sitio.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () {
          var l = b.dataset.l;
          mudar(l);
          var novo = sitio.querySelector('button[data-l="' + l + '"]');
          if (novo) novo.focus();
        });
      });
    });
  }

  function mudar(l) {
    if (l === atual) return;
    atual = l;
    guardar(l);
    aplicarClasse();
    traduzirTextos();
    desenharBotoes();
    document.dispatchEvent(new CustomEvent("idioma", { detail: l }));
  }

  window.Idioma = {
    get atual() { return atual; },
    mudar: mudar,
    t: function (pt, en) { return atual === "en" ? en : pt; }
  };

  function arrancar() { traduzirTextos(); desenharBotoes(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", arrancar);
  else arrancar();
})();
