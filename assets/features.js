/* Newcomer features for Rulebook Shelf, wired up by app.js through window.BGFeatures(api):
   - game finder data (players / time / complexity parsed from each game file)
   - "Learn step by step" teach mode (#<game>--learn--<n>)
   - Table tools: first-player picker, dice & coin, timer, score pad (#tools and #<game>--tools)
   - Glossary page (#glossary) + tap-to-explain jargon in intros, guides and teach slides
   - Tick-off setup checklists, recently opened games */
window.BGFeatures = function (api) {
  const { esc, fold, store } = api;
  const es = () => api.lang() === "es";
  const tx = (en, sp) => (es() ? sp : en);
  const $ = sel => document.querySelector(sel);
  const I = n => (window.UI_ICON ? window.UI_ICON(n) : "");

  /* ================= GAME META (finder, complexity, teach time) ================= */
  const metaCache = {};
  function meta(g) {
    if (metaCache[g.id]) return metaCache[g.id];
    const p = String(g.players || "");
    const pNums = (p.match(/\d+/g) || []).map(Number);
    const pmin = pNums.length ? pNums[0] : 1;
    const pmax = /\+/.test(p) ? 99 : (pNums.length ? Math.max(...pNums) : 99);
    const t = String(g.time || "");
    const tNum = (t.match(/\d+/) || [60])[0] * 1;
    const tmin = /\d\s*(?:–|-)?\s*\d*\s*h\b/.test(t) ? tNum * 60 : tNum;
    const w = fold(g.weight || "");
    const level = /light-medium|medium-light/.test(w) ? 2 : /^light/.test(w) ? 1 : /medium-heavy/.test(w) ? 4 : /^medium/.test(w) ? 3 : /heavy/.test(w) ? 5 : 3;
    return (metaCache[g.id] = { pmin, pmax, tmin, level });
  }
  const LEVEL = {
    en: ["", "Very easy", "Easy", "Medium", "Involved", "Heavy"],
    es: ["", "Muy fácil", "Fácil", "Medio", "Elaborado", "Pesado"],
  };
  const TEACH = ["", "~5 min", "~10 min", "~15 min", "~20–25 min", "30+ min"];
  const levelLabel = n => LEVEL[es() ? "es" : "en"][n];
  const dots = n => "●".repeat(n) + "○".repeat(5 - n);
  const meterOf = n => `<span class="meter" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span>`;
  const meterHtml = g => meterOf(meta(g).level);
  const complexityText = g => { const m = meta(g); return `${dots(m.level)} ${levelLabel(m.level)}`; };
  const teachTime = g => TEACH[meta(g).level];
  const complexityPill = g => { const m = meta(g); return `<span class="pill lvl lvl${m.level}" title="${esc(tx("Complexity", "Complejidad"))}: ${esc(levelLabel(m.level))}">${meterOf(m.level)}${esc(levelLabel(m.level))}</span>`; };

  /* ---------- finder state + UI ---------- */
  const finder = { players: "any", time: "any", level: "any" };
  const OPTS = {
    players: [["any", null], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6+"]],
    time: [["any", null], ["20", "≤ 20 min"], ["45", "≤ 45 min"], ["90", "≤ 90 min"], ["long", null]],
    level: [["any", null], ["easy", null], ["medium", null], ["heavy", null]],
  };
  const optLabel = (k, v, l) => l || ({
    any: tx("Any", "Todos"), long: tx("2 h +", "2 h +"), easy: tx("Easy", "Fácil"), medium: tx("Medium", "Medio"), heavy: tx("Heavy", "Pesado"),
  }[v] || v);
  function finderMatch(g) {
    const m = meta(g);
    if (finder.players !== "any") { const n = +finder.players; if (n === 6 ? m.pmax < 6 : (n < m.pmin || n > m.pmax)) return false; }
    if (finder.time !== "any") { if (finder.time === "long" ? m.tmin < 100 : m.tmin > +finder.time) return false; }
    if (finder.level === "easy" && m.level > 2) return false;
    if (finder.level === "medium" && m.level !== 3) return false;
    if (finder.level === "heavy" && m.level < 4) return false;
    return true;
  }
  function finderActive() { return finder.players !== "any" || finder.time !== "any" || finder.level !== "any"; }
  function finderHtml() {
    const row = (key, icon, label) => `<div class="f-row"><span class="f-lab"><span aria-hidden="true">${icon}</span> ${esc(label)}</span><div class="f-opts" role="group" aria-label="${esc(label)}">${
      OPTS[key].map(([v, l]) => `<button type="button" class="chip" data-k="${key}" data-v="${v}" aria-pressed="${finder[key] === v}">${esc(optLabel(key, v, l))}</button>`).join("")}</div></div>`;
    return `<div class="finder">
      ${row("players", I("players"), tx("How many are playing?", "¿Cuántos van a jugar?"))}
      ${row("time", I("time"), tx("How much time?", "¿Cuánto tiempo tienen?"))}
      ${row("level", I("gauge"), tx("How complex?", "¿Qué tan complicado?"))}
      <div class="f-row"><span class="f-lab">${I("type")} ${esc(tx("Style", "Estilo"))}</span><div class="filters f-opts" role="group" id="filters"></div></div>
      <div class="f-foot"><span id="f-count" class="f-count" aria-live="polite"></span>
        <button type="button" class="btn" id="f-surprise">${I("dice")} ${esc(tx("Surprise me", "Sorpréndeme"))}</button>
        <button type="button" class="btn ghost" id="f-clear">${esc(tx("Clear", "Limpiar"))}</button></div>
    </div>`;
  }
  function bindFinder(onChange, onClear) {
    document.querySelectorAll(".finder .chip[data-k]").forEach(b => b.addEventListener("click", () => {
      finder[b.dataset.k] = b.dataset.v;
      document.querySelectorAll(`.finder .chip[data-k="${b.dataset.k}"]`).forEach(x => x.setAttribute("aria-pressed", x.dataset.v === b.dataset.v));
      onChange();
    }));
    $("#f-clear").addEventListener("click", () => {
      finder.players = finder.time = finder.level = "any";
      document.querySelectorAll(".finder .chip[data-k]").forEach(x => x.setAttribute("aria-pressed", x.dataset.v === "any"));
      onClear();
    });
  }

  /* ---------- recently opened ---------- */
  function noteRecent(id) {
    let r = []; try { r = JSON.parse(store.get("bgw-recent") || "[]"); } catch (e) {}
    r = [id].concat(r.filter(x => x !== id)).slice(0, 6);
    store.set("bgw-recent", JSON.stringify(r));
  }
  function recentHtml() {
    let r = []; try { r = JSON.parse(store.get("bgw-recent") || "[]"); } catch (e) {}
    r = r.filter(id => api.byId[id]);
    if (!r.length) return "";
    return `<div class="recent"><span class="f-lab">${esc(tx("Recently opened", "Abiertos hace poco"))}</span>${
      r.map(id => `<a class="chip" href="#${esc(id)}">${esc(api.L(api.byId[id]).name)}</a>`).join("")}</div>`;
  }

  /* ================= GLOSSARY ================= */
  const gl = () => (window.GLOSSARY || []).map((e, i) => ({ i, auto: e.auto !== false, v: es() ? e.es || e.en : e.en }));
  const glId = v => "g-" + fold(v[0]).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  function renderGlossary(root) {
    document.title = tx("Glossary", "Glosario") + " · Rulebook Shelf";
    const list = gl().sort((a, b) => fold(a.v[0]).localeCompare(fold(b.v[0])));
    root.innerHTML = `
      <header class="page-band bleed"><div class="crumbs"><a href="#">${I("arrowL")} ${esc(tx("All games", "Todos los juegos"))}</a></div><h1>${esc(tx("Board-game words, explained", "Palabras de juegos de mesa, explicadas"))}</h1>
        <p class="lede-s">${esc(tx("New to the hobby? These are the terms rulebooks assume you already know. In the guides, words with a dotted underline can be tapped for the same explanation.",
          "¿Nuevo en esto? Estos son los términos que los reglamentos dan por hecho. En las guías, las palabras con subrayado punteado se pueden tocar para ver la misma explicación."))}</p>
        <input class="gl-filter" id="gl-filter" type="search" placeholder="${esc(tx("Filter terms…", "Filtrar términos…"))}" aria-label="${esc(tx("Filter terms", "Filtrar términos"))}" style="margin:18px 0 0"></header>
      <dl class="glossary">${list.map(e => `<div class="gl-item" id="${glId(e.v)}" data-h="${esc(fold(e.v.join(" ")))}"><dt>${esc(e.v[0])}</dt><dd>${esc(e.v[1])}</dd></div>`).join("")}</dl>`;
    const f = $("#gl-filter");
    f.addEventListener("input", () => {
      const q = fold(f.value.trim());
      root.querySelectorAll(".gl-item").forEach(el => { el.hidden = q && !el.dataset.h.includes(q); });
    });
    window.scrollTo(0, 0);
  }
  /* Wrap the first appearance of each jargon term inside `root` in a tap-to-explain button. */
  function glossify(...roots) {
    roots = roots.filter(Boolean);
    if (!roots.length || !window.GLOSSARY) return;
    const entries = gl().filter(e => e.auto);
    const forms = [];
    entries.forEach(e => e.v.slice(2).forEach(f => forms.push([f, e])));
    if (!forms.length) return;
    forms.sort((a, b) => b[0].length - a[0].length);
    const byForm = {};
    forms.forEach(([f, e]) => { byForm[f.toLowerCase()] = e; });
    const re = new RegExp("(?<![\\p{L}\\p{N}])(" + forms.map(([f]) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![\\p{L}\\p{N}])", "giu");
    const used = new Set();
    roots.forEach(root => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest("a,button,h1,h2,h3,h4,code,.gl,dt,.callout-title,table thead,.glance,.figs,.chk-bar")
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const text = node.nodeValue;
      re.lastIndex = 0;
      let m, last = 0, frag = null;
      while ((m = re.exec(text))) {
        const e = byForm[m[1].toLowerCase()];
        if (!e || used.has(e.i)) continue;
        used.add(e.i);
        frag = frag || document.createDocumentFragment();
        frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        const b = document.createElement("button");
        b.type = "button"; b.className = "gl"; b.dataset.g = e.i; b.textContent = m[1];
        b.setAttribute("aria-label", m[1] + " — " + tx("what does this mean?", "¿qué significa?"));
        frag.appendChild(b);
        last = m.index + m[1].length;
      }
      if (frag) { frag.appendChild(document.createTextNode(text.slice(last))); node.parentNode.replaceChild(frag, node); }
    });
    });
  }
  let pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; } }
  function openPop(btn) {
    closePop();
    const e = gl()[+btn.dataset.g];
    if (!e) return;
    pop = document.createElement("div");
    pop.className = "gl-pop"; pop.setAttribute("role", "dialog");
    pop.innerHTML = `<b>${esc(e.v[0])}</b><p>${esc(e.v[1])}</p><a href="#glossary">${esc(tx("All board-game terms →", "Todos los términos →"))}</a>`;
    document.body.appendChild(pop);
    const r = btn.getBoundingClientRect();
    const w = Math.min(320, window.innerWidth - 24);
    pop.style.width = w + "px";
    pop.style.left = Math.max(12, Math.min(window.innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + window.scrollX + "px";
    const below = r.bottom + 8 + pop.offsetHeight < window.innerHeight;
    pop.style.top = (below ? r.bottom + 8 : r.top - pop.offsetHeight - 8) + window.scrollY + "px";
  }
  document.addEventListener("click", ev => {
    const b = ev.target.closest && ev.target.closest(".gl");
    if (b) { ev.preventDefault(); if (pop && pop.dataset.for === b.dataset.g) closePop(); else { openPop(b); pop && (pop.dataset.for = b.dataset.g); } return; }
    if (pop && !pop.contains(ev.target)) closePop();
  });
  document.addEventListener("keydown", ev => { if (ev.key === "Escape") closePop(); });
  window.addEventListener("hashchange", closePop);

  /* ================= SETUP CHECKLISTS ================= */
  const SETUP_RE = /\b(setup|set up|preparacion|preparation|prepara)\b/;
  function setupChecklists(root, key) {
    if (!root) return;
    const lists = [];
    root.querySelectorAll("h2,h3,h4").forEach(h => {
      if (!SETUP_RE.test(" " + fold(h.textContent).replace(/[^a-z0-9]+/g, " ") + " ")) return;
      const lvl = +h.tagName[1];
      for (let el = h.nextElementSibling; el && !(/^H[1-4]$/.test(el.tagName) && +el.tagName[1] <= lvl); el = el.nextElementSibling) {
        if (el.tagName === "UL" || el.tagName === "OL") lists.push([h, el]);
      }
    });
    if (!lists.length) return;
    const sk = "bgw-setup-" + key;
    let done = []; try { done = JSON.parse(store.get(sk) || "[]"); } catch (e) {}
    let idx = 0;
    const items = [];
    const seenHeads = new Set();
    lists.forEach(([h, ul]) => {
      if (!seenHeads.has(h)) {
        seenHeads.add(h);
        const bar = document.createElement("div");
        bar.className = "chk-bar";
        bar.innerHTML = `<span>${esc(tx("Tap each step as you do it.", "Toca cada paso cuando lo hagas."))}</span><button type="button" class="linkish">${esc(tx("Reset", "Reiniciar"))}</button>`;
        h.after(bar);
        bar.querySelector("button").addEventListener("click", () => { done = []; store.set(sk, "[]"); items.forEach(li => li.setAttribute("aria-checked", "false")); });
      }
      Array.from(ul.children).forEach(li => {
        if (li.tagName !== "LI") return;
        const n = idx++;
        li.classList.add("chk"); li.setAttribute("role", "checkbox"); li.tabIndex = 0;
        li.setAttribute("aria-checked", done.includes(n) ? "true" : "false");
        const toggle = ev => {
          if (ev.target.closest("a,.gl")) return;
          const on = li.getAttribute("aria-checked") !== "true";
          li.setAttribute("aria-checked", on);
          done = done.filter(x => x !== n); if (on) done.push(n);
          store.set(sk, JSON.stringify(done));
        };
        li.addEventListener("click", ev => { ev.stopPropagation(); toggle(ev); });
        li.addEventListener("keydown", ev => { if (ev.key === " " || ev.key === "Enter") { ev.preventDefault(); toggle(ev); } });
        items.push(li);
      });
    });
  }

  /* ================= TEACH MODE ================= */
  function slidesOf(g) {
    const l = api.L(g), x = api.introOf(g), m = meta(g);
    const slides = [];
    const facts = `<div class="t-facts">
      <span class="pill">${I("players")}${esc(l.players || "")}</span><span class="pill">${I("time")}${esc(l.time || "")}</span>
      ${complexityPill(g)}<span class="pill">${I("teach")}${esc(tx("Teach", "Explicación"))} ${esc(TEACH[m.level])}</span></div>`;
    slides.push({
      title: l.name, kicker: tx("Meet the game", "Conoce el juego"),
      html: facts + (x ? `<p class="t-big">${esc(x.about || "")}</p><p>${esc(x.kind || "")}</p>` : `<p class="t-big">${esc(l.blurb || "")}</p>`),
      img: api.imgsOf(g)[0],
    });
    if (x && (x.play || x.you)) {
      slides.push({
        title: tx("How a game goes", "Cómo va una partida"), kicker: tx("The big picture", "El panorama"),
        html: `${x.play ? `<h3>${esc(tx("How it plays", "Cómo se juega"))}</h3><p>${esc(x.play)}</p>` : ""}${x.you ? `<h3>${esc(tx("What you'll be doing", "Qué vas a estar haciendo"))}</h3><p>${esc(x.you)}</p>` : ""}${x.like ? `<h3>${esc(tx("If you've played…", "Se parece a…"))}</h3><p>${esc(x.like)}</p>` : ""}`,
      });
    }
    const glance = api.glanceHtml(g);
    if (glance) slides.push({ title: tx("Your turn at a glance", "Tu turno de un vistazo"), kicker: tx("Overview", "Resumen"), html: glance });
    const md = api.sectionMd(g, "guide").md;
    const parts = [];
    let cur = null;
    md.split("\n").forEach(line => {
      const h = /^#\s+(.*)$/.exec(line);
      if (h) { cur = { title: h[1].replace(/\*\*/g, ""), body: [] }; parts.push(cur); }
      else { if (!cur) { cur = { title: "", body: [] }; parts.push(cur); } cur.body.push(line); }
    });
    parts.filter(p => p.body.join("").trim()).forEach((p, i) => {
      const html = api.decorate(MD.render(p.body.join("\n")).html, "guide");
      slides.push({ title: p.title || tx("The basics", "Lo básico"), kicker: tx("Rules", "Reglas") + ` · ${i + 1}`, html, setup: SETUP_RE.test(" " + fold(p.title).replace(/[^a-z0-9]+/g, " ") + " ") });
    });
    slides.push({
      title: tx("You're ready to play!", "¡Listos para jugar!"), kicker: tx("Last step", "Último paso"),
      html: `<ul class="t-tips">
        <li>${esc(tx("Play a practice round with open hands — nobody minds mistakes in the first game.", "Jueguen una ronda de práctica con las cartas a la vista — en la primera partida nadie se fija en errores."))}</li>
        <li>${esc(tx("Let people take moves back in the first game, and explain the small exceptions when they come up, not before.", "En la primera partida dejen que se echen para atrás en una jugada, y expliquen las excepciones cuando salgan, no antes."))}</li>
        <li>${esc(tx("Keep the one-page guide open on a phone in the middle of the table.", "Dejen la guía de una página abierta en un celular a la mitad de la mesa."))}</li>
        <li>${esc(tx("When something odd comes up, check the FAQ or search (/) instead of the whole rulebook.", "Cuando salga algo raro, revisen las preguntas frecuentes o busquen (/) en vez de todo el reglamento."))}</li>
      </ul>
      ${noteOf(g.id) ? `<div class="t-notes"><b>${I("note")} ${esc(tx("Our table's notes", "Notas de nuestra mesa"))}</b><p>${esc(noteOf(g.id))}</p></div>` : ""}
      <div class="t-links">
        <a class="btn" href="${api.link(g.id)}">${esc(tx("Open the one-pager", "Abrir la guía"))}</a>
        <a class="btn ghost" href="${api.link(g.id, "tools")}">${I("dice")} ${esc(tx("Table tools", "Herramientas"))}</a>
        ${g.sections.faq ? `<a class="btn ghost" href="${api.link(g.id, "faq")}">${esc(tx("FAQ", "Preguntas"))}</a>` : ""}
        <a class="btn ghost" href="#glossary">${I("book")} ${esc(tx("Glossary", "Glosario"))}</a>
      </div>`,
    });
    return slides;
  }
  function renderTeach(root, g, n) {
    const slides = slidesOf(g);
    n = Math.max(0, Math.min(slides.length - 1, parseInt(n, 10) || 0));
    const s = slides[n];
    const l = api.L(g);
    document.title = `${tx("Learn", "Aprende")}: ${l.name} · Rulebook Shelf`;
    const go = k => location.replace(api.link(g.id, "learn", String(k)));
    root.innerHTML = `
      <div class="teach" style="--c:${esc(g.color || "")}">
        <div class="t-top">
          <a class="t-exit" href="${api.link(g.id)}">${I("close")} <span>${esc(tx("Exit", "Salir"))}</span></a>
          <div class="t-prog" role="progressbar" aria-valuemin="1" aria-valuemax="${slides.length}" aria-valuenow="${n + 1}"><i style="width:${((n + 1) / slides.length) * 100}%"></i></div>
          <span class="t-count">${n + 1} / ${slides.length}</span>
        </div>
        <article class="t-slide${s.img ? " has-img" : ""}" aria-live="polite">
          ${s.img ? `<img class="t-img" src="${esc(s.img.file)}" alt=""${s.img.pos ? ` style="object-position:${esc(s.img.pos)}"` : ""}>` : ""}
          <p class="t-kicker">${esc(s.kicker || "")}</p>
          <h1 class="t-title">${esc(s.title)}</h1>
          <div class="prose guide t-body" id="t-body">${s.html}</div>
        </article>
        <div class="t-nav">
          <button type="button" class="btn ghost" id="t-prev" ${n === 0 ? "disabled" : ""}>${I("arrowL")} ${esc(tx("Back", "Atrás"))}</button>
          <div class="t-dots" aria-hidden="true">${slides.map((_, i) => `<i class="${i === n ? "on" : i < n ? "seen" : ""}"></i>`).join("")}</div>
          ${n < slides.length - 1
            ? `<button type="button" class="btn" id="t-next">${esc(tx("Next", "Siguiente"))} ${I("arrowR")}</button>`
            : `<a class="btn" href="${api.link(g.id)}">${esc(tx("Done", "Listo"))} ${I("check")}</a>`}
        </div>
        <p class="t-hint">${canSpeak() ? `<button type="button" class="t-say" id="t-say" aria-pressed="false"></button>` : ""}${esc(tx("Use the arrow keys or swipe.", "Usa las flechas o desliza."))} ${wakeHtml()}</p>
      </div>`;
    bindWake();
    const say = $("#t-say");
    if (say) { paintSay(say, false); say.addEventListener("click", () => { if (say.getAttribute("aria-pressed") === "true") stopSpeech(); else speak(s.title + ". " + $("#t-body").innerText.replace(/\s*\n+\s*/g, ". "), say); }); }
    const prev = $("#t-prev"), next = $("#t-next");
    if (prev) prev.addEventListener("click", () => go(n - 1));
    if (next) next.addEventListener("click", () => go(n + 1));
    const body = $("#t-body");
    glossify(body);
    setupChecklists(body, g.id + "-learn-" + n);
    if (s.setup) {
      const lists = body.querySelectorAll(":scope > ul, :scope > ol");
      if (lists.length && !body.querySelector(".chk")) {
        // A slide whose own title is "Setup" has no inner heading: make its lists checkable too.
        const h = document.createElement("h3"); h.textContent = tx("Setup", "Preparación"); h.className = "sr-only"; body.prepend(h);
        setupChecklists(body, g.id + "-learn-" + n);
      }
    }
    teachKeys = ev => {
      if (/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) return;
      if (ev.key === "ArrowRight" && n < slides.length - 1) go(n + 1);
      else if (ev.key === "ArrowLeft" && n > 0) go(n - 1);
      else if (ev.key === "Escape") location.hash = api.link(g.id);
    };
    let x0 = null;
    const art = root.querySelector(".t-slide");
    art.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    art.addEventListener("touchend", e => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 70) { if (dx < 0 && n < slides.length - 1) go(n + 1); else if (dx > 0 && n > 0) go(n - 1); }
    });
    window.scrollTo(0, 0);
  }
  let teachKeys = null;
  document.addEventListener("keydown", ev => { if (teachKeys && document.querySelector(".teach")) teachKeys(ev); });

  /* ================= TABLE TOOLS ================= */
  function players() {
    let p = null; try { p = JSON.parse(store.get("bgw-players") || "null"); } catch (e) {}
    return Array.isArray(p) && p.length ? p : [tx("Player 1", "Jugador 1"), tx("Player 2", "Jugador 2"), tx("Player 3", "Jugador 3")];
  }
  const savePlayers = p => store.set("bgw-players", JSON.stringify(p));
  const D6 = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

  /* Keep the screen on while tools or teach mode are open (Wake Lock API, where supported). */
  let wakeLock = null, wantWake = false;
  async function setWake(on) {
    wantWake = on;
    try {
      if (on && "wakeLock" in navigator) { wakeLock = await navigator.wakeLock.request("screen"); wakeLock.addEventListener("release", () => { wakeLock = null; }); }
      else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
    } catch (e) {}
  }
  document.addEventListener("visibilitychange", () => { if (wantWake && document.visibilityState === "visible" && !wakeLock) setWake(true); });
  window.addEventListener("hashchange", () => { if (wantWake && !/--(tools|learn)|^#tools/.test(location.hash)) setWake(false); });
  const wakeHtml = () => "wakeLock" in navigator
    ? `<label class="wake"><input type="checkbox" id="wake"${wantWake ? " checked" : ""}> ${esc(tx("Keep screen on", "Mantener la pantalla encendida"))}</label>` : "";
  function bindWake() { const w = $("#wake"); if (w) w.addEventListener("change", () => setWake(w.checked)); }

  function toolsHtml(g) {
    return `<div class="tools" ${g ? `style="--c:${esc(g.color || "")}"` : ""}>
      <section class="tool feature wide" aria-labelledby="tl-turn"><h2 id="tl-turn">${I("next")} ${esc(tx("Whose turn is it?", "¿A quién le toca?"))}</h2>
        <div class="turn-now" id="tt-now"></div>
        <div class="turn-meta" id="tt-meta"></div>
        <div class="turn-seats" id="tt-seats"></div>
        <div class="tool-row"><button type="button" class="btn" id="tt-next">${I("arrowR")} ${esc(tx("Next turn", "Siguiente turno"))}</button>
          <button type="button" class="btn ghost" id="tt-prev">${esc(tx("Undo", "Deshacer"))}</button>
          <button type="button" class="btn ghost" id="tt-reset">${esc(tx("New game", "Nueva partida"))}</button>
          ${wakeHtml()}</div></section>

      <section class="tool" aria-labelledby="tl-players"><h2 id="tl-players">${I("players")} ${esc(tx("Players", "Jugadores"))}</h2>
        <p class="tool-note">${esc(tx("In seating order. Used by every tool here and saved on this device.", "En orden de asientos. Los usan todas las herramientas y se guardan en este dispositivo."))}</p>
        <div id="pl-list" class="pl-list"></div>
        <button type="button" class="btn ghost" id="pl-add">${I("plus")} ${esc(tx("Add player", "Agregar jugador"))}</button></section>

      <section class="tool" aria-labelledby="tl-first"><h2 id="tl-first">${I("meeple")} ${esc(tx("Who goes first?", "¿Quién empieza?"))}</h2>
        ${g && g.firstPlayer ? `<p class="tool-note">${esc(g.firstPlayer)}</p>` : `<p class="tool-note">${esc(tx("If the rulebook says who starts, use that. Otherwise let chance decide.", "Si el reglamento dice quién empieza, se usa eso. Si no, que lo decida la suerte."))}</p>`}
        <div class="tool-row"><button type="button" class="btn" id="fp-pick">${esc(tx("Pick first player", "Elegir quién empieza"))}</button>
        <button type="button" class="btn ghost" id="fp-order">${I("shuffle")} ${esc(tx("Random seating", "Orden al azar"))}</button></div>
        <div id="fp-out" class="tool-out" aria-live="polite"></div></section>

      <section class="tool" aria-labelledby="tl-dice"><h2 id="tl-dice">${I("dice")} ${esc(tx("Dice and coin", "Dados y moneda"))}</h2>
        <div class="tool-row">
          <label>${esc(tx("Dice", "Dados"))} <select id="dc-n">${[1, 2, 3, 4, 5, 6].map(n => `<option${n === 2 ? " selected" : ""}>${n}</option>`).join("")}</select></label>
          <label>${esc(tx("Sides", "Caras"))} <select id="dc-s">${[4, 6, 8, 10, 12, 20].map(n => `<option value="${n}"${n === 6 ? " selected" : ""}>d${n}</option>`).join("")}</select></label>
          <button type="button" class="btn" id="dc-roll">${esc(tx("Roll", "Tirar"))}</button>
          <button type="button" class="btn ghost" id="dc-coin">${esc(tx("Flip a coin", "Echar volado"))}</button></div>
        <div id="dc-out" class="tool-out dice-out" aria-live="polite"><span class="die d6">⚄</span><span class="die d6">⚁</span><span class="die-total">= 7</span></div></section>

      <section class="tool" aria-labelledby="tl-timer"><h2 id="tl-timer">${I("timer")} ${esc(tx("Timer", "Temporizador"))}</h2>
        <div class="tool-row">${[[30, "30 s"], [60, "1 min"], [120, "2 min"], [180, "3 min"], [300, "5 min"]].map(([s, l]) => `<button type="button" class="chip" data-sec="${s}" aria-pressed="${s === 60}">${l}</button>`).join("")}</div>
        <div class="timer" id="tm-disp" aria-live="off">1:00</div>
        <div class="tool-row"><button type="button" class="btn" id="tm-go"></button>
          <button type="button" class="btn ghost" id="tm-reset">${esc(tx("Reset", "Reiniciar"))}</button></div></section>

      <section class="tool wide" aria-labelledby="tl-score"><h2 id="tl-score">${I("trophy")} ${esc(tx("Score pad", "Marcador"))}${g ? ` <small>${esc(api.L(g).name)}</small>` : ""}</h2>
        <p class="tool-note">${esc(tx("One row per round or scoring category. Totals update as you type and stay saved on this device.", "Una fila por ronda o categoría de puntos. Los totales se actualizan solos y se guardan en este dispositivo."))}</p>
        <div class="score-wrap"><table class="score" id="sc-table"></table></div>
        <div class="tool-row"><button type="button" class="btn ghost" id="sc-add">${I("plus")} ${esc(tx("Add row", "Agregar fila"))}</button>
          ${g ? `<button type="button" class="btn primary" id="sc-log">${I("check")} ${esc(tx("Game over: save to play log", "Fin: guardar en el registro"))}</button>` : ""}
          <button type="button" class="btn ghost" id="sc-clear">${I("trash")} ${esc(tx("Clear", "Borrar"))}</button></div>
        <div id="sc-msg" class="log-hint" aria-live="polite"></div></section>
    </div>`;
  }
  let timerInt = null;
  function bindTools(g) {
    const key = "bgw-score-" + (g ? g.id : "_");
    let pl = players();
    const plList = $("#pl-list");
    function paintPlayers() {
      plList.innerHTML = pl.map((p, i) => `<div class="pl"><span class="pl-n">${i + 1}</span><input value="${esc(p)}" data-i="${i}" aria-label="${esc(tx("Player", "Jugador"))} ${i + 1}">${pl.length > 1 ? `<button type="button" class="icon-x" data-x="${i}" aria-label="${esc(tx("Remove", "Quitar"))}">✕</button>` : ""}</div>`).join("");
      plList.querySelectorAll("input").forEach(inp => inp.addEventListener("input", () => { pl[+inp.dataset.i] = inp.value; savePlayers(pl); paintScore(); paintTurn(); }));
      plList.querySelectorAll("[data-x]").forEach(b => b.addEventListener("click", () => {
        const i = +b.dataset.x; pl.splice(i, 1); savePlayers(pl);
        sc.rows.forEach(r => r.splice(i, 1)); saveScore(); paintPlayers(); paintScore(); paintTurn();
      }));
    }
    $("#pl-add").addEventListener("click", () => {
      if (pl.length >= 12) return;
      pl.push(tx("Player ", "Jugador ") + (pl.length + 1)); savePlayers(pl); paintPlayers(); paintScore(); paintTurn();
      const ins = plList.querySelectorAll("input"); ins[ins.length - 1].select();
    });
    const nameOf = i => (pl[i] || "").trim() || tx("Player ", "Jugador ") + (i + 1);
    const rnd = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };

    /* Turn tracker: a count of turns taken; the current seat and round follow from it. */
    const tkey = "bgw-turn-" + (g ? g.id : "_");
    let tt = { start: 0, n: 0 };
    try { const v = JSON.parse(store.get(tkey) || "null"); if (v && typeof v.n === "number") tt = v; } catch (e) {}
    const saveTurn = () => store.set(tkey, JSON.stringify(tt));
    function paintTurn() {
      const P = pl.length, seat = (tt.start + tt.n) % P, round = Math.floor(tt.n / P) + 1;
      $("#tt-now").textContent = tx(`${nameOf(seat)}'s turn`, `Turno de ${nameOf(seat)}`);
      $("#tt-meta").textContent = tx(`Round ${round}, turn ${tt.n + 1}`, `Ronda ${round}, turno ${tt.n + 1}`);
      $("#tt-seats").innerHTML = pl.map((_, i) => `<span class="${i === seat ? "on" : ""}">${esc(nameOf(i))}</span>`).join("");
      $("#tt-prev").disabled = tt.n === 0;
    }
    $("#tt-next").addEventListener("click", () => { tt.n++; saveTurn(); paintTurn(); });
    $("#tt-prev").addEventListener("click", () => { if (tt.n > 0) { tt.n--; saveTurn(); paintTurn(); } });
    $("#tt-reset").addEventListener("click", () => { tt = { start: tt.start, n: 0 }; saveTurn(); paintTurn(); });
    bindWake();

    $("#fp-pick").addEventListener("click", () => {
      const out = $("#fp-out"); let k = 0; const win = rnd(pl.length);
      const spins = 12 + rnd(pl.length);
      const tick = () => {
        out.innerHTML = `<span class="fp-name spin">${esc(nameOf(k % pl.length))}</span>`;
        if (k++ < spins) setTimeout(tick, 40 + k * 9);
        else {
          out.innerHTML = `<span class="fp-name win">${esc(nameOf(win))}</span><span class="fp-sub">${esc(tx("goes first. The turn tracker starts with them.", "empieza. El contador de turnos arranca con esa persona."))}</span>`;
          tt = { start: win, n: 0 }; saveTurn(); paintTurn();
        }
      };
      tick();
    });
    $("#fp-order").addEventListener("click", () => {
      const idx = pl.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) { const j = rnd(i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      pl = idx.map(i => pl[i]); savePlayers(pl);
      sc.rows = sc.rows.map(r => idx.map(i => r[i])); saveScore();
      tt = { start: 0, n: 0 }; saveTurn();
      paintPlayers(); paintScore(); paintTurn();
      $("#fp-out").innerHTML = `<ol class="order">${pl.map((_, i) => `<li>${esc(nameOf(i))}</li>`).join("")}</ol>`;
    });

    $("#dc-roll").addEventListener("click", () => {
      const n = +$("#dc-n").value, s = +$("#dc-s").value;
      const r = Array.from({ length: n }, () => 1 + rnd(s));
      const out = $("#dc-out");
      out.innerHTML = r.map(v => s === 6 ? `<span class="die d6">${D6[v]}</span>` : `<span class="die">${v}</span>`).join("") +
        (n > 1 ? `<span class="die-total">= ${r.reduce((a, b) => a + b, 0)}</span>` : "");
      out.classList.remove("rolled"); void out.offsetWidth; out.classList.add("rolled");
    });
    $("#dc-coin").addEventListener("click", () => {
      const out = $("#dc-out");
      out.innerHTML = `<span class="coin">${rnd(2) ? tx("Heads", "Águila") : tx("Tails", "Sol")}</span>`;
      out.classList.remove("rolled"); void out.offsetWidth; out.classList.add("rolled");
    });

    let total = 60, left = 60, running = false;
    const disp = $("#tm-disp"), goBtn = $("#tm-go");
    const fmt = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
    const paintT = () => { disp.textContent = fmt(left); disp.classList.toggle("done", left === 0); disp.classList.toggle("low", left > 0 && left <= 10); goBtn.textContent = running ? tx("Pause", "Pausa") : tx("Start", "Iniciar"); };
    const stop = () => { running = false; clearInterval(timerInt); timerInt = null; paintT(); };
    const beep = () => {
      try {
        const A = window.AudioContext || window.webkitAudioContext; const ctx = new A();
        [0, .35, .7].forEach(t => { const o = ctx.createOscillator(), gn = ctx.createGain(); o.frequency.value = 880; o.connect(gn); gn.connect(ctx.destination); gn.gain.setValueAtTime(.25, ctx.currentTime + t); gn.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + t + .3); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + .3); });
      } catch (e) {}
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    };
    document.querySelectorAll(".tool [data-sec]").forEach(b => b.addEventListener("click", () => {
      stop(); total = left = +b.dataset.sec; paintT();
      document.querySelectorAll(".tool [data-sec]").forEach(x => x.setAttribute("aria-pressed", x === b));
    }));
    goBtn.addEventListener("click", () => {
      if (running) return stop();
      if (left === 0) left = total;
      running = true; clearInterval(timerInt);
      timerInt = setInterval(() => {
        if (!document.body.contains(disp)) { clearInterval(timerInt); return; }
        left = Math.max(0, left - 1);
        if (left === 0) { stop(); beep(); }
        paintT();
      }, 1000);
      paintT();
    });
    $("#tm-reset").addEventListener("click", () => { stop(); left = total; paintT(); });
    paintT();

    let sc = { rows: [[]] };
    try { const s = JSON.parse(store.get(key) || "null"); if (s && Array.isArray(s.rows) && s.rows.length) sc = s; } catch (e) {}
    const saveScore = () => store.set(key, JSON.stringify(sc));
    const table = $("#sc-table");
    const totalsOf = () => pl.map((_, i) => sc.rows.reduce((a, r) => a + (parseFloat(r[i]) || 0), 0));
    function paintScore() {
      const totals = totalsOf();
      const best = Math.max(...totals), anyScore = sc.rows.some(r => r.some(v => v !== "" && v != null));
      table.innerHTML = `<thead><tr><th>#</th>${pl.map((_, i) => `<th scope="col">${esc(nameOf(i))}</th>`).join("")}</tr></thead>
        <tbody>${sc.rows.map((r, ri) => `<tr><th scope="row">${ri + 1}</th>${pl.map((_, i) => `<td><input inputmode="decimal" data-r="${ri}" data-i="${i}" value="${esc(r[i] == null ? "" : r[i])}" aria-label="${esc(nameOf(i))} · ${ri + 1}"></td>`).join("")}</tr>`).join("")}</tbody>
        <tfoot><tr><th>${esc(tx("Total", "Total"))}</th>${totals.map(t => `<td class="${anyScore && t === best ? "lead" : ""}">${Math.round(t * 100) / 100}</td>`).join("")}</tr></tfoot>`;
      table.querySelectorAll("input").forEach(inp => {
        inp.addEventListener("change", () => { sc.rows[+inp.dataset.r][+inp.dataset.i] = inp.value.trim(); saveScore(); paintScore(); });
      });
    }
    $("#sc-add").addEventListener("click", () => { sc.rows.push([]); saveScore(); paintScore(); const ins = table.querySelectorAll("tbody tr:last-child input"); if (ins[0]) ins[0].focus(); });
    $("#sc-clear").addEventListener("click", () => {
      if (!confirm(tx("Clear every score on this pad?", "¿Borrar todos los puntos de este marcador?"))) return;
      sc = { rows: [[]] }; saveScore(); paintScore();
    });
    const logBtn = $("#sc-log");
    if (logBtn) logBtn.addEventListener("click", () => {
      const totals = totalsOf();
      const anyScore = sc.rows.some(r => r.some(v => v !== "" && v != null));
      const best = Math.max(...totals);
      const ps = pl.map((_, i) => ({ name: nameOf(i), score: anyScore ? Math.round(totals[i] * 100) / 100 : null, win: anyScore && totals[i] === best }));
      addPlay({ game: g.id, date: today(), players: ps });
      sc = { rows: [[]] }; saveScore(); paintScore();
      tt = { start: tt.start, n: 0 }; saveTurn(); paintTurn();
      $("#sc-msg").innerHTML = `${esc(tx("Saved. The pad is cleared for the next game.", "Guardada. El marcador quedó listo para la siguiente."))} <a href="#plays">${esc(tx("See the play log", "Ver el registro"))}</a>`;
    });
    paintPlayers(); paintScore(); paintTurn();
  }
  function bandHtml(title, lede, extra) {
    return `<header class="page-band bleed"><div class="crumbs"><a href="#">${I("arrowL")} ${esc(tx("All games", "Todos los juegos"))}</a></div>
      <h1>${esc(title)}</h1><p class="lede-s">${esc(lede)}</p>${extra || ""}</header>`;
  }
  function renderToolsPage(root) {
    document.title = tx("Table tools", "Herramientas de mesa") + " · Rulebook Shelf";
    root.innerHTML = bandHtml(tx("Table tools", "Herramientas de mesa"),
      tx("Everything you'd otherwise dig out of a box: whose turn it is, a first player, dice, a timer and a score pad.", "Lo que normalmente buscarías en una caja: a quién le toca, quién empieza, dados, temporizador y marcador.")) + toolsHtml(null);
    bindTools(null);
    window.scrollTo(0, 0);
  }

  /* ================= PLAY LOG ================= */
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const fmtDate = s => { const [y, m, d] = String(s).split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString(es() ? "es-MX" : "en-GB", { day: "numeric", month: "short", year: "numeric" }); };
  function plays() { try { const v = JSON.parse(store.get("bgw-plays") || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  const savePlays = v => store.set("bgw-plays", JSON.stringify(v));
  function addPlay(p) { const v = plays(); p.id = Date.now().toString(36); p.at = new Date().toISOString(); v.unshift(p); v.sort((a, b) => String(b.date).localeCompare(String(a.date))); savePlays(v); }
  function playsSummary() {
    const v = plays();
    if (!v.length) return tx("Keep track of what you've played", "Lleva la cuenta de lo que juegan");
    return tx(`${v.length} game${v.length === 1 ? "" : "s"} logged`, `${v.length} partida${v.length === 1 ? "" : "s"} anotada${v.length === 1 ? "" : "s"}`);
  }
  function playedLine(g) {
    const v = plays().filter(p => p.game === g.id);
    if (!v.length) return "";
    return esc(tx(`Played ${v.length} time${v.length === 1 ? "" : "s"}, last on ${fmtDate(v[0].date)}`, `Jugado ${v.length} ${v.length === 1 ? "vez" : "veces"}, la última el ${fmtDate(v[0].date)}`));
  }
  function renderPlays(root, preset) {
    document.title = tx("Play log", "Registro de partidas") + " · Rulebook Shelf";
    const v = plays();
    const byGame = {};
    v.forEach(p => { byGame[p.game] = (byGame[p.game] || 0) + 1; });
    const wins = {};
    v.forEach(p => (p.players || []).forEach(x => { const n = (x.name || "").trim(); if (!n) return; wins[n] = wins[n] || { w: 0, n: 0 }; wins[n].n++; if (x.win) wins[n].w++; }));
    const top = Object.entries(byGame).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const maxG = top.length ? top[0][1] : 1;
    const champs = Object.entries(wins).sort((a, b) => b[1].w - a[1].w || b[1].n - a[1].n).slice(0, 8);
    const maxW = champs.length ? Math.max(1, champs[0][1].w) : 1;
    const month = today().slice(0, 7);
    const sorted = api.games.slice().sort((a, b) => api.L(a).name.localeCompare(api.L(b).name));
    let recent0 = ""; try { recent0 = (JSON.parse(store.get("bgw-recent") || "[]") || [])[0] || ""; } catch (e) {}
    const g0 = preset && api.byId[preset] ? preset : (api.byId[recent0] ? recent0 : "");
    const unplayed = api.games.filter(g => !byGame[g.id]);
    root.innerHTML = bandHtml(tx("Play log", "Registro de partidas"),
      tx("Every game night, remembered: what you played, who won and what's still waiting on the shelf. Saved on this device.", "Cada noche de juegos, guardada: qué jugaron, quién ganó y qué sigue esperando en la estantería. Se guarda en este dispositivo.")) + `
      <div class="stat-row">
        <div class="big-stat"><b>${v.length}</b><span>${esc(tx("games logged", "partidas anotadas"))}</span></div>
        <div class="big-stat"><b>${Object.keys(byGame).length}</b><span>${esc(tx(`of ${api.games.length} games played`, `de ${api.games.length} juegos jugados`))}</span></div>
        <div class="big-stat"><b>${v.filter(p => String(p.date).startsWith(month)).length}</b><span>${esc(tx("this month", "este mes"))}</span></div>
        <div class="big-stat"><b>${unplayed.length}</b><span>${esc(tx("still waiting to be played", "todavía sin estrenar"))}</span></div>
      </div>
      ${nextUpHtml()}
      <div class="plays-grid">
        <section class="tool">
          <h2>${I("log")} ${esc(tx("Log a game", "Anotar una partida"))}</h2>
          <form class="log-form" id="log-form">
            <label>${esc(tx("Game", "Juego"))}<select id="lg-game" required>${sorted.map(g => `<option value="${esc(g.id)}"${g.id === g0 ? " selected" : ""}>${esc(api.L(g).name)}</option>`).join("")}</select></label>
            <label>${esc(tx("Date", "Fecha"))}<input type="date" id="lg-date" value="${today()}" required></label>
            <label>${esc(tx("Players, separated by commas", "Jugadores, separados por comas"))}<input id="lg-players" value="${esc(players().join(", "))}"></label>
            <label>${esc(tx("Winner or winners (empty for a co-op loss)", "Ganador o ganadores (vacío si perdieron en cooperativo)"))}<input id="lg-win" placeholder="${esc(tx("e.g. Ana", "ej. Ana"))}"></label>
            <label>${esc(tx("How did it go? (helps suggest the next game)", "¿Qué tal les fue? (ayuda a sugerir el siguiente juego)"))}<select id="lg-feel"><option value="">—</option>${FEEL().map(([k, l]) => `<option value="${k}">${esc(l)}</option>`).join("")}</select></label>
            <div class="tool-row"><button class="btn primary" type="submit">${I("check")} ${esc(tx("Save play", "Guardar partida"))}</button></div>
            <p class="log-hint">${esc(tx("The score pad on each game's Table tools tab can also save a finished game here, scores included.", "El marcador en la pestaña Herramientas de cada juego también puede guardar aquí una partida, con todo y puntos."))}</p>
          </form>
        </section>
        <div>
          <section class="tool" style="margin-bottom:16px"><h2>${I("trophy")} ${esc(tx("Most played", "Los más jugados"))}</h2>
            ${top.length ? `<div class="bars">${top.map(([id, n]) => { const g = api.byId[id]; return g ? `<div class="bar-row" style="--c:${esc(g.color || "")}"><a href="#${esc(id)}">${esc(api.L(g).name)}</a><span class="bar"><i style="width:${(n / maxG) * 100}%"></i></span><b>${n}</b></div>` : ""; }).join("")}</div>`
              : `<p class="empty">${esc(tx("Nothing logged yet. Your first game night will show up here.", "Aún no hay nada. Tu primera noche de juegos aparecerá aquí."))}</p>`}</section>
          ${champs.length ? `<section class="tool"><h2>${I("meeple")} ${esc(tx("Wins by player", "Victorias por jugador"))}</h2><div class="bars">${champs.map(([n, s]) => `<div class="bar-row"><span>${esc(n)}</span><span class="bar"><i style="width:${(s.w / maxW) * 100}%"></i></span><b>${s.w}/${s.n}</b></div>`).join("")}</div></section>` : ""}
        </div>
      </div>
      <section style="margin-top:28px"><div class="row-head"><h2>${esc(tx("History", "Historial"))}</h2></div>
        <div class="play-list">${v.length ? v.map(p => {
          const g = api.byId[p.game]; if (!g) return "";
          const img = api.imgsOf(g)[0];
          const ws = (p.players || []).filter(x => x.win).map(x => x.name);
          const who = (p.players || []).map(x => x.name + (x.score != null ? ` ${x.score}` : "")).join(", ");
          return `<div class="play" style="--c:${esc(g.color || "")}">${img ? `<img class="pthumb" src="${esc(img.file)}" alt="">` : `<span class="pthumb"></span>`}
            <div><b><a href="#${esc(g.id)}" style="color:inherit;text-decoration:none">${esc(api.L(g).name)}</a></b><div class="pmeta">${esc(fmtDate(p.date))}${who ? ": " + esc(who) : ""}</div>
            <div class="pmeta pwin">${ws.length ? esc(tx("Won: ", "Ganó: ") + ws.join(", ")) : esc(tx("No winner recorded", "Sin ganador"))}${p.feel ? ` · <span class="feel feel-${esc(p.feel)}">${esc((FEEL().find(f => f[0] === p.feel) || [0, ""])[1])}</span>` : ""}</div></div>
            <button type="button" class="icon-x" data-del="${esc(p.id)}" aria-label="${esc(tx("Delete", "Borrar"))}">${I("trash")}</button></div>`;
        }).join("") : `<p class="empty">${esc(tx("No plays yet.", "Todavía no hay partidas."))}</p>`}</div></section>`;
    $("#log-form").addEventListener("submit", e => {
      e.preventDefault();
      const names = $("#lg-players").value.split(",").map(s => s.trim()).filter(Boolean);
      const winRaw = $("#lg-win").value.split(",").map(s => s.trim()).filter(Boolean);
      const win = winRaw.map(fold);
      const extra = winRaw.filter(n => !names.some(x => fold(x) === fold(n)));
      const ps = names.concat(extra).map(n => ({ name: n, score: null, win: win.includes(fold(n)) }));
      const feel = $("#lg-feel").value;
      addPlay(Object.assign({ game: $("#lg-game").value, date: $("#lg-date").value || today(), players: ps }, feel ? { feel } : {}));
      renderPlays(root, $("#lg-game").value);
    });
    root.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", () => {
      if (!confirm(tx("Delete this play?", "¿Borrar esta partida?"))) return;
      savePlays(plays().filter(p => p.id !== b.dataset.del)); renderPlays(root, preset);
    }));
    window.scrollTo(0, 0);
  }

  /* ================= SIMILAR GAMES ================= */
  function similarHtml(g) {
    const m = meta(g);
    const scored = api.games.filter(x => x.id !== g.id).map(x => {
      const n = meta(x); let s = 0; const why = [];
      if (x.type === g.type) { s += 3; why.push(api.L(x).type); }
      const d = Math.abs(n.level - m.level); s += 2 - d; if (d === 0) why.push(levelLabel(n.level).toLowerCase());
      const overlap = Math.min(m.pmax, n.pmax) - Math.max(m.pmin, n.pmin); if (overlap >= 0) s += 1;
      if (Math.abs(n.tmin - m.tmin) <= 20) { s += 1; why.push(tx("similar length", "duración parecida")); }
      if (g.group && x.group === g.group) s += 1;
      return { x, s, why };
    }).sort((a, b) => b.s - a.s).slice(0, 4);
    return `<section class="similar"><h2>${esc(tx("If you like this, try", "Si te gusta este, prueba"))}</h2>
      <p>${esc(tx("From the same shelf, picked by style, complexity and length.", "De la misma estantería, elegidos por estilo, complejidad y duración."))}</p>
      <div class="grid">${scored.map(({ x, why }) => { const img = api.imgsOf(x)[0], l = api.L(x); return `<a class="card" href="#${esc(x.id)}" style="--c:${esc(x.color || "")}">
        <div class="cover">${img ? `<img src="${esc(img.file)}" alt="" loading="lazy"${api.posStyle(img)}>` : ""}</div>
        <div class="body"><h3>${esc(l.name)}</h3><div class="why">${esc(why.join(", "))}</div><div class="meta-row">${api.pills(x)}</div></div></a>`; }).join("")}</div></section>`;
  }
  function gameQuestions(g) {
    const n = api.L(g).name;
    return es()
      ? [`¿Cómo se gana en ${n}?`, `¿Qué hago en mi turno?`, `¿Cómo se prepara la partida?`, `¿Cuándo termina el juego?`]
      : [`How do you win ${n}?`, `What do I do on my turn?`, `How do we set up?`, `When does the game end?`];
  }

  /* ================= SHARE (QR) / VIDEO ================= */
  const LIVE = "https://rafapd.github.io/ratulbg/";
  function shareUrl(g) {
    const local = /^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname) || location.protocol === "file:";
    return (local ? LIVE : location.href.split("#")[0]) + "#" + g.id;
  }
  function qrSvg(text) {
    if (typeof window.qrcode !== "function") return "";
    const q = window.qrcode(0, "M"); q.addData(text); q.make();
    const n = q.getModuleCount(), b = 2; let d = "";
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + b},${r + b}h1v1h-1z`;
    return `<svg viewBox="0 0 ${n + b * 2} ${n + b * 2}" shape-rendering="crispEdges" role="img" aria-label="QR"><path d="${d}" fill="#0b1411"/></svg>`;
  }
  function openQR(g) {
    const url = shareUrl(g), l = api.L(g);
    const m = document.createElement("div");
    m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
    m.innerHTML = `<div class="modal-card"><button type="button" class="modal-x" aria-label="${esc(tx("Close", "Cerrar"))}">${I("close")}</button>
      <h2>${esc(l.name)}</h2><p>${esc(tx("Point a phone camera here to open this game's guide.", "Apunten la cámara del celular aquí para abrir la guía del juego."))}</p>
      <div class="qr">${qrSvg(url)}</div><div class="url">${esc(url)}</div>
      <div class="row-btns"><button type="button" class="btn" id="qr-copy">${esc(tx("Copy link", "Copiar enlace"))}</button>
      ${navigator.share ? `<button type="button" class="btn ghost" id="qr-share">${I("share")} ${esc(tx("Share…", "Compartir…"))}</button>` : ""}</div></div>`;
    document.body.appendChild(m);
    const onKey = e => { if (e.key === "Escape") close(); };
    function close() { m.remove(); document.removeEventListener("keydown", onKey); }
    document.addEventListener("keydown", onKey);
    m.addEventListener("click", e => { if (e.target === m) close(); });
    m.querySelector(".modal-x").addEventListener("click", close);
    m.querySelector("#qr-copy").addEventListener("click", async e => {
      const b = e.currentTarget;
      try { await navigator.clipboard.writeText(url); b.textContent = tx("Copied", "Copiado"); } catch (err) { prompt(tx("Copy this link:", "Copia este enlace:"), url); }
    });
    const sh = m.querySelector("#qr-share");
    if (sh) sh.addEventListener("click", () => navigator.share({ title: l.name + " · Rulebook Shelf", url }).catch(() => {}));
    m.querySelector(".modal-x").focus();
    window.addEventListener("hashchange", close, { once: true });
  }
  function videoUrl(g) {
    const q = es() ? `cómo jugar ${g.name} juego de mesa` : `how to play ${g.name} board game`;
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
  }

  /* ================= READING HELPERS =================
     Section navigator (scrollspy + floating "jump to" button), copy-a-rule links,
     house-rule notes per game, text size, read-aloud for teach slides. */
  let toastT = null;
  function toast(msg) {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("on");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2200);
  }
  async function copyText(text, okMsg) {
    try { await navigator.clipboard.writeText(text); toast(okMsg); }
    catch (e) { prompt(tx("Copy this link:", "Copia este enlace:"), text); }
  }

  let navCleanup = null;
  /* Called after a guide/rules/FAQ tab renders. Adds link buttons to headings, a floating section
     menu with a reading-progress ring, and highlights the current section in the side contents. */
  function sectionNav(g, tab) {
    if (navCleanup) { navCleanup(); navCleanup = null; }
    const prose = $("#prose");
    if (!prose) return;
    const heads = Array.from(prose.querySelectorAll("h2[id],h3[id]"));
    heads.forEach(h => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "h-link";
      b.setAttribute("aria-label", tx("Copy a link to this part", "Copiar enlace a esta parte"));
      b.title = b.getAttribute("aria-label");
      b.innerHTML = I("link");
      b.addEventListener("click", ev => {
        ev.stopPropagation();
        const url = shareUrl(g).split("#")[0] + api.link(g.id, tab, h.id);
        copyText(url, tx("Link copied: send it to settle the argument", "Enlace copiado: mándalo para resolver la duda"));
      });
      h.appendChild(b);
    });
    const tops = heads.filter(h => h.tagName === "H2");
    if (tops.length < 3) return;
    const label = h => (h.querySelector(".emo") ? h.textContent.replace(h.querySelector(".emo").textContent, "") : h.textContent).trim();
    const tocLinks = Array.from(document.querySelectorAll(".toc a"));
    const jump = document.createElement("div");
    jump.className = "jump";
    jump.innerHTML = `<div class="jump-list" id="jump-list" hidden><b>${esc(tx("Jump to", "Ir a"))}</b>${
      heads.map(h => `<a class="l${h.tagName[1]}" href="${esc(api.link(g.id, tab, h.id))}" data-id="${esc(h.id)}">${esc(label(h))}</a>`).join("")}</div>
      <button type="button" class="jump-btn" aria-expanded="false" aria-controls="jump-list">
        <svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.5"/><circle class="fill" cx="18" cy="18" r="15.5" pathLength="100"/></svg>
        ${I("list")}<span class="jump-cur"></span></button>`;
    document.querySelector(".layout").after(jump);
    const btn = jump.querySelector(".jump-btn"), list = jump.querySelector(".jump-list"), cur = jump.querySelector(".jump-cur"), fill = jump.querySelector(".fill");
    const open = on => { list.hidden = !on; btn.setAttribute("aria-expanded", on); if (on) { const a = list.querySelector("a.on"); a && a.scrollIntoView({ block: "nearest" }); } };
    btn.addEventListener("click", () => open(list.hidden));
    list.addEventListener("click", ev => { if (ev.target.closest("a")) open(false); });
    const outside = ev => { if (!jump.contains(ev.target)) open(false); };
    document.addEventListener("click", outside);
    let last = null, raf = 0;
    const update = () => {
      raf = 0;
      const off = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--topbar-h")) || 60) + 80;
      // Works for one column and for the two-column Player guide: the passed heading closest to the top wins.
      let h = heads[0], bestTop = -Infinity;
      for (const x of heads) { const t = x.getBoundingClientRect().top; if (t - off <= 10 && t >= bestTop) { h = x; bestTop = t; } }
      const r = prose.getBoundingClientRect();
      const pct = Math.max(0, Math.min(100, ((off - r.top) / Math.max(1, r.height - innerHeight + off)) * 100));
      fill.style.strokeDasharray = `${pct} 100`;
      jump.classList.toggle("show", r.top < innerHeight * 0.6);
      if (!jump.classList.contains("show")) open(false);
      if (h === last) return;
      last = h;
      cur.textContent = label(h);
      list.querySelectorAll("a").forEach(a => a.classList.toggle("on", a.dataset.id === h.id));
      tocLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href").endsWith("--" + h.id)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
    navCleanup = () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); document.removeEventListener("click", outside); };
  }
  window.addEventListener("hashchange", () => { if (navCleanup && !$("#prose")) { navCleanup(); navCleanup = null; } });

  /* ---------- our table's notes / house rules ---------- */
  const noteKey = id => "bgw-notes-" + id;
  const noteOf = id => store.get(noteKey(id)) || "";
  function notesHtml(g) {
    const n = noteOf(g.id);
    return `<details class="notes"${n ? " open" : ""}>
      <summary>${I("note")}<b>${esc(tx("Our table's notes", "Notas de nuestra mesa"))}</b><span>${esc(n ? tx("House rules and reminders, saved on this device", "Reglas de la casa y recordatorios, guardados en este dispositivo") : tx("Add house rules, rules you always forget, where the pieces go…", "Agrega reglas de la casa, lo que siempre se les olvida, dónde se guardan las piezas…"))}</span></summary>
      <textarea id="notes-ta" rows="4" placeholder="${esc(tx("e.g. We play with 5 cards instead of 4 · Ana always forgets the bonus at the end", "ej. Jugamos con 5 cartas en vez de 4 · A Ana siempre se le olvida el bono del final"))}">${esc(n)}</textarea>
      <small class="notes-state" id="notes-state" aria-live="polite"></small>
    </details>`;
  }
  function bindNotes(g) {
    const ta = $("#notes-ta"), st = $("#notes-state");
    if (!ta) return;
    let t = null;
    ta.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => { store.set(noteKey(g.id), ta.value.trim()); st.textContent = tx("Saved", "Guardado"); setTimeout(() => { st.textContent = ""; }, 1500); }, 400);
    });
  }

  /* ---------- text size (for reading at arm's length) ---------- */
  const SIZES = [1, 1.12, 1.25];
  function applySize() { document.documentElement.style.setProperty("--read-zoom", SIZES[+store.get("bgw-size") || 0] || 1); }
  function bindTextSize() {
    applySize();
    const b = $("#textsize");
    if (!b) return;
    const paint = () => { const n = +store.get("bgw-size") || 0; b.setAttribute("aria-label", tx("Text size", "Tamaño de letra") + ": " + [tx("normal", "normal"), tx("large", "grande"), tx("extra large", "muy grande")][n]); b.title = b.getAttribute("aria-label"); b.classList.toggle("on", n > 0); };
    paint();
    b.addEventListener("click", () => { store.set("bgw-size", String(((+store.get("bgw-size") || 0) + 1) % SIZES.length)); applySize(); paint(); toast(b.getAttribute("aria-label")); });
    return paint;
  }

  /* ---------- read aloud (teach slides) ---------- */
  const canSpeak = () => "speechSynthesis" in window && typeof SpeechSynthesisUtterance === "function";
  function stopSpeech() { if (canSpeak()) speechSynthesis.cancel(); const b = $("#t-say"); if (b) paintSay(b, false); }
  function paintSay(b, on) { b.innerHTML = I(on ? "stop" : "speaker") + `<span>${esc(on ? tx("Stop", "Detener") : tx("Read aloud", "Leer en voz alta"))}</span>`; b.setAttribute("aria-pressed", on); }
  function speak(text, b) {
    stopSpeech();
    const u = new SpeechSynthesisUtterance(text);
    const want = es() ? ["es-MX", "es-US", "es-419", "es"] : ["en-US", "en-GB", "en"];
    const voices = speechSynthesis.getVoices();
    const v = want.map(w => voices.find(x => x.lang && x.lang.replace("_", "-").startsWith(w))).find(Boolean);
    if (v) u.voice = v;
    u.lang = v ? v.lang : want[0]; u.rate = 0.95;
    u.onend = u.onerror = () => paintSay(b, false);
    paintSay(b, true);
    speechSynthesis.speak(u);
  }
  window.addEventListener("hashchange", stopSpeech);

  /* ---------- what to play next ---------- */
  const FEEL = () => [["love", tx("Loved it", "Nos encantó")], ["ok", tx("It was OK", "Estuvo bien")], ["no", tx("Not for us", "No es para nosotros")]];
  function nextUp(n) {
    const v = plays();
    const played = new Set(v.map(p => p.game));
    const pool = api.games.filter(g => !played.has(g.id));
    if (!pool.length) return [];
    if (!v.length) {
      return pool.slice().sort((a, b) => meta(a).level - meta(b).level || meta(a).tmin - meta(b).tmin).slice(0, n)
        .map(g => ({ g, why: tx(`${levelLabel(meta(g).level)} to learn · about ${g.time}`, `${levelLabel(meta(g).level)} de aprender · ${api.L(g).time || g.time}`) }));
    }
    const count = {}, feel = {};
    v.forEach(p => { count[p.game] = (count[p.game] || 0) + 1; if (p.feel && !feel[p.game]) feel[p.game] = p.feel; });
    const liked = Object.keys(count).filter(id => api.byId[id] && (feel[id] === "love" || (!feel[id] && count[id] >= 2) || (feel[id] === "ok" && count[id] >= 3)));
    const disliked = Object.keys(feel).filter(id => feel[id] === "no" && api.byId[id]);
    const seeds = liked.length ? liked : Object.keys(count).filter(id => api.byId[id] && feel[id] !== "no");
    return pool.map(g => {
      const m = meta(g); let best = -9, why = "";
      seeds.forEach(id => {
        const s = api.byId[id], sm = meta(s); let sc = 0;
        if (s.type === g.type) sc += 3;
        const d = m.level - sm.level;
        sc += d === 0 ? 2 : d === 1 ? 2.5 : d === -1 ? 1 : d > 1 ? -2 : 0;
        if (Math.min(m.pmax, sm.pmax) >= Math.max(m.pmin, sm.pmin)) sc += 1;
        if (sc > best) {
          best = sc;
          const nm = api.L(s).name;
          why = d === 1 ? tx(`Like ${nm}, one step more involved`, `Como ${nm}, un paso más elaborado`)
            : liked.includes(id) ? tx(`Because you enjoyed ${nm}`, `Porque les gustó ${nm}`) : tx(`Similar to ${nm}`, `Parecido a ${nm}`);
        }
      });
      disliked.forEach(id => { if (api.byId[id].type === g.type) best -= 2; });
      return { g, s: best, why };
    }).sort((a, b) => b.s - a.s).slice(0, n);
  }
  function nextUpHtml() {
    const list = nextUp(3);
    if (!list.length) return "";
    const first = !plays().length;
    return `<section class="next-up"><div class="row-head"><h2>${esc(first ? tx("Good first games for newcomers", "Buenos primeros juegos para quien empieza") : tx("What to play next", "Qué jugar después"))}</h2>
      <p>${esc(first ? tx("The easiest and shortest on the shelf. Log a game and these become suggestions for your table.", "Los más fáciles y cortos de la estantería. Anoten una partida y estas se vuelven sugerencias para su mesa.") : tx("Picked from what your table liked: same style, at most one step harder.", "Elegidos según lo que le gustó a su mesa: mismo estilo y como mucho un paso más difícil."))}</p></div>
      <div class="grid">${list.map(({ g, why }) => { const img = api.imgsOf(g)[0], l = api.L(g); return `<a class="card" href="#${esc(g.id)}" style="--c:${esc(g.color || "")}">
        <div class="cover">${img ? `<img src="${esc(img.file)}" alt="" loading="lazy"${api.posStyle(img)}>` : ""}</div>
        <div class="body"><h3>${esc(l.name)}</h3><div class="why">${esc(why)}</div><div class="meta-row">${api.pills(g)}</div></div></a>`; }).join("")}</div></section>`;
  }

  return {
    toast, sectionNav, notesHtml, bindNotes, bindTextSize, noteOf, nextUpHtml,
    meta, complexityText, complexityPill, teachTime, finderMatch, finderActive, finderHtml, bindFinder,
    noteRecent, recentHtml, renderGlossary, glossify, setupChecklists, renderTeach,
    toolsHtml, bindTools, renderToolsPage, videoUrl, tx, openQR, similarHtml, gameQuestions,
    playsSummary, playedLine, renderPlays, meterHtml, levelLabel: g => levelLabel(meta(g).level), wakeHtml, bindWake,
  };
};
