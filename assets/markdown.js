/* Tiny Markdown renderer — enough for rules pages. No dependencies, works offline.
   Supports: # headings, paragraphs, - / 1. lists (nested by 2 spaces), **bold**, *italic*,
   `code`, [links](url), > blockquotes (> [!TIP] / > [!WARN] for callouts), | tables |, --- rules. */
(function () {
  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function slug(s) {
    // ASCII-only ids (letters, digits, single hyphens) so they can live in the page's #hash
    return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/<[^>]+>/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60).replace(/-$/, "");
  }
  function inline(s) {
    s = esc(s);
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
    s = s.replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    s = s.replace(/\[([^\]]+)\]\((#[A-Za-z0-9-]*)\)/g, '<a href="$2">$1</a>');
    return s;
  }

  function render(md) {
    const lines = md.replace(/\r/g, "").split("\n");
    const out = [];
    const headings = [];
    const used = {};
    let i = 0;

    function para(buf) {
      if (buf.length) out.push("<p>" + inline(buf.join(" ")) + "</p>");
    }

    while (i < lines.length) {
      let line = lines[i];
      if (!line.trim()) { i++; continue; }

      const h = /^(#{1,4})\s+(.*)$/.exec(line);
      if (h) {
        const lvl = Math.min(4, h[1].length + 1); // "#" in content -> h2
        let id = slug(h[2]) || "s";
        if (used[id]) id += "-" + (++used[id]); else used[id] = 1;
        headings.push({ lvl, text: h[2].replace(/\*\*/g, ""), id });
        out.push(`<h${lvl} id="${id}">${inline(h[2])}</h${lvl}>`);
        i++; continue;
      }

      if (/^-{3,}\s*$/.test(line)) { out.push("<hr>"); i++; continue; }

      if (/^>\s?/.test(line)) {
        const buf = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) { buf.push(lines[i].replace(/^>\s?/, "")); i++; }
        let cls = "";
        const m = /^\[!(TIP|WARN|NOTE)\]\s*/i.exec(buf[0] || "");
        if (m) { cls = m[1].toLowerCase(); buf[0] = buf[0].slice(m[0].length); }
        out.push(`<blockquote class="${cls}">` + render(buf.join("\n")).html + "</blockquote>");
        continue;
      }

      if (/^\|/.test(line)) {
        const rows = [];
        while (i < lines.length && /^\|/.test(lines[i])) { rows.push(lines[i]); i++; }
        const cells = r => r.replace(/^\||\|\s*$/g, "").split("|").map(c => c.trim());
        let html = "<table>";
        const hasHead = rows[1] && /^\|?\s*:?-+/.test(rows[1]);
        rows.forEach((r, idx) => {
          if (hasHead && idx === 1) return;
          const tag = hasHead && idx === 0 ? "th" : "td";
          html += "<tr>" + cells(r).map(c => `<${tag}>${inline(c)}</${tag}>`).join("") + "</tr>";
        });
        out.push(html + "</table>");
        continue;
      }

      if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
        // collect list block
        const block = [];
        while (i < lines.length && (/^\s*([-*]|\d+\.)\s+/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && block.length))) {
          block.push(lines[i]); i++;
        }
        out.push(renderList(block, 0));
        continue;
      }

      const buf = [];
      while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|>|\||\s*([-*]|\d+\.)\s+|-{3,}\s*$)/.test(lines[i])) {
        buf.push(lines[i].trim()); i++;
      }
      para(buf);
    }
    return { html: out.join("\n"), headings };
  }

  function indentOf(l) { return l.match(/^\s*/)[0].length; }

  function renderList(block, base) {
    const ordered = /^\s*\d+\./.test(block[0]);
    let html = ordered ? "<ol>" : "<ul>";
    let j = 0;
    while (j < block.length) {
      const l = block[j];
      const ind = indentOf(l);
      const m = /^\s*([-*]|\d+\.)\s+(.*)$/.exec(l);
      let text = m ? m[2] : l.trim();
      j++;
      const child = [];
      while (j < block.length && indentOf(block[j]) > ind) {
        if (/^\s*([-*]|\d+\.)\s+/.test(block[j])) child.push(block[j]);
        else if (child.length) child[child.length - 1] += " " + block[j].trim();
        else text += " " + block[j].trim();
        j++;
      }
      html += "<li>" + inline(text) + (child.length ? renderList(child, ind + 2) : "") + "</li>";
    }
    return html + (ordered ? "</ol>" : "</ul>");
  }

  window.MD = { render, slug, esc };
})();
