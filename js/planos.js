// Planos e preços do site. Para mudar preço ou lista de funções, edite só a parte
// "DADOS" abaixo; a página Planos se monta sozinha a partir dela.
//
//   mensal / anual : preço em reais (número, com ponto: 49.90)
//   basico         : o que a versão grátis faz
//   pro            : o que a assinatura libera a mais
//   assinar        : endereço da página de pagamento (Mercado Pago) de cada plano.
//                    Enquanto estiver vazio, o botão aparece como "em breve".
//
// ATENÇÃO: preços e listas abaixo são EXEMPLOS para ver a página no lugar.

window.MUSIQUE_PLANOS = {
  // Enquanto true, a página mostra o aviso "valores de exemplo". Troque para false quando os preços forem os de verdade.
  provisorio: true,
  computadores: 2,
  apps: {
    mix: {
      nome: "Mix",
      mensal: 19.9,
      anual: 199,
      testeDias: 15,
      assinar: { mensal: "", anual: "" },
      basico: ["Controle da mesa inteira: faders, EQ, dinâmica e mandadas", "Cenas Universais", "Routing Inteligente", "Presets de canal e pacote de fábrica", "Computador e celular"],
      pro: ["Analyzer", "PA Alignment", "Feedback Hunter", "Auto Fader", "Transient", "VS Player"],
    },
    vj: {
      nome: "VJ",
      mensal: 19.9,
      anual: 199,
      testeDias: 15,
      assinar: { mensal: "", anual: "" },
      basico: ["Players e reprodução de vídeos", "Bíblia, letras, imagens, artes e roteiro", "Comandos básicos de saída"],
      pro: ["Blend e ferramentas avançadas de projeção", "Bordas e efeitos", "PDF e PowerPoint", "Reconhecimento de voz na Bíblia e nas letras (quando lançado)"],
    },
    dj: {
      nome: "DJ",
      mensal: 29.9,
      anual: 299,
      testeDias: 15,
      assinar: { mensal: "", anual: "" },
      basico: ["2 decks com mixer e EQ", "Biblioteca, BPM e tom", "Hot cues, loops e sync", "Controladora MIDI"],
      pro: ["Efeitos", "Gravação do set", "Stems", "Disco de controle (DVS)", "Auto DJ"],
    },
    live: {
      nome: "Live",
      mensal: 39.9,
      anual: 399,
      testeDias: 15,
      assinar: { mensal: "", anual: "" },
      basico: ["Análise dos canais", "Sugestões de ganho, EQ, compressor e gate", "Aplicar ajustes um por um"],
      pro: ["Modo automático", "Aplicar todos de uma vez", "Masterização", "Comparação A/B"],
    },
    light: {
      nome: "Easy Light",
      mensal: 19.9,
      anual: 200,
      testeDias: 20,
      semBasico: true, // não tem versão grátis: teste completo e depois assinatura
      assinar: { mensal: "", anual: "" },
      basico: [],
      pro: ["Movimento, cor, gobo e efeitos", "Climas automáticos", "Luz seguindo a música e timeline", "Palco 3D", "Cenas, ataques e pista", "Controle pelo celular", "Aulas dentro do programa"],
    },
    pacote: {
      nome: "Pacote completo",
      mensal: 119.9,
      anual: 1199,
      testeDias: 15,
      assinar: { mensal: "", anual: "" },
      basico: ["Versão básica dos quatro programas"],
      pro: ["Mix Pro", "VJ Pro", "DJ Pro", "Live Pro", "Uma chave só para os quatro"],
    },
  },
};

