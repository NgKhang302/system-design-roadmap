// ============================================================================
// UI ENGINE — THƯ VIỆN 17 CẤU TRÚC GỐC SYSTEM DESIGN (SYSTEM DESIGN 101 · v26)
// Routes: #structures (Tổng quan 17 bài) & #struct/<id> (Trang học chi tiết + SVG)
// ============================================================================
(function () {
  const GROUPS = Array.isArray(window.SD_STRUCTURES_GROUPS) ? window.SD_STRUCTURES_GROUPS : [];
  const ITEMS = Array.isArray(window.SD_STRUCTURES) ? window.SD_STRUCTURES : [];

  function esc(s) {
    return window.SD_APP_BRIDGE ? window.SD_APP_BRIDGE.escapeHtml(s) : String(s || "");
  }
  function fmt(s) {
    return window.SD_APP_BRIDGE ? window.SD_APP_BRIDGE.formatRichMd(s) : String(s || "");
  }
  function statusKey(id) {
    return "struct_" + id;
  }
  function getStructStatus(id) {
    const b = window.SD_APP_BRIDGE;
    return b ? b.getStatus(statusKey(id)) : "todo";
  }
  function setStructStatus(id, st) {
    const b = window.SD_APP_BRIDGE;
    if (b) b.setStatus(statusKey(id), st);
  }

  window.getStructuresProgress = function () {
    const done = ITEMS.filter(x => getStructStatus(x.id) === "done").length;
    return { done, total: ITEMS.length };
  };

  window.renderStructuresOverview = function (searchTerm) {
    const root = document.getElementById("viewStructures");
    if (!root) return;
    const q = (searchTerm || "").trim().toLowerCase();
    const prog = window.getStructuresProgress();
    const pct = prog.total ? Math.round((prog.done / prog.total) * 100) : 0;

    const groupsHtml = GROUPS.map(grp => {
      const list = ITEMS.filter(it => {
        if (it.group !== grp.id) return false;
        if (!q) return true;
        const hay = `${it.code} ${it.title} ${it.tagline} ${it.analogy || ""} ${it.whenToUse || ""} ${(it.anatomy || []).map(a => a.name + " " + a.desc).join(" ")}`.toLowerCase();
        return hay.includes(q);
      });
      if (!list.length) return "";
      const doneInGrp = list.filter(x => getStructStatus(x.id) === "done").length;
      const cardsHtml = list.map(it => {
        const isDone = getStructStatus(it.id) === "done";
        return `
          <article class="sd-card ${isDone ? "is-done" : ""}" data-struct-id="${esc(it.id)}">
            <div class="sd-card-top">
              <span class="sd-code-pill ${it.group === "grp_diagrams" ? "pill-cyan" : "pill-amber"}">${esc(it.code)}</span>
              <span class="sd-st-badge ${isDone ? "st-done" : ""}">${isDone ? "✅ Đã nắm" : "⬜ Chưa học"}</span>
            </div>
            <h4 class="sd-card-title">${esc(it.title)}</h4>
            <p class="sd-card-tag">${esc(it.tagline)}</p>
            <div class="sd-card-foot">
              <span class="sd-mini-meta">📐 Có sơ đồ SVG · 🔬 ${(it.anatomy || []).length} phần ruột · 💥 ${(it.pitfalls || []).length} bẫy</span>
              <button type="button" class="btn-ref btn-ref-blue js-open-struct" data-struct-id="${esc(it.id)}">Học cấu trúc →</button>
            </div>
          </article>
        `;
      }).join("");
      return `
        <section class="sd-group-block">
          <div class="sd-group-head">
            <div>
              <div class="nhip-kicker">${esc(grp.code)}</div>
              <h3>${esc(grp.title)}</h3>
              <p>${esc(grp.desc)}</p>
            </div>
            <span class="rm-ch-prog">${doneInGrp}/${list.length} đã nắm</span>
          </div>
          <div class="sd-cards-grid">${cardsHtml}</div>
        </section>
      `;
    }).join("") || `<div class="rm-empty-search">Không tìm thấy cấu trúc nào khớp "${esc(searchTerm)}".</div>`;

    root.innerHTML = `
      <div class="sd-shell">
        <div class="sd-top-bar">
          <button type="button" class="btn-back" id="sdBackToMapBtn">← Về Bản Đồ 12 Tab Dự Án</button>
          <div class="sd-prog-chip">🧱 Tiến độ Cấu Trúc Gốc: <strong>${prog.done}/${prog.total}</strong> (${pct}%)</div>
        </div>
        <header class="sd-hero">
          <div class="t12-intro-kicker">🧱 CHẶNG 0 · HỌC CẤU TRÚC GỐC TRƯỚC KHI GHÉP VÀO 12 TAB DRAW.IO</div>
          <h2>Thư Viện 17 Cấu Trúc Gốc System Design (System Design 101)</h2>
          <p>Học rõ <strong>cấu trúc bên trong &amp; cơ chế chạy thật</strong> của từng loại sơ đồ (Phần A) và từng viên gạch kỹ thuật như <strong>Cache, Reverse Proxy, Modular Monolith, Queue, B-Tree Index, JWT, AI 8GB VRAM &amp; Scale Triệu Người</strong> (Phần B). Hiểu chắc ruột ở đây → mở 12 Tab Draw.io thấy ngay cách lắp ghép vào App Ghi Âm AI!</p>
        </header>
        ${groupsHtml}
      </div>
    `;

    const backBtn = document.getElementById("sdBackToMapBtn");
    if (backBtn) backBtn.addEventListener("click", () => { location.hash = "#map"; });

    root.querySelectorAll(".js-open-struct").forEach(btn => {
      btn.addEventListener("click", ev => {
        ev.stopPropagation();
        location.hash = "#struct/" + btn.dataset.structId;
      });
    });
    root.querySelectorAll(".sd-card").forEach(card => {
      card.addEventListener("click", () => {
        location.hash = "#struct/" + card.dataset.structId;
      });
    });
  };

  window.openStructureDetailView = function (structId) {
    const item = ITEMS.find(x => x.id === structId) || ITEMS[0];
    if (!item) return;
    const idx = ITEMS.findIndex(x => x.id === item.id);
    const prev = idx > 0 ? ITEMS[idx - 1] : null;
    const next = idx < ITEMS.length - 1 ? ITEMS[idx + 1] : null;
    const isDone = getStructStatus(item.id) === "done";

    const root = document.getElementById("viewStructures");
    if (!root) return;

    const sidebarHtml = GROUPS.map(grp => {
      const list = ITEMS.filter(x => x.group === grp.id);
      return `
        <div class="sb-group">
          <div class="sb-group-title">${esc(grp.code)}</div>
          ${list.map(it => {
            const done = getStructStatus(it.id) === "done";
            return `
              <button type="button" class="sb-item ${it.id === item.id ? "active" : ""}" data-struct-id="${esc(it.id)}">
                <span class="sb-dot">${done ? "✅" : "⬜"}</span>
                <span><strong>${esc(it.code)}</strong> · ${esc(it.title.replace(/^Cấu Trúc\s+/i, "").slice(0, 36))}</span>
              </button>
            `;
          }).join("")}
        </div>
      `;
    }).join("");

    const anatomyHtml = (item.anatomy || []).map((a, i) => `
      <div class="sd-anat-card">
        <div class="sd-anat-title"><span class="sd-anat-num">${i + 1}</span> ${fmt(a.name)}</div>
        <div class="sd-anat-desc">${fmt(a.desc)}</div>
      </div>
    `).join("");

    const pitfallsHtml = (item.pitfalls || []).map(p => `
      <div class="sd-pit-card">
        <div class="sd-pit-trap"><strong>⚠️ Bẫy / Căn bệnh hay gặp:</strong> ${fmt(p.trap)}</div>
        <div class="sd-pit-fix"><strong>✅ Cách xử lý chuẩn kỹ sư:</strong> ${fmt(p.fix)}</div>
      </div>
    `).join("");

    const jumpTabsHtml = (item.targetTabs || []).map(t =>
      `<button type="button" class="btn-ref btn-ref-green js-jump-tab" data-page-id="${esc(t.pageId)}">${esc(t.label)}</button>`
    ).join("");

    root.innerHTML = `
      <div class="view-lesson">
        <aside class="lesson-sidebar" id="sdSidebar" aria-label="Danh sách 17 Cấu trúc gốc">
          ${sidebarHtml}
        </aside>
        <div class="lesson-main">
          <div class="lesson-top-nav">
            <div class="lesson-top-left">
              <button type="button" class="btn-back" id="sdBackOverviewBtn">← Danh sách 17 Cấu Trúc</button>
              <button type="button" class="btn-back" id="sdBackMapBtn2">🗺️ 12 Tab Dự Án</button>
            </div>
            <div class="lesson-status-bar">
              <button type="button" id="sdToggleDoneBtn" class="st-btn ${isDone ? "active-done" : ""}">
                ${isDone ? "✅ Đã nắm cấu trúc này" : "⬜ Đánh dấu đã nắm"}
              </button>
            </div>
          </div>

          <header class="lesson-hero">
            <div class="l-breadcrumb">${esc(item.group === "grp_diagrams" ? "PHẦN A · CẤU TRÚC BẢN VẼ" : "PHẦN B · CẤU TRÚC KỸ THUẬT LÕI")} · ${esc(item.code)} (${idx + 1}/${ITEMS.length})</div>
            <h2>${esc(item.title)}</h2>
            <div class="l-focus-box"><strong>🎯 Cốt lõi trong 1 câu:</strong> ${fmt(item.tagline)}</div>
            ${item.analogy ? `<div class="sd-analogy-box"><strong>🏠 Hình dung đời thường:</strong> ${fmt(item.analogy)}</div>` : ""}
            ${item.whenToUse ? `<div class="sd-analogy-box"><strong>📌 Khi nào dùng loại sơ đồ này:</strong> ${fmt(item.whenToUse)}</div>` : ""}
          </header>

          <section class="l-card">
            <div class="nhip-kicker">PHẦN 1 · SƠ ĐỒ CẤU TRÚC &amp; LUỒNG CHẠY BÊN TRONG (VẼ CHUẨN CẤU TRÚC)</div>
            <h3 class="sec-title c-cyan">📐 Sơ Đồ Minh Họa Cấu Trúc Trực Quan</h3>
            <div class="sd-svg-stage">${item.svg}</div>
          </section>

          <section class="l-card">
            <div class="nhip-kicker">PHẦN 2 · MỔ XẺ RUỘT BÊN TRONG (BẤM VÀO BẤT KỲ THUẬT NGỮ GẠCH CHÂN NÀO ĐỂ TRA TỪ ĐIỂN 234 TỪ)</div>
            <h3 class="sec-title c-blue">🔬 Giải Phẫu Cấu Tạo &amp; Cơ Chế Hoạt Động</h3>
            <div class="sd-anat-list">${anatomyHtml}</div>
          </section>

          <section class="l-card">
            <div class="nhip-kicker">PHẦN 3 · LỖI CHẾT NGƯỜI / CĂN BỆNH KINH ĐIỂN &amp; CÁCH CHỮA</div>
            <h3 class="sec-title c-rose">💥 Các Cái Bẫy Hay Bị Hỏi Vặn &amp; Cách Xử Lý Chuẩn</h3>
            <div class="sd-pit-list">${pitfallsHtml}</div>
          </section>

          <section class="l-card sd-apply-card">
            <div class="nhip-kicker">PHẦN 4 · TỪ LÝ THUYẾT CẤU TRÚC → LẮP GHÉP VÀO APP GHI ÂM AI (DRAW.IO)</div>
            <h3 class="sec-title c-green">🔗 Cấu Trúc Này Được Ứng Dụng Ở Đâu Trong Dự Án Của Bạn?</h3>
            <p class="sd-apply-text">${fmt(item.appliedIn)}</p>
            <div class="sd-apply-actions">${jumpTabsHtml}</div>
          </section>

          <footer class="lesson-footer">
            <div>
              ${prev ? `<button type="button" class="btn-nav" id="sdPrevBtn">← ${esc(prev.code)}: ${esc(prev.title.replace(/^Cấu Trúc\s+/i, "").slice(0, 26))}</button>` : ""}
            </div>
            <div>
              ${next ? `<button type="button" class="btn-nav btn-nav-primary" id="sdNextBtn">Tiếp: ${esc(next.code)} →</button>` : `<button type="button" class="btn-nav btn-nav-primary" id="sdGo12TabsBtn">🗺️ Vào Ghép 12 Tab App Ghi Âm →</button>`}
            </div>
          </footer>
        </div>
      </div>
    `;

    document.getElementById("sdBackOverviewBtn").addEventListener("click", () => { location.hash = "#structures"; });
    document.getElementById("sdBackMapBtn2").addEventListener("click", () => { location.hash = "#map"; });
    document.getElementById("sdToggleDoneBtn").addEventListener("click", () => {
      const nextSt = getStructStatus(item.id) === "done" ? "todo" : "done";
      setStructStatus(item.id, nextSt);
      window.openStructureDetailView(item.id);
    });
    root.querySelectorAll("#sdSidebar .sb-item").forEach(btn => {
      btn.addEventListener("click", () => { location.hash = "#struct/" + btn.dataset.structId; });
    });
    if (prev) document.getElementById("sdPrevBtn").addEventListener("click", () => { location.hash = "#struct/" + prev.id; });
    if (next) document.getElementById("sdNextBtn").addEventListener("click", () => { location.hash = "#struct/" + next.id; });
    const go12 = document.getElementById("sdGo12TabsBtn");
    if (go12) go12.addEventListener("click", () => { location.hash = "#tab/p06_story"; });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };
})();
