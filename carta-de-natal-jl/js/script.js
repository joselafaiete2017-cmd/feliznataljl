/* Uma Carta de Natal — JL · comportamento (o texto fica em config.js) */
(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const cena = $("cena"), leitura = $("leitura"), selo = $("selo");
  const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)");
  let ocupado = false;

  /* ---------- 1. Preenche a carta ---------- */
  const carta = window.CARTA || {};
  const pessoa = carta.destinatario || "você";
  $("convite-destinatario").textContent = `Uma mensagem especial foi preparada para ${pessoa}.`;
  document.title = `Uma Carta de Natal para ${pessoa} — JL`;

  // Linha em branco = novo parágrafo. Quebra simples = nova linha.
  function escrever(id, texto) {
    const alvo = $(id);
    const limpo = String(texto || "").replace(/\r/g, "").split("\n").map((l) => l.trim()).join("\n").trim();
    alvo.textContent = "";
    alvo.hidden = !limpo;
    limpo.split(/\n{2,}/).filter(Boolean).forEach((trecho) => {
      const p = document.createElement("p");
      p.textContent = trecho;
      alvo.appendChild(p);
    });
  }
  escrever("saudacao", carta.saudacao);
  escrever("mensagem", carta.mensagemPrincipal);
  escrever("final", carta.mensagemFinal);
  escrever("assinatura", carta.assinatura);

  /* ---------- 2. Abrir e fechar ---------- */
  const esperar = (ms) => new Promise((ok) => setTimeout(ok, ms));
  // Cada passo: [classe aplicada, tempo até o próximo passo em ms]
  const PASSOS = [
    ["brilho", 550], ["rompido", 500], ["sem-fita", 650], ["aba-aberta", 450],
    ["aba-atras", 400], ["carta-subindo", 1100]
  ];

  async function abrir() {
    if (ocupado || !leitura.hidden) return;
    ocupado = true;
    selo.setAttribute("aria-disabled", "true");
    if (navigator.vibrate) navigator.vibrate(18);

    if (!menosMovimento.matches) {
      for (const [classe, tempo] of PASSOS) {
        cena.classList.add(classe);
        await esperar(tempo);
      }
    }
    cena.classList.add("saindo");
    await esperar(menosMovimento.matches ? 300 : 650);

    cena.hidden = true;
    leitura.hidden = false;
    window.scrollTo(0, 0);
    void leitura.offsetHeight;            // reinicia a transição
    recortarBordas();
    leitura.classList.add("visivel");
    $("titulo").focus({ preventScroll: true });
    ocupado = false;
  }

  async function fechar() {
    if (ocupado || leitura.hidden) return;
    ocupado = true;
    const rapido = menosMovimento.matches;
    leitura.classList.remove("visivel");
    await esperar(rapido ? 300 : 700);

    leitura.hidden = true;
    $("alternativas").hidden = true;
    $("aviso").textContent = "";
    cena.hidden = false;
    window.scrollTo(0, 0);
    void cena.offsetHeight;
    cena.classList.remove("saindo");

    // Refaz a sequência ao contrário: o envelope se fecha e é lacrado de novo
    for (const [classe] of [...PASSOS].reverse()) {
      if (!rapido) await esperar(classe === "aba-aberta" ? 650 : 330);
      cena.classList.remove(classe);
    }
    selo.removeAttribute("aria-disabled");
    selo.focus({ preventScroll: true });
    ocupado = false;
  }

  selo.addEventListener("click", abrir);
  $("fechar").addEventListener("click", fechar);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });

  /* ---------- 3. Borda irregular do pergaminho ---------- */
  const fundo = document.querySelector(".folha-fundo");
  function recortarBordas() {
    const w = fundo.offsetWidth, h = fundo.offsetHeight;
    if (!w || !h) return;
    let n = 0;
    const ruido = () => { n++; const v = Math.sin(n * 91.7) * 4375.5; return ((v - Math.floor(v)) * 4).toFixed(1); };
    const pontos = [], passo = 14;
    for (let x = 0; x < w; x += passo) pontos.push(`${x}px ${ruido()}px`);
    for (let y = 0; y < h; y += passo) pontos.push(`${w - ruido()}px ${y}px`);
    for (let x = w; x > 0; x -= passo) pontos.push(`${x}px ${h - ruido()}px`);
    for (let y = h; y > 0; y -= passo) pontos.push(`${ruido()}px ${y}px`);
    fundo.style.clipPath = `polygon(${pontos.join(",")})`;
  }
  if ("ResizeObserver" in window) new ResizeObserver(recortarBordas).observe(fundo);

  /* ---------- 4. Compartilhar ---------- */
  const endereco = () => location.href.split("#")[0];
  const convite = carta.textoCompartilhar || "Uma mensagem especial de Natal para você.";

  function mostrarAlternativas() {
    $("whatsapp").href = "https://wa.me/?text=" + encodeURIComponent(convite + "\n" + endereco());
    $("alternativas").hidden = false;
    $("alternativas").scrollIntoView({ block: "nearest" });
  }

  $("compartilhar").addEventListener("click", async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, text: convite, url: endereco() });
        return;
      } catch (erro) {
        if (erro.name === "AbortError") return;   // a pessoa só fechou o menu
      }
    }
    mostrarAlternativas();
  });

  $("copiar").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(endereco());
      $("aviso").textContent = "Link copiado.";
    } catch (erro) {
      $("aviso").textContent = endereco();        // permite copiar manualmente
    }
  });

  /* ---------- 5. Partículas douradas ---------- */
  const tela = $("particulas"), ctx = tela.getContext("2d");
  let largura = 0, altura = 0, poeira = [], quadro = 0, antes = 0;

  // Brilho desenhado uma única vez e reaproveitado (leve no celular)
  const ponto = document.createElement("canvas");
  ponto.width = ponto.height = 32;
  const p = ponto.getContext("2d");
  const g = p.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, "rgba(255,240,190,1)");
  g.addColorStop(0.25, "rgba(235,190,90,.75)");
  g.addColorStop(1, "rgba(235,190,90,0)");
  p.fillStyle = g;
  p.fillRect(0, 0, 32, 32);

  function preparar() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    largura = window.innerWidth;
    altura = window.innerHeight;
    tela.width = largura * dpr;
    tela.height = altura * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const total = Math.min(60, Math.round((largura * altura) / 13000));
    poeira = Array.from({ length: total }, () => ({
      x: Math.random() * largura, y: Math.random() * altura,
      r: 2 + Math.random() * 6, v: 4 + Math.random() * 10, f: Math.random() * 6.28
    }));
    desenhar(0);
  }

  function desenhar(dt) {
    ctx.clearRect(0, 0, largura, altura);
    for (const q of poeira) {
      q.y -= q.v * dt;
      q.f += dt * 0.7;
      q.x += Math.sin(q.f) * 6 * dt;
      if (q.y < -10) { q.y = altura + 10; q.x = Math.random() * largura; }
      ctx.globalAlpha = 0.25 + 0.45 * Math.abs(Math.sin(q.f));
      ctx.drawImage(ponto, q.x - q.r, q.y - q.r, q.r * 2, q.r * 2);
    }
    ctx.globalAlpha = 1;
  }

  function animar(agora) {
    desenhar(Math.min((agora - antes) / 1000, 0.05) || 0);
    antes = agora;
    quadro = requestAnimationFrame(animar);
  }

  function ligar() {
    cancelAnimationFrame(quadro);
    if (!menosMovimento.matches && !document.hidden) quadro = requestAnimationFrame(animar);
  }

  let ultimaLargura = 0;
  window.addEventListener("resize", () => {
    // no celular, a barra do navegador muda a altura: não recria por isso
    if (window.innerWidth !== ultimaLargura || Math.abs(window.innerHeight - altura) > 160) {
      ultimaLargura = window.innerWidth;
      preparar();
    }
  });
  document.addEventListener("visibilitychange", ligar);
  if (menosMovimento.addEventListener) menosMovimento.addEventListener("change", ligar);
  ultimaLargura = window.innerWidth;
  preparar();
  ligar();
})();
