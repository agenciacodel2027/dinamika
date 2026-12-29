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
  const topo = $(".topo"); if (topo) { const f = () => topo.classList.toggle("rolou", scrollY > 30); addEventListener("scroll", f, { passive: true }); f(); }
})();