/* ===== daqui para baixo é a montagem da página; não precisa mexer ===== */
(function () {
  const D = window.MUSIQUE_PLANOS;
  const raiz = document.getElementById("planos");
  if (!D || !raiz) return;

  const reais = (v) => "R$ " + v.toFixed(2).replace(".", ",");
  const lista = (itens) => `<ul class="feat">${itens.map((t) => `<li>${t}</li>`).join("")}</ul>`;
  const botao = (url, texto) =>
    url
      ? `<a class="btn btn-primary" href="${url}" rel="noopener">${texto}</a>`
      : `<span class="btn btn-primary" aria-disabled="true">${texto} · em breve</span>`;

  const abas = raiz.querySelector(".plan-apps");
  const corpo = raiz.querySelector(".plan-body");
  raiz.querySelector(".plan-aviso").hidden = !D.provisorio;
  abas.innerHTML = Object.entries(D.apps)
    .map(([id, a]) => `<button type="button" role="tab" data-plano="${id}" aria-selected="false">${a.nome}</button>`)
    .join("");

  function mostrar(id) {
    const a = D.apps[id];
    if (!a) return;
    abas.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.plano === id)));
    const porMes = a.anual / 12;
    const economia = Math.round((1 - a.anual / (a.mensal * 12)) * 100);
    const nome = id === "pacote" ? "Pacote completo" : a.nome + " Musique";
    if (a.semBasico) {
      const cartao = (k, preco, por, sub, itens, bt, hl) => `<article class="plan${hl ? " hl" : ""}"><span class="plan-k">${k}</span><div class="plan-price">${preco}<small>${por}</small></div><p class="plan-sub">${sub}</p>${lista(itens)}${bt}</article>`;
      corpo.innerHTML = `<div class="plans">
        ${cartao("Teste", "Grátis", "", `${a.testeDias} dias com tudo liberado, sem cartão.`, a.pro, `<button class="btn btn-line" type="button" data-go="downloads">Baixar</button>`)}
        ${cartao("Mensal", reais(a.mensal), "/mês", "Cobrado todo mês. Cancele quando quiser.", ["O programa inteiro"], botao(a.assinar.mensal, "Assinar mensal"))}
        ${cartao(`Anual${economia > 0 ? ` <b>economize ${economia}%</b>` : ""}`, reais(a.anual), "/ano", `Equivale a ${reais(porMes)} por mês.`, ["O programa inteiro"], botao(a.assinar.anual, "Assinar anual"), true)}
      </div>`;
      return;
    }
    const basicoSub = a.testeDias
      ? `Gratuito após o teste completo de ${a.testeDias} dias.`
      : "Para sempre, sem cadastro.";
    corpo.innerHTML = `
      <div class="plans">
        <article class="plan">
          <span class="plan-k">Básico</span>
          <div class="plan-price">Grátis</div>
          <p class="plan-sub">${basicoSub}</p>
          ${lista(a.basico)}
          <button class="btn btn-line" type="button" data-go="downloads">Baixar</button>
        </article>
        <article class="plan">
          <span class="plan-k">Pro mensal</span>
          <div class="plan-price">${reais(a.mensal)}<small>/mês</small></div>
          <p class="plan-sub">${a.testeDias ? `Teste completo por ${a.testeDias} dias; depois, assinatura mensal.` : "Cobrado todo mês. Cancele quando quiser."}</p>
          ${lista(["Tudo do Básico", ...a.pro])}
          ${botao(a.assinar.mensal, "Assinar mensal")}
        </article>
        <article class="plan hl">
          <span class="plan-k">Pro anual${economia > 0 ? ` <b>economize ${economia}%</b>` : ""}</span>
          <div class="plan-price">${reais(a.anual)}<small>/ano</small></div>
          <p class="plan-sub">Equivale a ${reais(porMes)} por mês. Uma conexão por ano basta.</p>
          ${lista(["Tudo do Básico", ...a.pro])}
          ${botao(a.assinar.anual, "Assinar anual")}
        </article>
      </div>
      <div class="cmp">
        <div class="cmp-row cmp-head"><span>${nome}</span><span>Básico</span><span>Pro</span></div>
        ${a.basico.map((t) => `<div class="cmp-row"><span>${t}</span><span class="sim">●</span><span class="sim">●</span></div>`).join("")}
        ${a.pro.map((t) => `<div class="cmp-row"><span>${t}</span><span class="nao">—</span><span class="sim">●</span></div>`).join("")}
      </div>`;
  }

  // Os botões "Ver planos Pro" das páginas de produto também trazem data-plano
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-plano]");
    if (t) mostrar(t.dataset.plano);
  });
  raiz.querySelectorAll("[data-computadores]").forEach((el) => (el.textContent = D.computadores));
  mostrar("mix");
})();
