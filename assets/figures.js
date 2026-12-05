/* Original illustrations for the player guides: a small icon set and diagram builders.
   Everything is drawn here (no publisher artwork) and coloured through the theme tokens. */
(function () {
  /* ---------- Icons (24×24, stroke = currentColor) ---------- */
  const I = {
    dice: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
    cards: '<rect x="4" y="5" width="11" height="15" rx="2" transform="rotate(-8 9.5 12.5)"/><rect x="9" y="4" width="11" height="15" rx="2"/>',
    draw: '<rect x="6" y="3" width="12" height="16" rx="2"/><path d="M12 8v6M9 11l3 3 3-3"/><path d="M4 21h16"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M9.5 9.5h4a1.8 1.8 0 0 1 0 3.5h-3a1.8 1.8 0 0 0 0 3.5h4"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    skull: '<path d="M5 11a7 7 0 1 1 14 0v3l-2 1v4H7v-4l-2-1z"/><circle cx="9.3" cy="11.5" r="1.6" fill="currentColor"/><circle cx="14.7" cy="11.5" r="1.6" fill="currentColor"/><path d="M11 19v-2M13 19v-2"/>',
    bomb: '<circle cx="10.5" cy="13.5" r="6.5"/><path d="m15 9 2.5-2.5M17.5 6.5 19 5"/><path d="M20 3.5 21 3M20.5 6h1"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    hourglass: '<path d="M6 3h12M6 21h12M7.5 3c0 5 9 6 9 9s-9 4-9 9M16.5 3c0 5-9 6-9 9s9 4 9 9"/>',
    arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    sword: '<path d="M14.5 3.5H20v5.5L10 19l-5.5-5.5z"/><path d="m6.5 15.5-3 3M8 20l-4-4"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.5 3.2 7.6 7.5 9 4.3-1.4 7.5-4.5 7.5-9V6z"/>',
    crown: '<path d="m3.5 8 4.5 4 4-6 4 6 4.5-4-2 11h-13z"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4.5a3 3 0 0 0 3 4M17 6h2.5a3 3 0 0 1-3 4M12 14v3M8.5 20h7l-1-3h-5z"/>',
    map: '<path d="m3.5 6 5.5-2 6 2 5.5-2v14l-5.5 2-6-2-5.5 2z"/><path d="M9 4v14M15 6v14"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    flame: '<path d="M12 21c-4 0-6.5-2.6-6.5-6 0-4 3.5-6 3.5-10 2.5 1.2 4 3.5 4 5.5 1-1 1.6-2.2 1.6-3.5 2.4 1.8 3.9 4.8 3.9 8 0 3.4-2.5 6-6.5 6z"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c0-3.4 2.7-6 6-6s6 2.6 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 13.8c3 0 5.5 2.3 5.5 5.2"/>',
    chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
    swap: '<path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/>',
    cube: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
    gem: '<path d="M6.5 4h11l3.5 5-9 11-9-11z"/><path d="M3 9h18M9.5 4 8 9l4 11 4-11-1.5-5"/>',
    flag: '<path d="M5 21V4M5 4h12l-2.5 4L17 12H5"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/>',
    hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4a1.5 1.5 0 0 1 3 0v7M14 10.5V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.7 7-6.5 7-2.6 0-4-1.3-5.7-3.5L3 14.5a1.6 1.6 0 0 1 2.5-2L8 15"/>',
    cat: '<path d="M5 20V8l3-4 2.5 3.5h3L16 4l3 4v12z"/><circle cx="9.5" cy="12.5" r="1" fill="currentColor"/><circle cx="14.5" cy="12.5" r="1" fill="currentColor"/><path d="M11 16h2"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    car: '<path d="M3.5 15.5v-3l2-5h13l2 5v3z"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>',
    hammer: '<path d="m13 6 5 5M9.5 9.5 4 15l3 3 5.5-5.5M11 4l7 7-2 2-7-7z"/>',
    mountain: '<path d="M2.5 20 9 8l4 7 2.5-4 6 9z"/>',
    shop: '<path d="M4 9.5 5.5 4h13L20 9.5M4 9.5h16v10.5H4zM9.5 20v-5.5h5V20"/>',
    rocket: '<path d="M12 2.5c3.5 2.5 5 6 5 10.5l-2.5 3h-5L7 13c0-4.5 1.5-8 5-10.5z"/><circle cx="12" cy="9.5" r="1.8"/><path d="M9.5 16.5 8 21l4-2 4 2-1.5-4.5"/>',
    pick: '<path d="M4 9c4-4.5 11-5.5 16-2.5L12 14z"/><path d="m11 13-7 7"/>',
    egg: '<path d="M12 3c3.7 0 6.5 6 6.5 10.5a6.5 6.5 0 0 1-13 0C5.5 9 8.3 3 12 3z"/>',
    ring: '<circle cx="12" cy="13" r="7"/><path d="M9 5.5 12 3l3 2.5"/>',
    paw: '<circle cx="7" cy="9" r="1.8"/><circle cx="11" cy="6" r="1.8"/><circle cx="15.5" cy="7" r="1.8"/><circle cx="18" cy="11" r="1.8"/><path d="M8 17c0-3 2.2-5.5 4.8-5.5s4.2 2 4.2 4.5-1.7 3.5-4.5 3.5S8 20 8 17z"/>',
  };
  const icon = (name, cls) => `<svg class="ic ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name] || I.star}</svg>`;

  /* ---------- SVG helpers ---------- */
  const e = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const svg = (h, label, body) => `<svg viewBox="0 0 640 ${h}" role="img" aria-label="${e(label)}"><defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" class="f-ink"/></marker></defs>${body}</svg>`;
  const R = (x, y, w, h, cls, rx) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx == null ? 8 : rx}" class="${cls || "f-tile"}"/>`;
  const T = (x, y, s, cls, anchor) => `<text x="${x}" y="${y}" class="${cls || "f-t"}" text-anchor="${anchor || "middle"}">${e(s)}</text>`;
  const A = (x1, y1, x2, y2, dash) => `<path d="M${x1} ${y1} L${x2} ${y2}" class="f-line" marker-end="url(#ah)"${dash ? ' stroke-dasharray="5 5"' : ""}/>`;
  const C = (x1, y1, cx, cy, x2, y2, dash) => `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" class="f-line" marker-end="url(#ah)"${dash ? ' stroke-dasharray="5 5"' : ""}/>`;
  const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  const die = (x, y, n, s, cls) => {
    s = s || 34;
    const c = s / 2, d = s * 0.27;
    return `<g transform="translate(${x} ${y})">${R(0, 0, s, s, cls || "f-die", 7)}${(PIPS[n] || []).map(([a, b]) => `<circle cx="${c + a * d}" cy="${c + b * d}" r="${s * 0.085}" class="f-pip"/>`).join("")}</g>`;
  };
  const pill = (x, y, w, cls, s) => `${R(x, y, w, 30, cls, 15)}${T(x + w / 2, y + 20, s, "f-t f-sm f-on")}`;

  /* ---------- Diagrams ---------- */
  const F = {};

  F["bomb-busters-cut"] = L => {
    const yours = [1, 3, 5, 5, 8], x0 = 24, x1 = 340;
    const ty = 74;
    let b = T(x0, ty - 10, L("Your stand", "Tu atril"), "f-t f-sm", "start");
    yours.forEach((n, i) => { b += R(x0 + i * 52, ty, 44, 62) + T(x0 + i * 52 + 22, ty + 40, n, "f-t f-big"); });
    b += T(x1, ty - 10, L("Teammate's stand", "Atril del compañero"), "f-t f-sm", "start");
    for (let i = 0; i < 5; i++) b += R(x1 + i * 52, ty, 44, 62, "f-back");
    b += `<circle cx="${x1 + 52 + 22}" cy="${ty + 84}" r="15" class="f-sun"/>` + T(x1 + 52 + 22, ty + 89, "3", "f-t f-on-sun");
    b += T(x1 + 52 + 22, ty + 116, L("info token", "ficha de info"), "f-t f-xs");
    b += R(220, 4, 170, 30, "f-bubble", 15) + T(305, 24, L("“Is this a 5?”", "“¿Es un 5?”"), "f-t f-sm");
    b += A(x0 + 2 * 52 + 22, ty - 24, 214, 22);
    b += A(394, 22, x1 + 3 * 52 + 22, ty - 4);
    b += pill(24, 212, 190, "f-teal", L("Right → both revealed", "Acierto → ambos se revelan"));
    b += pill(224, 212, 200, "f-sunfill", L("Wrong → dial +1, token", "Fallo → dial +1 y ficha"));
    b += pill(434, 212, 182, "f-coral", L("Red wire → BOOM", "Cable rojo → ¡BOOM!"));
    return { svg: svg(252, "Dual cut", b), cap: L("Dual Cut: point at one of a teammate's wires and name a value you also hold.", "Corte doble: apunta a un cable de un compañero y nombra un valor que tú también tienes.") };
  };

  F["formula31-dice"] = L => {
    let b = "";
    const rows = [
      { d: [3], txt: L("1 die → move 3", "1 dado → avanza 3"), cls: "f-t" },
      { d: [2, 4], txt: "(2 + 4) × 2 = 12", cls: "f-t" },
      { d: [2, 1, 4], txt: "(2 + 1 + 4) × 3 = 21", cls: "f-t" },
      { d: [2, 6], txt: L("8 > 7 → off the board!", "8 > 7 → ¡fuera del tablero!"), cls: "f-t f-bad" },
    ];
    rows.forEach((r, i) => {
      const y = 18 + i * 52;
      r.d.forEach((n, j) => { b += die(20 + j * 42, y, n, 34, i === 3 && j === 1 ? "f-die-bad" : "f-die"); });
      b += T(160, y + 23, r.txt, r.cls, "start");
    });
    // stack
    const sx = 430;
    b += R(sx - 10, 196, 190, 18, "f-track", 4);
    [["f-teal", 150], ["f-acc", 120], ["f-coral", 90]].forEach(([c, y], i) => { b += R(sx + 30, y + 16, 100, 26, c, 10) + `<circle cx="${sx + 50}" cy="${y + 44}" r="6" class="f-ink"/><circle cx="${sx + 110}" cy="${y + 44}" r="6" class="f-ink"/>`; });
    b += T(sx + 80, 72, L("Top car decides", "El de arriba decide"), "f-t f-sm");
    b += T(sx + 80, 90, L("how many dice the car below rolls", "cuántos dados tira el de abajo"), "f-t f-xs");
    b += A(sx + 140, 150, sx + 196, 150);
    b += T(sx + 80, 236, L("A moving car carries everything above it", "Un auto acarrea a todos los de encima"), "f-t f-xs");
    return { svg: svg(250, "Dice and stacking", b), cap: L("Stop whenever you like — but go over 7 with the 2nd or 3rd die and you're out.", "Para cuando quieras — pero si con el 2.º o 3.er dado pasas de 7, quedas fuera.") };
  };

  F["cantstop-pairs"] = L => {
    let b = T(20, 26, L("You roll:", "Tiras:"), "f-t f-sm", "start");
    [1, 2, 3, 4].forEach((n, i) => { b += die(20 + i * 44, 38, n, 36); });
    const opts = [
      ["1+2 = 3", "3+4 = 7", ""],
      ["1+3 = 4", "2+4 = 6", ""],
      ["1+4 = 5", "2+3 = 5", L("5 moves twice", "el 5 sube 2")],
    ];
    opts.forEach((o, i) => {
      const x = 220 + i * 140;
      b += R(x, 20, 126, 110, "f-tile", 14);
      b += T(x + 63, 46, L("Option ", "Opción ") + "ABC"[i], "f-t f-xs");
      b += T(x + 63, 74, o[0], "f-t") + T(x + 63, 100, o[1], "f-t");
      if (o[2]) b += T(x + 63, 122, o[2], "f-t f-xs f-acc-t");
    });
    b += A(200, 56, 216, 56);
    b += pill(20, 150, 296, "f-teal", L("Stop → swap horses for your discs", "Parar → cambias caballos por discos"));
    b += pill(326, 150, 294, "f-coral", L("No legal pair → lose this turn's progress", "Sin pareja válida → pierdes el turno"));
    return { svg: svg(196, "Pairing four dice", b), cap: L("Pair the four dice any way you like; each pair's sum is a track. Max 3 horses per turn.", "Junta los cuatro dados como quieras; cada suma es una pista. Máximo 3 caballos por turno.") };
  };

  F["ranking-top"] = L => {
    let b = T(20, 26, L("Your Ranking Top", "Tu Ranking Top"), "f-t f-sm", "start");
    const cls = ["f-coral", "f-acc", "f-teal"];
    [5, 4, 3, 2, 1].forEach((n, i) => {
      const x = 20 + i * 70;
      if (i < 3) b += R(x, 38, 58, 80, cls[i], 10) + T(x + 29, 86, n, "f-t f-big f-on");
      else b += R(x, 38, 58, 80, i === 3 ? "f-next" : "f-empty", 10) + T(x + 29, 86, n, "f-t f-big f-muted");
    });
    b += T(20 + 3 * 70 + 29, 138, L("next", "siguiente"), "f-t f-xs f-acc-t");
    const y = 170;
    b += T(20, y - 6, L("Top chain:", "Cadena de Top:"), "f-t f-sm", "start");
    b += R(20, y + 4, 54, 64, "f-tile") + T(47, y + 44, "2", "f-t f-big");
    b += A(80, y + 36, 128, y + 36) + T(104, y + 26, "¡Top!", "f-t f-xs f-bad-t");
    b += R(134, y + 4, 54, 64, "f-tile") + T(161, y + 44, "2", "f-t f-big");
    b += A(194, y + 36, 242, y + 36) + T(218, y + 26, "¡Top!", "f-t f-xs f-bad-t");
    b += R(248, y + 4, 54, 64, "f-acc") + T(275, y + 44, "TOP", "f-t f-sm f-on");
    b += A(308, y + 36, 356, y + 36);
    b += pill(362, y + 21, 258, "f-teal", L("Your 2 counts again", "Tu 2 vuelve a valer"));
    return { svg: svg(250, "Ranking and Top chain", b), cap: L("Build 5→1 with no skips. Every “¡Top!” cancels the card before it — so a Top on a Top revives the original.", "Arma 5→1 sin saltarte números. Cada “¡Top!” anula la carta anterior — un Top sobre un Top revive la original.") };
  };

  F["codenames-grid"] = L => {
    const pat = "RBNRA BRNBR NRBRN RNBRB BRNRB".replace(/ /g, "");
    const cls = { R: "f-coral", B: "f-acc", N: "f-beige", A: "f-black" };
    let b = T(20, 24, L("Key card (spymasters only)", "Carta clave (solo jefes)"), "f-t f-sm", "start");
    for (let i = 0; i < 25; i++) b += R(20 + (i % 5) * 34, 36 + Math.floor(i / 5) * 34, 28, 28, cls[pat[i]], 5);
    b += R(230, 70, 170, 52, "f-bubble", 26) + T(315, 102, L("“Ocean: 3”", "“Océano: 3”"), "f-t");
    b += T(315, 146, L("one word + one number", "una palabra + un número"), "f-t f-xs");
    const leg = [["f-coral", L("red team", "equipo rojo")], ["f-acc", L("blue team", "equipo azul")], ["f-beige", L("bystander: turn ends", "transeúnte: fin del turno")], ["f-black", L("assassin: you lose", "asesino: pierden")]];
    leg.forEach(([c, s], i) => { b += R(430, 30 + i * 36, 22, 22, c, 5) + T(462, 47 + i * 36, s, "f-t f-sm", "start"); });
    return { svg: svg(214, "Codenames key", b), cap: L("Guessers may take up to clue number + 1 guesses.", "Se puede adivinar hasta el número de la pista + 1.") };
  };

  F["pandemic-outbreak"] = L => {
    const cube = (x, y, c) => R(x, y, 14, 14, c || "f-coral", 3);
    let b = `<circle cx="320" cy="120" r="44" class="f-tile"/>`;
    b += cube(298, 100) + cube(314, 100) + cube(330, 100) + R(314, 82, 14, 14, "f-coral f-pulse", 3);
    b += T(320, 138, L("4th cube", "4.º cubo"), "f-t f-xs") + T(320, 186, L("OUTBREAK", "BROTE"), "f-t f-bad-t");
    const n = [[140, 50], [500, 50], [140, 190], [500, 190]];
    n.forEach(([x, y], i) => {
      b += `<circle cx="${x}" cy="${y}" r="30" class="f-tile"/>` + cube(x - 7, y - 7) + T(x, y + 48, "+1", "f-t f-sm");
      b += A(x < 320 ? 280 : 360, y < 120 ? 100 : 140, x < 320 ? x + 32 : x - 32, y + (y < 120 ? 8 : -8));
    });
    b += T(320, 236, L("Chains can continue, but each city outbreaks only once per chain.", "Puede encadenarse, pero cada ciudad brota solo una vez por cadena."), "f-t f-xs");
    return { svg: svg(250, "Outbreak", b), cap: L("A city that would get a 4th cube instead adds 1 cube to every connected city.", "Una ciudad que recibiría un 4.º cubo pone 1 cubo en cada ciudad conectada.") };
  };

  F["arte-moderno-values"] = L => {
    const rows = [
      ["R1", L("3rd", "3.º"), "+10", 10, 10],
      ["R2", L("1st", "1.º"), "+30", 40, 40],
      ["R3", L("not top 3", "fuera del top 3"), "—", 40, 0],
      ["R4", L("2nd", "2.º"), "+20", 60, 60],
    ];
    let b = T(20, 24, L("One artist across four rounds", "Un artista durante cuatro rondas"), "f-t f-sm", "start");
    b += T(300, 24, L("each painting sells for", "cada obra se vende a"), "f-t f-xs", "start");
    rows.forEach((r, i) => {
      const y = 40 + i * 44;
      b += T(20, y + 22, r[0], "f-t", "start") + T(64, y + 22, r[1], "f-t f-sm", "start") + T(200, y + 22, r[2], "f-t f-acc-t", "start");
      b += R(300, y + 4, Math.max(4, r[4] * 4.6), 26, r[4] ? "f-teal" : "f-empty", 6) + T(300 + Math.max(4, r[4] * 4.6) + 10, y + 23, "$" + r[4], "f-t", "start");
    });
    return { svg: svg(224, "Market value", b), cap: L("Value tokens stack up, but a painting only pays if its artist is in this round's top 3.", "Las fichas de valor se acumulan, pero una obra solo paga si su artista está en el top 3 de esta ronda.") };
  };

  F["sts-rows"] = L => {
    let b = "";
    [[30, L("Lane 1", "Fila 1")], [130, L("Lane 2", "Fila 2")]].forEach(([y, lane], i) => {
      b += R(20, y, 450, 80, "f-lane", 14) + T(34, y + 20, lane, "f-t f-xs", "start");
      b += R(34, y + 28, 70, 40, i ? "f-teal" : "f-acc", 10) + T(69, y + 53, L("You", "Tú") + (i ? " B" : " A"), "f-t f-sm f-on");
      b += R(300, y + 22, 64, 48, "f-coral", 10) + R(380, y + 22, 64, 48, "f-coral", 10);
    });
    b += R(492, 30, 128, 180, "f-boss", 18) + T(556, 110, L("BOSS", "JEFE"), "f-t f-on") + T(556, 132, L("in every lane", "en todas las filas"), "f-t f-xs f-on") + T(556, 150, L("acts last", "actúa al final"), "f-t f-xs f-on");
    b += C(108, 68, 220, 140, 296, 168, true) + T(200, 124, L("you may target anyone", "puedes atacar a cualquiera"), "f-t f-xs");
    b += A(296, 62, 110, 52);
    b += T(200, 228, L("Enemies only attack the player in their own lane.", "Los enemigos solo atacan al jugador de su fila."), "f-t f-xs");
    return { svg: svg(240, "Combat lanes", b), cap: L("One die roll per round sets every die-based enemy intent.", "Una sola tirada de dado por ronda fija todas las intenciones de dado.") };
  };

  F["leviathan-terrain"] = L => {
    const t = [
      ["f-tile", L("Normal", "Normal"), L("no effect", "sin efecto")],
      ["f-coral", L("Harmful", "Dañino"), L("−1 health", "−1 vida")],
      ["f-sunfill", L("Difficult", "Difícil"), L("−1 grip", "−1 agarre")],
      ["f-teal", L("Ledge", "Cornisa"), L("stop falls · rest", "frena caídas · descanso")],
      ["f-empty", L("Open", "Abierto"), L("you fall", "te caes")],
    ];
    let b = "";
    t.forEach(([c, a, s], i) => {
      const x = 20 + i * 122;
      b += R(x, 20, 106, 70, c, 12) + T(x + 53, 112, a, "f-t f-sm") + T(x + 53, 132, s, "f-t f-xs");
    });
    return { svg: svg(146, "Terrain", b), cap: L("Protection icons on the card you play for AP ignore harmful/difficult terrain for that activation.", "Los iconos de protección de tu carta de PA ignoran terreno dañino/difícil durante esa activación.") };
  };

  F["dmd-dice"] = L => {
    const faces = [
      ["star", "f-teal", L("Success", "Éxito"), L("1 wound / 1 hit", "1 herida / 1 éxito")],
      ["eye", "f-acc", L("Elder Sign", "Signo Arcano"), L("only for skills", "solo para habilidades")],
      ["skull", "f-coral", L("Tentacle", "Tentáculo"), L("−1 sanity, always", "−1 cordura, siempre")],
      ["", "f-tile", L("Blank", "Blanco"), L("nothing", "nada")],
    ];
    let b = "";
    faces.forEach(([ic, c, a, s], i) => {
      const x = 22 + i * 152;
      b += R(x + 32, 14, 70, 70, c, 14);
      if (ic) b += `<g transform="translate(${x + 49} 31) scale(1.5)" class="f-on-ic"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[ic]}</g></g>`;
      b += T(x + 67, 108, a, "f-t f-sm") + T(x + 67, 128, s, "f-t f-xs");
    });
    b += pill(22, 150, 290, "f-acc", L("Reroll a die: take 1 stress", "Repetir un dado: +1 estrés"));
    b += pill(328, 150, 290, "f-teal", L("Green bonus dice: no tentacles", "Dados verdes: sin tentáculos"));
    return { svg: svg(194, "Dice faces", b), cap: L("Losing sanity isn't all bad: each threshold levels up a skill.", "Perder cordura no es tan malo: cada umbral sube una habilidad.") };
  };

  F["hod-showdown"] = L => {
    let b = T(20, 24, L("Your 3 hole cards", "Tus 3 cartas ocultas"), "f-t f-sm", "start");
    ["A♠", "K♠", "7♦"].forEach((c, i) => { b += R(20 + i * 52, 36, 44, 62, i === 2 ? "f-empty" : "f-tile") + T(42 + i * 52, 74, c, "f-t"); });
    b += T(200, 24, L("Board (flop · turn · river)", "Mesa (flop · turn · river)"), "f-t f-sm", "start");
    ["Q♠", "J♠", "10♠", "4♣", "4♥"].forEach((c, i) => { b += R(200 + i * 52, 36, 44, 62, "f-tile") + T(222 + i * 52, 74, c, "f-t"); });
    b += pill(20, 118, 600, "f-teal", L("Best 5 using ONE or TWO of your hole cards → royal flush here", "Mejor mano de 5 con UNA o DOS de tus cartas → escalera real aquí"));
    b += pill(20, 160, 600, "f-coral", L("Boss uses the better of its own hand or its printed minimum hand", "El Jefe usa lo mejor entre su mano o su mano mínima impresa"));
    return { svg: svg(200, "Showdown", b), cap: L("Each player compares only against the Boss — several of you can win.", "Cada jugador compara solo contra el Jefe — pueden ganar varios.") };
  };

  F["exploding-turn"] = L => {
    let b = R(20, 40, 150, 60, "f-tile", 14) + T(95, 66, L("Play 0+ cards", "Juega 0+ cartas"), "f-t f-sm") + T(95, 86, L("any order", "en cualquier orden"), "f-t f-xs");
    b += A(176, 70, 214, 70);
    b += R(220, 40, 150, 60, "f-acc", 14) + T(295, 66, L("Draw 1", "Roba 1"), "f-t f-sm f-on") + T(295, 86, L("= end of turn", "= fin del turno"), "f-t f-xs f-on");
    b += C(376, 60, 420, 30, 452, 34) + C(376, 80, 420, 120, 452, 120);
    b += R(458, 14, 162, 50, "f-teal", 14) + T(539, 44, L("Defuse → hide it again", "Desactivar → escóndelo"), "f-t f-xs f-on");
    b += R(458, 100, 162, 50, "f-coral", 14) + T(539, 130, L("No Defuse → you're out", "Sin Desactivar → fuera"), "f-t f-xs f-on");
    b += T(420, 92, L("Kitten?", "¿Gatito?"), "f-t f-xs");
    return { svg: svg(164, "Turn", b), cap: L("Skip and Attack end your turn without drawing.", "Saltar y Atacar terminan tu turno sin robar.") };
  };

  window.FIGS = F;
  window.ICON = icon;
})();
