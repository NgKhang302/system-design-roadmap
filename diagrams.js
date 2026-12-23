// Clean inline SVG diagram builders for every lesson (crisp dark-mode boxes & arrows, XML-safe & auto-fit)
window.renderDiagramSVG = function renderDiagramSVG(spec) {
  if (!spec) return "";
  const w = spec.w || 780;
  const h = spec.h || 210;

  function escXml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fitFontSize(text, boxW, baseSize, minSize) {
    const str = String(text || "");
    const avail = Math.max(40, boxW - 16);
    const estWidth = str.length * (baseSize * 0.56);
    if (estWidth <= avail) return baseSize;
    return Math.max(minSize, Math.floor((avail / estWidth) * baseSize * 10) / 10);
  }

  function renderFittedText(text, cx, y, boxW, baseSize, fill, weight, family) {
    const str = String(text || "");
    if (!str) return "";
    const fs = fitFontSize(str, boxW, baseSize, 9.2);
    const avail = Math.max(40, boxW - 16);
    const estAtMin = str.length * (fs * 0.56);
    // If still slightly wider than box at min font size, wrap onto 2 lines cleanly
    if (estAtMin > avail && str.includes(" ")) {
      const mid = Math.floor(str.length / 2);
      let splitAt = str.lastIndexOf(" ", mid + 6);
      if (splitAt < 4) splitAt = str.indexOf(" ", mid - 6);
      if (splitAt > 3 && splitAt < str.length - 3) {
        const l1 = str.slice(0, splitAt).trim();
        const l2 = str.slice(splitAt + 1).trim();
        const fs2 = Math.min(
          fitFontSize(l1, boxW, Math.min(baseSize, 11.5), 9),
          fitFontSize(l2, boxW, Math.min(baseSize, 11.5), 9)
        );
        return `<text x="${cx}" y="${y - 5}" text-anchor="middle" fill="${fill}" font-size="${fs2}" font-weight="${weight}" font-family="${family}">${escXml(l1)}<tspan x="${cx}" dy="${fs2 + 3}">${escXml(l2)}</tspan></text>`;
      }
    }
    return `<text x="${cx}" y="${y}" text-anchor="middle" fill="${fill}" font-size="${fs}" font-weight="${weight}" font-family="${family}">${escXml(str)}</text>`;
  }

  const defs = `
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
      </marker>
      <marker id="arr-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/>
      </marker>
      <marker id="arr-green" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#22c55e"/>
      </marker>
      <marker id="arr-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b"/>
      </marker>
      <marker id="arr-purple" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#c084fc"/>
      </marker>
    </defs>`;

  const palette = {
    blue:   { fill: "#132942", stroke: "#38bdf8", text: "#e0f2fe" },
    green:  { fill: "#113224", stroke: "#22c55e", text: "#dcfce7" },
    amber:  { fill: "#362510", stroke: "#f59e0b", text: "#fef3c7" },
    purple: { fill: "#2a173f", stroke: "#c084fc", text: "#f3e8ff" },
    cyan:   { fill: "#103239", stroke: "#22d3ee", text: "#cffafe" },
    rose:   { fill: "#3a1620", stroke: "#fb7185", text: "#ffe4e6" },
    slate:  { fill: "#1b2434", stroke: "#64748b", text: "#e2e8f0" }
  };

  // Horizontal chain shorthand: spec.chain = [{title, sub, color}, ...]
  if (spec.chain) {
    const n = spec.chain.length;
    const gap = n >= 5 ? 28 : 54;
    const pad = 14;
    const bw = Math.floor((w - pad * 2 - gap * (n - 1)) / n);
    const bh = 98;
    const y = Math.floor((h - bh) / 2);
    let body = "";
    spec.chain.forEach((b, i) => {
      const x = pad + i * (bw + gap);
      const cx = x + bw / 2;
      const c = palette[b.color || "blue"];
      body += `
        <rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.8"/>
        ${renderFittedText(b.title, cx, y + 34, bw, 12.5, c.text, "700", "sans-serif")}
        ${b.sub ? renderFittedText(b.sub, cx, y + 60, bw, 10.8, "#94a3b8", "400", "sans-serif") : ""}
        ${b.sub2 ? renderFittedText(b.sub2, cx, y + 80, bw, 10, "#cbd5e1", "500", "monospace") : ""}
      `;
      if (i < n - 1) {
        const ax1 = x + bw + 3;
        const ax2 = x + bw + gap - 3;
        const ay = y + bh / 2;
        const lbl = (spec.arrows && spec.arrows[i]) || "";
        body += `<line x1="${ax1}" y1="${ay}" x2="${ax2}" y2="${ay}" stroke="#38bdf8" stroke-width="2" marker-end="url(#arr-blue)"/>`;
        if (lbl) {
          body += renderFittedText(lbl, (ax1 + ax2) / 2, ay - 10, gap + 24, 10.2, "#cbd5e1", "600", "sans-serif");
        }
      }
    });
    if (spec.caption) {
      body += renderFittedText(spec.caption, w / 2, h - 12, w - 20, 11.5, "#94a3b8", "400", "sans-serif");
    }
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">${defs}${body}</svg>`;
  }

  // Parallel comparison columns (NO misleading sequential arrows!): spec.columns = [{badge, title, sub, sub2, color}, ...]
  if (spec.columns) {
    const n = spec.columns.length;
    const gap = n >= 5 ? 10 : 16;
    const pad = 12;
    const bw = Math.floor((w - pad * 2 - gap * (n - 1)) / n);
    const bh = 136;
    const y = 24;
    let body = "";
    spec.columns.forEach((b, i) => {
      const x = pad + i * (bw + gap);
      const cx = x + bw / 2;
      const c = palette[b.color || "blue"];
      body += `
        <rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="11" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.8"/>
        ${b.badge ? renderFittedText(b.badge, cx, y + 22, bw - 8, 9.8, c.stroke, "800", "monospace") : ""}
        ${renderFittedText(b.title, cx, y + (b.badge ? 48 : 38), bw - 6, 12.6, c.text, "700", "sans-serif")}
        ${b.sub ? renderFittedText(b.sub, cx, y + 82, bw - 8, 10.6, "#cbd5e1", "400", "sans-serif") : ""}
        ${b.sub2 ? renderFittedText(b.sub2, cx, y + 114, bw - 8, 9.8, "#94a3b8", "600", "monospace") : ""}
      `;
    });
    if (spec.caption) {
      body += renderFittedText(spec.caption, w / 2, h - 12, w - 20, 11.5, "#94a3b8", "500", "sans-serif");
    }
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">${defs}${body}</svg>`;
  }

  // Custom nodes + edges SVG
  let body = "";
  (spec.boxes || []).forEach(b => {
    const c = palette[b.color || "blue"];
    const cx = b.x + b.w / 2;
    body += `
      <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="10" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.8" ${b.dashed ? 'stroke-dasharray="5 4"' : ""}/>
      ${renderFittedText(b.title, cx, b.y + (b.sub ? 26 : b.h / 2 + 4), b.w, 12.2, c.text, "700", "sans-serif")}
      ${b.sub ? renderFittedText(b.sub, cx, b.y + Math.min(b.h - 10, 48), b.w, 10.6, "#94a3b8", "400", "sans-serif") : ""}
    `;
  });
  (spec.lines || []).forEach(l => {
    const m = l.color ? `arr-${l.color}` : "arr-blue";
    const stroke = l.color === "green" ? "#22c55e" : l.color === "amber" ? "#f59e0b" : l.color === "purple" ? "#c084fc" : "#38bdf8";
    body += `<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" stroke="${stroke}" stroke-width="2" ${l.dashed ? 'stroke-dasharray="5 4"' : ""} marker-end="url(#${m})"/>`;
    if (l.label) {
      const mx = (l.x1 + l.x2) / 2;
      const my = (l.y1 + l.y2) / 2 - 8;
      body += `<text x="${mx}" y="${my}" text-anchor="middle" fill="#e2e8f0" font-size="10.2" font-weight="600" font-family="sans-serif">${escXml(l.label)}</text>`;
    }
  });
  if (spec.caption) {
    body += renderFittedText(spec.caption, w / 2, h - 10, w - 20, 11.5, "#94a3b8", "400", "sans-serif");
  }
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">${defs}${body}</svg>`;
};
