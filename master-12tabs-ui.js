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
        resumeBtn.textContent = `▶️ Bắt đầu học ${TABS.length} Tab`;
      } else if (done === TABS.length) {
        resumeBtn.textContent = "🎓 Xem lại Tab 07 · System Architecture";
      } else if (done === 0 && doing === 0) {
        resumeBtn.textContent = `▶️ Bắt đầu ${next.tabCode} / ${TABS.length}`;
      } else {
        resumeBtn.textContent = `▶️ Học tiếp ${next.tabCode} / ${TABS.length}`;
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

    // 1. Left Quick Nav (3 Groups)
    if (nav) {
      nav.innerHTML = "";
      const title = document.createElement("div");
      title.className = "mq-title";
      title.textContent = `3 Nhóm · ${TABS.length} Tab Thực Chiến`;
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
      tip.innerHTML = `<strong>🎯 Cách học chuẩn ${TABS.length} Tab (3 Nhóm):</strong><br/>1. Bấm <strong>🌐 Mở Drive ↗</strong> để 2 cửa sổ song song.<br/>2. Đọc <strong>Bước 1 (Nền)</strong> để hiểu hết chữ trong Tab.<br/>3. Soi <strong>Bước 2 (Từng Ô)</strong> &amp; <strong>Bước 3 (Trade-off)</strong>.<br/>4. Vượt <strong>Bước 4 (Hỏi vặn)</strong> &amp; tick đủ <strong>Bước 5 (Kiến thức cần đạt)</strong> rồi sang Tab tiếp theo!`;
      nav.appendChild(tip);
    }

    // Helper: check if a roadmap step (struct or tab) is done & build its hash
    function isRoadmapStepDone(step) {
      if (step.type === "struct") {
        const b = window.SD_APP_BRIDGE;
        return b ? b.getStatus("struct_" + step.id) === "done" : false;
      }
      return getTabStatus(step.id) === "done";
    }
    function roadmapStepHash(step) {
      if (step.type === "struct") {
        return step.fromTab ? `#struct/${step.id}?from=${encodeURIComponent(step.fromTab)}` : `#struct/${step.id}`;
      }
      return `#tab/${step.id}`;
    }

    const ROADMAP = Array.isArray(window.SD_LEARNING_ROADMAP) ? window.SD_LEARNING_ROADMAP : [];
    const flatSteps = ROADMAP.flatMap(ch => ch.steps || []);
    const doneStepsTotal = flatSteps.filter(isRoadmapStepDone).length;
    const totalStepsAll = flatSteps.length;
    const rmPct = totalStepsAll ? Math.round((doneStepsTotal / totalStepsAll) * 100) : 0;
    const firstTodoStep = flatSteps.find(st => !isRoadmapStepDone(st)) || flatSteps[0] || null;

    window.getNextRoadmapHash = function () {
      if (firstTodoStep) return roadmapStepHash(firstTodoStep);
      return "#tab/p06_story";
    };

    // 2. Unified Interactive 5-Stage Standard System Design Roadmap (Auto-ticks as you learn!)
    if (ROADMAP.length && !searchTerm) {
      const rmPanel = document.createElement("section");
      rmPanel.id = "sdRoadmapTracker";
      rmPanel.className = "t12-roadmap-panel";

      const stagesHtml = ROADMAP.map(ch => {
        const stList = ch.steps || [];
        const stDoneCount = stList.filter(isRoadmapStepDone).length;
        const chComplete = stList.length > 0 && stDoneCount === stList.length;

        const pillsHtml = stList.map((step, sIdx) => {
          const done = isRoadmapStepDone(step);
          const isNextStep = firstTodoStep && firstTodoStep.type === step.type && firstTodoStep.id === step.id;
          const icon = done ? "✅" : (isNextStep ? "👉" : (step.type === "struct" ? "🧱" : "📘"));
          const kindCls = step.type === "struct" ? "rm-pill-struct" : "rm-pill-tab";
          const stateCls = done ? "is-done" : (isNextStep ? "is-next" : "");
          const arrow = sIdx < stList.length - 1 ? `<span class="rm-step-arrow" aria-hidden="true">→</span>` : "";
          return `<button type="button" class="rm-step-pill ${kindCls} ${stateCls}" data-hash="${esc(roadmapStepHash(step))}" title="${done ? "Đã xong" : "Bấm để học ngay"}"><span>${icon}</span><span>${esc(step.label)}</span></button>${arrow}`;
        }).join("");

        return `
          <div class="rm-stage-row ${chComplete ? "is-complete" : ""}">
            <div class="rm-stage-top">
              <div class="rm-stage-left">
                <span class="rm-stage-badge ${chComplete ? "is-complete" : ""}">${chComplete ? "✓ " : ""}${esc(ch.code)}</span>
                <strong class="rm-stage-title">${esc(ch.title)}</strong>
                <span class="rm-stage-time">⏱️ ${esc(ch.time)}</span>
              </div>
              <span class="rm-stage-prog ${chComplete ? "is-complete" : ""}">${chComplete ? "✅ XONG CHẶNG" : `${stDoneCount}/${stList.length} bước`}</span>
            </div>
            <div class="rm-steps-trail">${pillsHtml}</div>
            <div class="rm-stage-gate"><strong>🎯 Cổng qua ${esc(ch.code)}:</strong> ${esc(ch.gate)}</div>
          </div>
        `;
      }).join("");

      const structTotal = Array.isArray(window.SD_STRUCTURES) ? window.SD_STRUCTURES.length : 17;
      rmPanel.innerHTML = `
        <div class="rm-panel-head">
          <div class="rm-panel-head-left">
            <div class="t12-intro-kicker">🗺️ LỘ TRÌNH HỌC SYSTEM DESIGN CHUẨN 3 NHÓM · ĐÚNG 7 LOẠI SƠ ĐỒ (0 RÁC)</div>
            <h3 class="rm-panel-title">Đi Trọn ${totalStepsAll} Bước (${structTotal} Kiến Trúc Gốc + ${TABS.length} Tab Dự Án · Tổng ~5 Giờ)</h3>
            <p class="rm-panel-sub">Đi đúng quy trình thực chiến từ trái sang phải: <strong>Nhóm 1 (Use Case &amp; Wireframe) → Nhóm 2 (Flowchart &amp; State) → Nhóm 3 (ERD, Sequence &amp; Architecture + AI Pipeline)</strong>. Học xong bước nào ô đó <strong>tự động chuyển xanh ✅</strong> và mở bước kế tiếp!</p>
          </div>
          <div class="rm-panel-head-actions">
            <div class="rm-panel-meter">
              <span>Tiến độ trọn lộ trình: <strong>${doneStepsTotal}/${totalStepsAll} (${rmPct}%)</strong></span>
              <div class="rm-meter-bar"><div class="rm-meter-fill" style="width:${rmPct}%"></div></div>
            </div>
            <div class="rm-panel-btns">
              ${firstTodoStep ? `<button type="button" class="btn-ref btn-ref-green" id="rmNextStepBtn">👉 Học tiếp: ${esc(firstTodoStep.label)}</button>` : `<span class="rm-stage-prog is-complete">🎓 ĐÃ HOÀN THÀNH 100% LỘ TRÌNH!</span>`}
              <button type="button" class="btn-ref btn-ref-struct" id="mapOpenStructBtn">🧱 ${structTotal} Kiến Trúc Gốc</button>
              <a href="${driveUrl("p06_story")}" target="_blank" rel="noopener noreferrer" class="btn-ref btn-ref-drive">🌐 Mở Drive Draw.io ↗</a>
            </div>
          </div>
        </div>
        <div class="rm-stages-list">${stagesHtml}</div>
      `;
      container.appendChild(rmPanel);

      const nextBtn = rmPanel.querySelector("#rmNextStepBtn");
      if (nextBtn && firstTodoStep) nextBtn.addEventListener("click", () => { location.hash = roadmapStepHash(firstTodoStep); });
      const mapStructBtn = rmPanel.querySelector("#mapOpenStructBtn");
      if (mapStructBtn) mapStructBtn.addEventListener("click", () => { location.hash = "#structures"; });
      rmPanel.querySelectorAll(".rm-step-pill").forEach(btn => {
        btn.addEventListener("click", () => { location.hash = btn.dataset.hash; });
      });

      // 2B. 7-Diagram Purpose, Layout & Drawing Cheat-Sheet Panel ("Vẽ ra để làm chi?")
      const GUIDE7 = window.SD_7_DIAGRAMS_GUIDE;
      if (GUIDE7 && Array.isArray(GUIDE7.items)) {
        const isCollapsed = sessionStorage.getItem("sd7_guide_collapsed") === "1";
        const gPanel = document.createElement("section");
        gPanel.id = "sd7DiagramsGuide";
        gPanel.className = "sd7-guide-panel";

        const cards7Html = GUIDE7.items.map(g => `
          <article class="sd7-card">
            <div class="sd7-card-head">
              <span class="sd7-num">${esc(g.num)}. ${esc(g.name)}</span>
              <span class="sd7-tab-tag">${esc(g.tabCode)}</span>
            </div>
            <div class="sd7-q"><strong>❓ Trả lời câu hỏi:</strong> ${esc(g.question)}</div>
            <div class="sd7-purpose"><strong>🎯 Vẽ ra để làm chi?</strong> ${esc(g.purpose)}</div>
            <div class="sd7-layout"><strong>📐 Bố cục:</strong> ${esc(g.layout)}</div>
            <div class="sd7-how"><strong>✏️ Cách vẽ:</strong> ${esc(g.howToDraw)}</div>
            <div class="sd7-pit"><strong>⚠️ Lỗi hay gặp:</strong> ${esc(g.pitfall)}</div>
            <div class="sd7-actions">
              <button type="button" class="btn-ref btn-ref-struct js-sd7-nav" data-hash="#struct/${esc(g.structId)}?from=${esc(g.pageId)}">🧱 Học lý thuyết gốc</button>
              <button type="button" class="btn-ref btn-ref-blue js-sd7-nav" data-hash="#tab/${esc(g.pageId)}">📘 Xem ${esc(g.tabCode)} →</button>
            </div>
          </article>
        `).join("");

        const uniHtml = (GUIDE7.universalRules || []).map(r => `<span class="sd7-rule-chip">✓ ${esc(r)}</span>`).join("");
        const chkHtml = (GUIDE7.finalCrossCheck || []).map(c => `<span class="sd7-chk-chip">🔎 ${esc(c)}</span>`).join("");

        gPanel.innerHTML = `
          <div class="sd7-top">
            <div>
              <div class="t12-intro-kicker">🎯 CẨM NANG 7 LOẠI SƠ ĐỒ CHUẨN QUY TRÌNH · ĐỌC 1 PHÚT HIỂU NGAY VẼ RA ĐỂ LÀM CHI</div>
              <h3 class="sd7-title">Công Dụng · Bố Cục · Cách Vẽ Của Đủ 7 Sơ Đồ (01. Use Case → 07. System Arch + AI Pipeline)</h3>
            </div>
            <button type="button" class="btn-back" id="toggleSd7GuideBtn" aria-expanded="${!isCollapsed}">
              ${isCollapsed ? "👁️ Mở xem bảng 7 sơ đồ" : "🔼 Thu gọn bảng"}
            </button>
          </div>
          <div id="sd7GuideBody" class="${isCollapsed ? "hidden" : ""}">
            <div class="sd7-rules-row">
              <div><strong>📏 Áp dụng chung mọi sơ đồ:</strong> ${uniHtml}</div>
              <div style="margin-top:6px;"><strong>✅ Kiểm tra chéo cuối cùng:</strong> ${chkHtml}</div>
            </div>
            <div class="sd7-grid">${cards7Html}</div>
          </div>
        `;
        container.appendChild(gPanel);

        const tglBtn = gPanel.querySelector("#toggleSd7GuideBtn");
        const gBody = gPanel.querySelector("#sd7GuideBody");
        if (tglBtn && gBody) {
          tglBtn.addEventListener("click", () => {
            const nowHidden = gBody.classList.toggle("hidden");
            sessionStorage.setItem("sd7_guide_collapsed", nowHidden ? "1" : "0");
            tglBtn.setAttribute("aria-expanded", String(!nowHidden));
            tglBtn.textContent = nowHidden ? "👁️ Mở xem bảng 7 sơ đồ" : "🔼 Thu gọn bảng";
          });
        }
        gPanel.querySelectorAll(".js-sd7-nav").forEach(btn => {
          btn.addEventListener("click", () => { location.hash = btn.dataset.hash; });
        });
      }
    }

    // 3. Render 3 Groups × 7 Tab Cards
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
              <span class="t12-tab-pill">${esc(tab.tabCode)} / ${TABS.length}</span>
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
          <div class="t12-trade-row t12-trade-why"><strong>🎯 Vì sao hợp dự án:</strong> ${fmt(tr.why)}</div>
          ${tr.cost ? `<div class="t12-trade-row t12-trade-cost"><strong>⚠️ Đánh đổi (Trade-off):</strong> ${fmt(tr.cost)}</div>` : ""}
          ${tr.whenSwitch ? `<div class="t12-trade-row t12-trade-switch"><strong>📈 Khi nào đổi:</strong> ${fmt(tr.whenSwitch)}</div>` : ""}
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
    const answersList = (window.MASTERY_ANSWERS && Array.isArray(window.MASTERY_ANSWERS[tab.pageId]))
      ? window.MASTERY_ANSWERS[tab.pageId]
      : [];
    const savedChecked = new Set(
      getTabStatus(tab.pageId) === "done"
        ? checksList.map((_, i) => i)
        : getTabChecks(tab.pageId).filter(i => i >= 0 && i < checksList.length)
    );
    const checksHtml = checksList.map((text, i) => {
      const isChecked = savedChecked.has(i);
      const ans = answersList[i] || "";
      return `
        <div class="check-item-wrap${isChecked ? " checked" : ""}" data-chk-wrap="${i}">
          <div class="check-item-top">
            <label class="check-row${isChecked ? " checked" : ""}" data-chk-idx="${i}">
              <input type="checkbox" class="js-t12-chk" data-chk-idx="${i}" ${isChecked ? "checked" : ""} />
              <span>${fmt(text)}</span>
            </label>
            ${ans ? `<button type="button" class="btn-chk-ans js-toggle-chk-ans" data-idx="${i}" aria-expanded="false">💡 Ý chính mẫu</button>` : ""}
          </div>
          ${ans ? `
            <div class="chk-ans-box hidden" id="t12ChkAns_${i}">
              <div class="chk-ans-lbl">🎯 Trả lời trọng tâm (đủ ý chính):</div>
              <div class="chk-ans-body">${fmt(ans)}</div>
            </div>
          ` : ""}
        </div>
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
          <button type="button" id="t12BackBtn" class="btn-back">← Về Bản Đồ ${TABS.length} Tab</button>
          <button type="button" id="t12ToggleSbBtn" class="btn-back mobile-only-btn">☰ ${TABS.length} Tab</button>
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
        ${tab.diagramPurpose ? `
          <div class="t12-purpose-box">
            <div><strong>💡 Công dụng thật — Vẽ loại sơ đồ này ra để làm chi?</strong> <em>(Trả lời: ${esc(tab.diagramQuestion || "")})</em></div>
            <div style="margin-top:4px;">${fmt(tab.diagramPurpose)}</div>
            ${tab.layoutStandard ? `<div style="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(52,211,153,0.3);color:#bae6fd;">${fmt(tab.layoutStandard)}</div>` : ""}
          </div>
        ` : ""}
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
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            ${answersList.length ? `<button type="button" id="t12ToggleAllChkAns" class="btn-chk-ans" data-open="0">👁️ Mở tất cả ý chính mẫu</button>` : ""}
            <span id="t12GateBadge" class="gate-badge">0 / ${checksList.length}</span>
          </div>
        </div>
        <p style="font-size:13.2px; color:var(--text-muted); margin-bottom:12px;">Thử tự nói lại bằng miệng trước rồi bấm <strong>💡 Ý chính mẫu</strong> để đối chiếu trọng tâm — thấy đã nắm đủ ý thì tick vào ô. Tick đủ 100% sẽ tự động đánh dấu xong Tab trên Lộ trình!</p>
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
        const wrap = cb.closest(".check-item-wrap");
        if (cb.checked) {
          checkedIndices.push(idxVal);
          if (row) row.classList.add("checked");
          if (wrap) wrap.classList.add("checked");
        } else {
          if (row) row.classList.remove("checked");
          if (wrap) wrap.classList.remove("checked");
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
            : `🎓 Hoàn Thành ${TABS.length}/${TABS.length} Tab System Design!`;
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
    main.querySelectorAll(".js-toggle-chk-ans").forEach(btn => {
      btn.addEventListener("click", () => {
        const box = document.getElementById("t12ChkAns_" + btn.dataset.idx);
        if (!box) return;
        const hidden = box.classList.toggle("hidden");
        btn.setAttribute("aria-expanded", String(!hidden));
        btn.textContent = hidden ? "💡 Ý chính mẫu" : "🙈 Ẩn ý chính";
      });
    });
    const toggleAllAnsBtn = document.getElementById("t12ToggleAllChkAns");
    if (toggleAllAnsBtn) {
      toggleAllAnsBtn.addEventListener("click", () => {
        const willOpen = toggleAllAnsBtn.dataset.open !== "1";
        toggleAllAnsBtn.dataset.open = willOpen ? "1" : "0";
        toggleAllAnsBtn.textContent = willOpen ? "🙈 Ẩn tất cả ý chính mẫu" : "👁️ Mở tất cả ý chính mẫu";
        main.querySelectorAll(".js-toggle-chk-ans").forEach(btn => {
          const box = document.getElementById("t12ChkAns_" + btn.dataset.idx);
          if (!box) return;
          box.classList.toggle("hidden", !willOpen);
          btn.setAttribute("aria-expanded", String(willOpen));
          btn.textContent = willOpen ? "🙈 Ẩn ý chính" : "💡 Ý chính mẫu";
        });
      });
    }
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
          `Mình vừa học xong **${tab.tabCode}: ${tab.title}** (Bước ${tab.step}/${TABS.length}) trên bản vẽ gốc Draw.io:`,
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
