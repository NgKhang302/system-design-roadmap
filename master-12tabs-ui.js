// ============================================================================
// UI CONTROLLER CHO TRUNG TÂM HỌC & GIẢI THÍCH 12 TAB BẢN CHÍNH (v10)
// ============================================================================
(function () {
  const STAGES = window.MASTER_12TABS_STAGES || [];
  const TABS = window.MASTER_12TABS || [];
  const TAB_BY_ID = {};
  TABS.forEach(t => { TAB_BY_ID[t.pageId] = t; });

  let activeTabPageId = null;
  let noteTimer = null;

  function statusKey(pageId) {
    return "tab_" + pageId;
  }

  function esc(s) {
    return window.SD_APP_BRIDGE ? window.SD_APP_BRIDGE.escapeHtml(s) : String(s || "");
  }

  function fmt(s) {
    return window.SD_APP_BRIDGE ? window.SD_APP_BRIDGE.formatRichMd(s) : String(s || "");
  }

  function fmtPlain(s) {
    return window.SD_APP_BRIDGE ? window.SD_APP_BRIDGE.formatInlineMd(s) : String(s || "");
  }

  function driveUrl(pageId) {
    return typeof window.getGDriveTabUrl === "function"
      ? window.getGDriveTabUrl(pageId)
      : `https://app.diagrams.net/#G1-3HvZJdlGnU8xmN8QwV3MDZMwWJt5fn3#%7B%22pageId%22%3A%22${encodeURIComponent(pageId)}%22%7D`;
  }

  function getTabStatus(pageId) {
    const b = window.SD_APP_BRIDGE;
    return b ? b.getStatus(statusKey(pageId)) : "todo";
  }

  function setTabStatus(pageId, val) {
    const b = window.SD_APP_BRIDGE;
    if (!b) return;
    b.setStatus(statusKey(pageId), val);
  }

  function getTabNote(pageId) {
    const b = window.SD_APP_BRIDGE;
    return b ? b.getNote(statusKey(pageId)) : "";
  }

  function setTabNote(pageId, val) {
    const b = window.SD_APP_BRIDGE;
    if (!b) return;
    b.setNote(statusKey(pageId), val);
  }

  function getTabChecks(pageId) {
    const b = window.SD_APP_BRIDGE;
    return b && typeof b.getChecks === "function" ? b.getChecks(statusKey(pageId)) : [];
  }

  function setTabChecks(pageId, arr) {
    const b = window.SD_APP_BRIDGE;
    if (!b || typeof b.setChecks !== "function") return;
    b.setChecks(statusKey(pageId), arr);
  }

  function statusBadgeText(s) {
    if (s === "done") return "✅ Đã làm chủ";
    if (s === "doing") return "🟡 Đang học";
    return "⬜ Chưa học";
  }

  function statusEmoji(s) {
    if (s === "done") return "✅";
    if (s === "doing") return "🟡";
    return "⬜";
  }

  function getNextRecommendedTab() {
    if (!TABS.length) return null;
    const doing = TABS.find(t => getTabStatus(t.pageId) === "doing");
    if (doing) return doing;
    const firstTodo = TABS.find(t => getTabStatus(t.pageId) !== "done");
    return firstTodo || TABS[TABS.length - 1];
  }

  window.getNextTabs12Target = getNextRecommendedTab;

  window.updateTabs12Stats = function () {
    let done = 0, doing = 0, notesCnt = 0;
    TABS.forEach(t => {
      const s = getTabStatus(t.pageId);
      if (s === "done") done++;
      else if (s === "doing") doing++;
      if (getTabNote(t.pageId).trim().length > 0) notesCnt++;
    });
    const elDone = document.getElementById("statDone");
    const elTotal = document.getElementById("statTotal");
    const elDoing = document.getElementById("statDoing");
    const elNotes = document.getElementById("statNotes");
    const elFill = document.getElementById("pFill");
    if (elDone) elDone.textContent = done;
    if (elTotal) elTotal.textContent = TABS.length;
    if (elDoing) elDoing.textContent = doing;
    if (elNotes) elNotes.textContent = notesCnt;
    const pct = TABS.length ? Math.round((done / TABS.length) * 100) : 0;
    if (elFill) elFill.style.width = pct + "%";

    const resumeBtn = document.getElementById("resumeLearnBtn");
    if (resumeBtn) {
      const next = getNextRecommendedTab();
      if (!next) {
        resumeBtn.textContent = "▶️ Bắt đầu học 12 Tab";
      } else if (done === TABS.length) {
        resumeBtn.textContent = "🎓 Xem lại Tab 12 · Master Map";
      } else if (done === 0 && doing === 0) {
        resumeBtn.textContent = `▶️ Bắt đầu ${next.tabCode} / 12`;
      } else {
        resumeBtn.textContent = `▶️ Học tiếp ${next.tabCode} / 12`;
      }
    }
  };

  function matchesTabSearch(tab, q) {
    if (!q) return true;
    const low = q.toLowerCase();
    const hay = [
      tab.tabCode, tab.title, tab.oneLineGoal, tab.diagramType,
      ...(tab.foundations || []).map(f => `${f.term} ${f.plain} ${f.whyHere}`),
      ...(tab.elements || []).map(e => `${e.label} ${e.whatWritten} ${e.explain}`),
      ...(tab.tradeoffs || []).map(x => `${x.pick} ${x.skip} ${x.why} ${x.cost || ""} ${x.whenSwitch || ""}`),
      ...(tab.qaDrills || []).map(x => `${x.q} ${x.a}`),
      ...(tab.masteryChecks || []),
      getTabNote(tab.pageId)
    ].join(" ").toLowerCase();
    return hay.includes(low);
  }

  window.renderTabs12Map = function (searchTerm) {
    const container = document.getElementById("mapTree");
    const nav = document.getElementById("mapQuickNav");
    if (!container) return;
    container.innerHTML = "";

    const nextTab = getNextRecommendedTab();
    const nextPageId = nextTab && getTabStatus(nextTab.pageId) !== "done" ? nextTab.pageId : null;

    // 1. Left Quick Nav (5 Stages)
    if (nav) {
      nav.innerHTML = "";
      const title = document.createElement("div");
      title.className = "mq-title";
      title.textContent = "5 Chặng · 12 Tab Bản Chính";
      nav.appendChild(title);

      const list = document.createElement("div");
      list.className = "mq-list";
      STAGES.forEach(st => {
        const stTabs = st.tabs.map(id => TAB_BY_ID[id]).filter(Boolean);
        const doneInSt = stTabs.filter(t => getTabStatus(t.pageId) === "done").length;
        const isDone = doneInSt === stTabs.length && stTabs.length > 0;
        const isCur = stTabs.some(t => t.pageId === nextPageId);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `mq-item${isCur ? " is-current" : ""}${isDone ? " is-done" : ""}`;
        btn.innerHTML = `
          <span class="mq-top">
            <span class="mq-code">${esc(st.code)}</span>
            <span class="mq-prog">${isDone ? "✓" : `${doneInSt}/${stTabs.length}`}</span>
          </span>
          <span class="mq-name">${esc(st.title)}</span>
        `;
        btn.addEventListener("click", () => {
          const target = document.getElementById("stageCard_" + st.id);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        list.appendChild(btn);
      });
      nav.appendChild(list);

      const tip = document.createElement("div");
      tip.className = "mq-tip";
      tip.innerHTML = `<strong>🎯 Cách học chuẩn 12 Tab:</strong><br/>1. Bấm <strong>🌐 Mở Drive ↗</strong> để 2 cửa sổ song song.<br/>2. Đọc <strong>Bước 1 (Nền)</strong> để hiểu hết chữ trong Tab.<br/>3. Soi <strong>Bước 2 (Từng Ô)</strong> &amp; <strong>Bước 3 (Trade-off)</strong>.<br/>4. Vượt <strong>Bước 4 (Hỏi vặn)</strong> &amp; tick đủ <strong>Bước 5 (Kiến thức cần đạt)</strong> rồi mới sang Tab tiếp theo!`;
      nav.appendChild(tip);
    }

    // 2. Top guide banner + 3-step beginner study flow
    const banner = document.createElement("div");
    banner.className = "t12-intro-banner";
    banner.innerHTML = `
      <div class="t12-intro-left">
        <div class="t12-intro-kicker">🧭 HƯỚNG DẪN TỰ HỌC 3 BƯỚC CHO NGƯỜI MỚI (TAB 01 → TAB 12)</div>
        <div class="t12-3steps-strip">
          <div class="t12-3step-pill"><strong>Bước A · Học Cuốn Chiếu:</strong> Mở lần lượt từ <strong>Tab 01 → 12</strong>, đọc <strong>Bước 0</strong> đầu trang để nắm Kiến trúc gốc thuần chuẩn trước.</div>
          <div class="t12-3step-pill"><strong>Bước B · Bấm Từ Là Hiểu:</strong> Gặp từ IT nào chưa rõ cứ bấm thẳng vào từ gạch chân để mở giải nghĩa 4 tầng bằng ví dụ đời thường.</div>
          <div class="t12-3step-pill"><strong>Bước C · Ghép &amp; Chốt:</strong> Mở song song Drive Draw.io, tự trả lời câu hỏi vặn &amp; tick đủ <strong>Kiến thức cần đạt</strong> rồi mới qua Tab sau!</div>
        </div>
      </div>
      <div class="t12-intro-actions">
        <a href="${driveUrl("p06_story")}" target="_blank" rel="noopener noreferrer" class="btn-ref btn-ref-drive">🌐 Mở Tab 01 Trên Drive ↗</a>
      </div>
    `;
    container.appendChild(banner);

    const sp = typeof window.getStructuresProgress === "function" ? window.getStructuresProgress() : { done: 0, total: 17 };
    const structBanner = document.createElement("div");
    structBanner.className = "t12-struct-banner";
    structBanner.innerHTML = `
      <div class="t12-struct-left">
        <div class="t12-struct-kicker">🔄 HỌC CUỐN CHIẾU 2 TẦNG · NẮM KIẾN TRÚC GỐC THUẦN CHUẨN → GHÉP NGAY VÀO TỪNG TAB</div>
        <div class="t12-struct-title">Thư Viện 17 Cấu Trúc Gốc (7 Sơ Đồ + 10 Kỹ Thuật Lõi · Sơ Đồ SVG Có Mũi Tên + Bảng Ánh Xạ Áp Dụng)</div>
        <div class="t12-struct-desc"><strong>Không cần cày hết 17 bài trước!</strong> Bạn cứ mở từ <strong>Tab 01 → Tab 12</strong>: ngay <strong>Bước 0 đầu mỗi Tab</strong> sẽ tự nhắc đúng <strong>1–4 Kiến Trúc Gốc</strong> cần nắm trước (gồm nỗi đau gốc → sơ đồ mũi tên song ngữ → dẫn đọc từng bước → bảng ánh xạ vào App Ghi Âm → tự kiểm tra 10 giây), học xong bấm quay lại ghép ngay!</div>
      </div>
      <div class="t12-struct-actions">
        <span class="sd-prog-chip">Đã nắm: <strong>${sp.done}/${sp.total}</strong></span>
        <button type="button" class="btn-ref btn-ref-struct" id="mapOpenStructBtn">🧱 Lộ Trình 17 Cấu Trúc →</button>
      </div>
    `;
    container.appendChild(structBanner);
    const mapStructBtn = structBanner.querySelector("#mapOpenStructBtn");
    if (mapStructBtn) mapStructBtn.addEventListener("click", () => { location.hash = "#structures"; });

    const why12 = document.createElement("details");
    why12.className = "t12-why12-box";
    why12.open = !searchTerm;
    why12.innerHTML = `
      <summary>
        <span>🔗 Tại sao phải dựng đủ 12 Tab &amp; Tab này hỗ trợ gì cho Tab kia? (Đọc 30 giây để thấy mạch logic)</span>
        <span style="font-size:12px; color:#94a3b8;">Thu gọn / Mở ▾</span>
      </summary>
      <div class="t12-why12-body">
        <div style="font-size:13.4px; line-height:1.55; color:var(--text);">Một hệ thống thật không thể nhét hết vào 1 hình vẽ vì sẽ rối mù. Kỹ sư chuyên nghiệp dựng tuần tự qua <strong>5 chặng dây chuyền</strong> — đầu ra của chặng trước là nguyên liệu của chặng sau:</div>
        <div class="t12-why12-grid">
          <div class="t12-why12-step"><strong>1. Chốt Phạm Vi → Vẽ Khung (Tab 01 → 02)</strong>Tab 01 cắt rõ tính năng MVP → Tab 02 mới chọn đúng 9 khối hạ tầng vừa khít, không thừa rác.</div>
          <div class="t12-why12-step"><strong>2. Chốt Dữ Liệu 19 Bảng (Tab 03 → 05)</strong>Có kho Postgres ở Tab 02 → Tab 03 chia 6 Cụm &amp; DBML → Tab 04–05 chốt từng cột của cả 19 bảng, Index &amp; 8 ENUM.</div>
          <div class="t12-why12-step"><strong>3. Vẽ Luồng Chạy &amp; Tự Cứu (Tab 06 → 07)</strong>Ghép 9 khối + 10 bảng cho chạy sống (Upload 202) → khóa 5 trạng thái &amp; Cron cứu kẹt &gt;15p.</div>
          <div class="t12-why12-step"><strong>4. Bọc Bảo Mật &amp; Offline (Tab 08 → 09)</strong>Khóa đăng nhập JWT/HMAC → dùng thẻ JWT đó vẽ rẽ nhánh IF/ELSE chống IDOR &amp; lưu SQLite khi mất 4G.</div>
          <div class="t12-why12-step"><strong>5. Zoom AI, Đặt Máy Thật &amp; Gom Tổng (Tab 10 → 12)</strong>Giải bài toán 8GB VRAM (Tab 10) → đặt lên 2 máy VPS + VPN (Tab 11) → gom thành Master Map 12 Task (Tab 12)!</div>
        </div>
      </div>
    `;
    container.appendChild(why12);

    // 3. Render 5 Stages × 12 Tab Cards
    const flow = document.createElement("div");
    flow.className = "rm-v-flow";
    let shownCount = 0;

    STAGES.forEach((st, idx) => {
      const visibleTabs = st.tabs
        .map(id => TAB_BY_ID[id])
        .filter(t => t && matchesTabSearch(t, searchTerm));
      if (!visibleTabs.length) return;
      shownCount += visibleTabs.length;

      const allStTabs = st.tabs.map(id => TAB_BY_ID[id]).filter(Boolean);
      const doneInSt = allStTabs.filter(t => getTabStatus(t.pageId) === "done").length;
      const isStDone = doneInSt === allStTabs.length && allStTabs.length > 0;

      const sec = document.createElement("section");
      sec.id = "stageCard_" + st.id;
      sec.className = `rm-ch-card${isStDone ? " is-ch-done" : ""}`;
      sec.innerHTML = `
        <div class="rm-ch-head" style="cursor:default;">
          <div class="rm-ch-toggle" style="cursor:default;">
            <div class="rm-ch-meta">
              <span class="rm-ch-badge">${esc(st.code)}</span>
              <span class="rm-ch-prog">${doneInSt} / ${allStTabs.length} Tab đã làm chủ</span>
            </div>
            <h3 class="rm-ch-title">${esc(st.title)}</h3>
            <div class="t12-stage-desc">${esc(st.desc)}</div>
          </div>
        </div>
      `;

      const body = document.createElement("div");
      body.className = "rm-ch-body";
      const listWrap = document.createElement("div");
      listWrap.className = "t12-card-list";

      visibleTabs.forEach(tab => {
        const s = getTabStatus(tab.pageId);
        const isNext = tab.pageId === nextPageId;
        const totalChk = (tab.masteryChecks || []).length;
        const doneChk = s === "done" ? totalChk : getTabChecks(tab.pageId).filter(i => i >= 0 && i < totalChk).length;
        const stItems = typeof window.getStructuresForTab === "function" ? window.getStructuresForTab(tab.pageId) : [];
        const stDone = stItems.filter(x => x.isDone).length;
        const stAllDone = stItems.length > 0 && stDone === stItems.length;
        const card = document.createElement("div");
        card.className = `t12-tab-card st-${s}${isNext ? " is-next" : ""}`;
        card.setAttribute("role", "button");
        card.tabIndex = 0;

        card.innerHTML = `
          <div class="t12-step-badge ${s === "done" ? "done" : ""}">${s === "done" ? "✓" : tab.step}</div>
          <div class="t12-card-main">
            <div class="t12-card-top">
              <span class="t12-tab-pill">${esc(tab.tabCode)} / 12</span>
              ${isNext ? `<span class="rm-next-pill">👉 HỌC TIẾP</span>` : ""}
              <span class="t12-status-pill st-${s}">${statusBadgeText(s)}</span>
              ${stItems.length ? `<span class="t12-orig-chip ${stAllDone ? "is-done" : ""}">🧱 Gốc: ${stDone}/${stItems.length}</span>` : ""}
            </div>
            <h4 class="t12-card-title">${esc(tab.title)}</h4>
            <p class="t12-card-goal">${esc(tab.oneLineGoal)}</p>
            ${tab.chain ? `<div class="t12-card-chain"><strong>➡️ Hỗ trợ Tab sau:</strong> ${fmtPlain(tab.chain.feedsTo)}</div>` : ""}
            <div class="t12-card-meta" style="margin-top:8px;">
              <span>🧱 ${(tab.foundations || []).length} kiến thức nền</span>
              <span>🔍 ${(tab.elements || []).length} mục chi tiết</span>
              <span>⚖️ ${(tab.tradeoffs || []).length} trade-off</span>
              <span>🎙️ ${(tab.qaDrills || []).length} câu hỏi vặn</span>
              <span>🎯 Cần đạt: <strong>${doneChk}/${totalChk}</strong></span>
            </div>
          </div>
          <div class="t12-card-actions">
            <a href="${driveUrl(tab.pageId)}" target="_blank" rel="noopener noreferrer" class="btn-ref btn-ref-drive js-stop-prop" title="Mở thẳng ${esc(tab.tabCode)} trên Google Drive Draw.io">🌐 Mở Drive ↗</a>
            <button type="button" class="btn-ref btn-ref-blue js-open-study">📖 Học &amp; Giải Thích →</button>
          </div>
        `;

        card.addEventListener("click", (e) => {
          if (e.target.closest(".js-stop-prop")) return;
          location.hash = `#tab/${tab.pageId}`;
        });
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            location.hash = `#tab/${tab.pageId}`;
          }
        });
        listWrap.appendChild(card);
      });

      body.appendChild(listWrap);
      sec.appendChild(body);
      flow.appendChild(sec);

      if (idx < STAGES.length - 1) {
        const conn = document.createElement("div");
        conn.className = "rm-ch-connector";
        conn.innerHTML = `<span class="rm-ch-connector-arrow">↓</span>`;
        flow.appendChild(conn);
      }
    });

    if (shownCount === 0) {
      const empty = document.createElement("div");
      empty.className = "rm-empty-search";
      empty.textContent = `Không tìm thấy Tab hoặc khái niệm nào khớp "${searchTerm}".`;
      container.appendChild(empty);
    } else {
      container.appendChild(flow);
    }
    window.updateTabs12Stats();
  };

  function renderTabSidebar() {
    const sb = document.getElementById("tabStudySidebar");
    if (!sb) return;
    sb.innerHTML = "";
    STAGES.forEach(st => {
      const grp = document.createElement("div");
      grp.className = "sb-group";
      const h = document.createElement("div");
      h.className = "sb-group-title";
      h.textContent = `${st.code} · ${st.title}`;
      grp.appendChild(h);

      st.tabs.forEach(pid => {
        const tab = TAB_BY_ID[pid];
        if (!tab) return;
        const s = getTabStatus(pid);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sb-item" + (pid === activeTabPageId ? " active" : "");
        btn.innerHTML = `<span>${statusEmoji(s)}</span><span><strong>${esc(tab.tabCode)}</strong> · ${esc(tab.title.split("—")[0].trim())}</span>`;
        btn.addEventListener("click", () => {
          sb.classList.remove("is-mobile-open");
          location.hash = `#tab/${pid}`;
        });
        grp.appendChild(btn);
      });
      sb.appendChild(grp);
    });
  }

  function syncTabStatusButtons(s) {
    document.querySelectorAll("#viewTabStudy .t12-st-btn").forEach(btn => {
      btn.className = "st-btn t12-st-btn";
      if (btn.dataset.status === s) btn.classList.add(`active-${s}`);
    });
  }

  window.openTabStudyView = function (pageId) {
    const tab = TAB_BY_ID[pageId] || TABS[0];
    if (!tab) return;
    activeTabPageId = tab.pageId;

    document.getElementById("viewMap").classList.add("hidden");
    const vs = document.getElementById("viewStructures");
    if (vs) vs.classList.add("hidden");
    const view = document.getElementById("viewTabStudy");
    view.classList.remove("hidden");

    const curS = getTabStatus(tab.pageId);
    if (curS === "todo") {
      setTabStatus(tab.pageId, "doing");
    }

    const stage = STAGES.find(st => st.id === tab.stageId);
    const idx = TABS.findIndex(t => t.pageId === tab.pageId);
    const prevTab = idx > 0 ? TABS[idx - 1] : null;
    const nextTab = idx < TABS.length - 1 ? TABS[idx + 1] : null;
    const main = document.getElementById("tabStudyMain");

    const foundHtml = (tab.foundations || []).map((f, i) => `
      <div class="t12-found-card">
        <div class="t12-found-term"><span class="t12-num-chip">${i + 1}</span> ${fmtPlain(f.term)}</div>
        <div class="t12-found-plain">${fmt(f.plain)}</div>
        <div class="t12-found-where"><strong>📍 Dùng ở đâu trên ${esc(tab.tabCode)}:</strong> ${fmt(f.whyHere)}</div>
      </div>
    `).join("");

    const elemHtml = (tab.elements || []).map((el, i) => `
      <div class="t12-elem-card">
        <div class="t12-elem-head">
          <span class="t12-elem-idx">Ô / Luồng ${i + 1}</span>
          <h4 class="t12-elem-title">${fmt(el.label)}</h4>
        </div>
        <div class="t12-elem-quote"><strong>📝 Chữ gốc trên bản vẽ:</strong> ${fmt(el.whatWritten)}</div>
        ${el.summary ? `<div class="t12-elem-summary"><strong>🎯 Tóm lại ô này làm cái gì:</strong> ${fmt(el.summary)}</div>` : ""}
        ${el.flow ? `<div class="t12-elem-flow"><strong>➡️ Luồng chạy &amp; Mũi tên suy ra:</strong> ${fmt(el.flow)}</div>` : ""}
        <div class="t12-elem-explain"><strong>💡 Hiểu sâu bản chất &amp; Tại sao viết vậy:</strong> ${fmt(el.explain)}</div>
      </div>
    `).join("");

    const tldrHtml = tab.tldrFlow ? `
      <div class="t12-tldr-box">
        <div class="t12-tldr-kicker">🗺️ TÓM TẮT TOÀN TRANG TRONG 30 GIÂY · MẠCH SUY RA 1 DÒNG</div>
        <div class="t12-tldr-chain">${fmt(tab.tldrFlow.chain)}</div>
        <div class="t12-tldr-takeaway"><strong>✅ Chốt lại:</strong> ${fmt(tab.tldrFlow.takeaway)}</div>
      </div>` : "";

    const tradeHtml = (tab.tradeoffs || []).map((tr, idx) => `
      <div class="t12-trade-card">
        <div class="t12-trade-num">Quyết định #${idx + 1}</div>
        <div class="t12-trade-compare">
          <div class="t12-trade-pick">
            <div class="t12-trade-lbl c-green">✅ CHỌN DÙNG</div>
            <div>${fmt(tr.pick)}</div>
          </div>
          <div class="t12-trade-skip">
            <div class="t12-trade-lbl c-rose">❌ KHÔNG CHỌN</div>
            <div>${fmt(tr.skip)}</div>
          </div>
        </div>
        <div class="t12-trade-body">
          <div class="t12-trade-row t12-trade-why"><strong>🎯 Tại sao kỹ thuật này PHÙ HỢP với dự án mình:</strong> ${fmt(tr.why)}</div>
          ${tr.cost ? `<div class="t12-trade-row t12-trade-cost"><strong>⚠️ Tính Trade-off (Cái giá / Nhược điểm phải chấp nhận):</strong> ${fmt(tr.cost)}</div>` : ""}
          ${tr.whenSwitch ? `<div class="t12-trade-row t12-trade-switch"><strong>📈 Khi nào mới đổi sang phương án kia:</strong> ${fmt(tr.whenSwitch)}</div>` : ""}
        </div>
      </div>
    `).join("");

    const dangerHtml = (tab.ifMissing || []).map(d => `<li>${fmt(d)}</li>`).join("");

    const qaHtml = (tab.qaDrills || []).map((qa, i) => `
      <div class="t12-qa-card">
        <div class="t12-qa-q"><strong>❓ Câu hỏi vặn ${i + 1}:</strong> ${fmt(qa.q)}</div>
        <div style="margin-top:8px;">
          <button type="button" class="btn-flip-ans js-flip-qa" data-idx="${i}" aria-expanded="false">👁️ Lật xem cách trả lời chuẩn kỹ sư</button>
        </div>
        <div class="quiz-answer-box hidden" id="t12QaAns_${i}">
          <div class="quiz-ans-label">✅ Cách giải thích ăn điểm:</div>
          <div>${fmt(qa.a)}</div>
        </div>
      </div>
    `).join("");

    const checksList = tab.masteryChecks || [];
    const savedChecked = new Set(
      getTabStatus(tab.pageId) === "done"
        ? checksList.map((_, i) => i)
        : getTabChecks(tab.pageId).filter(i => i >= 0 && i < checksList.length)
    );
    const checksHtml = checksList.map((text, i) => {
      const isChecked = savedChecked.has(i);
      return `
        <label class="check-row${isChecked ? " checked" : ""}" data-chk-idx="${i}">
          <input type="checkbox" class="js-t12-chk" data-chk-idx="${i}" ${isChecked ? "checked" : ""} />
          <span>${fmt(text)}</span>
        </label>
      `;
    }).join("");

    const dbmlHtml = tab.dbmlSample ? `
      <div style="margin-top:16px;">
        <div class="cmd-head">
          <h4 class="sec-title c-purple" style="margin:0;">📐 Mẫu Cú Pháp DBML Chuẩn (Dán thẳng vào dbdiagram.io để tự vẽ &amp; xuất SQL)</h4>
          <button type="button" id="t12CopyDbmlBtn" class="btn-copy-sm">📋 Copy DBML</button>
        </div>
        <pre class="code-box" id="t12DbmlCode">${esc(tab.dbmlSample)}</pre>
      </div>` : "";

    const sqlBtnHtml = (tab.sqlTables && tab.sqlTables.length)
      ? `<button type="button" id="t12OpenSqlBtn" class="btn-ref btn-ref-green">🗄️ Soi ${tab.sqlTables.length} Bảng SQL &amp; 8 ENUM</button>`
      : "";

    const chainHtml = tab.chain ? `
      <div class="t12-chain-strip">
        <div class="t12-chain-cell">
          <div class="t12-chain-lbl c-cyan">⬅️ Nhận đầu vào từ Tab trước</div>
          <div>${fmt(tab.chain.fromTab)}</div>
        </div>
        <div class="t12-chain-cell">
          <div class="t12-chain-lbl c-gold">🎯 Tại sao phải dựng riêng ${esc(tab.tabCode)}?</div>
          <div>${fmt(tab.chain.whyNeed)}</div>
        </div>
        <div class="t12-chain-cell">
          <div class="t12-chain-lbl c-green">➡️ Hỗ trợ cho Tab tiếp theo</div>
          <div>${fmt(tab.chain.feedsTo)}</div>
        </div>
      </div>` : "";

    const step0Items = typeof window.getStructuresForTab === "function" ? window.getStructuresForTab(tab.pageId) : [];
    const step0DoneCount = step0Items.filter(x => x.isDone).length;
    const step0Html = step0Items.length ? `
      <section id="t12Step0" class="l-card t12-step0-card">
        <div class="nhip-kicker">🔄 BƯỚC 0 · HỌC CUỐN CHIẾU — NẮM ${step0Items.length} KIẾN TRÚC GỐC NÀY TRƯỚC KHI ĐỌC ${esc(tab.tabCode.toUpperCase())} (${step0DoneCount}/${step0Items.length} ĐÃ NẮM)</div>
        <h3 class="sec-title c-gold">🧱 Kiến Trúc Gốc Thuần Chuẩn Làm Nền Cho Trang Này</h3>
        <p class="t12-step0-intro">Học <strong>sơ đồ kiến trúc gốc thuần lý thuyết</strong> trước rồi xem bảng ánh xạ lắp vào <strong>${esc(tab.tabCode)}</strong> — bấm xong có nút quay thẳng lại trang này!</p>
        <div class="t12-step0-grid">
          ${step0Items.map(st => `
            <div class="t12-step0-item ${st.isDone ? "is-done" : ""}">
              <div class="t12-step0-top">
                <span class="sd-code-pill ${st.group === "grp_diagrams" ? "pill-cyan" : "pill-amber"}">${esc(st.code)}</span>
                <span class="sd-st-badge ${st.isDone ? "st-done" : ""}">${st.isDone ? "✅ Đã nắm" : "⬜ Học trước"}</span>
              </div>
              <div class="t12-step0-title">${esc(st.title)}</div>
              <div class="t12-step0-tag">${esc(st.tagline)}</div>
              <button type="button" class="btn-ref btn-ref-struct js-open-step0-struct" data-struct-id="${esc(st.id)}">📐 Học Kiến Trúc Gốc → Áp Dụng</button>
            </div>
          `).join("")}
        </div>
      </section>` : "";

    main.innerHTML = `
      <div class="lesson-top-nav">
        <div class="lesson-top-left">
          <button type="button" id="t12BackBtn" class="btn-back">← Về Bản Đồ 12 Tab</button>
          <button type="button" id="t12ToggleSbBtn" class="btn-back mobile-only-btn">☰ 12 Tab</button>
        </div>
        <div class="lesson-status-bar" role="group" aria-label="Trạng thái làm chủ Tab">
          <button type="button" class="st-btn t12-st-btn" data-status="todo">⬜ Chưa học</button>
          <button type="button" class="st-btn t12-st-btn" data-status="doing">🟡 Đang học</button>
          <button type="button" class="st-btn t12-st-btn" data-status="done">✅ Đã làm chủ</button>
        </div>
      </div>

      <header class="lesson-hero">
        <div class="l-breadcrumb">${esc(stage ? stage.code + " · " + stage.title : "")} · ${esc(tab.tabCode)} / ${TABS.length}</div>
        <h2>${esc(tab.tabCode)}: ${esc(tab.title)}</h2>
        <div class="l-focus-box"><strong>🎯 Mục tiêu sau khi học xong trang này:</strong> ${fmt(tab.oneLineGoal)}</div>
        ${chainHtml}
        <div class="quick-drive-bar">
          <span class="quick-drive-label">📐 Mở song song bản vẽ thật rồi học từ Bước 0 → 5:</span>
          <a href="${driveUrl(tab.pageId)}" target="_blank" rel="noopener noreferrer" class="btn-ref btn-ref-drive">🌐 Mở Thẳng ${esc(tab.tabCode)} Trên Draw.io Drive ↗</a>
          <button type="button" id="t12PreviewModalBtn" class="btn-ref btn-ref-blue">📋 Xem Sơ Đồ Ngay Tại Đây</button>
          ${sqlBtnHtml}
        </div>
        <div class="t12-how-strip">
          <div><strong class="c-cyan">📐 Loại sơ đồ:</strong> ${esc(tab.diagramType)}</div>
          <div style="margin-top:4px;"><strong class="c-gold">👀 Cách nhìn trang này:</strong> ${fmt(tab.howToRead)}</div>
        </div>
      </header>

      <nav class="lesson-jump-bar" aria-label="Nhảy nhanh tới các bước học Tab">
        ${step0Items.length ? `<button type="button" class="jump-pill js-t12-jump" data-target="t12Step0">🔄 0. Kiến trúc gốc (${step0DoneCount}/${step0Items.length})</button>` : ""}
        <button type="button" class="jump-pill js-t12-jump" data-target="t12Step1">🧱 1. Kiến thức nền (${(tab.foundations || []).length})</button>
        <button type="button" class="jump-pill js-t12-jump" data-target="t12Step2">🔍 2. Tóm tắt &amp; Luồng từng Ô (${(tab.elements || []).length})</button>
        <button type="button" class="jump-pill js-t12-jump" data-target="t12Step3">⚖️ 3. Công nghệ &amp; Trade-off (${(tab.tradeoffs || []).length})</button>
        <button type="button" class="jump-pill js-t12-jump" data-target="t12Step4">🎙️ 4. Bị hỏi vặn (${(tab.qaDrills || []).length})</button>
        <button type="button" class="jump-pill js-t12-jump" data-target="t12Step5">🎯 5. Kiến thức cần đạt (${checksList.length})</button>
      </nav>

      ${step0Html}

      <!-- BƯỚC 1: KIẾN THỨC NỀN BẮT BUỘC TRONG ĐÚNG TAB NÀY -->
      <section id="t12Step1" class="l-card">
        <div class="nhip-kicker">BƯỚC 1 · NẮM CHẮC KIẾN THỨC NỀN CÓ XUẤT HIỆN TRONG ${esc(tab.tabCode.toUpperCase())} (ĐỌC TRƯỚC ĐỂ KHÔNG MÙ CHỮ)</div>
        <h3 class="sec-title c-cyan">🧱 Các Khái Niệm &amp; Thuật Ngữ Nền Phải Biết Cho Trang Này</h3>
        <div class="t12-found-grid">${foundHtml}</div>
        ${dbmlHtml}
      </section>

      <!-- BƯỚC 2: TÓM TẮT TOÀN TRANG + GIẢI PHẪU 4 LỚP TỪNG Ô / BẢNG & MŨI TÊN -->
      <section id="t12Step2" class="l-card deepdive-card">
        <div class="nhip-kicker">BƯỚC 2 · ĐỐI CHIẾU 1-ĐỐI-1: TÓM LẠI LÀM GÌ → LUỒNG CHẠY &amp; SUY RA → BẢN CHẤT (${esc(tab.tabCode.toUpperCase())})</div>
        <h3 class="sec-title c-blue">🔍 Mạch Suy Ra Toàn Trang &amp; Giải Phẫu Từng Ô Khối / Từng Bảng</h3>
        ${tldrHtml}
        <div class="t12-elem-list">${elemHtml}</div>
      </section>

      <!-- BƯỚC 3: LỰA CHỌN CÔNG NGHỆ, TẠI SAO PHÙ HỢP & TÍNH TRADE-OFF THẬT -->
      <section id="t12Step3" class="l-card">
        <div class="nhip-kicker">BƯỚC 3 · TƯ DUY CHỌN CÔNG NGHỆ &amp; ĐÁNH ĐỔI (CHỌN A BỎ B · TẠI SAO PHÙ HỢP · CÁI GIÁ PHẢI TRẢ · MỐC NÂNG CẤP)</div>
        <h3 class="sec-title c-amber">⚖️ Lựa Chọn Công Nghệ &amp; Tính Trade-off Trên ${esc(tab.tabCode)}</h3>
        <div class="t12-trade-list">${tradeHtml}</div>
        <div class="dissect-block" style="margin-top:16px;">
          <h4 class="c-rose">💥 Nếu Xóa Hoặc Vẽ Sai Chỗ Này Thì Hệ Thống Chết Ở Đâu?</h4>
          <ul class="dissect-danger-list">${dangerHtml}</ul>
        </div>
      </section>

      <!-- BƯỚC 4: BỊ CHỈ TAY HỎI VẶN + AI COACH -->
      <section id="t12Step4" class="l-card assign-card">
        <div class="nhip-kicker">BƯỚC 4 · THỬ THÁCH "BỊ CHỈ TAY HỎI VẶN" (NHÌN BẢN VẼ DRIVE &amp; TỰ TRẢ LỜI TRƯỚC KHI LẬT!)</div>
        <div class="assign-head">
          <h3 class="sec-title c-gold" style="margin:0;">🎙️ Luyện Giải Thích Nguyên ${esc(tab.tabCode)} Như Kỹ Sư Thật</h3>
          <button type="button" id="t12CopyAiQuizBtn" class="btn-ref btn-ref-gold">💬 Copy Prompt Nhờ AI Hỏi Xoáy Tab Này</button>
        </div>
        <div class="t12-qa-list">${qaHtml}</div>
      </section>

      <!-- BƯỚC 5: CỔNG KIẾN THỨC CẦN ĐẠT (MASTER GATE TRƯỚC KHI QUA TAB SAU) + GHI CHÚ -->
      <section id="t12Step5" class="l-card gate-card">
        <div class="nhip-kicker">BƯỚC 5 · CỔNG KIẾN THỨC CẦN ĐẠT (PHẢI TỰ GIẢI THÍCH TRÔI CHẢY ĐỦ CÁC MỤC NÀY RỒI MỚI SANG TAB TIẾP THEO!)</div>
        <div class="gate-head">
          <h3 class="sec-title c-green" style="margin:0;">🎯 Kiến Thức Cần Đạt Của ${esc(tab.tabCode)}</h3>
          <span id="t12GateBadge" class="gate-badge">0 / ${checksList.length}</span>
        </div>
        <p style="font-size:13.2px; color:var(--text-muted); margin-bottom:12px;">Nhìn bản vẽ thật trên Drive (tắt chữ giải thích đi) — tiêu chí nào bạn <strong>tự chỉ tay nói lại trôi chảy được</strong> thì tick vào ô đó. Tick đủ 100% sẽ tự mở khóa nút sang Tab kế tiếp!</p>
        <div class="checklist-wrap" id="t12CheckList">${checksHtml}</div>

        <div class="t12-note-wrap">
          <div class="note-head" style="margin-top:18px;">
            <h4 class="sec-title c-gold" style="margin:0; font-size:14px;">📝 Ghi chú tự tóm tắt ${esc(tab.tabCode)} bằng lời của bạn</h4>
            <span id="t12SaveBadge" class="save-badge">Đã lưu tự động ✓</span>
          </div>
          <textarea id="t12NoteArea" class="note-area" style="min-height:105px;" placeholder="Ghi lại 2–3 ý quan trọng nhất của ${esc(tab.tabCode)} hoặc chỗ bạn còn thắc mắc...">${esc(getTabNote(tab.pageId))}</textarea>
        </div>
      </section>

      <footer class="lesson-footer">
        <button type="button" id="t12PrevBtn" class="btn-nav" ${prevTab ? "" : "disabled"}>${prevTab ? `← Bước ${prevTab.step}: ${esc(prevTab.tabCode)}` : "← Bước đầu tiên"}</button>
        <div style="text-align:center;">
          <div class="l-prog-label">Bước ${tab.step} / ${TABS.length} · ${esc(tab.tabCode)}</div>
          <div id="t12GateHint" class="gate-hint"></div>
        </div>
        <button type="button" id="t12NextBtn" class="btn-nav btn-nav-primary"></button>
      </footer>
    `;

    function refreshGateUI(autoUpdateStatus) {
      const checkedIndices = [];
      main.querySelectorAll(".js-t12-chk").forEach(cb => {
        const idxVal = Number(cb.dataset.chkIdx);
        const row = cb.closest(".check-row");
        if (cb.checked) {
          checkedIndices.push(idxVal);
          if (row) row.classList.add("checked");
        } else {
          if (row) row.classList.remove("checked");
        }
      });
      const total = checksList.length;
      const doneCnt = checkedIndices.length;
      const allChecked = total === 0 || doneCnt === total;

      if (autoUpdateStatus) {
        setTabChecks(tab.pageId, checkedIndices);
        if (allChecked) {
          setTabStatus(tab.pageId, "done");
        } else if (getTabStatus(tab.pageId) === "done") {
          setTabStatus(tab.pageId, "doing");
        }
        syncTabStatusButtons(getTabStatus(tab.pageId));
        renderTabSidebar();
      }

      const isUnlocked = allChecked || getTabStatus(tab.pageId) === "done";
      const badge = document.getElementById("t12GateBadge");
      const hint = document.getElementById("t12GateHint");
      const nextBtn = document.getElementById("t12NextBtn");

      if (badge) {
        badge.textContent = isUnlocked ? `${total} / ${total} · ĐÃ ĐẠT ✓` : `${doneCnt} / ${total} tiêu chí`;
        badge.className = "gate-badge" + (isUnlocked ? " passed" : "");
      }
      if (nextBtn) {
        nextBtn.disabled = !isUnlocked;
        if (isUnlocked) {
          nextBtn.textContent = nextTab
            ? `✅ Đã đạt & Sang Bước ${nextTab.step}: ${nextTab.tabCode} →`
            : "🎓 Hoàn Thành 12/12 Tab System Design!";
        } else {
          nextBtn.textContent = nextTab
            ? `🔒 Đạt ${doneCnt}/${total} để sang ${nextTab.tabCode}`
            : `🔒 Đạt ${doneCnt}/${total} để tốt nghiệp`;
        }
      }
      if (hint) {
        if (isUnlocked) {
          hint.textContent = "Đã mở khóa! Sẵn sàng chuyển sang bước tiếp theo.";
          hint.className = "gate-hint ok";
        } else {
          hint.textContent = `Tick đủ ${total - doneCnt} tiêu chí còn lại ở Bước 5 (hoặc bấm "✅ Đã làm chủ") để đi tiếp.`;
          hint.className = "gate-hint";
        }
      }
    }

    syncTabStatusButtons(getTabStatus(tab.pageId));
    renderTabSidebar();
    refreshGateUI(false);

    // Wire events
    document.getElementById("t12BackBtn").addEventListener("click", () => {
      if (window.SD_APP_BRIDGE) window.SD_APP_BRIDGE.goHomeToTabs12();
    });
    const sbBtn = document.getElementById("t12ToggleSbBtn");
    if (sbBtn) {
      sbBtn.addEventListener("click", () => {
        document.getElementById("tabStudySidebar").classList.toggle("is-mobile-open");
      });
    }
    document.getElementById("t12PreviewModalBtn").addEventListener("click", () => {
      if (window.SD_APP_BRIDGE) window.SD_APP_BRIDGE.openInspector("report", tab.pageId, tab.sqlTables || []);
    });
    const sqlBtn = document.getElementById("t12OpenSqlBtn");
    if (sqlBtn) {
      sqlBtn.addEventListener("click", () => {
        if (window.SD_APP_BRIDGE) window.SD_APP_BRIDGE.openInspector("db", "p02_db_5c", tab.sqlTables || []);
      });
    }
    const copyDbmlBtn = document.getElementById("t12CopyDbmlBtn");
    if (copyDbmlBtn && tab.dbmlSample) {
      copyDbmlBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(tab.dbmlSample).then(() => {
            copyDbmlBtn.textContent = "✅ Đã Copy DBML!";
            setTimeout(() => { copyDbmlBtn.textContent = "📋 Copy DBML"; }, 2000);
          });
        }
      });
    }
    main.querySelectorAll(".js-t12-chk").forEach(cb => {
      cb.addEventListener("change", () => refreshGateUI(true));
    });
    main.querySelectorAll(".t12-st-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const stVal = btn.dataset.status;
        setTabStatus(tab.pageId, stVal);
        if (stVal === "done") {
          const allIdx = checksList.map((_, i) => i);
          setTabChecks(tab.pageId, allIdx);
          main.querySelectorAll(".js-t12-chk").forEach(cb => { cb.checked = true; });
        } else if (stVal === "todo") {
          setTabChecks(tab.pageId, []);
          main.querySelectorAll(".js-t12-chk").forEach(cb => { cb.checked = false; });
        }
        syncTabStatusButtons(stVal);
        renderTabSidebar();
        refreshGateUI(false);
      });
    });
    main.querySelectorAll(".js-t12-jump").forEach(btn => {
      btn.addEventListener("click", () => {
        const el = document.getElementById(btn.dataset.target);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    main.querySelectorAll(".js-open-step0-struct").forEach(btn => {
      btn.addEventListener("click", () => {
        location.hash = `#struct/${btn.dataset.structId}?from=${encodeURIComponent(tab.pageId)}`;
      });
    });
    main.querySelectorAll(".js-flip-qa").forEach(btn => {
      btn.addEventListener("click", () => {
        const box = document.getElementById("t12QaAns_" + btn.dataset.idx);
        if (!box) return;
        const hidden = box.classList.toggle("hidden");
        btn.setAttribute("aria-expanded", String(!hidden));
        btn.textContent = hidden ? "👁️ Lật xem cách trả lời chuẩn kỹ sư" : "🙈 Ẩn đáp án";
      });
    });
    const noteEl = document.getElementById("t12NoteArea");
    if (noteEl) {
      noteEl.addEventListener("input", () => {
        const badge = document.getElementById("t12SaveBadge");
        if (badge) badge.textContent = "Đang lưu...";
        clearTimeout(noteTimer);
        noteTimer = setTimeout(() => {
          setTabNote(tab.pageId, noteEl.value);
          if (badge) badge.textContent = "Đã lưu tự động ✓";
        }, 250);
      });
    }
    const copyBtn = document.getElementById("t12CopyAiQuizBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const userNote = noteEl ? noteEl.value.trim() : "";
        const msg = [
          `Mình vừa học xong **${tab.tabCode}: ${tab.title}** (Bước ${tab.step}/12) trên bản vẽ gốc Draw.io:`,
          userNote ? `- Ghi chú tự tóm tắt của mình:\n${userNote}` : `- (Mình đã đọc xong Kiến thức nền, từng Ô/Bảng và Trade-off của ${tab.tabCode})`,
          `- Nhờ bạn đóng vai Tech Lead/Giảng viên **chỉ tay hỏi xoáy mình TỪNG CÂU MỘT** theo đúng bộ ${checksList.length} tiêu chí Kiến thức cần đạt của ${tab.tabCode} cho tới khi mình giải thích trôi chảy 100%!`
        ].join("\n");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg).then(() => {
            copyBtn.textContent = "✅ Đã Copy! Dán vào chat để AI hỏi xoáy";
            setTimeout(() => { copyBtn.textContent = "💬 Copy Prompt Nhờ AI Hỏi Xoáy Tab Này"; }, 2400);
          }).catch(() => window.prompt("Copy đoạn này dán vào chat:", msg));
        } else {
          window.prompt("Copy đoạn này dán vào chat:", msg);
        }
      });
    }
    document.getElementById("t12PrevBtn").addEventListener("click", () => {
      if (prevTab) location.hash = `#tab/${prevTab.pageId}`;
    });
    document.getElementById("t12NextBtn").addEventListener("click", () => {
      if (document.getElementById("t12NextBtn").disabled) return;
      setTabStatus(tab.pageId, "done");
      setTabChecks(tab.pageId, checksList.map((_, i) => i));
      syncTabStatusButtons("done");
      renderTabSidebar();
      if (nextTab) {
        location.hash = `#tab/${nextTab.pageId}`;
      } else {
        if (window.SD_APP_BRIDGE) window.SD_APP_BRIDGE.goHomeToTabs12();
      }
    });

    window.scrollTo({ top: 0, behavior: "instant" });
  };
})();
