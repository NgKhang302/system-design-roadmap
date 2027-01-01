// ============================================================================
// CORE ENGINE — TRUNG TÂM HỌC 12 TAB SYSTEM DESIGN (TINH GỌN, 0 RÁC · v11)
// ============================================================================
(function () {
  const STORAGE_KEY = "ghiam_sd_topdown_v3";

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineMd(str) {
    return escapeHtml(str)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\n/g, "<br/>");
  }

  // ===== IT TERMINOLOGY INLINE POPOVER ENGINE (234 TERMS · v21) =====
  const IT_DICT = Array.isArray(window.IT_DICTIONARY) ? window.IT_DICTIONARY : [];
  const IT_DICT_BY_KEY = {};
  const IT_ALIAS_TO_KEY = {};
  const IT_SHORT_EXACT = new Set(["sql", "api"]);
  const IT_ALL_ALIASES = [];
  IT_DICT.forEach(entry => {
    IT_DICT_BY_KEY[entry.key] = entry;
    (entry.aliases || [entry.term]).forEach(al => {
      const clean = String(al || "").trim();
      if (!clean) return;
      if (clean.length <= 3) IT_SHORT_EXACT.add(clean);
      const lower = clean.toLowerCase();
      if (!IT_ALIAS_TO_KEY[lower]) {
        IT_ALIAS_TO_KEY[lower] = entry.key;
        IT_ALL_ALIASES.push(clean);
      }
    });
  });
  IT_ALL_ALIASES.sort((a, b) => b.length - a.length);

  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  const IT_TERM_REGEX = IT_ALL_ALIASES.length
    ? new RegExp(`(?<![\\p{L}\\p{N}_])(${IT_ALL_ALIASES.map(escapeRegex).join("|")})(?![\\p{L}\\p{N}_])`, "giu")
    : null;

  // Map legacy learnAt lesson IDs in it-dictionary.js to our exact 7 Tabs (Tab 01 -> Tab 07)
  const LEARN_ID_TO_TAB = {
    c0_1: { pageId: "p06_story", label: "Tab 01 · Use Case & Khóa MVP" },
    p01_userflow: { pageId: "p01_userflow", label: "Tab 02 · User Flow (5 Màn Hình App Mobile)" },
    c0_2: { pageId: "p01_arch", label: "Tab 07 · System Architecture & VPS/VPN" },
    c0_3: { pageId: "p01_arch", label: "Tab 07 · System Architecture & VPS/VPN" },
    c0_4: { pageId: "p01_arch", label: "Tab 07 · System Architecture & VPS/VPN" },
    c0_arch: { pageId: "p01_arch", label: "Tab 07 · System Architecture & VPS/VPN" },
    c1_1: { pageId: "p01_arch", label: "Tab 07 · System Architecture (7A) + AI Pipeline (7B)" },
    c1_2: { pageId: "p01_arch", label: "Tab 07 · System Architecture (Nginx & HTTPS)" },
    c1_3: { pageId: "p01_arch", label: "Tab 07 · System Architecture (FastAPI & REST)" },
    c1_4: { pageId: "p01_arch", label: "Tab 07 · System Architecture (3 Kho Dữ Liệu)" },
    c1_5: { pageId: "p01_arch", label: "Tab 07 · System Architecture (Modular Monolith)" },
    c1_lab: { pageId: "p01_arch", label: "Tab 07 · System Architecture (7A) + AI Pipeline (7B)" },
    c2_1: { pageId: "p02_db_5c", label: "Tab 05 · ERD Schema (6 Cụm · 19 Bảng)" },
    c2_2: { pageId: "p02_db_5c", label: "Tab 05 · ERD Schema (10 Bảng MVP & Index)" },
    c2_3: { pageId: "p02_db_5c", label: "Tab 05 · ERD Schema (CASCADE / RESTRICT)" },
    c2_4: { pageId: "p02_db_5c", label: "Tab 05 · ERD Schema (9 Bảng Mở Rộng & 8 ENUM)" },
    c3_1: { pageId: "p03a_seq_up", label: "Tab 06 · Sequence Upload 202 & AI" },
    c3_2: { pageId: "p04_state", label: "Tab 04 · State Machine & Cron 5p" },
    c3_3: { pageId: "p03a_seq_up", label: "Tab 06 · Sequence Upload 202 & ACID" },
    c4_1: { pageId: "p03a_seq_up", label: "Tab 06 · Sequence Auth JWT & HMAC" },
    c4_2: { pageId: "p03a_seq_up", label: "Tab 06 · Sequence Thanh Toán Webhook" },
    c4_3: { pageId: "p07_flow", label: "Tab 03 · Flowchart Offline 4G & IDOR" },
    c5_1: { pageId: "p07_flow", label: "Tab 03 · Flowchart (4 Trạm AI · 8GB VRAM)" },
    c5_2: { pageId: "p07_flow", label: "Tab 03 · Flowchart AI (Pydantic & Prompt V5)" },
    c6_1: { pageId: "p01_arch", label: "Tab 07 · Hạ Tầng VPS Docker & WireGuard VPN" },
    c6_2: { pageId: "p01_arch", label: "Tab 07 · Hạ Tầng VPS & Backup 2AM" },
    s01: { pageId: "p01_arch", label: "Tab 07 · System Architecture" },
    s02: { pageId: "p01_arch", label: "Tab 07 · Hạ Tầng VPS Docker & VPN" },
    s03: { pageId: "p01_arch", label: "Tab 07 · System Architecture (Redis)" },
    s04: { pageId: "p02_db_5c", label: "Tab 05 · ERD Schema (19 Bảng)" },
    s06: { pageId: "p01_arch", label: "Tab 07 · Hạ Tầng VPS & Cron 5p" },
    s07: { pageId: "p07_flow", label: "Tab 03 · Flowchart (4 Trạm AI)" }
  };

  function resolveTermTargetTab(entry) {
    if (!entry) return null;
    if (entry.tabTarget && entry.tabTarget.pageId) return entry.tabTarget;
    if (!entry.learnAt) return null;
    const key = typeof entry.learnAt === "string" ? entry.learnAt : entry.learnAt.id;
    return key ? (LEARN_ID_TO_TAB[key] || null) : null;
  }

  function linkifyItTermsInHtml(html) {
    if (!IT_TERM_REGEX || !html) return html;
    const parts = html.split(/(<[^>]+>)/g);
    let insideSkip = 0;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!part) continue;
      if (part.startsWith("<")) {
        if (/^<(pre|button|a)\b/i.test(part)) insideSkip++;
        else if (/^<\/(pre|button|a)>/i.test(part)) insideSkip = Math.max(0, insideSkip - 1);
        continue;
      }
      if (insideSkip > 0) continue;
      IT_TERM_REGEX.lastIndex = 0;
      parts[i] = part.replace(IT_TERM_REGEX, match => {
        if (match.length <= 3 && !IT_SHORT_EXACT.has(match)) return match;
        const key = IT_ALIAS_TO_KEY[match.toLowerCase()];
        if (!key) return match;
        const entry = IT_DICT_BY_KEY[key];
        const tipBody = entry.hook
          ? `💡 ${entry.hook} — ${entry.plain || ""}`
          : (entry.purpose || entry.plain || entry.essence || "");
        const tip = escapeHtml(`${entry.term}: ${tipBody}`);
        return `<button type="button" class="it-inline-term" data-it-key="${escapeHtml(key)}" title="${tip}">${match}</button>`;
      });
    }
    return parts.join("");
  }

  function formatRichMd(str) {
    return linkifyItTermsInHtml(formatInlineMd(str));
  }

  function hideItPopover() {
    const pop = document.getElementById("itTermPopover");
    if (pop) pop.classList.add("hidden");
  }

  function renderTakeNoteBodyHtml(entry) {
    const fmt = s => formatInlineMd(s).replace(/\n+/g, "<br/>");
    const plainText = entry.plain || entry.essence || entry.purpose || "";
    const flowText = entry.flow || "";
    const inAppText = entry.inApp || "";
    const hookText = entry.hook || "";
    return `
      <div class="it-tn-stack">
        ${plainText ? `
          <div class="it-tn-box it-tn-plain">
            <div class="it-tn-kicker">💬 LÀ GÌ (NÓI DỄ HIỂU)</div>
            <div class="it-tn-text">${fmt(plainText)}</div>
          </div>` : ""}
        ${flowText ? `
          <div class="it-tn-box it-tn-flow">
            <div class="it-tn-kicker">⚡ CHẠY SAO</div>
            <div class="it-tn-text">${fmt(flowText)}</div>
          </div>` : ""}
        ${inAppText ? `
          <div class="it-tn-box it-tn-app">
            <div class="it-tn-kicker">🎯 VÍ DỤ TRONG APP MÌNH</div>
            <div class="it-tn-text">${fmt(inAppText)}</div>
          </div>` : ""}
        ${hookText ? `
          <div class="it-pop-hook">
            <span class="it-hook-badge">💡 Nhớ nhanh</span>
            <span class="it-hook-text">${fmt(hookText)}</span>
          </div>` : ""}
      </div>
    `;
  }

  function showItPopover(key, anchorEl) {
    const entry = IT_DICT_BY_KEY[key];
    const pop = document.getElementById("itTermPopover");
    if (!entry || !pop || !anchorEl) return;
    const targetTab = resolveTermTargetTab(entry);
    pop.innerHTML = `
      <div class="it-pop-head">
        <div>
          <span class="it-pop-cat">${escapeHtml(entry.cat || "Thuật ngữ IT")}</span>
          <div class="it-pop-term" style="margin-top:5px;">${escapeHtml(entry.term)}</div>
        </div>
        <button type="button" class="it-pop-close" aria-label="Đóng">&times;</button>
      </div>
      <div class="it-pop-body">
        ${renderTakeNoteBodyHtml(entry)}
      </div>
      ${targetTab ? `
        <div class="it-pop-foot">
          <button type="button" class="it-pop-jump js-jump-tab" data-page-id="${escapeHtml(targetTab.pageId)}">📖 Xem trên bản vẽ tại ${escapeHtml(targetTab.label)} →</button>
        </div>` : ""}
    `;
    pop.classList.remove("hidden");
    const rect = anchorEl.getBoundingClientRect();
    const popW = Math.min(468, window.innerWidth - 24);
    pop.style.width = popW + "px";
    const popH = Math.min(pop.offsetHeight || 320, window.innerHeight - 24);
    let left = rect.left;
    if (left + popW > window.innerWidth - 12) left = window.innerWidth - popW - 12;
    if (left < 12) left = 12;
    let top = rect.bottom + 8;
    if (top + popH > window.innerHeight - 12) top = Math.max(12, rect.top - popH - 8);
    pop.style.left = left + "px";
    pop.style.top = top + "px";
  }

  // ===== STATE =====
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === "object" && !Array.isArray(p)) {
          return {
            status: (p.status && typeof p.status === "object") ? p.status : {},
            notes: (p.notes && typeof p.notes === "object") ? p.notes : {},
            checks: (p.checks && typeof p.checks === "object") ? p.checks : {}
          };
        }
      }
    } catch (e) {}
    return { status: {}, notes: {}, checks: {} };
  }

  let state = loadState();
  let searchTerm = "";

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    if (typeof window.updateTabs12Stats === "function") window.updateTabs12Stats();
  }

  function getStatus(id) { return state.status[id] || "todo"; }

  function getDriveUrl(pageId) {
    return typeof window.getGDriveTabUrl === "function"
      ? window.getGDriveTabUrl(pageId)
      : `https://app.diagrams.net/#G1-3HvZJdlGnU8xmN8QwV3MDZMwWJt5fn3#%7B%22pageId%22%3A%22${encodeURIComponent(pageId || "p06_story")}%22%7D`;
  }

  // ===== ROUTING (#map · #tab/<pageId> · #structures · #struct/<id>) =====
  function hideAllMainViews() {
    document.getElementById("viewMap").classList.add("hidden");
    document.getElementById("viewTabStudy").classList.add("hidden");
    const vs = document.getElementById("viewStructures");
    if (vs) vs.classList.add("hidden");
  }

  function showMap() {
    hideItPopover();
    hideAllMainViews();
    document.getElementById("viewMap").classList.remove("hidden");
    if (typeof window.renderTabs12Map === "function") window.renderTabs12Map(searchTerm);
  }

  function showStructures(structId, fromTabPageId) {
    hideItPopover();
    hideAllMainViews();
    const vs = document.getElementById("viewStructures");
    if (vs) vs.classList.remove("hidden");
    if (structId && typeof window.openStructureDetailView === "function") {
      window.openStructureDetailView(structId, fromTabPageId || null);
    } else if (typeof window.renderStructuresOverview === "function") {
      window.renderStructuresOverview(searchTerm);
    }
  }

  function navigateToMap() {
    if (location.hash === "#map" || location.hash === "") showMap();
    else location.hash = "#map";
  }

  function handleRoute() {
    const h = location.hash || "#map";
    if (h.startsWith("#tab/") && typeof window.openTabStudyView === "function") {
      hideItPopover();
      const vs = document.getElementById("viewStructures");
      if (vs) vs.classList.add("hidden");
      window.openTabStudyView(h.replace("#tab/", ""));
    } else if (h === "#structures") {
      showStructures(null, null);
    } else if (h.startsWith("#struct/")) {
      const rest = h.replace("#struct/", "");
      const [sid, qs] = rest.split("?");
      let fromTab = null;
      if (qs) {
        const m = qs.match(/(?:^|&)from=([^&]+)/);
        if (m) fromTab = decodeURIComponent(m[1]);
      }
      showStructures(sid, fromTab);
    } else {
      showMap();
    }
  }

  // ===== MODAL INSPECTOR (12-TAB DRAW.IO · 19-TABLE SQL · 254-TERM IT DICT) =====
  const DRAWIO_ORIGIN = "https://embed.diagrams.net";
  const REPORT_FILE = {
    url: "drawio/AppGhiAmBaiGiang_SystemDesign_v3.0.drawio",
    filename: "AppGhiAmBaiGiang_SystemDesign_v3.0.drawio"
  };

  let modalOpen = false;
  let inspectorMode = "report"; // "report" | "db" | "dict"
  let activeReportTabId = "p06_story";
  let highlightTables = [];
  let reportViewStyle = "live";
  let drawioEditMode = false;
  let cachedDoc = null;
  let drawioFrameReady = false;
  let pendingDrawioXml = null;
  let drawioTimeoutId = null;
  let drawioRenderSeq = 0;
  let dictSearchTerm = "";
  let dictCatFilter = "ALL";
  let lastFocusedEl = null;

  function clearDrawioTimeout() {
    if (drawioTimeoutId) { clearTimeout(drawioTimeoutId); drawioTimeoutId = null; }
  }

  function buildDrawioEmbedUrl() {
    const base = `${DRAWIO_ORIGIN}/?embed=1&proto=json&spin=1&ui=dark&noSaveBtn=1&noExitBtn=1`;
    return drawioEditMode ? `${base}&libraries=1` : `${base}&chrome=0&lightbox=0&nav=1`;
  }

  function parseDrawioXml(xmlText) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, "application/xml");
    const serializer = new XMLSerializer();
    const diagrams = Array.from(doc.querySelectorAll("mxfile > diagram")).map((el, idx) => ({
      id: el.getAttribute("id") || `page_${idx}`,
      name: el.getAttribute("name") || `Tab ${idx + 1}`,
      outerXml: serializer.serializeToString(el)
    }));
    return { fullXml: xmlText, diagrams };
  }

  async function fetchReportDoc() {
    if (cachedDoc) return cachedDoc;
    const res = await fetch(`${REPORT_FILE.url}?v=20270101v42`, { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    cachedDoc = parseDrawioXml(await res.text());
    return cachedDoc;
  }

  function buildSinglePageXml(doc, tabId) {
    if (tabId === "ALL") return doc.fullXml;
    const found = doc.diagrams.find(d => d.id === tabId) || doc.diagrams[0];
    if (!found) return doc.fullXml;
    return `<mxfile host="app.diagrams.net" agent="RoadmapViewer">${found.outerXml}</mxfile>`;
  }

  function postXmlToIframe(xml) {
    const iframe = document.getElementById("drawioEmbedFrame");
    if (!iframe || !iframe.contentWindow) return;
    if (drawioFrameReady) {
      iframe.contentWindow.postMessage(JSON.stringify({ action: "load", xml, autosave: 0 }), DRAWIO_ORIGIN);
    } else {
      pendingDrawioXml = xml;
    }
  }

  window.addEventListener("message", e => {
    if (e.origin !== DRAWIO_ORIGIN) return;
    let msg;
    try { msg = typeof e.data === "string" ? JSON.parse(e.data) : e.data; } catch (_) { return; }
    if (!msg || !msg.event) return;
    if (msg.event === "init") {
      drawioFrameReady = true;
      clearDrawioTimeout();
      const overlay = document.getElementById("drawioLoadingOverlay");
      if (overlay) overlay.classList.add("hidden");
      if (pendingDrawioXml) {
        const toSend = pendingDrawioXml;
        pendingDrawioXml = null;
        postXmlToIframe(toSend);
      }
    }
  });

  function openInspector(mode, tabId, hlTables) {
    lastFocusedEl = document.activeElement;
    inspectorMode = mode || "report";
    if (mode === "report" && tabId) activeReportTabId = tabId;
    highlightTables = Array.isArray(hlTables) ? hlTables : [];
    modalOpen = true;
    document.getElementById("refBackdrop").classList.remove("hidden");
    const modal = document.getElementById("refModal");
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    renderInspector();
    const closeBtn = document.getElementById("closeRefModal");
    if (closeBtn) closeBtn.focus();
  }

  function closeInspector() {
    drawioRenderSeq++;
    clearDrawioTimeout();
    modalOpen = false;
    document.getElementById("refBackdrop").classList.add("hidden");
    const modal = document.getElementById("refModal");
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
    drawioFrameReady = false;
    pendingDrawioXml = null;
    const body = document.getElementById("refModalBody");
    if (body) body.innerHTML = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  function renderReportCards(body, refs) {
    drawioRenderSeq++;
    clearDrawioTimeout();
    drawioFrameReady = false;
    pendingDrawioXml = null;
    body.classList.remove("mode-live-drawio");
    const orderedIds = (window.MASTER_12TABS || []).map(t => t.pageId).filter(id => refs.tabs[id]);
    const tabIds = orderedIds.length ? orderedIds : Object.keys(refs.tabs);
    if (!refs.tabs[activeReportTabId]) activeReportTabId = tabIds[0];
    const curTab = refs.tabs[activeReportTabId];
    const pills = tabIds.map(tid =>
      `<button class="ref-tab-pill ${tid === activeReportTabId ? "active" : ""}" data-tid="${escapeHtml(tid)}">${escapeHtml(refs.tabs[tid].name)}</button>`
    ).join("");
    const cards = (curTab.items || []).map(it => `
      <div class="ref-box-card">
        <h5>${escapeHtml(it.title)}</h5>
        ${it.bullets && it.bullets.length ? `<ul>${it.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
      </div>
    `).join("");
    body.innerHTML = `
      <div class="drawio-top-bar" style="margin-bottom:14px;">
        <div class="ref-tab-pills">${pills}</div>
        <div class="drawio-toolbar-right">
          <a href="${getDriveUrl(activeReportTabId)}" target="_blank" rel="noopener noreferrer" class="btn-ref btn-ref-drive">🌐 Mở Tab này trên Drive ↗</a>
          <button id="btnToggleReportView" class="btn-ref btn-ref-blue">🎨 Xem sơ đồ Draw.io trực tiếp</button>
          <a href="${REPORT_FILE.url}" download class="btn-ref btn-ref-ghost">⬇️ Tải .drawio</a>
        </div>
      </div>
      <div class="ref-box-grid">${cards}</div>
    `;
    body.querySelectorAll(".ref-tab-pill").forEach(p => {
      p.addEventListener("click", () => { activeReportTabId = p.dataset.tid; renderInspector(); });
    });
    document.getElementById("btnToggleReportView").addEventListener("click", () => {
      reportViewStyle = "live";
      renderInspector();
    });
  }

  async function renderLiveDrawio(body) {
    const mySeq = ++drawioRenderSeq;
    body.classList.add("mode-live-drawio");
    let doc;
    try {
      doc = await fetchReportDoc();
    } catch (err) {
      if (mySeq !== drawioRenderSeq || !modalOpen) return;
      body.classList.remove("mode-live-drawio");
      body.innerHTML = `
        <div class="callout-look"><strong>⚠️ Không tải được file ${escapeHtml(REPORT_FILE.filename)}:</strong> ${escapeHtml(err.message)}</div>
        <div class="ref-actions">
          <a href="${getDriveUrl(activeReportTabId)}" target="_blank" rel="noopener noreferrer" class="btn-ref btn-ref-drive">🌐 Mở thẳng trên Drive ↗</a>
          <a href="${REPORT_FILE.url}" download class="btn-ref btn-ref-blue">⬇️ Tải file .drawio</a>
        </div>`;
      return;
    }
    if (mySeq !== drawioRenderSeq || !modalOpen || inspectorMode !== "report") return;

    const validIds = doc.diagrams.map(d => d.id);
    const chosenId = (activeReportTabId === "ALL" || validIds.includes(activeReportTabId)) ? activeReportTabId : validIds[0];
    activeReportTabId = chosenId;

    const pillsHtml = doc.diagrams.map(d =>
      `<button class="ref-tab-pill ${d.id === chosenId ? "active" : ""}" data-tid="${escapeHtml(d.id)}">${escapeHtml(d.name)}</button>`
    ).join("") + `<button class="ref-tab-pill ${chosenId === "ALL" ? "active" : ""}" data-tid="ALL">📚 Cả ${doc.diagrams.length} Tab</button>`;

    const driveHref = getDriveUrl(chosenId === "ALL" ? "p06_story" : chosenId);
    const existingIframe = document.getElementById("drawioEmbedFrame");
    const needNewIframe = !existingIframe || existingIframe.dataset.editMode !== String(drawioEditMode);

    if (needNewIframe) {
      drawioFrameReady = false;
      clearDrawioTimeout();
      body.innerHTML = `
        <div class="drawio-top-bar">
          <div id="drawioTabPills" class="ref-tab-pills">${pillsHtml}</div>
          <div class="drawio-toolbar-right">
            <a id="btnOpenActiveDrive" href="${driveHref}" target="_blank" rel="noopener noreferrer" class="btn-ref btn-ref-drive">🌐 Mở Tab này trên Drive ↗</a>
            <button id="btnToggleReportView" class="btn-ref btn-ref-ghost">📄 Dạng thẻ chữ</button>
            <button id="btnToggleEditMode" class="btn-ref ${drawioEditMode ? "btn-ref-gold" : "btn-ref-ghost"}">${drawioEditMode ? "👁️ Xem gọn" : "✏️ Bật thanh vẽ"}</button>
            <a href="${REPORT_FILE.url}" download class="btn-ref btn-ref-blue">⬇️ Tải .drawio</a>
          </div>
        </div>
        <div class="drawio-hint-strip"><span>📋 Bản Chốt ${doc.diagrams.length} Tab khớp 1-đối-1 7 loại sơ đồ chuẩn 3 Nhóm: <strong>Tab 01 → Tab 07</strong>.</span><span>💡 Cuộn chuột để Zoom · Kéo nền để di chuyển.</span></div>
        <div class="drawio-stage-wrap">
          <div id="drawioLoadingOverlay" class="drawio-loading-overlay">
            <div>⏳ Đang nạp sơ đồ Draw.io trực tiếp...</div>
            <small>Nếu mạng chậm, bấm "🌐 Mở Tab này trên Drive ↗" hoặc "📄 Dạng thẻ chữ" ở góc trên.</small>
          </div>
          <iframe id="drawioEmbedFrame" class="drawio-iframe" data-edit-mode="${drawioEditMode}" src="${buildDrawioEmbedUrl()}" title="Interactive Draw.io Viewer"></iframe>
        </div>
      `;
      drawioTimeoutId = setTimeout(() => {
        const ov = document.getElementById("drawioLoadingOverlay");
        if (ov && !ov.classList.contains("hidden") && !drawioFrameReady) {
          ov.innerHTML = `
            <div>⚠️ Không kết nối được <code>embed.diagrams.net</code></div>
            <div class="ref-actions" style="margin-top:8px;">
              <a href="${driveHref}" target="_blank" rel="noopener noreferrer" class="btn-ref btn-ref-drive">🌐 Mở thẳng trên Drive ↗</a>
              <button id="btnFallbackCards" class="btn-ref btn-ref-gold">📄 Mở Dạng thẻ chữ (Offline)</button>
            </div>`;
          const fb = document.getElementById("btnFallbackCards");
          if (fb) fb.addEventListener("click", () => { reportViewStyle = "cards"; renderInspector(); });
        }
      }, 7000);
    } else {
      document.getElementById("drawioTabPills").innerHTML = pillsHtml;
      const dBtn = document.getElementById("btnOpenActiveDrive");
      if (dBtn) dBtn.href = driveHref;
    }

    body.querySelectorAll("#drawioTabPills .ref-tab-pill").forEach(p => {
      p.addEventListener("click", () => { activeReportTabId = p.dataset.tid; renderLiveDrawio(body); });
    });
    const togCard = document.getElementById("btnToggleReportView");
    if (togCard) togCard.onclick = () => { reportViewStyle = "cards"; renderInspector(); };
    const togEdit = document.getElementById("btnToggleEditMode");
    if (togEdit) togEdit.onclick = () => { drawioEditMode = !drawioEditMode; renderLiveDrawio(body); };

    postXmlToIframe(buildSinglePageXml(doc, chosenId));
  }

  function renderSqlInspector(body, refs) {
    drawioRenderSeq++;
    clearDrawioTimeout();
    body.classList.remove("mode-live-drawio");
    const hlSet = new Set(highlightTables);

    const enumsHtml = (refs.enums && refs.enums.length) ? `
      <div class="sql-group-block" style="margin-bottom:20px;">
        <div class="db-group-head" style="border-left-color:var(--purple);">
          <h4 style="color:#d8b4fe;">🏷️ 8 Kiểu ENUM Khóa Cứng Trong PostgreSQL (database/001_schema.sql)</h4>
          <p>Dùng chung cho toàn bộ 19 bảng để chặn tuyệt đối lỗi gõ sai chính tả trạng thái/loại dữ liệu.</p>
        </div>
        <div class="sql-grid">
          ${refs.enums.map(en => `
            <div class="sql-card">
              <div class="sql-card-title" style="color:#d8b4fe;">ENUM ${escapeHtml(en.name)}</div>
              <pre>VALUES: ${en.values.map(v => `'${escapeHtml(v)}'`).join(" | ")}\n-- ${escapeHtml(en.use)}</pre>
            </div>
          `).join("")}
        </div>
      </div>
    ` : "";

    const groupsHtml = (refs.dbGroups || []).map(g => {
      const cardsHtml = g.tables.map(tName => {
        const tbl = refs.tables[tName];
        if (!tbl) return "";
        const sqlText = typeof tbl === "string" ? tbl : (tbl.sql || "");
        const isHL = hlSet.has(tName);
        return `
          <div class="sql-card ${isHL ? "highlight" : ""}">
            <div class="sql-card-title" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span>${escapeHtml(tName)}</span>
              ${isHL ? `<span style="font-size:11px;color:#fde047;background:rgba(251,191,36,0.16);border:1px solid rgba(251,191,36,0.45);padding:1px 8px;border-radius:999px;">★ Liên quan Tab đang học</span>` : ""}
            </div>
            <pre>${escapeHtml(sqlText)}</pre>
          </div>
        `;
      }).join("");
      return `
        <div class="sql-group-block" style="margin-bottom:20px;">
          <div class="db-group-head">
            <h4>${escapeHtml(g.name)}</h4>
            ${g.desc ? `<p>${escapeHtml(g.desc)}</p>` : ""}
          </div>
          <div class="sql-grid">${cardsHtml}</div>
        </div>
      `;
    }).join("");
    body.innerHTML = `<div class="sql-wrap">${enumsHtml}${groupsHtml}</div>`;
    const firstHL = body.querySelector(".sql-card.highlight");
    if (firstHL) requestAnimationFrame(() => firstHL.scrollIntoView({ behavior: "smooth", block: "center" }));
  }

  const DICT_CAT_ORDER = [
    "📐 Sơ đồ & Thiết kế",
    "🌐 Mạng, API & HTTP",
    "⚙️ Backend & Kiến trúc",
    "🗄️ Database & SQL",
    "⚡ Hàng đợi, Cache & Kho file",
    "🤖 AI Pipeline & GPU",
    "🔐 Bảo mật & Thanh toán",
    "📱 Mobile, Docker & Hạ tầng"
  ];

  function renderDictCardsOnly(gridEl, countEl) {
    const q = dictSearchTerm.toLowerCase();
    const filtered = IT_DICT.filter(e => {
      if (dictCatFilter !== "ALL" && (e.cat || "Khác") !== dictCatFilter) return false;
      if (!q) return true;
      return `${e.term} ${(e.aliases || []).join(" ")} ${e.cat || ""} ${e.plain || ""} ${e.flow || ""} ${e.inApp || ""} ${e.hook || ""}`.toLowerCase().includes(q);
    });
    if (countEl) countEl.textContent = `Hiển thị ${filtered.length} / ${IT_DICT.length} thẻ thuật ngữ (4 nhịp: Là gì → Chạy sao → Trong App mình → Nhớ nhanh)`;
    gridEl.innerHTML = filtered.map(e => {
      const targetTab = resolveTermTargetTab(e);
      return `
        <div class="dict-card">
          <div>
            <div class="dict-card-head">
              <span class="it-pop-cat">${escapeHtml(e.cat || "Thuật ngữ IT")}</span>
              <div class="it-pop-term" style="margin-top:5px;">${escapeHtml(e.term)}</div>
            </div>
            <div class="it-pop-body" style="margin-top:9px;">
              ${renderTakeNoteBodyHtml(e)}
            </div>
          </div>
          ${targetTab ? `
            <div class="it-pop-foot">
              <button type="button" class="it-pop-jump js-jump-tab" data-page-id="${escapeHtml(targetTab.pageId)}">📖 Xem trên bản vẽ tại ${escapeHtml(targetTab.label)} →</button>
            </div>` : ""}
        </div>
      `;
    }).join("") || `<div class="dict-empty">Không tìm thấy từ khóa "${escapeHtml(dictSearchTerm)}".</div>`;
  }

  function renderDictModal(body) {
    drawioRenderSeq++;
    clearDrawioTimeout();
    body.classList.remove("mode-live-drawio");
    const catCounts = {};
    IT_DICT.forEach(e => {
      const c = e.cat || "Khác";
      catCounts[c] = (catCounts[c] || 0) + 1;
    });
    const rawCats = [...new Set(IT_DICT.map(e => e.cat || "Khác"))];
    rawCats.sort((a, b) => {
      const ia = DICT_CAT_ORDER.indexOf(a);
      const ib = DICT_CAT_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b, "vi");
    });
    if (dictCatFilter !== "ALL" && !catCounts[dictCatFilter]) dictCatFilter = "ALL";
    const cats = ["ALL", ...rawCats];
    body.innerHTML = `
      <div class="dict-modal-head">
        <div>
          <strong>📖 Từ Điển Thuật Ngữ IT Thực Chiến (${IT_DICT.length} thẻ Take-Note · Đọc 5 giây hiểu ngay)</strong>
          <p id="dictCountLabel">Bấm bất kỳ từ gạch chân nào trên bài học hoặc lọc theo 8 nhóm chủ đề dưới đây.</p>
        </div>
        <input id="dictModalSearch" class="dict-search-input" type="text" placeholder="Tra nhanh (VD: Endpoint, 403, Presigned URL, JWT, ACID, VRAM...)" value="${escapeHtml(dictSearchTerm)}" />
      </div>
      <div class="ref-tab-pills" id="dictCatPills" style="margin-bottom:14px;">
        ${cats.map(c => `<button type="button" class="ref-tab-pill ${c === dictCatFilter ? "active" : ""}" data-cat="${escapeHtml(c)}">${c === "ALL" ? `Tất cả (${IT_DICT.length})` : `${escapeHtml(c)} (${catCounts[c] || 0})`}</button>`).join("")}
      </div>
      <div class="dict-modal-grid" id="dictModalGrid"></div>
    `;
    const gridEl = document.getElementById("dictModalGrid");
    const countEl = document.getElementById("dictCountLabel");
    renderDictCardsOnly(gridEl, countEl);

    const inp = document.getElementById("dictModalSearch");
    if (inp) {
      inp.addEventListener("input", ev => {
        dictSearchTerm = ev.target.value.trim();
        renderDictCardsOnly(gridEl, countEl);
      });
    }
    body.querySelectorAll("#dictCatPills .ref-tab-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        dictCatFilter = btn.dataset.cat;
        body.querySelectorAll("#dictCatPills .ref-tab-pill").forEach(b => b.classList.toggle("active", b === btn));
        renderDictCardsOnly(gridEl, countEl);
      });
    });
  }

  function renderInspector() {
    document.querySelectorAll(".ref-mode-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === inspectorMode));
    const body = document.getElementById("refModalBody");
    const refs = window.REAL_PROJECT_REFS || { tabs: {}, tables: {}, dbGroups: [] };
    if (inspectorMode === "report") {
      if (reportViewStyle === "cards") renderReportCards(body, refs);
      else renderLiveDrawio(body);
    } else if (inspectorMode === "db") {
      renderSqlInspector(body, refs);
    } else if (inspectorMode === "dict") {
      renderDictModal(body);
    }
  }

  // ===== GLOBAL EVENTS =====
  window.addEventListener("hashchange", handleRoute);
  const goHomeBtn = document.getElementById("goHomeBtn");
  goHomeBtn.addEventListener("click", navigateToMap);
  goHomeBtn.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); navigateToMap(); } });

  document.getElementById("resumeLearnBtn").addEventListener("click", () => {
    if (typeof window.getNextRoadmapHash === "function") {
      location.hash = window.getNextRoadmapHash();
      return;
    }
    const next = typeof window.getNextTabs12Target === "function" ? window.getNextTabs12Target() : null;
    if (next) location.hash = `#tab/${next.pageId}`;
  });
  document.getElementById("openReportBtn").addEventListener("click", () => openInspector("report", activeReportTabId, []));
  const openStructBtn = document.getElementById("openStructuresBtn");
  if (openStructBtn) openStructBtn.addEventListener("click", () => { location.hash = "#structures"; });
  document.getElementById("openSqlBtn").addEventListener("click", () => openInspector("db", "p02_db_5c", []));
  document.getElementById("openDictBtn").addEventListener("click", () => openInspector("dict", null, []));
  document.getElementById("closeRefModal").addEventListener("click", closeInspector);
  document.getElementById("refBackdrop").addEventListener("click", closeInspector);

  document.querySelectorAll(".ref-mode-btn").forEach(btn => {
    btn.addEventListener("click", () => { inspectorMode = btn.dataset.mode; renderInspector(); });
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      hideItPopover();
      if (modalOpen) closeInspector();
    }
  });

  document.addEventListener("click", e => {
    const jumpTabBtn = e.target.closest(".js-jump-tab");
    if (jumpTabBtn) {
      e.stopPropagation();
      const pid = jumpTabBtn.dataset.pageId;
      hideItPopover();
      if (modalOpen) closeInspector();
      if (pid) location.hash = `#tab/${pid}`;
      return;
    }
    const inlineBtn = e.target.closest(".it-inline-term");
    if (inlineBtn) { e.stopPropagation(); showItPopover(inlineBtn.dataset.itKey, inlineBtn); return; }
    if (e.target.closest(".it-pop-close")) { hideItPopover(); return; }
    const pop = document.getElementById("itTermPopover");
    if (pop && !pop.classList.contains("hidden") && !pop.contains(e.target)) hideItPopover();
  });
  window.addEventListener("scroll", hideItPopover, { passive: true });
  window.addEventListener("resize", hideItPopover, { passive: true });

  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  function setSearchTerm(val) {
    searchTerm = val.trim();
    searchInput.value = val;
    if (clearSearchBtn) clearSearchBtn.classList.toggle("hidden", !searchTerm);
    if (location.hash === "#structures" && typeof window.renderStructuresOverview === "function") {
      window.renderStructuresOverview(searchTerm);
    } else if (typeof window.renderTabs12Map === "function") {
      window.renderTabs12Map(searchTerm);
    }
  }
  searchInput.addEventListener("input", e => setSearchTerm(e.target.value));
  if (clearSearchBtn) clearSearchBtn.addEventListener("click", () => { setSearchTerm(""); searchInput.focus(); });

  document.getElementById("exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "system-design-12tabs-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  });
  document.getElementById("importBtn").addEventListener("click", () => document.getElementById("importFile").click());
  document.getElementById("importFile").addEventListener("change", e => {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const p = JSON.parse(reader.result);
        if (!p || typeof p !== "object" || Array.isArray(p)) throw new Error("Invalid");
        state = { status: p.status || {}, notes: p.notes || {}, checks: p.checks || {} };
        saveState();
        handleRoute();
        alert("Đã nạp lại tiến độ & ghi chú thành công!");
      } catch (err) { alert("File JSON không hợp lệ."); }
    };
    reader.readAsText(f);
    e.target.value = "";
  });

  window.SD_APP_BRIDGE = {
    escapeHtml,
    formatInlineMd,
    formatRichMd,
    getStatus,
    setStatus: (id, val) => { state.status[id] = val; saveState(); },
    getNote: (id) => state.notes[id] || "",
    setNote: (id, val) => { state.notes[id] = val; saveState(); },
    getChecks: (id) => Array.isArray(state.checks[id]) ? state.checks[id] : [],
    setChecks: (id, arr) => { state.checks[id] = Array.isArray(arr) ? arr : []; saveState(); },
    openInspector,
    showItPopover,
    renderDictModal,
    goHomeToTabs12: navigateToMap
  };

  // Sync dynamic IT dictionary count onto topbar & modal buttons
  const dictBtn = document.getElementById("openDictBtn");
  if (dictBtn) dictBtn.textContent = `📖 Từ Điển IT (${IT_DICT.length})`;
  const dictModeBtn = document.querySelector('.ref-mode-btn[data-mode="dict"]');
  if (dictModeBtn) dictModeBtn.textContent = `📖 Từ Điển IT (${IT_DICT.length} Từ)`;

  handleRoute();
})();
