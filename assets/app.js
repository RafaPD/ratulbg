/* Rulebook Shelf — hash-routed single-page app.
   Routes: "#" home · "#<game>" guide · "#<game>--<tab>" · "#<game>--<tab>--<heading>".
   Game data: games/*.js call BGWiki.register(); Spanish overrides in games/es-*.js call BGWiki.registerEs().
   Optional Claude features (Q&A chat, on-demand translation) light up only where the claude.ai viewer offers them. */
(function () {
  const games = [];
  const byId = {};
  const esById = {};
  const visuals = {};
  const contentById = {};
  /* English text of a tab: an expanded guide from games/content/ wins over the game file's own. */
  const enMd = (g, tab) => (tab === "guide" && contentById[g.id] && contentById[g.id].en && contentById[g.id].en.guide) || g.sections[tab] || "";
  const TAB_KEYS = ["guide", "rules", "faq", "expansions", "tools", "sources"];
  let F = null;   // newcomer features (assets/features.js), created in start()
  const $ = sel => document.querySelector(sel);
  const app = () => $("#app");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fold = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  /* ---------- storage helpers (per-viewer conveniences only) ---------- */
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  /* ---------- language ---------- */
  let lang = store.get("bgw-lang") || ((navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en");
  const T = () => window.I18N[lang];
  const val = v => (lang === "es" && window.I18N.valuesEs[v]) || v;

  /* ---------- Claude runtime (absent locally) ---------- */
  let sampleFn = null, dbApi = null, toolsOK = false;
  const claudeReady = (async () => {
    if (!window.claude || typeof window.claude.use !== "function") return;
    try { sampleFn = await window.claude.use("sample"); } catch (e) { sampleFn = null; }
    try { dbApi = await window.claude.use("db"); } catch (e) { dbApi = null; }
    if (sampleFn && sampleFn.limits) {
      try { const l = await sampleFn.limits(); toolsOK = !!(l && l.tools); } catch (e) { toolsOK = false; }
    }
  })();

  /* ---------- registry ---------- */
  window.BGWiki = {
    register(g) {
      if (!g || !g.id) return;
      g.sections = g.sections || {};
      games.push(g); byId[g.id] = g; searchIndex = null;
    },
    registerVisuals(map) { Object.assign(visuals, map || {}); },
    /* games/content/<id>.js: { id, en: { guide }, es: { name?, subtitle, blurb, players?, time?, weight?, guide, rules, faq, expansions } } */
    registerContent(c) {
      if (!c || !c.id) return;
      contentById[c.id] = c;
      if (c.es) esById[c.id] = Object.assign({}, esById[c.id] || {}, c.es);
      searchIndex = null;
    },
    registerEs(list) {
      (Array.isArray(list) ? list : [list]).forEach(e => { if (e && e.id) esById[e.id] = e; });
      searchIndex = null;
    },
    loadAll(files) {
      window.BGWiki.files = files;
      let left = files.length;
      if (!left) return start();
      files.forEach(f => {
        const s = document.createElement("script");
        s.src = "games/" + f;
        s.onload = s.onerror = () => { if (--left === 0) start(); };
        document.body.appendChild(s);
      });
    },
    games,
  };

  /* Localised view of a game */
  function L(g) {
    const es = lang === "es" ? esById[g.id] || {} : {};
    return {
      name: es.name || g.name,
      subtitle: es.subtitle || g.subtitle,
      blurb: es.blurb || g.blurb,
      players: es.players || g.players,
      time: es.time || g.time,
      age: g.age,
      type: val(g.type),
      weight: es.weight || val(g.weight),
    };
  }

  /* ---------- translation cache for rules/faq/expansions ---------- */
  const trCache = {};
  const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return String(h >>> 0); };
  const trKey = (id, tab) => id + "--" + tab;
  function cachedTr(g, tab) {
    const k = trKey(g.id, tab);
    if (trCache[k]) return trCache[k];
    const raw = store.get("bgw-tr-" + k);
    if (raw) { try { trCache[k] = JSON.parse(raw); return trCache[k]; } catch (e) {} }
    return null;
  }
  async function fetchSharedTr(g, tab) {
    await claudeReady;
    if (!dbApi) return null;
    try {
      const snap = await dbApi.doc("translations/" + trKey(g.id, tab)).get();
      if (snap.exists) {
        const d = snap.data();
        if (d && typeof d.md === "string") { trCache[trKey(g.id, tab)] = { md: d.md, src: d.src }; return trCache[trKey(g.id, tab)]; }
      }
    } catch (e) {}
    return null;
  }
  function sectionMd(g, tab) {
    const en = enMd(g, tab);
    if (lang !== "es") return { md: en, state: "en" };
    const es = esById[g.id];
    if (es && es[tab]) return { md: es[tab], state: "es" };
    if (tab === "guide") return { md: en, state: "need" };
    const c = cachedTr(g, tab);
    if (c) return { md: c.md, state: c.src === hash(en) ? "tr" : "stale" };
    return { md: en, state: "need" };
  }

  /* ---------- theme ---------- */
  const savedTheme = store.get("bgw-theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  $("#theme").addEventListener("click", () => {
    const cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    store.set("bgw-theme", next);
  });

  /* ---------- chrome (header/footer text) ---------- */
  function paintChrome() {
    document.documentElement.lang = lang;
    $("#search").placeholder = T().searchPh;
    $("#search").setAttribute("aria-label", T().searchPh);
    $("#lang-en").setAttribute("aria-pressed", lang === "en");
    $("#lang-es").setAttribute("aria-pressed", lang === "es");
    $("#foot").textContent = T().foot;
    const fl = $("#foot-links");
    if (fl && F) fl.innerHTML = [["#glossary", F.tx("Glossary", "Glosario")], ["#tools", F.tx("Table tools", "Herramientas")], ["#plays", F.tx("Play log", "Registro")]]
      .map(([h, l]) => `<a href="${h}">${esc(l)}</a>`).join(" · ") + (navigator.serviceWorker ? " · " + esc(F.tx("Works offline after the first visit", "Funciona sin internet después de la primera visita")) : "");
    const inst = $("#install");
    if (inst) { inst.setAttribute("aria-label", F ? F.tx("Install the app", "Instalar la app") : "Install"); inst.title = inst.getAttribute("aria-label"); }
  }
  let paintSize = null;
  function setLang(l) {
    if (l === lang) return;
    lang = l; store.set("bgw-lang", l); searchIndex = null;
    paintChrome(); paintSize && paintSize(); route(true);
  }
  $("#lang-en").addEventListener("click", () => setLang("en"));
  $("#lang-es").addEventListener("click", () => setLang("es"));

  /* ---------- helpers ---------- */
  const initials = name => (name.replace(/^[^\p{L}\p{N}]+/u, "").replace(/^(the|el|la|los|las)\s+/i, "").match(/[\p{L}\p{N}]/u) || ["?"])[0].toUpperCase();
  const sortName = g => fold(g.name).replace(/^[^a-z0-9]+/, "").replace(/^(the|el|la|los|las)\s+/, "");
  const link = (id, tab, anchor) => "#" + id + (tab && (tab !== "guide" || anchor) ? "--" + tab : "") + (anchor ? "--" + anchor : "");

  function pills(g) {
    const l = L(g), p = [];
    if (l.players) p.push(`<span class="pill">${window.UI_ICON("players")}${esc(l.players)}</span>`);
    if (l.time) p.push(`<span class="pill">${window.UI_ICON("time")}${esc(String(l.time).replace(/\s*\(.*\)$/, ""))}</span>`);
    if (F) p.push(F.complexityPill(g));
    if ((g.expansionsOwned || []).length) p.push(`<span class="pill exp">${esc(T().expShort(g.expansionsOwned.length))}</span>`);
    return p.join("");
  }
  /* Box sizes on the home shelf vary a little, like real boxes (stable per game). */
  function boxSize(id) { let h = 7; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 9973; return { w: 112 + (h % 34), h: 132 + ((h >> 3) % 46) }; }

  /* ================= HOME ================= */
  let homeFilter = "All";
  function renderHome() {
    document.title = "Rulebook Shelf";
    const t = T();
    const tx = F.tx;
    const shelfGames = games.slice().sort((a, b) => sortName(a).localeCompare(sortName(b)));
    const q = (href, icon, b, small, id) => `<a class="quick-card" href="${href}"${id ? ` id="${id}"` : ""}><span class="qi">${window.UI_ICON(icon)}</span><b>${esc(b)}</b><small>${esc(small)}</small></a>`;
    app().innerHTML = `
      <section class="home-top bleed">
        <div class="home-grid">
          <div class="home-intro">
            <h1>${t.heroTitle}</h1>
            <p class="lede">${esc(t.heroLede)} <b>${games.length}</b> ${esc(t.heroKicker)}.</p>
            <nav class="quick" aria-label="${esc(tx("Helpers", "Ayudas"))}">
              ${q("#", "compass", tx("What should we play?", "¿Qué jugamos?"), tx("Filter by players, time and complexity", "Filtra por jugadores, tiempo y complejidad"), "quick-pick")}
              ${q("#glossary", "book", tx("New to board games?", "¿Nuevo en los juegos de mesa?"), tx("The jargon, in plain words", "La jerga, en palabras simples"))}
              ${q("#tools", "dice", tx("Table tools", "Herramientas de mesa"), tx("First player, dice, timer, turns, score", "Quién empieza, dados, tiempo, turnos, puntos"))}
              ${q("#plays", "trophy", tx("Play log", "Registro de partidas"), F.playsSummary())}
            </nav>
          </div>
          <section class="chat" aria-labelledby="chat-title">
            <div class="chat-head">
              <div class="bot" aria-hidden="true">${window.UI_ICON("chat")}</div>
              <div><h2 id="chat-title">${esc(t.chatTitle)}</h2><small>${esc(t.chatSub)}</small></div>
            </div>
            <div class="thread" id="thread" aria-live="polite"></div>
            <div class="suggest" id="suggest"></div>
            <form class="ask-row" id="ask-form">
              <textarea id="ask" rows="1" placeholder="${esc(t.askPh)}" aria-label="${esc(t.chatTitle)}"></textarea>
              <button class="send" id="send" type="submit"></button>
            </form>
          </section>
        </div>
        <div class="shelf-wrap"><div class="shelf" aria-label="${esc(tx("The shelf", "La estantería"))}">${shelfGames.map(g => {
          const img = imgsOf(g)[0], b = boxSize(g.id);
          return `<a class="spine" href="${link(g.id)}" style="--c:${esc(g.color || "")};--w:${b.w}px;--h:${b.h}px">${img ? `<img src="${esc(img.file)}" alt="" loading="lazy"${posStyle(img)}>` : ""}<span>${esc(L(g).name)}</span></a>`;
        }).join("")}</div></div>
        <div class="shelf-hint"><span>${esc(tx("Every box on the shelf. Tap one to open it.", "Todas las cajas de la estantería. Toca una para abrirla."))}</span><span aria-hidden="true">${esc(tx("Swipe for more", "Desliza para ver más"))} →</span></div>
      </section>
      <section aria-labelledby="shelf-title" id="shelf" class="collection">
        <div class="row-head">
          <h2 id="shelf-title">${esc(t.shelfTitle)}</h2>
          <p>${esc(tx("Find the right game for tonight's table.", "Encuentra el juego ideal para la mesa de hoy."))}</p>
        </div>
        ${F.finderHtml()}
        ${F.recentHtml()}
        <div class="grid" id="grid"></div>
      </section>`;
    renderFilters(); renderGrid(); mountChat("home");
    F.bindFinder(renderGrid, () => { homeFilter = "All"; renderFilters(); renderGrid(); });
    $("#quick-pick").addEventListener("click", e => { e.preventDefault(); $("#shelf").scrollIntoView({ behavior: "smooth", block: "start" }); });
    $("#f-surprise").addEventListener("click", () => {
      const list = visibleGames();
      if (list.length) location.hash = link(list[Math.floor(Math.random() * list.length)].id);
    });
  }
  function renderFilters() {
    const t = T();
    const box = $("#filters");
    box.innerHTML = Object.keys(t.filters).map(k => `<button class="chip" data-f="${esc(k)}" aria-pressed="${k === homeFilter}">${esc(t.filters[k])}</button>`).join("");
    box.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => { homeFilter = b.dataset.f; renderFilters(); renderGrid(); }));
  }
  function visibleGames() {
    const match = g => homeFilter === "All" ||
      (homeFilter === "31 Minutos" ? g.group === "31 Minutos" : (g.tags || []).includes(homeFilter) || g.type === homeFilter);
    return games.filter(g => match(g) && F.finderMatch(g)).sort((a, b) => sortName(a).localeCompare(sortName(b)));
  }
  function renderGrid() {
    const list = visibleGames();
    const cnt = $("#f-count");
    if (cnt) cnt.textContent = F.tx(`${list.length} of ${games.length} games match`, `${list.length} de ${games.length} juegos coinciden`);
    if (!list.length) { $("#grid").innerHTML = `<p class="empty">${esc(F.tx("No game fits all of that — try loosening one filter.", "Ningún juego cumple todo eso — prueba quitando un filtro."))}</p>`; return; }
    $("#grid").innerHTML = list.map(g => {
      const l = L(g);
      const img = imgsOf(g)[0];
      return `<a class="card" href="${link(g.id)}" style="--c:${esc(g.color || "")}">
        <div class="cover">${img ? `<img src="${esc(img.file)}" alt="" loading="lazy"${posStyle(img)}>` : ""}</div>
        <div class="body">
          <h3>${esc(l.name)}</h3>
          <div class="sub">${esc(l.subtitle || "")}</div>
          <div class="blurb">${esc(l.blurb || "")}</div>
          <div class="meta-row">${pills(g)}</div>
        </div>
      </a>`;
    }).join("");
  }

  /* ================= GAME PAGE ================= */
  function renderGame(id, tab, anchor) {
    const g = byId[id];
    const t = T();
    if (!g) { app().innerHTML = `<p>${esc(t.notFound)} <a href="#">${esc(t.backHome)}</a></p>`; return; }
    const l = L(g);
    if (tab === "learn") { F.noteRecent(g.id); return F.renderTeach(app(), g, anchor); }
    const available = TAB_KEYS.filter(k => k === "sources" ? (g.sources || []).length : k === "tools" || g.sections[k]);
    if (!available.includes(tab)) tab = available[0] || "guide";
    document.title = `${l.name} · Rulebook Shelf`;


    const imgs = imgsOf(g);
    const heroImg = imgs[0];
    let body = "", toc = "";
    if (tab === "tools") {
      body = F.toolsHtml(g);
    } else if (tab === "sources") {
      body = `<div class="prose sources"><h2 id="sources">${esc(t.sourcesTitle)}</h2><ul>${
        g.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>${s.note ? ` — <span class="sub">${esc(s.note)}</span>` : ""}</li>`).join("")
      }</ul><p class="empty">${esc(t.sourcesNote)}</p>${imgs.length ? `<h2 id="image-credits">${esc(lang === "es" ? "Créditos de imágenes" : "Image credits")}</h2><ul class="credits">${
        imgs.map(i => i.kind === "own"
          ? `<li><a href="${esc(i.file)}" target="_blank" rel="noopener">${esc(lang === "es" ? "Foto principal del juego" : "Main photo of the game")}</a> — ${esc(lang === "es" ? "agregada por el dueño de la colección" : "added by the collection's owner")}</li>`
          : `<li><a href="${esc(i.page)}" target="_blank" rel="noopener">${esc(i.title)}</a> — ${esc(i.artist || "?")} · ${esc(i.license)} (Wikimedia Commons)</li>`).join("")
      }</ul>` : ""}</div>`;
    } else {
      const sm = sectionMd(g, tab);
      const r = MD.render(sm.md);
      const cls = tab === "guide" ? "prose guide" : tab === "faq" ? "prose qa" : "prose";
      let banner = "";
      if (lang === "es" && sm.state !== "en" && sm.state !== "es") banner = trBanner(sm.state);
      body = `<div>${banner}${tab === "guide" ? introBlock(g) + F.notesHtml(g) + visualBlock(g) : ""}<article class="${cls}" id="prose">${decorateBullets(decorateHeadings(r.html, tab), tab)}</article></div>`;
      const hs = r.headings.filter(h => h.lvl <= 3);
      if (hs.length > 2 && tab !== "guide") {
        toc = `<nav class="toc" aria-label="${esc(t.onThisPage)}"><h4>${esc(t.onThisPage)}</h4>${
          hs.map(h => `<a class="l${h.lvl}" href="${link(g.id, tab, h.id)}">${esc(h.text)}</a>`).join("")}</nav>`;
      }
      if (lang === "es" && sm.state === "need" && tab !== "guide") {
        fetchSharedTr(g, tab).then(c => { if (c && currentRoute() === g.id + "|" + tab) renderGame(id, tab, anchor); });
      }
    }

    const C = `--c:${esc(g.color || "")}`;
    const spec = (icon, value, label) => value ? `<div class="spec">${icon}<b>${esc(value)}</b><small>${esc(label)}</small></div>` : "";
    const credits = [[t.stats.designer, g.designer], [t.stats.publisher, g.publisher], [t.stats.expansions, (g.expansionsOwned || []).join(", ")]].filter(s => s[1]);
    const played = F.playedLine(g);
    const TAB_IC = { guide: "log", rules: "book", faq: "spark", expansions: "box", tools: "dice", sources: "pen" };
    app().innerHTML = `
      <header class="game-hero bleed" style="${C}">
        ${heroImg ? `<img src="${esc(heroImg.file)}" alt="${esc(l.name)}"${posStyle(heroImg)}>` : ""}
        <div class="hero-links">
          <a href="#">${window.UI_ICON("arrowL")}${esc(t.allGames)}</a>
          ${heroImg ? (heroImg.kind === "own"
            ? `<a class="credit" href="${esc(heroImg.file)}" target="_blank" rel="noopener">${window.UI_ICON("eye")}${esc(F.tx("Full photo", "Foto completa"))}</a>`
            : `<a class="credit" href="${esc(heroImg.page)}" target="_blank" rel="noopener">${esc(heroImg.artist || "Wikimedia Commons")} · ${esc(heroImg.license)}</a>`) : ""}
        </div>
        <div class="inner">
          <h1>${esc(l.name)}</h1>
          ${l.subtitle ? `<p class="sub">${esc(l.subtitle)}</p>` : ""}
        </div>
      </header>
      <section class="box-side bleed" style="${C}" aria-label="${esc(F.tx("At a glance", "De un vistazo"))}">
        <div class="specs">
          ${spec(window.UI_ICON("players"), l.players, t.stats.players)}
          ${spec(window.UI_ICON("time"), l.time, F.tx("Playing time", "Duración"))}
          ${spec(window.UI_ICON("age"), l.age, t.stats.age)}
          ${spec(F.meterHtml(g), F.levelLabel(g), F.tx("Complexity", "Complejidad"))}
          ${spec(window.UI_ICON("teach"), F.teachTime(g), F.tx("To teach", "Para explicar"))}
          ${spec(window.UI_ICON("type"), l.type, t.stats.type)}
        </div>
        <div class="credits-line">${credits.map(c => `<span>${esc(c[0])} <b>${esc(c[1])}</b></span>`).join("")}${played ? `<span class="played-line">${played}</span>` : ""}</div>
        <div class="actions">
          <a class="btn big" href="${link(g.id, "learn", "0")}">${window.UI_ICON("play")}${esc(F.tx("Learn step by step", "Aprende paso a paso"))}</a>
          <a class="btn ghost" href="${esc(F.videoUrl(g))}" target="_blank" rel="noopener">${window.UI_ICON("video")}${esc(F.tx("How-to-play videos", "Videos de cómo jugar"))}</a>
          <button type="button" class="btn ghost" id="act-qr">${window.UI_ICON("qr")}${esc(F.tx("Share at the table", "Compartir en la mesa"))}</button>
          <a class="btn ghost" href="#plays--${esc(g.id)}">${window.UI_ICON("trophy")}${esc(F.tx("Log a play", "Anotar partida"))}</a>
          <button type="button" class="btn ghost" id="act-print">${window.UI_ICON("print")}${esc(F.tx("Print", "Imprimir"))}</button>
        </div>
      </section>
      <nav class="tabs" aria-label="Sections" style="${C}">
        ${available.map(k => `<a class="tab" href="${link(g.id, k)}" ${k === tab ? 'aria-current="page"' : ""}>${window.UI_ICON(TAB_IC[k])}${esc(t.tabs[k])}</a>`).join("")}
      </nav>
      <div class="layout ${toc ? "" : "single"}" style="${C}">${body}${toc}</div>
      <button type="button" class="ask-fab" id="ask-fab">${window.UI_ICON("chat")}<span>${esc(F.tx("Ask about ", "Pregunta sobre ") + l.name)}</span></button>
      <div class="ask-sheet" id="ask-sheet" hidden>
        <div class="sheet-head"><b>${esc(F.tx("Ask about ", "Pregunta sobre ") + l.name)}</b><button type="button" id="ask-close" aria-label="${esc(F.tx("Close", "Cerrar"))}">${window.UI_ICON("close")}</button></div>
        <section class="chat" aria-label="${esc(t.chatTitle)}">
          <div class="thread" id="thread" aria-live="polite"></div>
          <div class="suggest" id="suggest"></div>
          <form class="ask-row" id="ask-form">
            <textarea id="ask" rows="1" placeholder="${esc(F.tx("e.g. What happens when…", "ej. ¿Qué pasa cuando…"))}" aria-label="${esc(t.chatTitle)}"></textarea>
            <button class="send" id="send" type="submit"></button>
          </form>
        </section>
      </div>`;
    mountChat("g:" + g.id);
    const sheet = $("#ask-sheet"), fab = $("#ask-fab");
    const openSheet = on => { sheet.hidden = !on; fab.hidden = on; chat.open = on; if (on) { const ta = $("#ask"); ta && ta.focus(); const th = $("#thread"); th.scrollTop = th.scrollHeight; } };
    fab.addEventListener("click", () => openSheet(true));
    $("#ask-close").addEventListener("click", () => openSheet(false));
    if (chat.turns.length && chat.open) openSheet(true);
    $("#act-qr").addEventListener("click", () => F.openQR(g));
    if (tab === "guide") $("#prose").insertAdjacentHTML("afterend", F.similarHtml(g));
    const btn = $("#tr-btn");
    if (btn) btn.addEventListener("click", () => translateSection(g, tab, btn));
    F.noteRecent(g.id);
    $("#act-print").addEventListener("click", () => {
      if (tab !== "guide") { location.hash = link(g.id); setTimeout(() => window.print(), 400); } else window.print();
    });
    if (tab === "tools") F.bindTools(g);
    if (tab === "guide") F.glossify(document.querySelector(".intro"), $("#prose"));
    if (tab === "guide" || tab === "rules") F.setupChecklists($("#prose"), g.id + "-" + tab);
    if (tab === "guide") F.bindNotes(g);
    F.sectionNav(g, tab);

    if (anchor) {
      const el = document.getElementById(anchor);
      if (el) { el.scrollIntoView({ block: "start" }); flash(el); return; }
    }
    window.scrollTo(0, 0);
  }

  /* One emoji per rules/guide heading, picked from its words (English or Spanish). Headings that
     match nothing stay plain, so pages don't get overloaded. Order matters: specific before general. */
  const EMOJI_RULES = [
    [/\b(faq|edge)\b/, ""],
    [/\b(dual cut|corte doble|solo cut|corte solo|wires?|cables?)\b/, "✂️"],
    [/\b(goals|goles|gol)\b/, "⚽"],
    [/\b(spymaster|jefe de espias|guess|guessing|adivinar)\b/, "🕵️"],
    [/\b(topear|topping|topeo|top cancelling|top anular)\b/, "🙅"],
    [/\b(stopping|busting|detenerte|pasarte|stop)\b/, "✋"],
    [/\b(infirmary|enfermeria)\b/, "🩹"],
    [/\b(the table|la mesa)\b/, "🪑"],
    [/\b(prelude|preludio)\b/, "⏳"],
    [/\b(fine print|letra chiquita)\b/, "🔍"],
    [/\b(control)\b/, "🚩"],
    [/\b(missions?|misiones|mision|quests?)\b/, "📜"],
    [/\b(presents|trading)\b/, "🎁"],
    [/\b(validation|validacion)\b/, "✔️"],
    [/\b(ending|ends)\b/, "🏁"],
    [/\b\d+\s*(?:–|-|o)\s*\d+ (players|jugadores)\b|\b(players|jugadores)\b/, "👥"],
    [/final scoring|puntuacion final|game end|fin de la partida|end of the game|fin del juego|fin de la carrera|end of the race/, "🏁"],
    [/\b(goal|objetivo|objective|aim)\b/, "🎯"],
    [/\b(setup|preparacion|preparation|set up)\b/, "🧰"],
    [/\b(components?|componentes|what s in|que trae)\b/, "📦"],
    [/\b(scor|puntu|points|puntos|value|valor)/, "🏆"],
    [/\b(win|winning|ganar|lose|perder|victory|derrota)\b/, "🏁"],
    [/\b(auction|subasta|bid|puj)/, "🔨"],
    [/\b(dice|dados|roll|tira)\b/, "🎲"],
    [/\b(combat|combate|battle|batalla|attack|atac|clash|enfrent|fight|pelea|showdown)/, "⚔️"],
    [/\b(talk|communication|comunicacion|hablar|platica|clue|pista)/, "🤫"],
    [/\b(tips?|consejos?|strategy|estrategia)\b/, "💡"],
    [/\b(variants?|variantes?|mode|modo|cup|copa|derby)\b/, "🧪"],
    [/\b(solo|solitario)\b/, "🧍"],
    [/\b(campaign|campana|assignment|asignacion|chapter|capitulo|act|acto|interlude|interludio)\b/, "📜"],
    [/\b(difficulty|dificultad|ascension|hazard|peligro)\b/, "🌶️"],
    [/\b(expansion|deepvale|traders|space rig|biome|season|temporada|leaders|blighted|chef)\b/, "🧩"],
    [/\b(keywords?|palabras clave|definitions?|definiciones|terms|terminos|glossary|words)\b/, "📖"],
    [/\b(enem|zomb|creature|criatura|monster|boss|jefe|elder one|primigenio|necromancer|nigromante|leviathan|leviatan|shadow|sombra|nazgul)/, "👹"],
    [/\b(health|vida|wound|herida|damage|dano|sanity|cordura|hope|esperanza|stress|estres)/, "❤️"],
    [/\b(curse|maldicion|status|estado|temptation|tentacion|blight|plaga|injur)/, "🌀"],
    [/\b(outbreak|brote|infect|epidemic|epidemia|cure|cura)/, "🦠"],
    [/\b(fire|fuego|flame|llama|dragon fire)\b/, "🔥"],
    [/\b(fall|caer|caida|terrain|terreno|climb|escal|treP|grip|agarre)/i, "⛰️"],
    [/\b(map|mapa|travel|viaj|move|mover|movement|movimiento|run|correr|track|pista|race|carrera)/, "🧭"],
    [/\b(money|dinero|coin|moneda|gold|oro|market|mercado|shop|tienda|merchant|mercader|sell|vend|budget|presupuesto)/, "💰"],
    [/\b(resource|recurso|good|bien|mineral|dna|adn|crystal|cristal|lore|saber|jewel|joya)/, "💎"],
    [/\b(equipment|equipo|item|objeto|weapon|arma|potion|pocion|relic|reliquia|gear|siege|asedio|trebuchet|catapulta)/, "🛠️"],
    [/\b(character|personaje|class|clase|role|rol|racer|corredor|adventurer|aventurer|investigator|survivor|superviviente|climber|escalador|faction|faccion|leader|lider)/, "🧙"],
    [/\b(stack|pila|tower|torre|shelf|estant)/, "🥞"],
    [/\b(special|especial|power|poder|abilit|habilidad|skill|event|evento|effect|efecto|command|comando|favor)/, "✨"],
    [/\b(card|carta|deck|mazo|hand|mano|draw|roba|discard|descart|river|rio|field|campo|row|fila)/, "🃏"],
    [/\b(action|accion|turn|turno|round|ronda|phase|fase|day|dia|year|ano|spring|primavera|summer|verano|autumn|otono|winter|invierno|step|paso)/, "🔄"],
    [/\b(ship|nave|empire|imperio|council|consejo|court|corte|ambition|ambicion|edict|edicto)/, "👑"],
    [/\b(trade|intercamb|share|compart|gift|regalo|treasure|tesoro|chest|cofre)/, "🎁"],
    [/\b(prediction|prediccion|party|fiesta)/, "🎉"],
    [/\b(rule|regla|basics|basico|overview|resumen|structure|estructura|how|como)/, "📋"],
  ];
  function emojiFor(text) {
    const t = " " + fold(text).replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, " ") + " ";
    for (const [re, e] of EMOJI_RULES) if (re.test(t)) return e;
    return "";
  }
  function decorateHeadings(html, tab) {
    if (tab === "faq") return html;           // FAQ headings are questions; they keep their own "?" marker
    return html.replace(/<h([23]) id="([^"]*)">([\s\S]*?)<\/h\1>/g, (m, lvl, id, inner) => {
      const e = emojiFor(inner);
      return e ? `<h${lvl} id="${id}"><span class="emo" aria-hidden="true">${e}</span>${inner}</h${lvl}>` : m;
    });
  }

  /* Key bullet points: only list items that open with a **bold term** get an emoji, chosen from that
     term. A few bullet-only meanings come first; very generic matches are skipped to keep it light. */
  const BULLET_RULES = [
    [/\b(lose|loses|lost|pierden|pierdes|pierde|perder|defeat|derrota|derrotado|eliminated|eliminado|boom|explota)\b/, "💀"],
    [/\b(heal|cura|curar|rest|descans|mend|recuperar|revive|revivir)\b/, "💚"],
    [/\b(right|acierto|success|exito|win|ganan|ganas|gana)\b/, "✅"],
    [/\b(wrong|fallo|miss)\b/, "❌"],
    [/\b(pass|pasar|skip|saltar)\b/, "⏭️"],
    [/\b(steal|robar a|stolen)\b/, "🦹"],
    [/\b(reveal|revela|peek|ver el futuro|see the future|look|mira)\b/, "👀"],
    [/\b(block|bloqueo|shield|escudo|armor|armadura|defend|defensa)\b/, "🛡️"],
    [/\b(poison|veneno)\b/, "🧪"],
    [/\b(noise|ruido)\b/, "📢"],
  ];
  const SKIP_GENERIC = new Set(["🔄", "📋", "👥", "📜", "🧰", "📦"]);
  function bulletEmoji(text) {
    const t = " " + fold(text).replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, " ") + " ";
    for (const [re, e] of BULLET_RULES) if (re.test(t)) return e;
    const e = emojiFor(text);
    return SKIP_GENERIC.has(e) ? "" : e;
  }
  function decorateBullets(html, tab) {
    if (tab === "faq") return html;
    return html.replace(/<li><strong>([^<]{1,60})<\/strong>/g, (m, term) => {
      if (/^\s*[^\w\s¡¿"“(]/u.test(term)) return m;          // already starts with a symbol/emoji
      const e = bulletEmoji(term);
      return e ? `<li><span class="emo-b" aria-hidden="true">${e}</span><strong>${term}</strong>` : m;
    });
  }

  /* Illustrated "turn at a glance" strip + original diagrams for the Player guide tab. */
  function visualBlock(g) {
    const v = visuals[g.id];
    if (!v || !window.ICON) return "";
    const steps = v[lang] || v.en || [];
    const pick = (en, es) => (lang === "es" ? es : en);
    let html = "";
    if (steps.length) html += `<h2 class="glance-title">${esc(lang === "es" ? "Tu turno de un vistazo" : "Your turn at a glance")}</h2>` + glanceHtml(g);
    const figs = (v.figs || []).map(name => window.FIGS && window.FIGS[name] && window.FIGS[name](pick)).filter(Boolean);
    if (figs.length) html += `<div class="figs">${figs.map(f => `<figure class="fig">${f.svg}<figcaption>${esc(f.cap)}</figcaption></figure>`).join("")}</div>`;
    html += galleryBlock(g);
    return html;
  }

  function glanceHtml(g) {
    const v = visuals[g.id];
    if (!v || !window.ICON) return "";
    const steps = v[lang] || v.en || [];
    return steps.length ? `<div class="glance">${steps.map(([ic, title, text]) => `<div class="step">${window.ICON(ic)}<b>${esc(title)}</b><span>${esc(text)}</span></div>`).join("")}</div>` : "";
  }
  function posStyle(i) { return i && i.pos ? ` style="object-position:${esc(i.pos)}"` : ""; }

  /* "What is this game?" card at the top of the Player guide (games/intros.js). */
  function introOf(g) { const x = window.INTROS && window.INTROS[g.id]; return x ? (lang === "es" ? x.es || x.en : x.en) : null; }
  function introBlock(g) {
    const x = introOf(g);
    if (!x) return "";
    const es = lang === "es";
    const rows = [
      ["🎲", es ? "¿Qué tipo de juego es?" : "What kind of game is it?", x.kind],
      ["📖", es ? "¿De qué se trata?" : "What's it about?", x.about],
      ["🔁", es ? "¿Cómo se juega?" : "How does it play?", x.play],
      ["🙌", es ? "¿Qué vas a estar haciendo?" : "What will you be doing?", x.you],
      ["💡", es ? "Se parece a…" : "If you've played…", x.like],
    ].filter(r => r[2]);
    return `<section class="intro" aria-labelledby="intro-title">
      <h2 id="intro-title" class="intro-title">${esc(es ? "¿Qué es este juego?" : "What is this game?")}</h2>
      <dl>${rows.map(([e, q, a]) => `<div class="row"><dt><span class="ie" aria-hidden="true">${e}</span>${esc(q)}</dt><dd>${esc(a)}</dd></div>`).join("")}</dl>
      <p class="intro-next">${esc(es ? "👇 Abajo: la guía de una página para jugar." : "👇 Below: the one-page guide to actually play it.")}</p>
    </section>`;
  }

  function imgsOf(g) { return (window.IMAGES && window.IMAGES[g.id]) || []; }
  function galleryBlock(g) {
    const imgs = imgsOf(g);
    if (!imgs.length) return "";
    const es = lang === "es";
    const label = i => i.kind === "photo"
      ? (es ? i.capEs || "Foto del juego" : i.capEn || "Photo of the game")
      : (es ? "Arte de ambientación (dominio público / libre)" : "Mood art (public domain / free licence)");
    // No section heading: the pictures just sit with the guide. The first image is already the page banner.
    const rest = imgs.slice(1);
    if (!rest.length) return "";
    return `<div class="gallery">${rest.map(i => `
      <figure><a href="${esc(i.file)}" target="_blank" rel="noopener"><img src="${esc(i.file)}" alt="${esc(label(i))}" loading="lazy"></a>
      <figcaption><b>${esc(label(i))}</b><a href="${esc(i.page)}" target="_blank" rel="noopener">${esc(i.artist || "Wikimedia Commons")}</a> · ${esc(i.license)}</figcaption></figure>`).join("")}</div>`;
  }

  function trBanner(state) {
    const t = T();
    if (state === "tr") return `<div class="banner">✨ ${esc(t.trDone)}</div>`;
    const msg = state === "stale" ? t.trDone : t.trNeeded;
    const btnTxt = state === "stale" ? t.retranslate : t.trBtn;
    if (!sampleFn) return `<div class="banner">${esc(state === "stale" ? t.trDone : t.trNone)}</div>`;
    return `<div class="banner"><span>${esc(msg)}</span><button class="btn" id="tr-btn" type="button">${esc(btnTxt)}</button></div>`;
  }

  async function translateSection(g, tab, btn) {
    const t = T();
    if (!sampleFn) return;
    const en = enMd(g, tab);
    btn.disabled = true; btn.textContent = t.trWorking;
    const prose = $("#prose");
    const prompt =
      "Translate this board game rules page from English to neutral Latin-American Spanish.\n" +
      "Keep the Markdown structure exactly: headings (#, ##, ###), lists, tables (same number of columns), bold, and callout lines starting with '> [!TIP]', '> [!WARN]' or '> [!NOTE]' (keep the bracketed tag in English).\n" +
      "Keep game names, card names, character names and official keyword names as they appear (you may add a Spanish gloss in parentheses the first time if it helps). Translate everything else.\n" +
      "Reply with ONLY the translated Markdown, nothing before or after.\n\n---\n" + en;
    try {
      const { text, truncated } = await sampleFn(prompt, {
        modelTier: "quick",
        cache: { gcTime: 86400000 },
        onText: ({ text }) => { if (prose) prose.innerHTML = MD.render(text).html; },
      });
      const md = text.replace(/^```(?:markdown)?\s*|\s*```\s*$/g, "").trim();
      const rec = { md, src: hash(en) };
      trCache[trKey(g.id, tab)] = rec;
      store.set("bgw-tr-" + trKey(g.id, tab), JSON.stringify(rec));
      if (dbApi && !truncated) {
        dbApi.doc("translations/" + trKey(g.id, tab)).set({ md, src: rec.src, at: new Date().toISOString() }).catch(() => {});
      }
      if (currentRoute() === g.id + "|" + tab) renderGame(g.id, tab);
    } catch (e) {
      btn.disabled = false; btn.textContent = t.trBtn;
      if (prose && e && e.text) prose.innerHTML = MD.render(e.text).html;
      const note = document.createElement("span"); note.textContent = t.trFail; btn.after(note);
    }
  }

  function flash(el) {
    el.style.transition = "background .8s";
    el.style.background = "var(--accent-soft)";
    el.style.borderRadius = "8px";
    setTimeout(() => (el.style.background = ""), 1500);
  }

  /* ================= SEARCH INDEX (search + chat retrieval) ================= */
  let searchIndex = null;
  function chunksOf(g, tab, md, lng) {
    const out = [];
    const used = {};
    let cur = { id: "", title: "", text: [] };
    const push = () => cur.text.length && out.push({ g, tab, anchor: cur.id, title: cur.title, text: cur.text.join(" "), lang: lng });
    md.split("\n").forEach(line => {
      const h = /^(#{1,4})\s+(.*)$/.exec(line);
      if (h) {
        push();
        let id = MD.slug(h[2]) || "s";
        if (used[id]) id += "-" + (++used[id]); else used[id] = 1;
        cur = { id, title: h[2].replace(/\*\*/g, ""), text: [] };
      } else if (line.trim()) cur.text.push(line.replace(/[*`>|#]/g, " ").replace(/\s+/g, " ").trim());
    });
    push();
    return out;
  }
  function buildIndex() {
    searchIndex = [];
    games.forEach(g => {
      Object.keys(g.sections).forEach(tab => { const md = enMd(g, tab); if (md) searchIndex.push(...chunksOf(g, tab, md, "en")); });
      const es = esById[g.id];
      ["guide", "rules", "faq", "expansions"].forEach(tab => { if (es && es[tab]) searchIndex.push(...chunksOf(g, tab, es[tab], "es")); });
      Object.keys(trCache).forEach(k => {
        const [gid, tab] = k.split("--");
        if (gid === g.id && !(es && es[tab])) searchIndex.push(...chunksOf(g, tab, trCache[k].md, "es"));
      });
      const ix = window.INTROS && window.INTROS[g.id];
      if (ix) [["en", ix.en], ["es", ix.es]].forEach(([lg, v]) => v && searchIndex.push({ g, tab: "guide", anchor: "intro-title", title: lg === "es" ? "¿Qué es este juego?" : "What is this game?", text: [v.kind, v.about, v.play, v.you, v.like].filter(Boolean).join("\n\n"), lang: lg }));
      searchIndex.push({ g, tab: "guide", anchor: "", title: g.name, text: [g.name, g.subtitle, g.blurb, (g.aka || []).join(" "), es && es.blurb].join(" "), lang: "any" });
    });
    searchIndex.forEach(c => { c.hay = fold(c.g.name + " " + c.title + " " + c.text); c.ftitle = fold(c.title); });
  }

  const STOP = new Set("the a an and or of to in on at for is are be can i my do does what how when which who with if it its this that game games juego juegos el la los las un una unos unas y o de del en al por para con es son se puedo puede que como cuando cual cuales quien mi su lo le les si no hay".split(" "));
  /* Spanish question words → the English words the full rules use (helps when Claude isn't available). */
  const SYN = {
    carta: "card", cartas: "cards", dado: "die", dados: "dice", turno: "turn", turnos: "turns", ganar: "win", gana: "win",
    perder: "lose", pierde: "lose", robar: "draw", roba: "draw", mano: "hand", jugador: "player", jugadores: "players",
    mazo: "deck", ficha: "token", fichas: "tokens", punto: "point", puntos: "points", ronda: "round", rondas: "rounds",
    final: "end", termina: "end", terminar: "end", empate: "tie", mover: "move", mueve: "move", atacar: "attack",
    ataque: "attack", dano: "damage", vida: "health", cable: "wire", cables: "wires", rojo: "red", azul: "blue",
    amarillo: "yellow", preparacion: "setup", puntuacion: "scoring", accion: "action", acciones: "actions",
    descartar: "discard", descarte: "discard", tablero: "board", casilla: "space", casillas: "spaces", auto: "car",
    autos: "cars", pila: "stack", regalo: "gift", regalos: "gifts", moneda: "coin", monedas: "coins", cofre: "chest",
    cofres: "chests", subasta: "auction", pujar: "bid", oro: "gold", carbon: "coal", fabrica: "factory", mision: "mission",
    enemigo: "enemy", enemigos: "enemies", jefe: "boss", veneno: "poison", bloqueo: "block", fuerza: "strength",
    cordura: "sanity", herida: "wound", heridas: "wounds", estres: "stress", invocacion: "summon", epidemia: "epidemic",
    brote: "outbreak", cura: "cure", gato: "kitten", gatito: "kitten", explosivo: "exploding", pista: "track",
    caballo: "horse", caballos: "horses", torre: "tower", tarro: "can", tarros: "cans", bala: "bullet", bomba: "bomb",
    agente: "agent", agentes: "agents", pista_: "clue", asesino: "assassin", dragon: "dragon", tienda: "shop",
    encantamiento: "enchantment", reputacion: "reputation", visitante: "visitor", visitantes: "visitors",
    seguridad: "security", amenaza: "threat", esperanza: "hope", anillo: "ring", tropa: "troop", tropas: "troops",
    cristal: "crystal", agarre: "grip", caer: "fall", caida: "fall", zombi: "zombie", zombis: "zombies", ruido: "noise",
    puerta: "door", arma: "weapon", nave: "ship", naves: "ships", ambicion: "ambition", iniciativa: "initiative",
    alma: "soul", almas: "souls", tentacion: "temptation", maldicion: "curse", favor: "favor", apuesta: "bet",
    retirarse: "fold", poder: "power", corredor: "racer", carrera: "race", libro: "book", libros: "books",
    reparte: "deal", reparten: "deal", repartir: "deal", reparto: "deal", inicial: "starting", empieza: "starts",
    comienza: "starts", limite: "limit", gano: "win", quien: "who", cuantas: "many", cuantos: "many",
  };
  function terms(q) {
    const base = fold(q).split(/[^a-z0-9]+/).filter(w => w.length > 1 && !STOP.has(w));
    const extra = base.map(w => SYN[w]).filter(Boolean);
    return [...new Set([...base, ...extra])];
  }

  /* The Markdown of the section a search chunk points at, for showing a full answer without Claude. */
  function sectionBlock(c) {
    let md = enMd(c.g, c.tab);
    if (c.lang === "es") md = (esById[c.g.id] || {})[c.tab] || (trCache[trKey(c.g.id, c.tab)] || {}).md || md;
    const lines = md.split("\n");
    const used = {};
    let start = -1, level = 0;
    for (let i = 0; i < lines.length; i++) {
      const h = /^(#{1,4})\s+(.*)$/.exec(lines[i]);
      if (!h) continue;
      let id = MD.slug(h[2]) || "s";
      if (used[id]) id += "-" + (++used[id]); else used[id] = 1;
      if (start >= 0 && h[1].length <= level) return lines.slice(start + 1, i).join("\n").trim();
      if (start < 0 && id === c.anchor) { start = i; level = h[1].length; }
    }
    return start >= 0 ? lines.slice(start + 1).join("\n").trim() : "";
  }
  function gameMentions(q) {
    const fq = " " + fold(q).replace(/[^a-z0-9]+/g, " ") + " ";
    return games.filter(g => [g.name, g.id.replace(/-/g, " "), ...(g.aka || []), (esById[g.id] || {}).name]
      .filter(Boolean).some(n => {
        const fn = fold(n).replace(/^(the|el|la)\s+/, "").replace(/[^a-z0-9]+/g, " ").trim();
        const short = fn.split(" ").filter(w => w.length > 3).slice(0, 2).join(" ");
        return (fn.length > 2 && fq.includes(" " + fn + " ")) || (short.length > 4 && fq.includes(" " + short));
      })).map(g => g.id);
  }
  function retrieve(q, n, focusIds) {
    if (!searchIndex) buildIndex();
    const named = gameMentions(q);
    const mentioned = new Set(named.length ? named : []);
    const soft = new Set(named.length ? [] : focusIds || []);   // games from earlier questions: a gentle nudge only
    // Words that only name the game don't help pick a section inside it.
    const nameWords = new Set([...mentioned].flatMap(id => fold(byId[id].name + " " + id.replace(/-/g, " ")).split(/[^a-z0-9]+/)));
    let ts = terms(q).filter(w => !nameWords.has(w));
    if (!ts.length) ts = terms(q);
    const scored = [];
    // Rare words count for more than common ones (simple IDF).
    const N = searchIndex.length;
    const idf = {};
    ts.forEach(t => { const df = searchIndex.reduce((n, c) => n + (c.hay.includes(t) ? 1 : 0), 0); idf[t] = Math.log((N + 1) / (df + 1)); });
    searchIndex.forEach(c => {
      let s = 0;
      ts.forEach(t => {
        if (c.ftitle.includes(t)) s += 2 * idf[t];
        const hits = c.hay.split(t).length - 1;
        s += Math.min(2, hits) * idf[t];
      });
      if (mentioned.size) s = mentioned.has(c.g.id) ? s + 6 : s * 0.35;
      else if (s > 0 && soft.has(c.g.id)) s += 2;
      if (c.lang !== "any" && c.lang !== lang && c.lang !== "en") s *= 0.6;
      if (s > 0) scored.push({ c, s });
    });
    scored.sort((a, b) => b.s - a.s);
    const seen = new Set(), out = [];
    for (const { c } of scored) {
      const k = c.g.id + c.tab + c.anchor + c.lang;
      if (seen.has(k)) continue;
      seen.add(k); out.push(c);
      if (out.length >= n) break;
    }
    return { chunks: out, mentioned: [...mentioned] };
  }

  function renderSearch(q) {
    const t = T();
    if (!searchIndex) buildIndex();
    const ts = fold(q).split(/\s+/).filter(Boolean);
    document.title = `${q} · Rulebook Shelf`;
    const scored = [];
    searchIndex.forEach(e => {
      if (e.lang !== "any" && e.lang !== lang && !(lang === "es" && e.lang === "en")) return;
      if (!ts.every(w => e.hay.includes(w))) return;
      let score = 0;
      ts.forEach(w => {
        if (fold(e.g.name).includes(w)) score += 5;
        if (e.ftitle.includes(w)) score += 3;
        score += Math.min(3, e.hay.split(w).length - 1);
      });
      if (e.lang === lang) score += 1;
      scored.push({ e, score });
    });
    scored.sort((a, b) => b.score - a.score);
    const re = new RegExp("(" + q.trim().split(/\s+/).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi");
    const snip = text => {
      const pos = Math.max(0, fold(text).indexOf(ts[0]) - 70);
      const s = (pos > 0 ? "…" : "") + text.slice(pos, pos + 220) + (text.length > pos + 220 ? "…" : "");
      return esc(s).replace(re, "<mark>$1</mark>");
    };
    app().innerHTML = `
      <div class="crumbs"><a href="#">← ${esc(t.allGames)}</a></div>
      <h1 class="page-title">${esc(t.results(scored.length, q))}</h1>
      <div class="results">${scored.slice(0, 80).map(({ e }) => `
        <a class="result" href="${link(e.g.id, e.tab, e.anchor)}">
          <div class="where">${esc(L(e.g).name)} › ${esc(t.tabs[e.tab] || e.tab)}</div>
          <strong>${esc(e.title)}</strong>
          <div class="snip">${snip(e.text)}</div>
        </a>`).join("") || `<p class="empty">${esc(t.noResults)}</p>`}
      </div>`;
  }

  /* ================= CHAT ================= */
  /* One conversation per place: the home chat and one per game ("g:<id>"). turns: {role, text, cites:[{label,href}], note} */
  const chats = {};
  let chat = null;
  function useChat(key) { chat = chats[key] || (chats[key] = { turns: [], busy: false, ctl: null, game: key.startsWith("g:") ? key.slice(2) : null }); return chat; }
  useChat("home");

  function mountChat(key) {
    const t = T();
    useChat(key || "home");
    const gq = chat.game && F.gameQuestions(byId[chat.game]);
    const thread = $("#thread");
    thread.innerHTML = "";
    chat.turns.forEach(turn => thread.appendChild(bubble(turn)));
    $("#suggest").innerHTML = chat.turns.length ? "" : (gq || t.suggestions).map(s => `<button type="button">${esc(s)}</button>`).join("");
    $("#suggest").querySelectorAll("button").forEach(b => b.addEventListener("click", () => ask(b.textContent)));
    const ta = $("#ask");
    ta.addEventListener("input", () => { ta.style.height = "auto"; ta.style.height = Math.min(140, ta.scrollHeight) + "px"; });
    ta.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#ask-form").requestSubmit(); } });
    $("#ask-form").addEventListener("submit", e => {
      e.preventDefault();
      if (chat.busy) { chat.ctl && chat.ctl.abort(); return; }
      const q = ta.value.trim();
      if (q) { ta.value = ""; ta.style.height = "auto"; ask(q); }
    });
    paintSend();
    thread.scrollTop = thread.scrollHeight;
  }
  function paintSend() {
    const b = $("#send"); if (!b) return;
    const t = T();
    b.classList.toggle("stop", chat.busy);
    b.innerHTML = chat.busy
      ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg><span>${esc(t.stop)}</span>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg><span>${esc(t.send)}</span>`;
  }
  function bubble(turn) {
    const div = document.createElement("div");
    div.className = "msg " + (turn.role === "user" ? "user" : "bot");
    fillBubble(div, turn);
    return div;
  }
  function fillBubble(div, turn) {
    if (turn.role === "user") { div.textContent = turn.text; return; }
    if (!turn.text && turn.pending) {
      div.innerHTML = `<span class="thinking">${esc(T().thinking)} <i></i><i></i><i></i></span>`;
      return;
    }
    let html = MD.render(turn.text || "").html;
    if (turn.cites && turn.cites.length) {
      html += `<div class="cites"><span class="note-line">${esc(T().sourcesLabel)}:</span>${turn.cites.map(c => `<a href="${esc(c.href)}">${esc(c.label)}</a>`).join("")}</div>`;
    }
    if (turn.note) html += `<div class="note-line">${esc(turn.note)}</div>`;
    div.innerHTML = html;
  }

  const citeOf = c => ({ label: `${L(c.g).name} › ${c.title || T().tabs[c.tab]}`, href: link(c.g.id, c.tab, c.anchor) });

  async function ask(q) {
    const c = chat;
    c.open = true;
    const t = T();
    const thread = $("#thread");
    $("#suggest").innerHTML = "";
    const userTurn = { role: "user", text: q };
    c.turns.push(userTurn);
    thread.appendChild(bubble(userTurn));
    const botTurn = { role: "bot", text: "", pending: true, cites: [] };
    c.turns.push(botTurn);
    const div = bubble(botTurn);
    thread.appendChild(div);
    thread.scrollTop = thread.scrollHeight;
    c.busy = true; paintSend();

    // Keep game context across follow-ups: games named in earlier questions.
    const earlier = c.turns.filter(x => x.role === "user").slice(-3).map(x => x.text).join(" ");
    const focus = gameMentions(q).length ? [] : gameMentions(earlier);
    const qx = c.game && !gameMentions(q).length ? q + " " + byId[c.game].name : q;
    const { chunks } = retrieve(qx, 8, c.game ? [c.game] : focus);

    await claudeReady;
    if (!sampleFn) { return finishFallback(div, botTurn, chunks, null, c); }

    // Build a numbered excerpt list; tools can add more refs.
    const refs = [];
    const addRef = c => { const i = refs.indexOf(c); if (i >= 0) return "R" + (i + 1); refs.push(c); return "R" + refs.length; };
    const excerpt = c => `[${addRef(c)}] ${c.g.name} › ${T().tabs[c.tab] || c.tab}${c.title ? " › " + c.title : ""}\n${c.text.slice(0, 1800)}`;
    const excerpts = chunks.map(excerpt).join("\n\n");
    const answerLang = lang === "es" ? "Spanish (neutral Latin-American)" : "English";
    const instructions =
      "You are the rules assistant inside a personal board-game rules wiki (\"Rulebook Shelf\").\n" +
      "Answer the player's question using ONLY the rules excerpts provided here or returned by the tools. Do not use outside knowledge of the games. " +
      "If the excerpts don't settle it, say so plainly and suggest checking the official rulebook (listed on the game's Sources tab).\n" +
      `Write the answer in ${answerLang}. Be brief and concrete: a direct answer first, then short bullets if needed. Markdown is allowed (bold, lists, small tables). No headings.\n` +
      "Finish with one final line exactly like: REFS: R1, R4  (the excerpt ids you relied on). Never mention excerpt ids anywhere else.\n" +
      (toolsOK ? "If the excerpts look unrelated, call search_rules (English keywords work best: the rules are written in English) or read_section before answering.\n" : "") +
      (c.game ? "The player is on the page for " + byId[c.game].name + ": questions are about that game unless they name another.\n" : "") +
      "Games on the shelf: " + games.map(g => `${g.name} (id: ${g.id})`).join("; ") + ".\n\n" +
      "RULES EXCERPTS:\n" + (excerpts || "(none matched)");

    const history = [];
    const prior = c.turns.slice(0, -2).slice(-6);
    prior.forEach(x => { if (x.text) history.push({ role: x.role === "user" ? "user" : "assistant", content: x.text.slice(0, 2000) }); });
    const input = [{ role: "user", content: instructions }, ...history, { role: "user", content: q }];

    const tools = toolsOK ? [
      {
        name: "search_rules",
        description: "Keyword search over every rules page on the shelf. Returns up to 5 matching sections, each with an id like R7 to cite, the game, the section title and its text.",
        inputSchema: { type: "object", properties: { query: { type: "string", description: "Keywords; include the game name if known." } }, required: ["query"] },
        execute: input => retrieve(String(input.query || ""), 5).chunks.map(c => ({ id: addRef(c), game: c.g.name, section: c.title, tab: c.tab, text: c.text.slice(0, 1500) })),
      },
      {
        name: "read_section",
        description: "Read a whole tab of one game: tab is one of guide, rules, faq, expansions. Returns the Markdown (truncated to 12000 characters) and an id to cite.",
        inputSchema: { type: "object", properties: { game_id: { type: "string" }, tab: { type: "string", enum: ["guide", "rules", "faq", "expansions"] } }, required: ["game_id", "tab"] },
        execute: input => {
          const g = byId[String(input.game_id)];
          const tab = String(input.tab);
          if (!g || !g.sections[tab]) throw new Error("Unknown game id or tab.");
          const c = { g, tab, anchor: "", title: T().tabs[tab], text: enMd(g, tab) };
          return { id: addRef(c), game: g.name, markdown: enMd(g, tab).slice(0, 12000) };
        },
      },
    ] : undefined;

    c.ctl = new AbortController();
    const clean = s => s.replace(/\n?\s*REFS:[^\n]*\s*$/i, "").replace(/\s*\[R\d+(?:,\s*R\d+)*\]/g, "").trim();
    try {
      const opts = {
        cache: false, signal: c.ctl.signal,
        onText: ({ text }) => { botTurn.pending = false; botTurn.text = clean(text); fillBubble(div, botTurn); thread.scrollTop = thread.scrollHeight; },
      };
      if (tools) opts.tools = tools;
      const { text, truncated } = await sampleFn(input, opts);
      const m = /REFS:\s*([^\n]*)\s*$/i.exec(text);
      const ids = m ? (m[1].match(/R\d+/g) || []).map(r => +r.slice(1) - 1) : [];
      const used = ids.map(i => refs[i]).filter(Boolean);
      botTurn.cites = dedupeCites((used.length ? used : refs.slice(0, 3)).map(citeOf));
      botTurn.text = clean(text); botTurn.pending = false;
      if (truncated) botTurn.note = t.cutShort;
      fillBubble(div, botTurn);
    } catch (e) {
      const code = e && e.code;
      if (code === "not_granted" || code === "sampling_disabled" || code === "capability_disabled" || code === "not_declared") {
        sampleFn = null;
        return finishFallback(div, botTurn, chunks, t.errDenied, c);
      }
      botTurn.pending = false;
      botTurn.text = clean((e && e.text) || "");
      if (code !== "cancelled") botTurn.note = code === "rate_limited" ? t.errRate : t.errGeneric;
      if (code === "refused") botTurn.text = "";
      if (!botTurn.text && code === "cancelled") botTurn.text = "…";
      fillBubble(div, botTurn);
    } finally {
      c.busy = false; c.ctl = null; paintSend();
      thread.scrollTop = thread.scrollHeight;
    }
  }
  function dedupeCites(list) {
    const seen = new Set();
    return list.filter(c => !seen.has(c.href) && seen.add(c.href)).slice(0, 5);
  }
  function finishFallback(div, botTurn, chunks, lead, c) {
    c = c || chat;
    const t = T();
    // Prefer sections in the reader's language when they score about as well.
    chunks = chunks.filter(c => c.lang !== "any" && c.anchor);
    botTurn.pending = false;
    if (!chunks.length) botTurn.text = t.noMatch;
    else {
      const best = chunks.slice(0, 3).find(c => c.lang === lang) || chunks[0];
      let block = sectionBlock(best) || best.text;
      if (block.length > 1600) block = block.slice(0, 1600).replace(/\n[^\n]*$/, "") + "\n\n…";
      botTurn.text = (lead ? lead + "\n\n" : "") + `**${L(best.g).name} › ${best.title}**\n\n` + block;
      botTurn.cites = dedupeCites([best, ...chunks.filter(c => c !== best)].slice(0, 4).map(citeOf));
      botTurn.note = t.offlineNote;
    }
    fillBubble(div, botTurn);
    c.busy = false; paintSend();
  }

  /* ================= ROUTER ================= */
  let searchQ = "";
  function parseHash() {
    const h = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (!h) return { view: "home" };
    if (h === "glossary" || h === "tools") return { view: h };
    if (h === "plays" || h.startsWith("plays--")) return { view: "plays", id: h.split("--")[1] };
    const [id, tab, anchor] = h.split("--");
    return byId[id] ? { view: "game", id, tab: tab || "guide", anchor } : { view: "home" };
  }
  function currentRoute() { const r = parseHash(); return r.view === "game" ? r.id + "|" + r.tab : "home"; }
  function route(keepScroll) {
    if (searchQ) return renderSearch(searchQ);
    const r = parseHash();
    if (r.view === "game") renderGame(r.id, r.tab, r.anchor);
    else if (r.view === "glossary") F.renderGlossary(app());
    else if (r.view === "tools") F.renderToolsPage(app());
    else if (r.view === "plays") F.renderPlays(app(), r.id);
    else { renderHome(); if (!keepScroll) window.scrollTo(0, 0); }
  }

  /* Installable, offline-ready app: register the service worker, then ask it to keep every game file and photo. */
  function setupOffline() {
    let deferred = null;
    const inst = $("#install");
    window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; inst && inst.classList.add("on"); });
    if (inst) inst.addEventListener("click", async () => { if (!deferred) return; deferred.prompt(); try { await deferred.userChoice; } catch (e) {} deferred = null; inst.classList.remove("on"); });
    window.addEventListener("appinstalled", () => inst && inst.classList.remove("on"));
    if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return;
    navigator.serviceWorker.register("sw.js").then(reg => navigator.serviceWorker.ready).then(reg => {
      const urls = (window.BGWiki.files || []).map(f => "games/" + f);
      Object.values(window.IMAGES || {}).forEach(list => (list || []).forEach(i => i && i.file && urls.push(i.file)));
      if (reg.active) reg.active.postMessage({ type: "precache", urls });
    }).catch(() => {});
  }

  function start() {
    F = window.BGFeatures({
      lang: () => lang, esc, fold, store, byId, games, L, T, link, imgsOf, introOf, sectionMd, glanceHtml, pills, posStyle,
      decorate: (html, tab) => decorateBullets(decorateHeadings(html, tab), tab),
    });
    paintChrome();
    paintSize = F.bindTextSize();
    // The header is taller on phones (two rows); sticky tabs sit right under it.
    const bar = document.querySelector(".topbar");
    const setBarH = () => document.documentElement.style.setProperty("--topbar-h", bar.offsetHeight + "px");
    setBarH();
    window.addEventListener("resize", setBarH);
    if (window.ResizeObserver) new ResizeObserver(setBarH).observe(bar);
    window.addEventListener("hashchange", () => { searchQ = ""; $("#search").value = ""; route(); });
    const input = $("#search");
    let timer;
    input.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const q = input.value.trim();
        searchQ = q.length >= 2 ? q : "";
        route();
      }, 220);
    });
    document.addEventListener("keydown", e => {
      const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
      if (e.key === "/" && !typing) { e.preventDefault(); input.focus(); input.select(); }
      if (e.key === "Escape" && document.activeElement === input) { input.value = ""; searchQ = ""; input.blur(); route(); }
    });
    route();
    setupOffline();
    // Re-paint once the Claude runtime answers (translation buttons appear only when available).
    claudeReady.then(() => { if (parseHash().view === "game" && lang === "es" && !searchQ) route(true); });
  }
})();
