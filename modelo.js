// Comportamento comum dos modelos: busca inteligente, voz, vitrine em movimento, mapa no celular
(function () {
  const $ = s => document.querySelector(s), S = window.NK_SITE; if (!S) return;
  const campo = $("#busca-livre"), diz = $("#entendi");
  function buscar(rolar) {
    const t = campo.value.trim(), r = S.buscarFrase(t);
    if (diz) diz.textContent = !t ? "" : r.total ? r.total + (r.total === 1 ? " imóvel combina" : " imóveis combinam") + " com a sua busca" : "Nada com essas palavras. Tente só o tipo ou o valor.";
    if (rolar) $("#imoveis").scrollIntoView();
  }
  if (campo) {
    campo.addEventListener("input", () => buscar(false));
    campo.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); buscar(true); } });
    if ($("#ir-busca")) $("#ir-busca").onclick = () => buscar(true);
    document.querySelectorAll("[data-livre]").forEach(b => b.onclick = () => { campo.value = b.dataset.livre; buscar(true); });
    const Voz = window.SpeechRecognition || window.webkitSpeechRecognition, bv = $("#voz");
    if (Voz && bv) {
      bv.hidden = false;
      bv.onclick = () => {
        const v = new Voz(); v.lang = "pt-BR"; v.interimResults = true; bv.classList.add("ouvindo"); if (diz) diz.textContent = "Pode falar...";
        v.onresult = e => { campo.value = [...e.results].map(r => r[0].transcript).join(" "); buscar(e.results[e.results.length - 1].isFinal); };
        v.onerror = () => { if (diz) diz.textContent = "Não consegui ouvir. Escreva aqui a sua busca."; };
        v.onend = () => bv.classList.remove("ouvindo");
        v.start();
      };
    }
  }
  // Vitrine em movimento (modelo 2)
  const vit = $("#vitrine-viva");
  if (vit) {
    const l = S.imoveis().filter(i => (i.fotos || []).length);
    const col = xs => `<div class="esteira"><div>${[0, 1].map(n => xs.map(i => `<button type="button" data-abre="${NK.esc(i.id)}" ${n ? 'tabindex="-1" aria-hidden="true"' : ""}><img src="${NK.esc(i.fotos[0])}" alt=""><span>${NK.preco(i)}</span></button>`).join("")).join("")}</div></div>`;
    vit.innerHTML = col(l.filter((_, i) => i % 2 === 0)) + col(l.filter((_, i) => i % 2));
    vit.addEventListener("click", e => { const b = e.target.closest("[data-abre]"); if (b) S.abrir(b.dataset.abre); });
  }
  // ---------- Carrosséis (modelo 1) ----------
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches, rol = calmo ? "auto" : "smooth";
  const SE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>', SD = SE.replace("m15 5-7 7 7 7", "m9 5 7 7-7 7");
  // Arrastar com o mouse (no celular o dedo já funciona)
  function arrastar(el) {
    let x0 = null, s0 = 0, moveu = false;
    el.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.button) return; x0 = e.clientX; s0 = el.scrollLeft; moveu = false; });
    addEventListener("pointermove", e => { if (x0 === null) return; const d = e.clientX - x0; if (Math.abs(d) > 6) { moveu = true; el.classList.add("arrasta"); } if (moveu) el.scrollLeft = s0 - d; });
    addEventListener("pointerup", () => { if (x0 === null) return; x0 = null; if (moveu) { const passo = el.children[0] ? el.children[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(el).columnGap) || 0) : 1; const alvo = Math.round(el.scrollLeft / passo) * passo; el.scrollTo({ left: alvo, behavior: rol }); setTimeout(() => el.classList.remove("arrasta"), 380); } });
    el.addEventListener("click", e => { if (moveu) { e.preventDefault(); e.stopPropagation(); moveu = false; } }, true);
    el.addEventListener("dragstart", e => e.preventDefault());
  }
  // Fileira que anda: setas nos lados e barra de progresso embaixo
  function fileira(el, nome) {
    if (!el) return;
    const cx = document.createElement("div"); cx.className = "fileira"; el.before(cx); cx.append(el); el.classList.add("corre");
    const bt = (d, r) => { const b = document.createElement("button"); b.type = "button"; b.className = "fl-seta " + (d < 0 ? "fl-ant" : "fl-prox"); b.setAttribute("aria-label", r + " " + nome); b.innerHTML = d < 0 ? SE : SD; b.onclick = () => el.scrollBy({ left: d * el.clientWidth * .92, behavior: rol }); cx.append(b); return b; };
    const a = bt(-1, "Voltar"), p = bt(1, "Avançar"), barra = document.createElement("div"); barra.className = "fl-barra"; barra.innerHTML = "<i></i>"; cx.append(barra);
    const ver = () => {
      const max = el.scrollWidth - el.clientWidth, sobra = max > 4;
      a.hidden = !sobra || el.scrollLeft < 6; p.hidden = !sobra || el.scrollLeft > max - 6; barra.hidden = !sobra;
      if (sobra) { const w = el.clientWidth / el.scrollWidth * 100; barra.firstChild.style.width = w + "%"; barra.firstChild.style.marginLeft = el.scrollLeft / max * (100 - w) + "%"; }
    };
    el.addEventListener("scroll", ver, { passive: true }); addEventListener("resize", ver);
    new MutationObserver(() => { el.scrollLeft = 0; ver(); }).observe(el, { childList: true });
    arrastar(el); ver(); setTimeout(ver, 800);
    return ver;
  }
  if (document.body.classList.contains("m1")) {
    const verGrade = fileira($("#grade"), "nos imóveis");
    fileira($("#grade-equipe"), "na equipe"); fileira($("#posts-insta"), "no Instagram");
    const vt = $("#ver-todos");
    if (vt) vt.onclick = () => { const t = $("#grade").classList.toggle("tudo"); vt.setAttribute("aria-pressed", t); vt.textContent = t ? "Ver em carrossel" : "Ver todos"; verGrade(); };
    // Abertura: equipe + destaques montados com os imóveis do painel
    const tr = $("#trilho"), im = S.imoveis().filter(i => (i.fotos || []).length);
    if (tr) {
      const cartoes = l => `<div class="lam-fotos">${l.map(i => `<button type="button" data-abre="${NK.esc(i.id)}"><img src="${NK.esc(i.fotos[0])}" alt=""><span><b>${NK.preco(i)}</b>${NK.esc(i.titulo)}</span></button>`).join("")}</div>`;
      const lam = (cor, tit, txt, bot, fotos) => tr.insertAdjacentHTML("beforeend", `<div class="lamina ${cor}"><div class="envolve"><div><h2>${tit}</h2><p>${txt}</p>${bot}</div>${fotos}</div></div>`);
      const ordem = im.slice().sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0));
      if (ordem.length >= 3) lam("lam-grafite", "Prontos para visitar", "Escolha o imóvel e combine a visita pelo WhatsApp.", '<a class="botao" href="#imoveis">Ver os imóveis</a>', cartoes(ordem.slice(0, 3)));
      const baratos = im.filter(i => i.finalidade === "aluguel" && i.preco && i.tipo !== "comercial").sort((a, b) => a.preco - b.preco).slice(0, 3);
      if (baratos.length >= 2) { const teto = Math.ceil(baratos[baratos.length - 1].preco / 100) * 100; lam("lam-areia", "Casas de aluguel até R$ " + teto.toLocaleString("pt-BR"), "Para morar bem sem apertar o orçamento.", `<button type="button" class="botao" data-teto="${teto}">Ver essas casas</button>`, cartoes(baratos)); }
      lam("lam-grafite lam-anuncia", "Seu imóvel anunciado aqui", "A equipe avalia, fotografa e divulga. Você acompanha tudo pelo WhatsApp.", `<a class="botao" target="_blank" rel="noopener" href="${NK.linkWhats("Olá, Dinâmika! Quero anunciar o meu imóvel.")}">Anunciar meu imóvel</a>`, '<div class="lam-gente"><img src="fotos/equipe-marca.webp?2" alt="" loading="lazy"></div>');
      tr.addEventListener("click", e => { const b = e.target.closest("[data-abre]"), t = e.target.closest("[data-teto]"); if (b) S.abrir(b.dataset.abre); if (t) { campo.value = "casa para alugar até " + Number(t.dataset.teto).toLocaleString("pt-BR"); buscar(true); } });
      const ls = [...tr.children], pts = $("#capa-pontos"); let at = 0, parado = calmo, sobre = false, tempo;
      pts.innerHTML = ls.map((_, i) => `<button type="button" aria-label="Destaque ${i + 1} de ${ls.length}"><i></i></button>`).join("");
      const marcar = n => { at = n; [...pts.children].forEach((b, i) => { b.classList.toggle("on", i === n); if (i === n) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }); ls.forEach((l, i) => { l.inert = i !== n; }); $(".capa1").dataset.cor = ls[n].classList[1]; };
      const ir = n => { n = (n + ls.length) % ls.length; tr.scrollTo({ left: n * tr.clientWidth, behavior: rol }); };
      const girar = () => { clearInterval(tempo); $(".capa1").classList.toggle("parado", parado || sobre); if (!parado && !sobre) tempo = setInterval(() => { if (!document.hidden && scrollY < innerHeight) ir(at + 1); }, 6500); };
      let q; tr.addEventListener("scroll", () => { clearTimeout(q); q = setTimeout(() => { const n = Math.round(tr.scrollLeft / tr.clientWidth); if (n !== at) { marcar(n); girar(); } }, 90); }, { passive: true });
      [...pts.children].forEach((b, i) => b.onclick = () => ir(i)); $("#capa-ant").onclick = () => ir(at - 1); $("#capa-prox").onclick = () => ir(at + 1);
      const cap = $(".capa1"), bp = $("#capa-pausa"), PA = bp.innerHTML, PL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
      const pinta = () => { bp.innerHTML = parado ? PL : PA; bp.setAttribute("aria-label", parado ? "Ligar a troca automática" : "Pausar a troca automática"); };
      bp.onclick = () => { parado = !parado; pinta(); girar(); };
      cap.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { sobre = true; girar(); } }); cap.addEventListener("pointerleave", () => { sobre = false; girar(); });
      cap.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) { sobre = true; girar(); } }); cap.addEventListener("focusout", () => { sobre = false; girar(); });
      addEventListener("resize", () => tr.scrollTo({ left: at * tr.clientWidth, behavior: "auto" }));
      arrastar(tr); marcar(0); pinta(); girar();
    }
  }
  document.querySelectorAll("[data-passa]").forEach(b => b.onclick = () => { const g = $("#grade"); g.scrollBy({ left: g.clientWidth * .8 * Number(b.dataset.passa), behavior: "smooth" }); });
  // Mapa no celular (modelo 3)
  const vm = $("#ver-mapa");
  if (vm) vm.onclick = () => { const m = document.body.classList.toggle("so-mapa"); vm.textContent = m ? "Ver lista" : "Ver mapa"; scrollTo(0, $("#imoveis").offsetTop - 70); dispatchEvent(new Event("resize")); };
  // Entrada suave das seções
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vi"); o.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-surge]").forEach(x => { if (x.getBoundingClientRect().top > innerHeight) { x.classList.add("surge"); o.observe(x); } });
  }
  const am = $("#abre-menu"), nav = $(".topo nav");
  if (am) { const f = v => am.setAttribute("aria-expanded", nav.classList.toggle("aberto", v)); am.onclick = () => f(); nav.addEventListener("click", e => { if (e.target.closest("a")) f(false); }); }
  const topo = $(".topo"); if (topo) { const f = () => { topo.classList.toggle("rolou", scrollY > 30); document.body.classList.toggle("na-abertura", scrollY < 260); }; addEventListener("scroll", f, { passive: true }); f(); }
})();
(() => { const c = document.getElementById("busca-livre"), q = matchMedia("(max-width: 560px)"), d = c && c.placeholder; if (c) { const t = () => { c.placeholder = q.matches ? "Casa até 1.700" : d; }; t(); q.addEventListener("change", t); } })();
