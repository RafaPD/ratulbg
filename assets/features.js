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
  const complexityText = g => { const m = meta(g); return `${dots(m.level)} ${levelLabel(m.level)}`; };
  const teachTime = g => TEACH[meta(g).level];
  const complexityPill = g => { const m = meta(g); return `<span class="pill lvl lvl${m.level}" title="${esc(tx("Complexity", "Complejidad"))}: ${esc(levelLabel(m.level))}"><span class="dots" aria-hidden="true">${dots(m.level)}</span> ${esc(levelLabel(m.level))}</span>`; };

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
      ${row("players", "👥", tx("How many are playing?", "¿Cuántos van a jugar?"))}
      ${row("time", "⏱", tx("How much time?", "¿Cuánto tiempo tienen?"))}
      ${row("level", "🧠", tx("How complex?", "¿Qué tan complicado?"))}
      <div class="f-row"><span class="f-lab"><span aria-hidden="true">🎭</span> ${esc(tx("Style", "Estilo"))}</span><div class="filters f-opts" role="group" id="filters"></div></div>
      <div class="f-foot"><span id="f-count" class="f-count" aria-live="polite"></span>
        <button type="button" class="btn" id="f-surprise">🎲 ${esc(tx("Surprise me", "Sorpréndeme"))}</button>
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
    return `<div class="recent"><span class="f-lab">🕘 ${esc(tx("Recently opened", "Abiertos hace poco"))}</span>${
      r.map(id => `<a class="chip" href="#${esc(id)}">${esc(api.L(api.byId[id]).name)}</a>`).join("")}</div>`;
  }

  /* ================= GLOSSARY ================= */
  const gl = () => (window.GLOSSARY || []).map((e, i) => ({ i, auto: e.auto !== false, v: es() ? e.es || e.en : e.en }));
  const glId = v => "g-" + fold(v[0]).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  function renderGlossary(root) {
    document.title = tx("Glossary", "Glosario") + " · Rulebook Shelf";
    const list = gl().sort((a, b) => fold(a.v[0]).localeCompare(fold(b.v[0])));
    root.innerHTML = `
      <div class="crumbs"><a href="#">← ${esc(tx("All games", "Todos los juegos"))}</a></div>
      <header class="page-head"><h1>📖 ${esc(tx("Board-game words, explained", "Palabras de juegos de mesa, explicadas"))}</h1>
        <p class="lede-s">${esc(tx("New to the hobby? These are the terms rulebooks assume you already know. In the guides, words with a dotted underline can be tapped for the same explanation.",
          "¿Nuevo en esto? Estos son los términos que los reglamentos dan por hecho. En las guías, las palabras con subrayado punteado se pueden tocar para ver la misma explicación."))}</p>
        <input class="gl-filter" id="gl-filter" type="search" placeholder="${esc(tx("Filter terms…", "Filtrar términos…"))}" aria-label="${esc(tx("Filter terms", "Filtrar términos"))}"></header>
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
        bar.innerHTML = `<span>☑️ ${esc(tx("Tap each step as you do it.", "Toca cada paso cuando lo hagas."))}</span><button type="button" class="linkish">${esc(tx("Reset", "Reiniciar"))}</button>`;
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
      <span class="pill">👥 ${esc(l.players || "")}</span><span class="pill">⏱ ${esc(l.time || "")}</span>
      ${complexityPill(g)}<span class="pill">🧑‍🏫 ${esc(tx("Teach", "Explicación"))} ${esc(TEACH[m.level])}</span></div>`;
    slides.push({
      title: l.name, kicker: tx("Meet the game", "Conoce el juego"),
      html: facts + (x ? `<p class="t-big">${esc(x.about || "")}</p><p>${esc(x.kind || "")}</p>` : `<p class="t-big">${esc(l.blurb || "")}</p>`),
      img: api.imgsOf(g)[0],
    });
    if (x && (x.play || x.you)) {
      slides.push({
        title: tx("How a game goes", "Cómo va una partida"), kicker: tx("The big picture", "El panorama"),
        html: `${x.play ? `<h3>🔁 ${esc(tx("How it plays", "Cómo se juega"))}</h3><p>${esc(x.play)}</p>` : ""}${x.you ? `<h3>🙌 ${esc(tx("What you'll be doing", "Qué vas a estar haciendo"))}</h3><p>${esc(x.you)}</p>` : ""}${x.like ? `<h3>💡 ${esc(tx("If you've played…", "Se parece a…"))}</h3><p>${esc(x.like)}</p>` : ""}`,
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
        <li>🧪 ${esc(tx("Play a practice round with open hands — nobody minds mistakes in the first game.", "Jueguen una ronda de práctica con las cartas a la vista — en la primera partida nadie se fija en errores."))}</li>
        <li>📄 ${esc(tx("Keep the one-page guide open on a phone in the middle of the table.", "Dejen la guía de una página abierta en un celular a la mitad de la mesa."))}</li>
        <li>❓ ${esc(tx("When something odd comes up, check the FAQ or search (/) instead of the whole rulebook.", "Cuando salga algo raro, revisen las preguntas frecuentes o busquen (/) en vez de todo el reglamento."))}</li>
      </ul>
      <div class="t-links">
        <a class="btn" href="${api.link(g.id)}">📄 ${esc(tx("Open the one-pager", "Abrir la guía"))}</a>
        <a class="btn ghost" href="${api.link(g.id, "tools")}">🧰 ${esc(tx("Table tools", "Herramientas"))}</a>
        ${g.sections.faq ? `<a class="btn ghost" href="${api.link(g.id, "faq")}">❓ ${esc(tx("FAQ", "Preguntas"))}</a>` : ""}
        <a class="btn ghost" href="#glossary">📖 ${esc(tx("Glossary", "Glosario"))}</a>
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
          <a class="t-exit" href="${api.link(g.id)}">✕ <span>${esc(tx("Exit", "Salir"))}</span></a>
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
          <button type="button" class="btn ghost" id="t-prev" ${n === 0 ? "disabled" : ""}>← ${esc(tx("Back", "Atrás"))}</button>
          <div class="t-dots" aria-hidden="true">${slides.map((_, i) => `<i class="${i === n ? "on" : i < n ? "seen" : ""}"></i>`).join("")}</div>
          ${n < slides.length - 1
            ? `<button type="button" class="btn" id="t-next">${esc(tx("Next", "Siguiente"))} →</button>`
            : `<a class="btn" href="${api.link(g.id)}">${esc(tx("Done", "Listo"))} ✓</a>`}
        </div>
        <p class="t-hint">${esc(tx("Tip: use ← → keys or swipe.", "Tip: usa las flechas ← → o desliza."))}</p>
      </div>`;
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
  function toolsHtml(g) {
    return `<div class="tools" ${g ? `style="--c:${esc(g.color || "")}"` : ""}>
      <section class="tool" aria-labelledby="tl-players"><h2 id="tl-players">👥 ${esc(tx("Players", "Jugadores"))}</h2>
        <p class="tool-note">${esc(tx("Used by the first-player picker and the score pad. Saved on this device.", "Los usan el sorteo y el marcador. Se guardan en este dispositivo."))}</p>
        <div id="pl-list" class="pl-list"></div>
        <button type="button" class="btn ghost" id="pl-add">+ ${esc(tx("Add player", "Agregar jugador"))}</button></section>

      <section class="tool" aria-labelledby="tl-first"><h2 id="tl-first">👆 ${esc(tx("Who goes first?", "¿Quién empieza?"))}</h2>
        ${g && g.firstPlayer ? `<p class="tool-note">${esc(g.firstPlayer)}</p>` : `<p class="tool-note">${esc(tx("The rulebook's own first-player rule wins if it has one — otherwise let chance decide.", "Si el reglamento dice quién empieza, se usa eso — si no, que lo decida la suerte."))}</p>`}
        <div class="tool-row"><button type="button" class="btn" id="fp-pick">🎯 ${esc(tx("Pick first player", "Elegir quién empieza"))}</button>
        <button type="button" class="btn ghost" id="fp-order">🔀 ${esc(tx("Random turn order", "Orden al azar"))}</button></div>
        <div id="fp-out" class="tool-out" aria-live="polite"></div></section>

      <section class="tool" aria-labelledby="tl-dice"><h2 id="tl-dice">🎲 ${esc(tx("Dice & coin", "Dados y moneda"))}</h2>
        <div class="tool-row">
          <label>${esc(tx("Dice", "Dados"))} <select id="dc-n">${[1, 2, 3, 4, 5, 6].map(n => `<option${n === 2 ? " selected" : ""}>${n}</option>`).join("")}</select></label>
          <label>${esc(tx("Sides", "Caras"))} <select id="dc-s">${[4, 6, 8, 10, 12, 20].map(n => `<option value="${n}"${n === 6 ? " selected" : ""}>d${n}</option>`).join("")}</select></label>
          <button type="button" class="btn" id="dc-roll">${esc(tx("Roll", "Tirar"))}</button>
          <button type="button" class="btn ghost" id="dc-coin">🪙 ${esc(tx("Flip a coin", "Echar volado"))}</button></div>
        <div id="dc-out" class="tool-out dice-out" aria-live="polite"></div></section>

      <section class="tool" aria-labelledby="tl-timer"><h2 id="tl-timer">⏳ ${esc(tx("Timer", "Temporizador"))}</h2>
        <div class="tool-row">${[[30, "30 s"], [60, "1 min"], [120, "2 min"], [180, "3 min"], [300, "5 min"]].map(([s, l]) => `<button type="button" class="chip" data-sec="${s}">${l}</button>`).join("")}</div>
        <div class="timer" id="tm-disp" aria-live="off">1:00</div>
        <div class="tool-row"><button type="button" class="btn" id="tm-go">▶ ${esc(tx("Start", "Iniciar"))}</button>
          <button type="button" class="btn ghost" id="tm-reset">↺ ${esc(tx("Reset", "Reiniciar"))}</button></div></section>

      <section class="tool wide" aria-labelledby="tl-score"><h2 id="tl-score">🏆 ${esc(tx("Score pad", "Marcador"))}${g ? ` <small>· ${esc(api.L(g).name)}</small>` : ""}</h2>
        <p class="tool-note">${esc(tx("One row per round (or per scoring category). Totals update as you type; it's saved on this device.", "Una fila por ronda (o por categoría de puntos). Los totales se actualizan solos y se guarda en este dispositivo."))}</p>
        <div class="score-wrap"><table class="score" id="sc-table"></table></div>
        <div class="tool-row"><button type="button" class="btn ghost" id="sc-add">+ ${esc(tx("Add row", "Agregar fila"))}</button>
          <button type="button" class="btn ghost" id="sc-clear">🗑 ${esc(tx("Clear scores", "Borrar puntos"))}</button></div></section>
    </div>`;
  }
  let timerInt = null;
  function bindTools(g) {
    const key = "bgw-score-" + (g ? g.id : "_");
    let pl = players();
    const plList = $("#pl-list");
    function paintPlayers() {
      plList.innerHTML = pl.map((p, i) => `<div class="pl"><span class="pl-n">${i + 1}</span><input value="${esc(p)}" data-i="${i}" aria-label="${esc(tx("Player", "Jugador"))} ${i + 1}">${pl.length > 1 ? `<button type="button" class="icon-x" data-x="${i}" aria-label="${esc(tx("Remove", "Quitar"))}">✕</button>` : ""}</div>`).join("");
      plList.querySelectorAll("input").forEach(inp => inp.addEventListener("input", () => { pl[+inp.dataset.i] = inp.value; savePlayers(pl); paintScore(); }));
      plList.querySelectorAll("[data-x]").forEach(b => b.addEventListener("click", () => {
        const i = +b.dataset.x; pl.splice(i, 1); savePlayers(pl);
        sc.rows.forEach(r => r.splice(i, 1)); saveScore(); paintPlayers(); paintScore();
      }));
    }
    $("#pl-add").addEventListener("click", () => {
      if (pl.length >= 12) return;
      pl.push(tx("Player ", "Jugador ") + (pl.length + 1)); savePlayers(pl); paintPlayers(); paintScore();
      const ins = plList.querySelectorAll("input"); ins[ins.length - 1].select();
    });
    const nameOf = i => (pl[i] || "").trim() || tx("Player ", "Jugador ") + (i + 1);
    const rnd = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };

    $("#fp-pick").addEventListener("click", () => {
      const out = $("#fp-out"); let k = 0; const win = rnd(pl.length);
      const spins = 12 + rnd(pl.length);
      const tick = () => {
        out.innerHTML = `<span class="fp-name spin">${esc(nameOf(k % pl.length))}</span>`;
        if (k++ < spins) setTimeout(tick, 40 + k * 9);
        else out.innerHTML = `<span class="fp-name win">👑 ${esc(nameOf(win))}</span><span class="fp-sub">${esc(tx("goes first!", "¡empieza!"))}</span>`;
      };
      tick();
    });
    $("#fp-order").addEventListener("click", () => {
      const idx = pl.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) { const j = rnd(i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      $("#fp-out").innerHTML = `<ol class="order">${idx.map(i => `<li>${esc(nameOf(i))}</li>`).join("")}</ol>`;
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
    const paintT = () => { disp.textContent = fmt(left); disp.classList.toggle("done", left === 0); disp.classList.toggle("low", left > 0 && left <= 10); goBtn.textContent = running ? "⏸ " + tx("Pause", "Pausa") : "▶ " + tx("Start", "Iniciar"); };
    const stop = () => { running = false; clearInterval(timerInt); timerInt = null; paintT(); };
    const beep = () => {
      try {
        const A = window.AudioContext || window.webkitAudioContext; const ctx = new A();
        [0, .35, .7].forEach(t => { const o = ctx.createOscillator(), gn = ctx.createGain(); o.frequency.value = 880; o.connect(gn); gn.connect(ctx.destination); gn.gain.setValueAtTime(.25, ctx.currentTime + t); gn.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + t + .3); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + .3); });
      } catch (e) {}
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    };
    document.querySelectorAll(".tool [data-sec]").forEach(b => b.addEventListener("click", () => { stop(); total = left = +b.dataset.sec; paintT(); }));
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
    function paintScore() {
      const totals = pl.map((_, i) => sc.rows.reduce((a, r) => a + (parseFloat(r[i]) || 0), 0));
      const best = Math.max(...totals), anyScore = sc.rows.some(r => r.some(v => v !== "" && v != null));
      table.innerHTML = `<thead><tr><th>#</th>${pl.map((_, i) => `<th scope="col">${esc(nameOf(i))}</th>`).join("")}</tr></thead>
        <tbody>${sc.rows.map((r, ri) => `<tr><th scope="row">${ri + 1}</th>${pl.map((_, i) => `<td><input inputmode="decimal" data-r="${ri}" data-i="${i}" value="${esc(r[i] == null ? "" : r[i])}" aria-label="${esc(nameOf(i))} · ${ri + 1}"></td>`).join("")}</tr>`).join("")}</tbody>
        <tfoot><tr><th>Σ</th>${totals.map(t => `<td class="${anyScore && t === best ? "lead" : ""}">${anyScore && t === best ? "👑 " : ""}${Math.round(t * 100) / 100}</td>`).join("")}</tr></tfoot>`;
      table.querySelectorAll("input").forEach(inp => {
        inp.addEventListener("change", () => { sc.rows[+inp.dataset.r][+inp.dataset.i] = inp.value.trim(); saveScore(); paintScore(); });
      });
    }
    $("#sc-add").addEventListener("click", () => { sc.rows.push([]); saveScore(); paintScore(); const ins = table.querySelectorAll("tbody tr:last-child input"); if (ins[0]) ins[0].focus(); });
    $("#sc-clear").addEventListener("click", () => {
      if (!confirm(tx("Clear every score on this pad?", "¿Borrar todos los puntos de este marcador?"))) return;
      sc = { rows: [[]] }; saveScore(); paintScore();
    });
    paintPlayers(); paintScore();
  }
  function renderToolsPage(root) {
    document.title = tx("Table tools", "Herramientas de mesa") + " · Rulebook Shelf";
    root.innerHTML = `<div class="crumbs"><a href="#">← ${esc(tx("All games", "Todos los juegos"))}</a></div>
      <header class="page-head"><h1>🧰 ${esc(tx("Table tools", "Herramientas de mesa"))}</h1>
      <p class="lede-s">${esc(tx("Everything you'd otherwise dig out of a box: pick a first player, roll dice, time a round and keep score.", "Lo que normalmente buscarías en una caja: elegir quién empieza, tirar dados, medir el tiempo y llevar los puntos."))}</p></header>
      ${toolsHtml(null)}`;
    bindTools(null);
    window.scrollTo(0, 0);
  }

  /* ================= SHARE / VIDEO ================= */
  function videoUrl(g) {
    const q = es() ? `cómo jugar ${g.name} juego de mesa` : `how to play ${g.name} board game`;
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
  }
  async function share(g, btn) {
    const url = location.href.split("#")[0] + "#" + g.id;
    const title = api.L(g).name + " · Rulebook Shelf";
    if (navigator.share) { try { await navigator.share({ title, url }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
    try { await navigator.clipboard.writeText(url); btn.textContent = "✓ " + tx("Link copied", "Enlace copiado"); }
    catch (e) { prompt(tx("Copy this link:", "Copia este enlace:"), url); }
  }

  return {
    meta, complexityText, complexityPill, teachTime, finderMatch, finderActive, finderHtml, bindFinder,
    noteRecent, recentHtml, renderGlossary, glossify, setupChecklists, renderTeach,
    toolsHtml, bindTools, renderToolsPage, videoUrl, share, tx,
  };
};
