// ============================================================================
// UI ENGINE — THƯ VIỆN 17 CẤU TRÚC GỐC SYSTEM DESIGN (v27 CUỐN CHIẾU)
// Routes:
//   - #structures                (Tổng quan 17 bài — mặc định theo Lộ trình Cuốn Chiếu Tab 01 -> 11)
//   - #struct/<id>               (Trang học Kiến Trúc Gốc + Bảng Ánh Xạ Áp Dụng vào App Ghi Âm)
//   - #struct/<id>?from=<pageId> (Mở cuốn chiếu từ Bước 0 của 1 Tab -> có nút quay lại đúng Tab đó!)
// ============================================================================
(function () {
  const GROUPS = Array.isArray(window.SD_STRUCTURES_GROUPS) ? window.SD_STRUCTURES_GROUPS : [];
  const ITEMS = Array.isArray(window.SD_STRUCTURES) ? window.SD_STRUCTURES : [];
  const ROLLING = Array.isArray(window.SD_ROLLING_PHASES) ? window.SD_ROLLING_PHASES : [];
  const ITEM_BY_ID = Object.fromEntries(ITEMS.map(x => [x.id, x]));
  const DRIVE_FILE_ID = "1-3HvZJdlGnU8xmN8QwV3MDZMwWJt5fn3";

  let overviewMode = "rolling"; // "rolling" (Cuốn chiếu Tab 01->11) | "type" (7 Sơ đồ / 10 Kỹ thuật)

  function esc(s) {
    return window.SD_APP_BRIDGE ? window.SD_APP_BRIDGE.escapeHtml(s) : String(s || "");
  }
  function fmt(s) {
    return window.SD_APP_BRIDGE ? window.SD_APP_BRIDGE.formatRichMd(s) : String(s || "");
  }
  function driveUrl(pageId) {
    return `https://app.diagrams.net/#G${DRIVE_FILE_ID}#${encodeURIComponent(JSON.stringify({ pageId }))}`;
  }
  function getTabMeta(pageId) {
    const tabs = Array.isArray(window.MASTER_12TABS) ? window.MASTER_12TABS : [];
    return tabs.find(t => t.pageId === pageId) || null;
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

  window.getStructuresForTab = function (pageId) {
    const map = window.TAB_STRUCTURES_MAP || {};
    const ids = Array.isArray(map[pageId]) ? map[pageId] : [];
    return ids.map(id => ITEM_BY_ID[id]).filter(Boolean).map(it => ({
      ...it,
      isDone: getStructStatus(it.id) === "done"
    }));
  };

  function matchesStructSearch(it, q) {
    if (!q) return true;
    const appText = it.application
      ? `${it.application.summary || ""} ${(it.application.mapping || []).map(m => m.orig + " " + m.ours).join(" ")} ${(it.application.adaptations || []).join(" ")}`
      : (it.appliedIn || "");
    const hay = `${it.code} ${it.primaryTab || ""} ${it.title} ${it.tagline} ${it.analogy || ""} ${it.whenToUse || ""} ${(it.anatomy || []).map(a => a.name + " " + a.desc).join(" ")} ${appText}`.toLowerCase();
    return hay.includes(q);
  }

  function renderStructCard(it) {
    const isDone = getStructStatus(it.id) === "done";
    const mapCount = it.application && Array.isArray(it.application.mapping) ? it.application.mapping.length : 0;
    return `
      <article class="sd-card ${isDone ? "is-done" : ""}" data-struct-id="${esc(it.id)}">
        <div class="sd-card-top">
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
            <span class="sd-code-pill ${it.group === "grp_diagrams" ? "pill-cyan" : "pill-amber"}">${esc(it.code)}</span>
            ${it.primaryTab ? `<span class="sd-tab-chip">Ghép vào ${esc(it.primaryTab)}</span>` : ""}
          </div>
          <span class="sd-st-badge ${isDone ? "st-done" : ""}">${isDone ? "✅ Đã nắm" : "⬜ Chưa học"}</span>
        </div>
        <h4 class="sd-card-title">${esc(it.title)}</h4>
        <p class="sd-card-tag">${esc(it.tagline)}</p>
        <div class="sd-card-foot">
          <span class="sd-mini-meta">📐 SVG gốc · 🔬 ${(it.anatomy || []).length} ruột · 🔗 ${mapCount} ánh xạ áp dụng</span>
          <button type="button" class="btn-ref btn-ref-blue js-open-struct" data-struct-id="${esc(it.id)}">Học Gốc → Áp Dụng</button>
        </div>
      </article>
    `;
  }

  window.renderStructuresOverview = function (searchTerm) {
    const root = document.getElementById("viewStructures");
    if (!root) return;
    const q = (searchTerm || "").trim().toLowerCase();
    const prog = window.getStructuresProgress();
    const pct = prog.total ? Math.round((prog.done / prog.total) * 100) : 0;

    let sectionsHtml = "";
    if (overviewMode === "rolling") {
      sectionsHtml = ROLLING.map(ph => {
        const list = ph.ids.map(id => ITEM_BY_ID[id]).filter(it => it && matchesStructSearch(it, q));
        if (!list.length) return "";
        const doneInPh = list.filter(x => getStructStatus(x.id) === "done").length;
        return `
          <section class="sd-group-block sd-rolling-block">
            <div class="sd-group-head">
              <div>
                <div class="nhip-kicker">🔄 CUỐN CHIẾU TRƯỚC KHI HỌC ${esc(ph.tabCode.toUpperCase())}</div>
                <h3>${esc(ph.tabCode)} · ${esc(ph.tabTitle)}</h3>
                <p>Học chắc <strong>${list.length} kiến trúc gốc</strong> bên dưới trước → rồi bấm nút xanh nhảy thẳng sang <strong>${esc(ph.tabCode)}</strong> xem cách lắp ghép vào dự án!</p>
              </div>
              <div class="sd-group-head-right">
                <span class="rm-ch-prog">${doneInPh}/${list.length} đã nắm</span>
                <button type="button" class="btn-ref btn-ref-green js-jump-tab" data-page-id="${esc(ph.tabPageId)}">Áp dụng ở ${esc(ph.tabCode)} →</button>
              </div>
            </div>
            <div class="sd-cards-grid">${list.map(renderStructCard).join("")}</div>
          </section>
        `;
      }).join("");
    } else {
      sectionsHtml = GROUPS.map(grp => {
        const list = ITEMS.filter(it => it.group === grp.id && matchesStructSearch(it, q));
        if (!list.length) return "";
        const doneInGrp = list.filter(x => getStructStatus(x.id) === "done").length;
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
            <div class="sd-cards-grid">${list.map(renderStructCard).join("")}</div>
          </section>
        `;
      }).join("");
    }

    if (!sectionsHtml) {
      sectionsHtml = `<div class="rm-empty-search">Không tìm thấy cấu trúc nào khớp "${esc(searchTerm)}".</div>`;
    }

    root.innerHTML = `
      <div class="sd-shell">
        <div class="sd-top-bar">
          <button type="button" class="btn-back" id="sdBackToMapBtn">← Về Bản Đồ 7 Tab Dự Án</button>
          <div class="sd-prog-chip">🧱 Tiến độ Cấu Trúc Gốc: <strong>${prog.done}/${prog.total}</strong> (${pct}%)</div>
        </div>
        <header class="sd-hero">
          <div class="t12-intro-kicker">🔄 HỌC CUỐN CHIẾU 2 TẦNG: NẮM KIẾN TRÚC GỐC THUẦN CHUẨN → LẮP GHÉP NGAY VÀO TỪNG TAB</div>
          <h2>Thư Viện ${prog.total} Cấu Trúc Gốc System Design (Chuẩn 3 Nhóm · 0 Rác)</h2>
          <p><strong>Cách học thông minh (không cần cày hết ${prog.total} bài trước!):</strong> Bạn cứ học cuốn chiếu từ <strong>Tab 01 → Tab 07</strong> theo đúng 3 Nhóm. Tới Tab nào, mở đúng <strong>1–5 Cấu Trúc Gốc</strong> của Tab đó ngay tại Bước 0 để nắm <strong>Bản chất → Luồng chạy thật → Chọn công nghệ</strong> rồi ghép vào App Ghi Âm AI!</p>
          <div class="sd-mode-switch" role="tablist" aria-label="Chế độ xem ${prog.total} cấu trúc">
            <button type="button" class="sd-mode-btn ${overviewMode === "rolling" ? "active" : ""}" data-mode="rolling">🔄 Theo Lộ Trình Cuốn Chiếu (Tab 01 → 07 · Khuyên dùng)</button>
            <button type="button" class="sd-mode-btn ${overviewMode === "type" ? "active" : ""}" data-mode="type">📚 Nhóm Theo Loại (7 Sơ Đồ · 10 Kỹ Thuật)</button>
          </div>
        </header>
        ${sectionsHtml}
      </div>
    `;

    const backBtn = document.getElementById("sdBackToMapBtn");
    if (backBtn) backBtn.addEventListener("click", () => { location.hash = "#map"; });

    root.querySelectorAll(".sd-mode-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        overviewMode = btn.dataset.mode;
        window.renderStructuresOverview(searchTerm);
      });
    });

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

  window.openStructureDetailView = function (structId, fromTabPageId) {
    const item = ITEM_BY_ID[structId] || ITEMS[0];
    if (!item) return;

    // Order for Prev/Next follows Rolling Phase order so user flows smoothly!
    const rollingOrder = ROLLING.flatMap(ph => ph.ids).map(id => ITEM_BY_ID[id]).filter(Boolean);
    const orderedItems = rollingOrder.length === ITEMS.length ? rollingOrder : ITEMS;
    const idx = orderedItems.findIndex(x => x.id === item.id);
    const prev = idx > 0 ? orderedItems[idx - 1] : null;
    const next = idx < orderedItems.length - 1 ? orderedItems[idx + 1] : null;
    const isDone = getStructStatus(item.id) === "done";
    const fromTab = fromTabPageId ? getTabMeta(fromTabPageId) : null;
    const primaryTabPageId = fromTab ? fromTab.pageId : (item.primaryPageId || (item.targetTabs && item.targetTabs[0] && item.targetTabs[0].pageId));
    const primaryTabMeta = primaryTabPageId ? getTabMeta(primaryTabPageId) : null;

    const root = document.getElementById("viewStructures");
    if (!root) return;

    const sidebarHtml = ROLLING.map(ph => {
      const list = ph.ids.map(id => ITEM_BY_ID[id]).filter(Boolean);
      const shortGrp = ph.tabTitle.split("(")[0].trim();
      return `
        <div class="sb-group">
          <div class="sb-group-title">${esc(ph.tabCode)} · ${esc(shortGrp)}</div>
          ${list.map(it => {
            const done = getStructStatus(it.id) === "done";
            const shortTitle = it.title.replace(/^Cấu Trúc\s+/i, "").split("—")[0].split("(")[0].trim();
            return `
              <button type="button" class="sb-item ${it.id === item.id ? "active" : ""}" data-struct-id="${esc(it.id)}">
                <span class="sb-dot">${done ? "✅" : "⬜"}</span>
                <span><strong>${esc(it.code)}</strong> · ${esc(shortTitle)}</span>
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

    // PHẦN 4: Rich 1-to-1 Application Mapping + Engineering Adaptations
    const app = item.application || null;
    const mappingHtml = app && Array.isArray(app.mapping) ? `
      <div class="sd-map-table" role="table" aria-label="Bảng ánh xạ từ Kiến trúc Gốc sang App Ghi Âm AI">
        <div class="sd-map-head" role="row">
          <div role="columnheader">🧱 Thành Phần Trong Kiến Trúc Gốc</div>
          <div role="columnheader">🎯 Cách Áp Dụng Thật Trong App Ghi Âm AI</div>
        </div>
        ${app.mapping.map(row => `
          <div class="sd-map-row" role="row">
            <div class="sd-map-orig" role="cell">${fmt(row.orig)}</div>
            <div class="sd-map-ours" role="cell">${fmt(row.ours)}</div>
          </div>
        `).join("")}
      </div>
    ` : "";

    const adaptHtml = app && Array.isArray(app.adaptations) && app.adaptations.length ? `
      <div class="sd-adapt-box">
        <div class="sd-adapt-title">⚙️ Tinh Chỉnh Thực Tế Khi Lắp Vào Dự Án (Giữ nguyên · Tinh giản MVP · Khe mở rộng)</div>
        <ul>${app.adaptations.map(ad => `<li>${fmt(ad)}</li>`).join("")}</ul>
      </div>
    ` : "";

    const jumpTabsHtml = (item.targetTabs || []).map(t =>
      `<button type="button" class="btn-ref btn-ref-green js-jump-tab" data-page-id="${esc(t.pageId)}">${esc(t.label)}</button>`
    ).join("") + (primaryTabMeta ? `<a href="${driveUrl(primaryTabMeta.pageId)}" target="_blank" rel="noopener noreferrer" class="btn-ref btn-ref-drive">🌐 Mở ${esc(primaryTabMeta.tabCode)} Trên Drive Draw.io ↗</a>` : "");

    const dictCount = Array.isArray(window.IT_DICTIONARY) ? window.IT_DICTIONARY.length : 246;

    const flowSteps = Array.isArray(item.realFlow) && item.realFlow.length
      ? item.realFlow
      : (Array.isArray(item.walkthrough) ? item.walkthrough : []);
    const walkthroughHtml = flowSteps.length ? `
      <div class="sd-walk-box">
        <div class="sd-walk-title">⚡ Luồng chạy thật từng bước (chiều đi → nhánh chặn/lỗi → chiều trả về):</div>
        <ol class="sd-walk-list">
          ${flowSteps.map(step => `<li>${fmt(step)}</li>`).join("")}
        </ol>
      </div>
    ` : "";

    const tc = item.techChoice || null;
    const techChoiceHtml = tc ? `
      <div class="sd-tech-choice">
        <div class="sd-tc-head">⚖️ Cách chọn công nghệ cốt lõi (Đọc 10 giây nhớ ý chính)</div>
        <div class="sd-tc-grid">
          <div class="sd-tc-pick"><span class="t12-trade-lbl c-green">✅ CHỌN</span><div>${fmt(tc.pick)}</div></div>
          <div class="sd-tc-skip"><span class="t12-trade-lbl c-rose">❌ KHÔNG CHỌN</span><div>${fmt(tc.skip)}</div></div>
        </div>
        <div class="sd-tc-meta">
          <div><strong>🎯 Lý do cốt lõi:</strong> ${fmt(tc.why)}</div>
          ${tc.cost ? `<div style="margin-top:4px;"><strong>⚠️ Đánh đổi chấp nhận:</strong> ${fmt(tc.cost)}</div>` : ""}
        </div>
      </div>
    ` : "";

    const quickCheckHtml = item.quickCheck ? `
      <section class="l-card sd-quiz-card">
        <div class="nhip-kicker">PHẦN 5 · TỰ KIỂM TRA NHỚ NHANH 10 GIÂY (TRƯỚC KHI QUAY LẠI ÁP DỤNG VÀO TAB)</div>
        <h3 class="sec-title c-gold">🧠 Thử Tự Trả Lời 1 Câu Thực Tế</h3>
        <div class="sd-quiz-q">${fmt(item.quickCheck.q)}</div>
        <button type="button" class="btn-flip-ans" id="sdFlipQuizBtn" aria-expanded="false">👁️ Bấm lật xem đáp án chuẩn kỹ sư</button>
        <div class="quiz-answer-box hidden" id="sdQuizAnsBox">
          <div class="quiz-ans-label">✅ Đáp án chuẩn:</div>
          <div>${fmt(item.quickCheck.a)}</div>
        </div>
      </section>
    ` : "";

    root.innerHTML = `
      <div class="view-lesson">
        <aside class="lesson-sidebar" id="sdSidebar" aria-label="Lộ trình cuốn chiếu ${ITEMS.length} Cấu trúc gốc">
          ${sidebarHtml}
        </aside>
        <div class="lesson-main">
          <div class="lesson-top-nav">
            <div class="lesson-top-left">
              ${fromTab
                ? `<button type="button" class="btn-ref btn-ref-green js-jump-tab" data-page-id="${esc(fromTab.pageId)}">← Quay lại áp dụng vào ${esc(fromTab.tabCode)}</button>`
                : `<button type="button" class="btn-back" id="sdBackOverviewBtn">← Lộ trình ${ITEMS.length} Cấu Trúc</button>`
              }
              <button type="button" class="btn-back" id="sdBackMapBtn2">🗺️ 7 Tab Dự Án</button>
            </div>
            <div class="lesson-status-bar">
              <button type="button" id="sdToggleDoneBtn" class="st-btn ${isDone ? "active-done" : ""}">
                ${isDone ? "✅ Đã nắm cấu trúc này" : "⬜ Đánh dấu đã nắm"}
              </button>
            </div>
          </div>

          <header class="lesson-hero">
            <div class="l-breadcrumb">🔄 CUỐN CHIẾU CHO ${esc((item.primaryTab || "DỰ ÁN").toUpperCase())} · ${esc(item.code)} (${idx + 1}/${orderedItems.length})</div>
            <h2>${esc(item.title)}</h2>
            ${item.diagramQuestion ? `<div class="t12-purpose-box"><strong>❓ Câu hỏi duy nhất sơ đồ trả lời:</strong> ${esc(item.diagramQuestion)}<div style="margin-top:6px;">${fmt(item.purposeReal || item.essenceReal || item.tagline)}</div></div>` : `<div class="l-focus-box sd-essence-box"><strong>🧠 Bản chất thật nó là gì?</strong><div style="margin-top:4px;">${fmt(item.essenceReal || item.tagline)}</div></div>`}
            ${item.layoutRule ? `<div class="sd-layout-box"><strong>📐 Chuẩn Bố Cục &amp; Cách Vẽ Thực Chiến:</strong><div style="margin-top:4px;">${fmt(item.layoutRule)}</div></div>` : ""}
            ${item.whyExists ? `<div class="sd-why-box"><strong>💥 ${item.group === "grp_diagrams" ? "Nếu bỏ qua KHÔNG vẽ sơ đồ này thì lúc code chết ở đâu?" : "Nếu KHÔNG có nó thì hệ thống chết ở đâu?"}</strong><div style="margin-top:4px;">${fmt(item.whyExists)}</div></div>` : ""}
          </header>

          <section class="l-card">
            <div class="nhip-kicker">PHẦN 1 · SƠ ĐỒ &amp; LUỒNG CHẠY THẬT TỪNG BƯỚC (BẤM TỪ GẠCH CHÂN TRA ${dictCount} TỪ)</div>
            <h3 class="sec-title c-cyan">📐 Sơ Đồ &amp; Luồng Chạy Thực Chiến</h3>
            <div class="sd-svg-stage">${item.svg}</div>
            ${walkthroughHtml}
          </section>

          <section class="l-card">
            <div class="nhip-kicker">PHẦN 2 · CẤU TRÚC RUỘT BÊN TRONG GỒM MẤY MẢNH</div>
            <h3 class="sec-title c-blue">🧱 Cấu Tạo &amp; Cơ Chế Hoạt Động</h3>
            <div class="sd-anat-list">${anatomyHtml}</div>
          </section>

          <section class="l-card">
            <div class="nhip-kicker">PHẦN 3 · CÁCH CHỌN CÔNG NGHỆ &amp; BẪY THỰC CHIẾN HAY GẶP</div>
            <h3 class="sec-title c-rose">⚖️ Chọn Công Nghệ &amp; Cái Bẫy Cần Né</h3>
            ${techChoiceHtml}
            <div class="sd-pit-list">${pitfallsHtml}</div>
          </section>

          <section class="l-card sd-apply-card">
            <div class="nhip-kicker">PHẦN 4 · LẮP GHÉP 1-1 VÀO APP GHI ÂM AI</div>
            <h3 class="sec-title c-green">🎯 Ánh Xạ Thực Tế Vào Dự Án</h3>
            <p class="sd-apply-text">${fmt(app ? app.summary : item.appliedIn)}</p>
            ${mappingHtml}
            ${adaptHtml}
            <div class="sd-apply-actions">${jumpTabsHtml}</div>
          </section>

          ${quickCheckHtml}

          <footer class="lesson-footer">
            <div>
              ${prev ? `<button type="button" class="btn-nav" id="sdPrevBtn">← ${esc(prev.code)} (${esc(prev.primaryTab || "")})</button>` : ""}
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button type="button" class="btn-ref btn-ref-green" id="sdDoneAndNextBtn">✅ Đánh dấu XONG &amp; sang bước kế →</button>
              ${fromTab ? `<button type="button" class="btn-nav js-jump-tab" data-page-id="${esc(fromTab.pageId)}">← Quay lại ${esc(fromTab.tabCode)}</button>` : ""}
            </div>
          </footer>
        </div>
      </div>
    `;

    const rmFlat = (Array.isArray(window.SD_LEARNING_ROADMAP) ? window.SD_LEARNING_ROADMAP : []).flatMap(c => c.steps || []);
    const rmIdx = rmFlat.findIndex(s => s.type === "struct" && s.id === item.id);
    const nextRmStep = rmIdx >= 0 && rmIdx + 1 < rmFlat.length ? rmFlat[rmIdx + 1] : null;
    const doneAndNextBtn = document.getElementById("sdDoneAndNextBtn");
    if (doneAndNextBtn) {
      if (nextRmStep) {
        doneAndNextBtn.textContent = `✅ XONG bài này → Sang: ${nextRmStep.label}`;
      } else {
        doneAndNextBtn.textContent = "✅ Đánh dấu XONG & về Lộ Trình";
      }
      doneAndNextBtn.addEventListener("click", () => {
        setStructStatus(item.id, "done");
        if (nextRmStep) {
          if (nextRmStep.type === "struct") {
            location.hash = nextRmStep.fromTab ? `#struct/${nextRmStep.id}?from=${encodeURIComponent(nextRmStep.fromTab)}` : `#struct/${nextRmStep.id}`;
          } else {
            location.hash = `#tab/${nextRmStep.id}`;
          }
        } else {
          location.hash = "#map";
        }
      });
    }

    const backOv = document.getElementById("sdBackOverviewBtn");
    if (backOv) backOv.addEventListener("click", () => { location.hash = "#structures"; });
    document.getElementById("sdBackMapBtn2").addEventListener("click", () => { location.hash = "#map"; });
    document.getElementById("sdToggleDoneBtn").addEventListener("click", () => {
      const nextSt = getStructStatus(item.id) === "done" ? "todo" : "done";
      setStructStatus(item.id, nextSt);
      window.openStructureDetailView(item.id, fromTabPageId);
    });
    const flipBtn = document.getElementById("sdFlipQuizBtn");
    const ansBox = document.getElementById("sdQuizAnsBox");
    if (flipBtn && ansBox) {
      flipBtn.addEventListener("click", () => {
        const hidden = ansBox.classList.toggle("hidden");
        flipBtn.setAttribute("aria-expanded", String(!hidden));
        flipBtn.textContent = hidden ? "👁️ Bấm lật xem đáp án chuẩn kỹ sư" : "🙈 Ẩn đáp án";
      });
    }
    root.querySelectorAll("#sdSidebar .sb-item").forEach(btn => {
      btn.addEventListener("click", () => {
        const suffix = fromTabPageId ? `?from=${encodeURIComponent(fromTabPageId)}` : "";
        location.hash = "#struct/" + btn.dataset.structId + suffix;
      });
    });
    if (prev) document.getElementById("sdPrevBtn").addEventListener("click", () => { location.hash = "#struct/" + prev.id; });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
})();
