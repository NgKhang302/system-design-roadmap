(function () {
  const STORAGE_KEY = "ghiam_sd_topdown_v3";
  const CHAPTERS = window.TOPDOWN_ROADMAP || [];

  const flatAll = [];
  CHAPTERS.forEach(ch => {
    ch.nodes.forEach(n => {
      flatAll.push({
        ...n,
        chId: ch.id,
        chLevel: ch.level,
        chBadge: ch.badge,
        chTitle: ch.title
      });
    });
  });

  // Safe HTML escaping & lightweight inline markdown (`code` & **bold**)
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineMd(str) {
    const safe = escapeHtml(str);
    return safe
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\n/g, "<br/>");
  }

  // ===== IT TERMINOLOGY DICTIONARY ENGINE (AUTO-PRIMER + INLINE POPOVER) =====
  const IT_DICT = Array.isArray(window.IT_DICTIONARY) ? window.IT_DICTIONARY : [];
  const IT_DICT_BY_KEY = {};
  const IT_ALIAS_TO_KEY = {};
  const IT_ALL_ALIASES = [];
  IT_DICT.forEach(entry => {
    IT_DICT_BY_KEY[entry.key] = entry;
    (entry.aliases || [entry.term]).forEach(al => {
      const clean = String(al || "").trim();
      if (!clean) return;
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
    ? new RegExp(`(?<![A-Za-z0-9_\\/\\-])(${IT_ALL_ALIASES.map(escapeRegex).join("|")})(?![A-Za-z0-9_])`, "g")
    : null;

  function extractLessonItTerms(lesson) {
    if (!IT_TERM_REGEX || !lesson) return [];
    // Skip terms whose primary concept is already a main Bước 2 glossary card in THIS lesson
    const taughtInStep2 = new Set();
    const step2Titles = (lesson.glossary || []).map(g => String(g.term || "")).join(" | ");
    if (step2Titles) {
      IT_TERM_REGEX.lastIndex = 0;
      let mTitle;
      while ((mTitle = IT_TERM_REGEX.exec(step2Titles)) !== null) {
        const k = IT_ALIAS_TO_KEY[mTitle[1].toLowerCase()];
        if (k) taughtInStep2.add(k);
      }
    }

    const corpus = [
      lesson.sub || "",
      lesson.story ? `${lesson.story.problem || ""} ${lesson.story.analogy || ""}` : "",
      ...(lesson.glossary || []).map(g => `${g.mean || ""} ${g.example || ""} ${g.link || ""}`),
      ...(lesson.essence || []),
      ...(lesson.mechanics || []),
      ...(lesson.choices || []).map(c => `${c.pick || ""} ${c.skip || ""} ${c.why || ""}`),
      lesson.quiz || "",
      lesson.cmd || ""
    ].join("\n");

    const foundKeys = [];
    const seen = new Set();
    IT_TERM_REGEX.lastIndex = 0;
    let m;
    while ((m = IT_TERM_REGEX.exec(corpus)) !== null) {
      const k = IT_ALIAS_TO_KEY[m[1].toLowerCase()];
      if (k && !seen.has(k) && !taughtInStep2.has(k)) {
        seen.add(k);
        foundKeys.push(k);
      }
    }
    return foundKeys.map(k => IT_DICT_BY_KEY[k]).filter(Boolean);
  }

  function annotateItTermsHtml(htmlStr) {
    if (!IT_TERM_REGEX || !htmlStr) return htmlStr;
    // Split out HTML tags and <code>...</code> blocks so we NEVER break markup
    const parts = String(htmlStr).split(/(<code\b[^>]*>[\s\S]*?<\/code>|<[^>]+>)/g);
    return parts.map(part => {
      if (!part || part.startsWith("<")) return part;
      IT_TERM_REGEX.lastIndex = 0;
      return part.replace(IT_TERM_REGEX, match => {
        const k = IT_ALIAS_TO_KEY[match.toLowerCase()];
        if (!k) return match;
        return `<button type="button" class="it-inline-term" data-it-key="${k}" title="Bấm xem giải thích nhanh: ${escapeHtml(IT_DICT_BY_KEY[k].term)}">${match}</button>`;
      });
    }).join("");
  }

  function formatRichMd(str) {
    return annotateItTermsHtml(formatInlineMd(str));
  }

  let activePopoverAnchor = null;
  function hideItPopover() {
    const pop = document.getElementById("itTermPopover");
    if (pop) pop.classList.add("hidden");
    activePopoverAnchor = null;
  }

  function showItPopover(key, anchorEl) {
    const entry = IT_DICT_BY_KEY[key];
    const pop = document.getElementById("itTermPopover");
    if (!entry || !pop || !anchorEl) return;
    if (activePopoverAnchor === anchorEl && !pop.classList.contains("hidden")) {
      hideItPopover();
      return;
    }
    activePopoverAnchor = anchorEl;
    const learnLink = entry.learnAt && entry.learnAt.id && entry.learnAt.id !== activeLessonId
      ? `<div class="it-pop-foot"><button type="button" class="it-pop-jump" data-jump-lesson="${entry.learnAt.id}">👉 Xem bài dạy kỹ: ${escapeHtml(entry.learnAt.label)}</button></div>`
      : (entry.learnAt ? `<div class="it-pop-foot"><span class="it-pop-note">📌 Đang học ngay trong bài này!</span></div>` : "");
    pop.innerHTML = `
      <div class="it-pop-head">
        <div>
          <div class="it-pop-term">${escapeHtml(entry.term)}</div>
          <span class="it-pop-cat">${escapeHtml(entry.cat)}</span>
        </div>
        <button type="button" class="it-pop-close" aria-label="Đóng">&times;</button>
      </div>
      <div class="it-pop-body">${formatInlineMd(entry.essence)}</div>
      ${learnLink}
    `;
    pop.classList.remove("hidden");

    const rect = anchorEl.getBoundingClientRect();
    const popW = Math.min(360, window.innerWidth - 24);
    pop.style.width = `${popW}px`;
    const popH = pop.offsetHeight || 160;
    let left = rect.left + (rect.width / 2) - (popW / 2);
    left = Math.max(12, Math.min(left, window.innerWidth - popW - 12));
    let top = rect.bottom + 8;
    if (top + popH > window.innerHeight - 12) {
      top = Math.max(12, rect.top - popH - 8);
    }
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  function clipAtWord(str, maxLen) {
    const s = String(str || "").trim();
    if (s.length <= maxLen) return s;
    const cut = s.slice(0, maxLen);
    const sp = cut.lastIndexOf(" ");
    return (sp > maxLen * 0.5 ? cut.slice(0, sp) : cut) + "…";
  }

  let state = loadState();
  let activeTab = "core";
  let searchTerm = "";
  let activeLessonId = null;

  // Pending note autosave guard (prevents cross-lesson overwrite race!)
  let saveTimer = null;
  let pendingNoteId = null;
  let pendingNoteVal = null;

  function flushPendingNote() {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    if (pendingNoteId) {
      state.notes[pendingNoteId] = pendingNoteVal;
      pendingNoteId = null;
      pendingNoteVal = null;
      saveState();
      const badge = document.getElementById("lSaveBadge");
      if (badge) badge.textContent = "Đã lưu tự động ✓";
    }
  }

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

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Storage blocked or quota exceeded — keep working in memory without crashing
    }
    updateStats();
  }

  function getStatus(id) {
    return state.status[id] || "todo";
  }

  function statusEmoji(s) {
    if (s === "done") return "✅";
    if (s === "doing") return "🟡";
    return "⬜";
  }

  function getTabLessons() {
    return flatAll.filter(n => n.chLevel === activeTab);
  }

  const CHAPTER_TARGET_BADGE = {
    ch0: "🎯 Đích vẽ: Tab 06 (Story Map)",
    ch1: "🎯 Đích vẽ: Tab 01 (Architecture)",
    ch2: "🎯 Đích vẽ: Tab 02 · 02a · 02b (19 Bảng)",
    ch3: "🎯 Đích vẽ: Tab 03a & Tab 04",
    ch4: "🎯 Đích vẽ: Tab 03b & Tab 07",
    ch5: "🎯 Đích vẽ: Tab 05 (4 Trạm AI)",
    ch6: "🎓 Đích vẽ: Tab 08 & Tab 00 (12/12 Tab)",
    scale: "🚀 Mở rộng sau MVP (GĐ 5)"
  };

  function getNextRecommendedLesson() {
    const list = getTabLessons();
    if (!list.length) return null;
    const doing = list.find(n => getStatus(n.id) === "doing");
    if (doing) return doing;
    const firstTodo = list.find(n => getStatus(n.id) !== "done");
    return firstTodo || list[list.length - 1];
  }

  function updateStats() {
    const list = getTabLessons();
    let done = 0, doing = 0, notesCnt = 0;
    list.forEach(n => {
      const s = getStatus(n.id);
      if (s === "done") done++;
      else if (s === "doing") doing++;
      if ((state.notes[n.id] || "").trim().length > 0) notesCnt++;
    });
    document.getElementById("statDone").textContent = done;
    document.getElementById("statTotal").textContent = list.length;
    document.getElementById("statDoing").textContent = doing;
    document.getElementById("statNotes").textContent = notesCnt;
    const pct = list.length ? Math.round((done / list.length) * 100) : 0;
    document.getElementById("pFill").style.width = pct + "%";

    const resumeBtn = document.getElementById("resumeLearnBtn");
    if (resumeBtn) {
      const next = getNextRecommendedLesson();
      if (!next) {
        resumeBtn.textContent = "▶️ Bắt đầu học";
      } else if (done === list.length && list.length > 0) {
        resumeBtn.textContent = activeTab === "core" ? "🎓 Xem lại bài Tốt nghiệp" : "🏆 Xem lại bài cuối Cấp 2";
      } else if (done === 0 && doing === 0) {
        resumeBtn.textContent = `▶️ Bắt đầu: Bài ${next.code}`;
      } else {
        resumeBtn.textContent = `▶️ Tiếp tục: ${next.isLab ? next.code : "Bài " + next.code}`;
      }
    }
  }

  function matchesSearch(n) {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    const hay = [
      n.code, n.title, n.sub, n.tag,
      ...(n.essence || []),
      ...(n.mechanics || []),
      ...((n.glossary || []).map(g => g.term + " " + g.mean)),
      state.notes[n.id] || ""
    ].join(" ").toLowerCase();
    return hay.includes(q);
  }

  function statusLabel(s) {
    if (s === "done") return "✅ Đã thấm";
    if (s === "doing") return "🟡 Đang học";
    return "⬜ Chưa học";
  }

  function formatLabButtonText(lab) {
    const cleaned = lab.title.replace(/^THỰC HÀNH CH\.\d+:\s*|^TỐT NGHIỆP:\s*/i, "").trim();
    const prefix = lab.id === "c6_grad" ? "🎓 " : "🎨 ";
    return prefix + cleaned;
  }

  function formatSidebarLabel(n) {
    if (n.isLab) {
      const cleaned = n.title.replace(/^THỰC HÀNH CH\.\d+:\s*|^TỐT NGHIỆP:\s*/i, "").trim();
      return `${n.id === "c6_grad" ? "🎓" : "🎨"} ${clipAtWord(cleaned, 34)}`;
    }
    return `${n.code} · ${clipAtWord(n.title, 34)}`;
  }

  let treeDepth = 2; // 1: Gọn | 2: Khái niệm | 3: Chi tiết
  const collapsedChapters = new Set();

  function applyDepthPreset(d) {
    treeDepth = d;
    document.querySelectorAll(".tz-btn").forEach(b => b.classList.toggle("active", Number(b.dataset.depth) === d));
  }
  applyDepthPreset(2);

  function renderMapQuickNav(visibleChapters, nextLessonChId) {
    const nav = document.getElementById("mapQuickNav");
    if (!nav) return;
    nav.innerHTML = "";

    const title = document.createElement("div");
    title.className = "mq-title";
    title.textContent = activeTab === "core" ? "Mục lục nhanh (Ch.0 → Ch.6)" : "Mục lục Cấp 2 (S1 → S10)";
    nav.appendChild(title);

    const list = document.createElement("div");
    list.className = "mq-list";

    visibleChapters.forEach(({ ch }) => {
      const doneInCh = ch.nodes.filter(n => getStatus(n.id) === "done").length;
      const isDone = doneInCh === ch.nodes.length && ch.nodes.length > 0;
      const isCurrent = ch.id === nextLessonChId;
      const shortBadge = ch.badge.split("·")[0].replace(/^[^\wÀ-ỹ]+/u, "").trim();

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mq-item${isCurrent ? " is-current" : ""}${isDone ? " is-done" : ""}`;
      btn.innerHTML = `
        <span class="mq-top">
          <span class="mq-code">${escapeHtml(shortBadge)}</span>
          <span class="mq-prog">${isDone ? "✓" : `${doneInCh}/${ch.nodes.length}`}</span>
        </span>
        <span class="mq-name">${escapeHtml(clipAtWord(ch.title, 38))}</span>
      `;
      btn.addEventListener("click", () => {
        if (collapsedChapters.has(ch.id)) {
          collapsedChapters.delete(ch.id);
          renderMap();
        }
        const target = document.getElementById(`chCard_${ch.id}`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      list.appendChild(btn);
    });
    nav.appendChild(list);

    const tip = document.createElement("div");
    tip.className = "mq-tip";
    tip.innerHTML = activeTab === "core"
      ? `<strong>Nhịp học chuẩn:</strong> Học thẳng từ trên xuống trong 1 Chương → làm ô xanh <strong>Thực hành &amp; nộp AI chấm</strong> → qua Chương kế.`
      : `<strong>Mẹo:</strong> Học sau khi xong 7 Chương chính để sẵn sàng phỏng vấn hệ thống lớn.`;
    nav.appendChild(tip);
  }

  function renderMap() {
    const container = document.getElementById("mapTree");
    container.innerHTML = "";
    const listCh = CHAPTERS.filter(c => c.level === activeTab);
    const visibleChapters = listCh
      .map(ch => ({ ch, visible: ch.nodes.filter(matchesSearch) }))
      .filter(entry => entry.visible.length > 0);
    const shown = visibleChapters.reduce((acc, entry) => acc + entry.visible.length, 0);

    const nextLesson = getNextRecommendedLesson();
    const nextLessonId = nextLesson && getStatus(nextLesson.id) !== "done" ? nextLesson.id : null;
    const nextLessonChId = nextLessonId ? nextLesson.chId : null;

    // Update top command bar Collapse/Expand button
    const toggleAllBtn = document.getElementById("toggleAllChBtn");
    if (toggleAllBtn) {
      const canCollapse = visibleChapters.length > 1 && !searchTerm;
      toggleAllBtn.classList.toggle("hidden", !canCollapse);
      if (canCollapse) {
        const allCollapsed = visibleChapters.every(({ ch }) => collapsedChapters.has(ch.id));
        toggleAllBtn.textContent = allCollapsed ? "📂 Mở hết" : "📁 Thu gọn";
        toggleAllBtn.dataset.allCollapsed = allCollapsed ? "1" : "0";
      }
    }

    renderMapQuickNav(visibleChapters, nextLessonChId);

    if (shown === 0) {
      const emptyEl = document.createElement("div");
      emptyEl.className = "rm-empty-search";
      emptyEl.textContent = `Không tìm thấy bài hay khái niệm nào khớp "${searchTerm}".`;
      container.appendChild(emptyEl);
      updateStats();
      return;
    }

    const flow = document.createElement("div");
    flow.className = "rm-v-flow";

    visibleChapters.forEach(({ ch, visible }, chIdx) => {
      const regularNodes = visible.filter(n => !n.isLab);
      const labNodes = visible.filter(n => n.isLab);
      const doneInCh = ch.nodes.filter(n => getStatus(n.id) === "done").length;
      const isChDone = doneInCh === ch.nodes.length && ch.nodes.length > 0;
      const isCollapsed = !searchTerm && collapsedChapters.has(ch.id);

      const shortBadge = ch.badge.split("·")[0].trim();
      const targetBadge = CHAPTER_TARGET_BADGE[ch.id] || "";
      const isScaleCh = ch.level === "scale";
      const studyTabId = getStudyTabForChapter(ch.id);

      const chCard = document.createElement("section");
      chCard.id = `chCard_${ch.id}`;
      chCard.className = `rm-ch-card${isChDone ? " is-ch-done" : ""}${isCollapsed ? " is-collapsed" : ""}`;

      // CHAPTER HEADER
      const chHead = document.createElement("div");
      chHead.className = "rm-ch-head";

      const headToggle = document.createElement("button");
      headToggle.type = "button";
      headToggle.className = "rm-ch-toggle";
      headToggle.setAttribute("aria-expanded", String(!isCollapsed));
      headToggle.innerHTML = `
        <div class="rm-ch-meta">
          <span class="rm-ch-badge">${escapeHtml(shortBadge)}</span>
          ${targetBadge ? `<span class="rm-ch-target">${escapeHtml(targetBadge)}</span>` : ""}
          <span class="rm-ch-prog">${doneInCh} / ${ch.nodes.length} đạt</span>
        </div>
        <h3 class="rm-ch-title">${escapeHtml(ch.title)}</h3>
      `;
      headToggle.addEventListener("click", () => {
        if (collapsedChapters.has(ch.id)) collapsedChapters.delete(ch.id);
        else collapsedChapters.add(ch.id);
        renderMap();
      });

      const headActions = document.createElement("div");
      headActions.className = "rm-ch-actions";

      const drawioBtn = document.createElement("button");
      drawioBtn.type = "button";
      drawioBtn.className = "rm-ch-drawio-btn";
      drawioBtn.title = isScaleCh ? "Mở Bản Chốt 12 Tab Draw.io" : "Mở ngay Bản Giảng Draw.io của chương này";
      drawioBtn.textContent = isScaleCh ? "📋 Bản Chốt 12 Tab ↗" : "🎨 Bản Giảng ↗";
      drawioBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (isScaleCh) openInspector("report", "p00_master", []);
        else openInspector("study", studyTabId, []);
      });

      const chevBtn = document.createElement("button");
      chevBtn.type = "button";
      chevBtn.className = "rm-ch-chev";
      chevBtn.setAttribute("aria-label", isCollapsed ? `Mở rộng ${ch.title}` : `Thu gọn ${ch.title}`);
      chevBtn.textContent = isCollapsed ? "▶" : "▼";
      chevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (collapsedChapters.has(ch.id)) collapsedChapters.delete(ch.id);
        else collapsedChapters.add(ch.id);
        renderMap();
      });

      headActions.appendChild(drawioBtn);
      headActions.appendChild(chevBtn);
      chHead.appendChild(headToggle);
      chHead.appendChild(headActions);
      chCard.appendChild(chHead);

      // CHAPTER BODY: Sequential vertical steps from top to bottom
      if (!isCollapsed) {
        const chBody = document.createElement("div");
        chBody.className = "rm-ch-body";

        const stepList = document.createElement("div");
        stepList.className = "rm-step-list";

        regularNodes.forEach((n, idx) => {
          const s = getStatus(n.id);
          const isNext = n.id === nextLessonId;
          const stepBtn = document.createElement("button");
          stepBtn.type = "button";
          stepBtn.className = `rm-step-row st-${s}${isNext ? " is-next" : ""}`;

          const glossary = n.glossary || [];
          const tagsHtml = (treeDepth >= 2 && glossary.length > 0)
            ? `<div class="rm-step-tags">
                 ${glossary.map(g => `<span class="rm-tag-chip" title="${escapeHtml(g.mean)}">${escapeHtml(g.term)}</span>`).join("")}
               </div>`
            : "";

          const subHtml = (treeDepth >= 3 && n.sub)
            ? `<div class="rm-step-sub">${escapeHtml(n.sub)}</div>`
            : "";

          stepBtn.innerHTML = `
            <span class="rm-step-dot" aria-hidden="true">${s === "done" ? "✓" : idx + 1}</span>
            <span class="rm-step-main">
              <span class="rm-step-top">
                <span class="rm-step-code">${escapeHtml(n.code)}</span>
                <span class="rm-step-title">${escapeHtml(n.title)}</span>
                ${isNext ? `<span class="rm-next-pill">👉 HỌC TIẾP</span>` : ""}
                <span class="rm-step-status">${statusLabel(s)}</span>
              </span>
              ${subHtml}
              ${tagsHtml}
            </span>
          `;
          stepBtn.addEventListener("click", () => navigateToLesson(n.id));
          stepList.appendChild(stepBtn);
        });

        labNodes.forEach(lab => {
          const s = getStatus(lab.id);
          const isNext = lab.id === nextLessonId;
          const labBtn = document.createElement("button");
          labBtn.type = "button";
          labBtn.className = `rm-step-row is-lab st-${s}${isNext ? " is-next" : ""}`;

          const subHtml = (treeDepth >= 2 && lab.sub)
            ? `<div class="rm-step-sub">${escapeHtml(lab.sub)}</div>`
            : "";

          labBtn.innerHTML = `
            <span class="rm-step-dot is-lab-dot" aria-hidden="true">${s === "done" ? "✓" : (lab.id === "c6_grad" ? "🎓" : "🎨")}</span>
            <span class="rm-step-main">
              <span class="rm-lab-kicker">${lab.id === "c6_grad" ? "🎓 BÀI TỐT NGHIỆP · GHÉP ĐỦ 12/12 TAB & NỘP AI CHẤM" : "🎨 BƯỚC CUỐI CHƯƠNG · TỰ VẼ DRAW.IO & NỘP AI CHẤM"}</span>
              <span class="rm-step-top">
                <span class="rm-step-title">${escapeHtml(formatLabButtonText(lab))}</span>
                ${isNext ? `<span class="rm-next-pill">👉 LÀM TIẾP</span>` : ""}
                <span class="rm-step-status">${statusLabel(s)}</span>
              </span>
              ${subHtml}
            </span>
          `;
          labBtn.addEventListener("click", () => navigateToLesson(lab.id));
          stepList.appendChild(labBtn);
        });

        chBody.appendChild(stepList);

        // Chapter Summary Panel (Keywords FIRST -> Takeaways -> Official Draw.io Tab Match)
        if (ch.summary && !searchTerm) {
          const sumDet = document.createElement("details");
          sumDet.className = "rm-ch-summary";
          if (isChDone) sumDet.open = true;
          const kwCount = (ch.summary.keywords || []).length;
          sumDet.innerHTML = `
            <summary class="rm-sum-toggle">
              <span>🏆 Tổng kết sau ${escapeHtml(shortBadge)}: <strong>${kwCount} từ khóa</strong> + Bản chất + Đầu ra khớp Bản Chính</span>
              <span class="rm-sum-hint">Bấm xem ▾</span>
            </summary>
            <div class="rm-sum-body">
              <div class="rm-sum-sec">
                <div class="rm-sum-label c-cyan">🔑 1. Những từ khóa bạn sẽ nắm vững (${kwCount} từ khóa):</div>
                <div class="rm-sum-kws">
                  ${(ch.summary.keywords || []).map(k => `<span class="rm-sum-kw">${escapeHtml(k)}</span>`).join("")}
                </div>
              </div>
              <div class="rm-sum-sec">
                <div class="rm-sum-label c-blue">🧠 2. Bản chất &amp; tư duy rút ra:</div>
                <ul class="rm-sum-list">
                  ${(ch.summary.takeaways || []).map(t => `<li>${formatInlineMd(t)}</li>`).join("")}
                </ul>
              </div>
              <div class="rm-sum-sec rm-sum-foot">
                <div><strong class="c-gold">🎨 3. Tự làm được:</strong> ${formatInlineMd(ch.summary.deliverables || "")}</div>
                <div class="rm-sum-tab-match">📋 Khớp Bản Chính: <strong>${escapeHtml(ch.summary.officialTabs || "")}</strong></div>
              </div>
            </div>
          `;
          chBody.appendChild(sumDet);
        }

        chCard.appendChild(chBody);
      }

      flow.appendChild(chCard);

      if (chIdx < visibleChapters.length - 1) {
        const conn = document.createElement("div");
        conn.className = "rm-ch-connector";
        conn.setAttribute("aria-hidden", "true");
        conn.innerHTML = `<span class="rm-ch-arrow">↓</span>`;
        flow.appendChild(conn);
      }
    });

    container.appendChild(flow);
    updateStats();
  }

  document.querySelectorAll(".tz-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      applyDepthPreset(Number(btn.dataset.depth));
      renderMap();
    });
  });

  function renderSidebar() {
    const sb = document.getElementById("lessonSidebar");
    sb.innerHTML = "";
    CHAPTERS.filter(c => c.level === activeTab).forEach(ch => {
      const doneInCh = ch.nodes.filter(n => getStatus(n.id) === "done").length;
      const gt = document.createElement("div");
      gt.className = "sb-group-title";
      gt.innerHTML = `<span>${escapeHtml(ch.badge.split("·")[0].trim())}</span><span class="sb-ch-cnt">${doneInCh}/${ch.nodes.length}</span>`;
      sb.appendChild(gt);

      ch.nodes.forEach(n => {
        const btn = document.createElement("button");
        btn.className = "sb-item" + (n.id === activeLessonId ? " active" : "") + (n.isLab ? " sb-lab" : "");
        btn.innerHTML = `<span>${escapeHtml(formatSidebarLabel(n))}</span><span>${statusEmoji(getStatus(n.id))}</span>`;
        btn.title = n.title;
        btn.addEventListener("click", () => {
          sb.classList.remove("is-mobile-open");
          const tog = document.getElementById("toggleSidebarBtn");
          if (tog) tog.setAttribute("aria-expanded", "false");
          navigateToLesson(n.id);
        });
        sb.appendChild(btn);
      });
    });

    const activeBtn = sb.querySelector(".sb-item.active");
    if (activeBtn) {
      requestAnimationFrame(() => activeBtn.scrollIntoView({ block: "nearest" }));
    }
  }

  function showLesson(id) {
    flushPendingNote();
    const lesson = flatAll.find(n => n.id === id);
    if (!lesson) {
      showMap();
      return;
    }
    activeLessonId = id;
    if (activeTab !== lesson.chLevel) {
      activeTab = lesson.chLevel;
      syncLevelTabs();
    }

    hideItPopover();
    document.getElementById("viewMap").classList.add("hidden");
    document.getElementById("viewLesson").classList.remove("hidden");

    document.getElementById("lBreadcrumb").textContent = `${lesson.chBadge}  ·  ${lesson.tag}`;
    document.getElementById("lTitle").textContent = lesson.isLab ? lesson.title : `Bài ${lesson.code}: ${lesson.title}`;
    document.getElementById("lSubtitle").innerHTML = formatRichMd(lesson.sub || "");

    // Clear, concrete Lesson Scope Box (zero vagueness!)
    const whatBox = document.getElementById("lWhatBox");
    if (whatBox) {
      const refTabIds = Array.isArray(lesson.refTabs) && lesson.refTabs.length
        ? lesson.refTabs
        : (lesson.refTab ? [lesson.refTab] : []);
      const tabNames = refTabIds.map(tid => getTabShortLabel(tid)).join(" · ");
      const coreTerms = (lesson.glossary || []).map(g => String(g.term || "").split("(")[0].trim()).filter(Boolean);
      const kindLabel = lesson.isLab
        ? "🎨 Bài Thực Hành Tự Vẽ (tự vẽ nháp từ giấy trắng → chấm chéo với Bản Chốt ở cuối trang)"
        : `📘 Bài Lý Thuyết Nền Tảng — Thuộc chủ đề: ${lesson.chTitle}`;
      whatBox.innerHTML = `
        <div class="l-what-row"><strong>🎯 Loại bài:</strong> <span>${escapeHtml(kindLabel)}</span></div>
        ${coreTerms.length ? `<div class="l-what-row"><strong>🔑 Trọng tâm sẽ đào sâu (${coreTerms.length} khái niệm):</strong> <span>${coreTerms.map(t => `<span class="what-chip">${escapeHtml(t)}</span>`).join(" ")}</span></div>` : ""}
        ${tabNames ? `<div class="l-what-row"><strong>📋 Ứng dụng vào bản vẽ thật:</strong> <span>${escapeHtml(tabNames)}${(lesson.refTables && lesson.refTables.length) ? ` (+ ${lesson.refTables.length} bảng SQL)` : ""}</span></div>` : ""}
      `;
    }

    // Knowledge Bridge (Bổ trợ từ bài trước → Dẫn sang bài sau)
    const bridgeCard = document.getElementById("lBridgeCard");
    const bridgeEl = document.getElementById("lBridge");
    if (lesson.bridge && (lesson.bridge.from || lesson.bridge.next)) {
      bridgeCard.classList.remove("hidden");
      bridgeEl.innerHTML = `
        <div class="bridge-item">
          <div class="bridge-tag prev">⬅️ Nối từ bài trước</div>
          <div>${formatRichMd(lesson.bridge.from || "")}</div>
        </div>
        <div class="bridge-item">
          <div class="bridge-tag next">➡️ Bổ trợ sang bài sau</div>
          <div>${formatRichMd(lesson.bridge.next || "")}</div>
        </div>
      `;
    } else {
      bridgeCard.classList.add("hidden");
      bridgeEl.innerHTML = "";
    }

    // Bước 0: Tự động liệt kê & giải nghĩa các tên công nghệ / từ IT xuất hiện trong bài TRƯỚC KHI HỌC
    const primerCard = document.getElementById("secItPrimer");
    const primerGrid = document.getElementById("lItPrimer");
    const primerCount = document.getElementById("lPrimerCount");
    const primerToggle = document.getElementById("togglePrimerBtn");
    const jumpPrimerPill = document.getElementById("jumpPrimerPill");
    if (primerCard && primerGrid) {
      const itTerms = extractLessonItTerms(lesson);
      if (itTerms.length > 0) {
        primerCard.classList.remove("hidden");
        if (jumpPrimerPill) jumpPrimerPill.classList.remove("hidden");
        if (primerCount) primerCount.textContent = `${itTerms.length} thuật ngữ IT`;
        primerGrid.classList.remove("hidden");
        if (primerToggle) {
          primerToggle.textContent = "Thu gọn";
          primerToggle.setAttribute("aria-expanded", "true");
        }
        primerGrid.innerHTML = itTerms.map(t => {
          const jumpHtml = t.learnAt && t.learnAt.id && t.learnAt.id !== lesson.id
            ? `<div class="primer-learn"><button type="button" class="primer-jump-btn" data-jump-lesson="${t.learnAt.id}">→ Học kỹ ở ${escapeHtml(t.learnAt.label)}</button></div>`
            : "";
          return `
            <div class="primer-item">
              <div class="primer-item-head">
                <span class="primer-term">${escapeHtml(t.term)}</span>
                <span class="primer-cat">${escapeHtml(t.cat)}</span>
              </div>
              <div class="primer-mean">${formatInlineMd(t.essence)}</div>
              ${jumpHtml}
            </div>
          `;
        }).join("");
      } else {
        primerCard.classList.add("hidden");
        if (jumpPrimerPill) jumpPrimerPill.classList.add("hidden");
        primerGrid.innerHTML = "";
      }
    }

    // Bước 1: Story (Tai nạn thật + Ví dụ đời thường)
    const storyCard = document.getElementById("secStory");
    if (storyCard) {
      if (lesson.story && (lesson.story.problem || lesson.story.analogy)) {
        storyCard.classList.remove("hidden");
        document.getElementById("lStoryProblem").innerHTML = formatRichMd(lesson.story.problem || "");
        document.getElementById("lStoryAnalogy").innerHTML = formatRichMd(lesson.story.analogy || "");
      } else {
        storyCard.classList.add("hidden");
      }
    }

    // Bước 2: Đào sâu từng Từ khóa (Bản chất · Ví dụ thật · Liên hệ bổ trợ)
    const glEl = document.getElementById("lGlossary");
    glEl.innerHTML = (lesson.glossary || []).map((g, idx) => `
      <div class="g-deep-card">
        <div class="g-deep-head">
          <span class="g-deep-num">${idx + 1}</span>
          <span class="g-deep-term">${escapeHtml(g.term)}</span>
        </div>
        <div class="g-deep-row">
          <span class="g-row-lbl c-cyan">Bản chất:</span>
          <span>${formatRichMd(g.mean || "")}</span>
        </div>
        ${g.example ? `<div class="g-deep-row g-row-ex">
          <span class="g-row-lbl c-gold">💡 Ví dụ thật:</span>
          <span>${formatRichMd(g.example)}</span>
        </div>` : ""}
        ${g.link ? `<div class="g-deep-row g-row-link">
          <span class="g-row-lbl c-green">🔗 Liên hệ:</span>
          <span>${formatRichMd(g.link)}</span>
        </div>` : ""}
      </div>
    `).join("");

    // Nhịp 2: Essence — split multi-line bullets cleanly so zero walls of text ever appear
    function renderEssenceBlocks(blocks) {
      return (blocks || []).map(raw => {
        const lines = String(raw || "").split("\n").map(l => l.trim()).filter(Boolean);
        if (lines.length <= 1) {
          return `<div class="essence-para">${formatRichMd(raw)}</div>`;
        }
        const parts = [];
        let listItems = [];
        const flushList = () => {
          if (listItems.length) {
            parts.push(`<ul class="essence-bullets">${listItems.join("")}</ul>`);
            listItems = [];
          }
        };
        lines.forEach((line, idx) => {
          const bulletMatch = line.match(/^(?:[•\-–]|\d+\)|\d+\.)\s+(.*)$/);
          if (bulletMatch) {
            listItems.push(`<li>${formatRichMd(bulletMatch[1])}</li>`);
          } else if (idx === 0 && line.endsWith(":")) {
            flushList();
            parts.push(`<div class="essence-subhead">${formatRichMd(line)}</div>`);
          } else {
            flushList();
            parts.push(`<p class="essence-para">${formatRichMd(line)}</p>`);
          }
        });
        flushList();
        return `<div class="essence-group">${parts.join("")}</div>`;
      }).join("");
    }
    document.getElementById("lEssence").innerHTML = renderEssenceBlocks(lesson.essence);

    // Diagram
    document.getElementById("lDiagram").innerHTML = window.renderDiagramSVG(lesson.diagram);

    // Mechanics + Why A over B decision table
    document.getElementById("lMechanics").innerHTML = (lesson.mechanics || []).map(m => `<li>${formatRichMd(m)}</li>`).join("");
    const choicesWrap = document.getElementById("lChoicesWrap");
    if (Array.isArray(lesson.choices) && lesson.choices.length > 0) {
      const rows = lesson.choices.map(c => `
        <tr>
          <td class="cell-pick">✅ ${formatRichMd(c.pick)}</td>
          <td class="cell-skip">❌ ${formatRichMd(c.skip)}</td>
          <td class="cell-why">${formatRichMd(c.why)}</td>
        </tr>
      `).join("");
      choicesWrap.innerHTML = `
        <table class="choice-table">
          <thead>
            <tr>
              <th class="col-pick">Chọn Cách Này</th>
              <th class="col-skip">Không Chọn Cách Này</th>
              <th class="col-why">Tại Sao? (Bản Chất &amp; Đánh Đổi)</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    } else {
      choicesWrap.innerHTML = "";
    }

    // Nhịp 3: Optional practical template/DBML + Flashcard Quiz with Flip Answer
    const cmdCard = document.getElementById("cmdCard");
    const practiceRow = document.getElementById("practiceRow");
    if (lesson.cmd) {
      cmdCard.classList.remove("hidden");
      practiceRow.className = "two-col-grid";
      document.getElementById("lCmd").textContent = lesson.cmd;
      const copyCmdBtn = document.getElementById("copyCmdBtn");
      if (copyCmdBtn) copyCmdBtn.textContent = "📋 Copy mẫu";
    } else {
      cmdCard.classList.add("hidden");
      practiceRow.className = "one-col-grid";
    }
    document.getElementById("lQuiz").innerHTML = formatRichMd(lesson.quiz || "");
    const quizAnsBox = document.getElementById("lQuizAnswer");
    const flipBtn = document.getElementById("toggleQuizAnsBtn");
    if (quizAnsBox && flipBtn) {
      quizAnsBox.classList.add("hidden");
      flipBtn.setAttribute("aria-expanded", "false");
      flipBtn.textContent = "👁️ Lật xem đáp án & giải thích";
      if (lesson.quizAnswer) {
        flipBtn.classList.remove("hidden");
        quizAnsBox.innerHTML = `<div class="quiz-ans-label">✅ Đáp án &amp; giải thích chuẩn kỹ sư:</div><div>${formatRichMd(lesson.quizAnswer)}</div>`;
      } else {
        flipBtn.classList.add("hidden");
        quizAnsBox.innerHTML = "";
      }
    }
    const tutorBtn = document.getElementById("btnAskAiTutor");
    if (tutorBtn) tutorBtn.textContent = "💬 Nhờ AI kèm bài này";

    // 4B. Lab Assignment & 1-click Submit-for-AI-Grading prompt
    const assignCard = document.getElementById("lAssignmentCard");
    const jumpAssignPill = document.getElementById("jumpAssignPill");
    if (assignCard) {
      if (lesson.assignment && lesson.assignment.prompt) {
        assignCard.classList.remove("hidden");
        if (jumpAssignPill) jumpAssignPill.classList.remove("hidden");
        document.getElementById("lAssignBody").innerHTML = `<p><strong>📌 Đề bài:</strong> ${formatInlineMd(lesson.assignment.prompt)}</p>`;
        document.getElementById("lAssignRubric").innerHTML = (lesson.assignment.rubric || [])
          .map(r => `<li><strong>Tiêu chí chấm:</strong> ${formatInlineMd(r)}</li>`)
          .join("");
        const copyBtn = document.getElementById("btnCopySubmitPrompt");
        if (copyBtn) {
          copyBtn.textContent = "📋 Copy Mẫu Nộp Bài Cho AI Chấm";
          copyBtn.onclick = () => {
            flushPendingNote();
            const userNote = (state.notes[id] || "").trim();
            const submitMsg = [
              `Chấm bài thực hành giúp mình nhé — **${lesson.title}** (${lesson.code}):`,
              `- Đề bài: ${lesson.assignment.prompt}`,
              userNote ? `- Ghi chú tự diễn giải của mình:\n${userNote}` : `- (Mình đính kèm ảnh bản vẽ nháp Draw.io / code DBML ngay dưới tin nhắn này)`,
              `- Nhờ bạn đóng vai Tech Lead: (1) Soi điểm đúng / thiếu / sai so với bản chốt; (2) Chấm điểm theo 3 tiêu chí; (3) Hỏi xoáy mình 2 câu thực chiến để khóa chắc kiến thức trước khi sang chương tiếp!`
            ].join("\n");
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(submitMsg).then(() => {
                copyBtn.textContent = "✅ Đã Copy! Dán vào chat + gửi ảnh bản vẽ";
              }).catch(() => {
                window.prompt("Copy đoạn này dán vào khung chat:", submitMsg);
              });
            } else {
              window.prompt("Copy đoạn này dán vào khung chat:", submitMsg);
            }
          };
        }
      } else {
        assignCard.classList.add("hidden");
        if (jumpAssignPill) jumpAssignPill.classList.add("hidden");
      }
    }

    // 6. Notes
    document.getElementById("lNoteArea").value = state.notes[id] || "";
    document.getElementById("lSaveBadge").textContent = "Đã lưu tự động ✓";

    // Guided Diagram Citation (Step 3.2) + Spoiler-safe Bottom Reference Drawer
    renderLessonLinks(lesson);
    const det = document.getElementById("extraDetails");
    if (det) det.open = false;

    const list = getTabLessons();
    const idx = list.findIndex(n => n.id === id);
    document.getElementById("lProgressLabel").textContent = `Bài ${idx + 1} / ${list.length}`;
    document.getElementById("prevLessonBtn").disabled = idx <= 0;

    renderChecklist(lesson, idx, list.length);
    syncStatusButtons(getStatus(id));
    renderSidebar();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderChecklist(lesson, idx, totalLen) {
    const id = lesson.id;
    const items = lesson.checklist || [];
    const saved = Array.isArray(state.checks[id]) ? state.checks[id].slice(0, items.length) : items.map(() => false);
    while (saved.length < items.length) saved.push(false);
    // Keep synced if status was set to done earlier
    if (getStatus(id) === "done" && items.length > 0 && !saved.every(Boolean)) {
      for (let i = 0; i < items.length; i++) saved[i] = true;
      state.checks[id] = saved;
    }

    const wrap = document.getElementById("lChecklist");
    wrap.innerHTML = "";
    items.forEach((text, i) => {
      const row = document.createElement("label");
      row.className = "check-row" + (saved[i] ? " checked" : "");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = !!saved[i];
      cb.addEventListener("change", () => {
        saved[i] = cb.checked;
        state.checks[id] = saved;
        row.classList.toggle("checked", cb.checked);
        const doneCnt = saved.filter(Boolean).length;
        if (items.length > 0 && doneCnt === items.length) {
          state.status[id] = "done";
        } else if (doneCnt > 0) {
          state.status[id] = "doing";
        } else {
          state.status[id] = "todo";
        }
        saveState();
        syncStatusButtons(getStatus(id));
        renderSidebar();
        updateGateUI(saved, items.length, idx, totalLen);
      });
      const span = document.createElement("span");
      span.innerHTML = formatInlineMd(text);
      row.appendChild(cb);
      row.appendChild(span);
      wrap.appendChild(row);
    });
    updateGateUI(saved, items.length, idx, totalLen);
  }

  function updateGateUI(saved, total, idx, totalLen) {
    const doneCnt = saved.filter(Boolean).length;
    const passed = total === 0 || doneCnt >= total;
    const badge = document.getElementById("lGateBadge");
    badge.textContent = passed ? `${doneCnt} / ${total} · ĐÃ ĐẠT ✓` : `${doneCnt} / ${total}`;
    badge.className = "gate-badge" + (passed ? " passed" : "");

    const isLast = idx === -1 || idx >= totalLen - 1;
    const nextBtn = document.getElementById("nextLessonBtn");
    const hint = document.getElementById("lGateHint");
    if (isLast) {
      nextBtn.disabled = true;
      hint.textContent = passed
        ? (activeTab === "core" ? "🎓 Chúc mừng! Bạn đã tốt nghiệp toàn bộ 7 Chương!" : "🏆 Chúc mừng! Bạn đã hoàn thành Cấp 2 Scale!")
        : "Tick đủ yêu cầu ở Mục 5 để chốt hoàn thành.";
      hint.className = "gate-hint" + (passed ? " ok" : "");
    } else if (passed) {
      nextBtn.disabled = false;
      hint.textContent = "✅ Đã đạt yêu cầu — sẵn sàng qua bài tiếp!";
      hint.className = "gate-hint ok";
    } else {
      nextBtn.disabled = true;
      hint.textContent = `🔒 Tick đủ ${total}/${total} yêu cầu ở Mục 5 (hoặc bấm ✅ Đã thấm ở góc trên) để mở khóa Bài tiếp theo`;
      hint.className = "gate-hint";
    }
  }

  function showMap() {
    flushPendingNote();
    activeLessonId = null;
    document.getElementById("viewLesson").classList.add("hidden");
    document.getElementById("viewMap").classList.remove("hidden");
    renderMap();
  }

  function navigateToLesson(id) {
    flushPendingNote();
    location.hash = `#lesson/${id}`;
  }
  function navigateToMap() {
    flushPendingNote();
    if (location.hash === "#map" || location.hash === "") showMap();
    else location.hash = "#map";
  }

  function handleRoute() {
    flushPendingNote();
    const h = location.hash || "#map";
    if (h.startsWith("#lesson/")) showLesson(h.replace("#lesson/", ""));
    else showMap();
  }

  function syncLevelTabs() {
    document.querySelectorAll(".pill-tab").forEach(b => {
      const isAct = b.dataset.tab === activeTab;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-selected", String(isAct));
    });
  }

  function syncStatusButtons(s) {
    document.querySelectorAll(".st-btn").forEach(btn => {
      btn.className = "st-btn";
      if (btn.dataset.status === s) btn.classList.add(`active-${s}`);
    });
  }

  // ============================================================================
  // LIVE INTERACTIVE DRAW.IO VIEWER & SQL INSPECTOR MODAL (2-WAY LINKED)
  // ============================================================================
  const CHAPTER_TO_STUDY_TAB = {
    ch0: "study_ch0",
    ch1: "study_ch1",
    ch2: "study_ch2",
    ch3: "study_ch3",
    ch4: "study_ch4",
    ch5: "study_ch5",
    ch6: "study_ch6"
  };

  function getStudyTabForChapter(chId) {
    return CHAPTER_TO_STUDY_TAB[chId] || "study_ch0";
  }

  function getStudyTabForLesson(lesson) {
    if (!lesson) return "study_ch0";
    if (lesson.id === "c0_2") return "study_ch0b";
    return getStudyTabForChapter(lesson.chId);
  }

  const DRAWIO_ORIGIN = "https://embed.diagrams.net";
  const DRAWIO_FILES = {
    study: {
      url: "./drawio/AppGhiAm_Study_Guide.drawio",
      filename: "AppGhiAm_Study_Guide.drawio",
      hint: "Đây là <strong>Bản Giảng Học Tập (8 Tab — có Tab Vẽ Tiến Hóa 4 Vòng!)</strong> — viết theo văn giảng dạy ①→②→③, giải thích Tại sao cần &amp; Thiếu là chết ở đâu."
    },
    report: {
      url: "./drawio/AppGhiAmBaiGiang_SystemDesign_v3.0.drawio",
      filename: "AppGhiAmBaiGiang_SystemDesign_v3.0.drawio",
      hint: "Đây là <strong>Bản Chốt Kỹ Thuật (12 Tab · gồm DB 5 Cụm)</strong> — dùng để đối chiếu 1-1 sau khi bạn tự vẽ nháp xong!"
    }
  };

  const drawioCache = {};
  let inspectorMode = "study"; // "study" | "report" | "db"
  let activeStudyTabId = "study_ch0";
  let activeReportTabId = "p00_master";
  let reportViewStyle = "live"; // "live" | "cards"
  let drawioEditMode = false;
  let highlightTables = [];
  let drawioFrameReady = false;
  let pendingDrawioXml = null;
  let drawioRenderSeq = 0;
  let drawioTimeoutId = null;
  let modalOpen = false;
  let lastFocusedEl = null;

  async function fetchDrawioDoc(kind) {
    if (drawioCache[kind]) return drawioCache[kind];
    const meta = DRAWIO_FILES[kind];
    const resp = await fetch(meta.url, { cache: "no-store" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status} khi đọc ${meta.url}`);
    const rawXml = await resp.text();
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(rawXml, "application/xml");
    const serializer = new XMLSerializer();
    const diagrams = Array.from(xmlDoc.querySelectorAll("diagram")).map(d => ({
      id: d.getAttribute("id") || "",
      name: d.getAttribute("name") || "Tab",
      outerXml: serializer.serializeToString(d)
    }));
    const parsed = { rawXml, diagrams };
    drawioCache[kind] = parsed;
    return parsed;
  }

  function buildTargetDrawioXml(doc, targetTabId) {
    // Master Map (p00_master) is already Tab #1 in doc.rawXml — send ALL 12 tabs so its 10 internal [Click để mở] links work natively!
    if (!targetTabId || targetTabId === "ALL" || targetTabId === "p00_master") return doc.rawXml;
    const found = doc.diagrams.find(d => d.id === targetTabId);
    if (!found) return doc.rawXml;
    return `<mxfile host="app.diagrams.net" agent="RoadmapViewer">${found.outerXml}</mxfile>`;
  }

  function buildDrawioEmbedUrl() {
    if (drawioEditMode) {
      return `${DRAWIO_ORIGIN}/?embed=1&ui=min&spin=1&proto=json&dark=1&noSaveBtn=1&noExitBtn=1&libraries=0`;
    }
    return `${DRAWIO_ORIGIN}/?embed=1&chrome=0&spin=1&proto=json&dark=1&noSaveBtn=1&noExitBtn=1&libraries=0&nav=1`;
  }

  function clearDrawioTimeout() {
    if (drawioTimeoutId) {
      clearTimeout(drawioTimeoutId);
      drawioTimeoutId = null;
    }
  }

  function postXmlToIframe(xmlText) {
    const iframe = document.getElementById("drawioEmbedFrame");
    const overlay = document.getElementById("drawioLoadingOverlay");
    if (!iframe || !iframe.contentWindow) return;
    if (!drawioFrameReady) {
      pendingDrawioXml = xmlText;
      return;
    }
    pendingDrawioXml = null;
    clearDrawioTimeout();
    iframe.contentWindow.postMessage(JSON.stringify({
      action: "load",
      autosave: 0,
      xml: xmlText
    }), DRAWIO_ORIGIN);
    if (overlay) {
      setTimeout(() => { overlay.classList.add("hidden"); }, 450);
    }
  }

  window.addEventListener("message", evt => {
    if (evt.origin !== DRAWIO_ORIGIN) return;
    const iframe = document.getElementById("drawioEmbedFrame");
    if (!iframe || evt.source !== iframe.contentWindow) return;
    let msg = null;
    try { msg = typeof evt.data === "string" ? JSON.parse(evt.data) : evt.data; } catch (e) { return; }
    if (!msg || !msg.event) return;
    if (msg.event === "init") {
      drawioFrameReady = true;
      clearDrawioTimeout();
      if (pendingDrawioXml) postXmlToIframe(pendingDrawioXml);
    } else if (msg.event === "load") {
      clearDrawioTimeout();
      const overlay = document.getElementById("drawioLoadingOverlay");
      if (overlay) overlay.classList.add("hidden");
    }
  });

  function openInspector(mode, tabId, hlTables) {
    if (!modalOpen) lastFocusedEl = document.activeElement;
    modalOpen = true;
    inspectorMode = mode || "study";
    if (inspectorMode === "study" && tabId) activeStudyTabId = tabId;
    if (inspectorMode === "report") {
      reportViewStyle = "live";
      if (tabId) activeReportTabId = tabId;
    }
    highlightTables = hlTables || [];
    document.body.classList.add("modal-open");
    document.getElementById("refBackdrop").classList.remove("hidden");
    const modal = document.getElementById("refModal");
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    renderInspector();
    const closeBtn = document.getElementById("closeRefModal");
    if (closeBtn) closeBtn.focus();
  }

  function closeInspector() {
    if (!modalOpen) return;
    modalOpen = false;
    drawioRenderSeq++;
    clearDrawioTimeout();
    document.body.classList.remove("modal-open");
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
    const tabIds = Object.keys(refs.tabs);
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
          <button id="btnToggleReportView" class="btn-ref btn-ref-blue">🎨 Xem sơ đồ Draw.io trực tiếp</button>
          <a href="${DRAWIO_FILES.report.url}" download class="btn-ref btn-ref-ghost">⬇️ Tải .drawio</a>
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

  function buildDrawioHintHtml(kind, meta, chosenId) {
    const l = flatAll.find(n => n.id === activeLessonId);
    if (kind === "study" && l && l.chLevel === "core") {
      const expectedTab = getStudyTabForLesson(l);
      if (chosenId === expectedTab) {
        if (l.isLab) {
          return `<span>🎨 Đang ở bài thực hành <strong>${escapeHtml(l.code)}</strong> → Đọc khung vàng <strong>💡 Mẹo học &amp; tự vẽ lại</strong> ở cuối bảng rồi tự vẽ nháp!</span><span>💡 Cuộn chuột để Zoom · Kéo nền để di chuyển.</span>`;
        }
        return `<span>📍 Đang học <strong>Bài ${escapeHtml(l.code)}</strong> → Nhìn các khối có ghi <strong>Bài ${escapeHtml(l.code)}</strong> trên sơ đồ bên dưới!</span><span>💡 Mở file <code>${escapeHtml(meta.filename)}</code> trên VS Code/Draw.io nếu muốn tự sửa.</span>`;
      }
    }
    if (kind === "report" && chosenId === "p00_master") {
      return `<span>🗺️ <strong>00. Master Map</strong> đang mở đủ cả 12 Tab — bạn có thể bấm trực tiếp vào các khung <code>[Click để mở]</code> trên sơ đồ để nhảy sang từng Tab!</span><span>💡 Cuộn chuột để Zoom.</span>`;
    }
    return `<span>${meta.hint}</span><span>💡 Cuộn chuột để Zoom · Kéo nền để di chuyển.</span>`;
  }

  async function renderLiveDrawio(body, kind) {
    const mySeq = ++drawioRenderSeq;
    body.classList.add("mode-live-drawio");
    const meta = DRAWIO_FILES[kind];
    let doc;
    try {
      doc = await fetchDrawioDoc(kind);
    } catch (err) {
      if (mySeq !== drawioRenderSeq || !modalOpen) return;
      body.classList.remove("mode-live-drawio");
      body.innerHTML = `
        <div class="callout-look">
          <strong>⚠️ Không tải được file ${escapeHtml(meta.filename)}:</strong> ${escapeHtml(err.message)}.
          Hãy chắc rằng bạn đang mở web qua <code class="inline-code">https://ngkhang302.github.io/system-design-roadmap/</code>.
        </div>
        <div class="ref-actions">
          <a href="${meta.url}" download class="btn-ref btn-ref-blue">⬇️ Tải trực tiếp ${escapeHtml(meta.filename)}</a>
        </div>`;
      return;
    }

    // Abort if modal was closed or switched mode while awaiting fetch
    if (mySeq !== drawioRenderSeq || !modalOpen || inspectorMode !== kind) return;

    const currentTabId = kind === "study" ? activeStudyTabId : activeReportTabId;
    const validIds = doc.diagrams.map(d => d.id);
    const chosenId = (currentTabId === "ALL" || validIds.includes(currentTabId)) ? currentTabId : validIds[0];
    if (kind === "study") activeStudyTabId = chosenId;
    else activeReportTabId = chosenId;

    const pillsHtml = doc.diagrams.map(d =>
      `<button class="ref-tab-pill ${d.id === chosenId ? "active" : ""}" data-tid="${escapeHtml(d.id)}">${escapeHtml(d.name)}</button>`
    ).join("") + `<button class="ref-tab-pill ${chosenId === "ALL" ? "active" : ""}" data-tid="ALL">📚 Cả ${doc.diagrams.length} Tab</button>`;

    const existingIframe = document.getElementById("drawioEmbedFrame");
    const needNewIframe = !existingIframe || existingIframe.dataset.editMode !== String(drawioEditMode);

    if (needNewIframe) {
      drawioFrameReady = false;
      clearDrawioTimeout();
      body.innerHTML = `
        <div class="drawio-top-bar">
          <div id="drawioTabPills" class="ref-tab-pills">${pillsHtml}</div>
          <div class="drawio-toolbar-right">
            ${kind === "report" ? `<button id="btnToggleReportView" class="btn-ref btn-ref-ghost" title="Chuyển sang dạng thẻ chữ đọc nhanh (chạy được khi offline)">📄 Dạng thẻ chữ</button>` : ""}
            <button id="btnToggleEditMode" class="btn-ref ${drawioEditMode ? "btn-ref-gold" : "btn-ref-ghost"}" title="Bật/tắt thanh công cụ vẽ của Draw.io">${drawioEditMode ? "👁️ Chế độ xem gọn" : "✏️ Bật thanh vẽ"}</button>
            <a id="btnDownloadActiveDrawio" href="${meta.url}" download class="btn-ref btn-ref-blue">⬇️ Tải ${kind === "study" ? "Bản Giảng" : "Bản Chốt"}</a>
          </div>
        </div>
        <div id="drawioHintStrip" class="drawio-hint-strip">${buildDrawioHintHtml(kind, meta, chosenId)}</div>
        <div class="drawio-stage-wrap">
          <div id="drawioLoadingOverlay" class="drawio-loading-overlay">
            <div>⏳ Đang nạp sơ đồ Draw.io trực tiếp...</div>
            <small>Cần kết nối internet để tải khung Draw.io — hoặc bấm "⬇️ Tải" mở offline bằng VS Code / Draw.io Desktop.</small>
          </div>
          <iframe id="drawioEmbedFrame" class="drawio-iframe" data-edit-mode="${drawioEditMode}" src="${buildDrawioEmbedUrl()}" title="Interactive Draw.io Viewer"></iframe>
        </div>
      `;
      // Offline / blocked network fallback after 7 seconds
      drawioTimeoutId = setTimeout(() => {
        const ov = document.getElementById("drawioLoadingOverlay");
        if (ov && !ov.classList.contains("hidden") && !drawioFrameReady) {
          ov.innerHTML = `
            <div>⚠️ Không kết nối được <code>embed.diagrams.net</code> (mạng yếu hoặc đang Offline)</div>
            <small>Bạn có thể tải file <strong>${escapeHtml(meta.filename)}</strong> về mở trực tiếp trong VS Code / Draw.io Desktop${kind === "report" ? ", hoặc bấm nút Dạng thẻ chữ ở góc trên!" : "!"}</small>
            <div class="ref-actions" style="margin-top:8px;">
              <a href="${meta.url}" download class="btn-ref btn-ref-blue">⬇️ Tải ${escapeHtml(meta.filename)}</a>
              ${kind === "report" ? `<button id="btnFallbackCards" class="btn-ref btn-ref-gold">📄 Mở Dạng thẻ chữ (Offline)</button>` : ""}
            </div>
          `;
          const fb = document.getElementById("btnFallbackCards");
          if (fb) fb.addEventListener("click", () => { reportViewStyle = "cards"; renderInspector(); });
        }
      }, 7000);
    } else {
      document.getElementById("drawioTabPills").innerHTML = pillsHtml;
      document.getElementById("drawioHintStrip").innerHTML = buildDrawioHintHtml(kind, meta, chosenId);
      const dlBtn = document.getElementById("btnDownloadActiveDrawio");
      if (dlBtn) {
        dlBtn.href = meta.url;
        dlBtn.textContent = `⬇️ Tải ${kind === "study" ? "Bản Giảng" : "Bản Chốt"}`;
      }
      const toolbarRight = body.querySelector(".drawio-toolbar-right");
      const existingToggle = document.getElementById("btnToggleReportView");
      if (kind === "report" && !existingToggle && toolbarRight) {
        const b = document.createElement("button");
        b.id = "btnToggleReportView";
        b.className = "btn-ref btn-ref-ghost";
        b.textContent = "📄 Dạng thẻ chữ";
        toolbarRight.prepend(b);
      } else if (kind !== "report" && existingToggle) {
        existingToggle.remove();
      }
    }

    body.querySelectorAll("#drawioTabPills .ref-tab-pill").forEach(p => {
      p.addEventListener("click", () => {
        if (kind === "study") activeStudyTabId = p.dataset.tid;
        else activeReportTabId = p.dataset.tid;
        renderLiveDrawio(body, kind);
      });
    });

    const editBtn = document.getElementById("btnToggleEditMode");
    if (editBtn) {
      editBtn.onclick = () => {
        drawioEditMode = !drawioEditMode;
        renderLiveDrawio(body, kind);
      };
    }
    const viewBtn = document.getElementById("btnToggleReportView");
    if (viewBtn) {
      viewBtn.onclick = () => {
        reportViewStyle = "cards";
        renderInspector();
      };
    }

    const payloadXml = buildTargetDrawioXml(doc, chosenId);
    postXmlToIframe(payloadXml);
  }

  function getTabShortLabel(tabId) {
    const refs = window.REAL_PROJECT_REFS;
    const raw = (refs && refs.tabs && refs.tabs[tabId] && refs.tabs[tabId].name) || tabId;
    return clipAtWord(raw, 28);
  }

  function renderLessonLinks(lesson) {
    const citeBox = document.getElementById("lessonDiagramCite");
    const citeQuote = document.getElementById("lCiteQuote");
    const bar = document.getElementById("lessonLinkBar");
    const extra = document.getElementById("extraRefActions");
    const extraSum = document.getElementById("extraDetailsSummary");
    const lookAtEl = document.getElementById("lLookAt");

    const reportTabIds = Array.isArray(lesson.refTabs) && lesson.refTabs.length
      ? lesson.refTabs
      : (lesson.refTab ? [lesson.refTab] : []);
    const tables = lesson.refTables || [];
    const isCore = lesson.chLevel === "core";
    const shortCh = lesson.chBadge.split("·")[0].trim();
    const studyTabId = getStudyTabForLesson(lesson);

    function appendRefButtons(container) {
      if (!container) return;
      if (isCore) {
        const bStudy = document.createElement("button");
        bStudy.type = "button";
        bStudy.className = "btn-ref btn-ref-gold";
        bStudy.textContent = lesson.id === "c0_2" ? "🎨 Bản Giảng (Vẽ Tiến Hóa 4 Vòng)" : `🎨 Bản Giảng (${shortCh})`;
        bStudy.title = "Mở bảng giảng giải thích dễ hiểu của chương này trên Draw.io";
        bStudy.addEventListener("click", () => openInspector("study", studyTabId, tables));
        container.appendChild(bStudy);
      }
      reportTabIds.forEach(tid => {
        const bRep = document.createElement("button");
        bRep.type = "button";
        bRep.className = "btn-ref btn-ref-blue";
        bRep.textContent = `📋 Bản Chốt: ${getTabShortLabel(tid)}`;
        bRep.title = "Mở đúng Tab tương ứng trong Bản Chốt 12 Tab Draw.io";
        bRep.addEventListener("click", () => openInspector("report", tid, tables));
        container.appendChild(bRep);
      });
      if (tables.length > 0) {
        const bDb = document.createElement("button");
        bDb.type = "button";
        bDb.className = "btn-ref btn-ref-green";
        bDb.textContent = `🗄️ Soi ${tables.length} Bảng SQL`;
        bDb.title = "Xem định nghĩa bảng SQL thật & tự cuộn tới bảng liên quan bài này";
        bDb.addEventListener("click", () => openInspector("db", "p02_db_5c", tables));
        container.appendChild(bDb);
      }
    }

    function appendDownloadLinks(container) {
      if (!container) return;
      if (isCore) {
        const a1 = document.createElement("a");
        a1.href = DRAWIO_FILES.study.url;
        a1.download = DRAWIO_FILES.study.filename;
        a1.className = "btn-ref btn-ref-gold";
        a1.textContent = "⬇️ Tải Bản Giảng (8 Tab .drawio)";
        container.appendChild(a1);
      }
      const a2 = document.createElement("a");
      a2.href = DRAWIO_FILES.report.url;
      a2.download = DRAWIO_FILES.report.filename;
      a2.className = "btn-ref btn-ref-ghost";
      a2.textContent = "⬇️ Tải Bản Chốt (12 Tab .drawio)";
      container.appendChild(a2);
    }

    if (lesson.isLab) {
      if (citeBox) citeBox.classList.add("is-lab-warn");
      if (citeQuote) {
        citeQuote.innerHTML =
          "<strong>🎨 Bài thực hành tự vẽ — ĐỪNG mở đáp án vội!</strong> Hãy đọc đề bài ở <strong>Bước 4</strong>, tự vẽ nháp từ giấy trắng 15–20 phút trước rồi mới kéo xuống mở khung <strong>🔍 Đối chiếu Đáp Án Bản Chốt</strong> ở cuối trang để tự chấm nhé.";
      }
      if (bar) {
        bar.innerHTML = "";
        bar.classList.add("hidden");
      }
      if (extraSum) {
        extraSum.textContent = "🔍 Tự vẽ nháp xong chưa? Bấm mở Đáp Án Bản Chốt để chấm chéo & tải file .drawio";
      }
      if (lookAtEl) {
        lookAtEl.classList.remove("hidden");
        lookAtEl.innerHTML = `<strong>👉 Tiêu chí đối chiếu Đáp Án Bản Chốt:</strong> ${formatInlineMd(lesson.lookAt || "Mở Bản Chốt để so sánh từng khối và mũi tên với bản nháp của bạn.")}`;
      }
      if (extra) {
        extra.innerHTML = "";
        appendRefButtons(extra);
        appendDownloadLinks(extra);
      }
    } else {
      if (citeBox) citeBox.classList.remove("is-lab-warn");
      if (citeQuote) {
        citeQuote.innerHTML = `<strong>📌 Trích dẫn đối chiếu (học xong 3.1 &amp; nhìn sơ đồ trên rồi mới bấm mở xem):</strong> ${formatInlineMd(lesson.lookAt || "Mở Bản Giảng & Bản Chốt để xem khối kiến thức này nằm ở đâu trong sơ đồ thật của dự án.")}`;
      }
      if (bar) {
        bar.classList.remove("hidden");
        bar.innerHTML = `<span class="lesson-link-label">👉 Mở đối chiếu ngay:</span>`;
        appendRefButtons(bar);
      }
      if (extraSum) {
        extraSum.textContent = "📎 Tải File .drawio Về Mở Trên VS Code / Draw.io Desktop";
      }
      if (lookAtEl) {
        lookAtEl.classList.add("hidden");
        lookAtEl.innerHTML = "";
      }
      if (extra) {
        extra.innerHTML = "";
        appendDownloadLinks(extra);
      }
    }
  }

  function renderInspector() {
    document.querySelectorAll(".ref-mode-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === inspectorMode));
    const body = document.getElementById("refModalBody");
    const refs = window.REAL_PROJECT_REFS;

    if (inspectorMode === "study") {
      renderLiveDrawio(body, "study");
    } else if (inspectorMode === "report") {
      if (reportViewStyle === "cards" && refs) renderReportCards(body, refs);
      else renderLiveDrawio(body, "report");
    } else if (inspectorMode === "summary") {
      drawioRenderSeq++;
      clearDrawioTimeout();
      body.classList.remove("mode-live-drawio");
      drawioFrameReady = false;
      pendingDrawioXml = null;
      const cards = CHAPTERS.map(ch => {
        const s = ch.summary || {};
        const doneInCh = ch.nodes.filter(n => getStatus(n.id) === "done").length;
        const shortBadge = ch.badge.split("·")[0].trim();
        const kws = (s.keywords || []).map(k => `<span class="rm-sum-kw">${escapeHtml(k)}</span>`).join("");
        const takes = (s.takeaways || []).map(t => `<li>${formatInlineMd(t)}</li>`).join("");
        return `
          <div class="sum-modal-card${ch.level === "scale" ? " is-scale" : ""}">
            <div class="sum-modal-head">
              <div>
                <span class="sum-modal-badge">${escapeHtml(shortBadge)}</span>
                <h4>${escapeHtml(ch.title)}</h4>
              </div>
              <span class="sum-modal-prog">${doneInCh} / ${ch.nodes.length} bài đạt</span>
            </div>
            <div class="rm-sum-sec">
              <div class="rm-sum-label c-cyan">🔑 1. Từ khóa nắm vững (${(s.keywords || []).length} từ khóa):</div>
              <div class="rm-sum-kws">${kws}</div>
            </div>
            <div class="rm-sum-sec">
              <div class="rm-sum-label c-blue">🧠 2. Bản chất &amp; tư duy rút ra:</div>
              <ul class="rm-sum-list">${takes}</ul>
            </div>
            <div class="rm-sum-sec rm-sum-foot">
              <div><strong class="c-gold">🎨 3. Đầu ra tự làm được:</strong> ${formatInlineMd(s.deliverables || "")}</div>
              <div class="rm-sum-tab-match">📋 Khớp Bản Chính: <strong>${escapeHtml(s.officialTabs || "")}</strong></div>
            </div>
          </div>
        `;
      }).join("");
      body.innerHTML = `
        <div class="sum-modal-intro">
          <strong>📊 Bảng Tổng Hợp Trọn Bộ 7 Chương Chính (Khớp 12/12 Tab Bản Chính · 19/19 Bảng SQL) + Cấp 2 Scale</strong>
          <p>Mỗi chương liệt kê theo đúng thứ tự: <strong>🔑 Từ khóa đã nắm</strong> → <strong>🧠 Bản chất rút ra</strong> → <strong>🎨 Đầu ra &amp; Tab khớp Bản Chính Draw.io</strong>.</p>
        </div>
        <div class="sum-modal-grid">${cards}</div>
      `;
    } else if (inspectorMode === "dict") {
      drawioRenderSeq++;
      clearDrawioTimeout();
      body.classList.remove("mode-live-drawio");
      drawioFrameReady = false;
      pendingDrawioXml = null;
      body.innerHTML = `
        <div class="dict-modal-head">
          <div>
            <strong>📖 Từ Điển Thuật Ngữ &amp; Công Nghệ IT Cho Người Mới Từ Con Số 0 (${IT_DICT.length} từ)</strong>
            <p>Mọi tên công nghệ (Nginx, FastAPI, MinIO, Docker, Redis...) và khái niệm IT xuất hiện trong khóa đều được giải thích bằng tiếng Việt đời thường.</p>
          </div>
          <input id="dictSearchInput" class="dict-search-input" type="text" placeholder="Gõ từ cần tra (VD: Nginx, FastAPI, VPS, JWT, ACID...)" aria-label="Tìm thuật ngữ IT" />
        </div>
        <div id="dictModalGrid" class="dict-modal-grid"></div>
      `;
      const renderDictCards = query => {
        const q = String(query || "").trim().toLowerCase();
        const filtered = IT_DICT.filter(t => {
          if (!q) return true;
          const hay = `${t.term} ${(t.aliases || []).join(" ")} ${t.cat} ${t.essence}`.toLowerCase();
          return hay.includes(q);
        });
        const grid = document.getElementById("dictModalGrid");
        if (!grid) return;
        if (!filtered.length) {
          grid.innerHTML = `<div class="dict-empty">Không tìm thấy từ khớp "<strong>${escapeHtml(q)}</strong>". Thử gõ tên ngắn hơn (VD: Nginx, API, Redis, Docker...).</div>`;
          return;
        }
        grid.innerHTML = filtered.map(t => `
          <div class="primer-item">
            <div class="primer-item-head">
              <span class="primer-term">${escapeHtml(t.term)}</span>
              <span class="primer-cat">${escapeHtml(t.cat)}</span>
            </div>
            <div class="primer-mean">${formatInlineMd(t.essence)}</div>
            ${t.learnAt && t.learnAt.id ? `<div class="primer-learn"><button type="button" class="primer-jump-btn" data-jump-lesson="${t.learnAt.id}">→ Học kỹ ở ${escapeHtml(t.learnAt.label)}</button></div>` : ""}
          </div>
        `).join("");
      };
      renderDictCards("");
      const dInput = document.getElementById("dictSearchInput");
      if (dInput) {
        dInput.addEventListener("input", e => renderDictCards(e.target.value));
        setTimeout(() => dInput.focus(), 60);
      }
    } else {
      drawioRenderSeq++;
      clearDrawioTimeout();
      body.classList.remove("mode-live-drawio");
      drawioFrameReady = false;
      pendingDrawioXml = null;
      if (!refs) return;
      body.innerHTML = (refs.dbGroups || []).map(g => {
        const cards = g.tables.map(tname => {
          const sql = refs.tables[tname] || "-- Không tìm thấy SQL";
          const isHL = highlightTables.includes(tname);
          return `<div class="sql-card ${isHL ? "highlight" : ""}"><div class="sql-card-title">public.${escapeHtml(tname)} ${isHL ? "⭐ (Liên quan bài đang học)" : ""}</div><pre>${escapeHtml(sql)}</pre></div>`;
        }).join("");
        return `<div class="db-group-sec"><div class="db-group-head"><h4>${escapeHtml(g.name)}</h4><p>${escapeHtml(g.desc)}</p></div><div class="sql-grid">${cards}</div></div>`;
      }).join("");
      // Auto-scroll to first highlighted SQL table so user sees it immediately
      const firstHL = body.querySelector(".sql-card.highlight");
      if (firstHL) {
        requestAnimationFrame(() => firstHL.scrollIntoView({ behavior: "smooth", block: "center" }));
      }
    }
  }

  // Events
  window.addEventListener("hashchange", handleRoute);
  const goHomeBtn = document.getElementById("goHomeBtn");
  goHomeBtn.addEventListener("click", navigateToMap);
  goHomeBtn.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigateToMap();
    }
  });
  document.getElementById("backToMapBtn").addEventListener("click", navigateToMap);
  document.getElementById("resumeLearnBtn").addEventListener("click", () => {
    const next = getNextRecommendedLesson();
    if (next) navigateToLesson(next.id);
  });
  const openSummaryBtn = document.getElementById("openSummaryBtn");
  if (openSummaryBtn) {
    openSummaryBtn.addEventListener("click", () => openInspector("summary", null, []));
  }
  const openDictBtn = document.getElementById("openDictBtn");
  if (openDictBtn) {
    openDictBtn.addEventListener("click", () => openInspector("dict", null, []));
  }

  const togglePrimerBtn = document.getElementById("togglePrimerBtn");
  if (togglePrimerBtn) {
    togglePrimerBtn.addEventListener("click", () => {
      const grid = document.getElementById("lItPrimer");
      if (!grid) return;
      const hidden = grid.classList.toggle("hidden");
      togglePrimerBtn.textContent = hidden ? "Mở xem lại" : "Thu gọn";
      togglePrimerBtn.setAttribute("aria-expanded", String(!hidden));
    });
  }

  // Delegated inline IT term click + popover actions + jump-to-lesson buttons
  document.addEventListener("click", e => {
    const inlineBtn = e.target.closest(".it-inline-term");
    if (inlineBtn) {
      e.stopPropagation();
      showItPopover(inlineBtn.dataset.itKey, inlineBtn);
      return;
    }
    const jumpBtn = e.target.closest("[data-jump-lesson]");
    if (jumpBtn) {
      const targetId = jumpBtn.dataset.jumpLesson;
      hideItPopover();
      if (modalOpen) closeInspector();
      if (targetId) navigateToLesson(targetId);
      return;
    }
    if (e.target.closest(".it-pop-close")) {
      hideItPopover();
      return;
    }
    const pop = document.getElementById("itTermPopover");
    if (pop && !pop.classList.contains("hidden") && !pop.contains(e.target)) {
      hideItPopover();
    }
  });
  window.addEventListener("scroll", hideItPopover, { passive: true });
  window.addEventListener("resize", hideItPopover, { passive: true });

  const curLesson = () => flatAll.find(n => n.id === activeLessonId);
  document.getElementById("openRefsBtn").addEventListener("click", () => {
    const l = curLesson();
    if ((l && l.chLevel === "scale") || (!l && activeTab === "scale")) {
      openInspector("report", (l && l.refTab) || "p00_master", (l && l.refTables) || []);
    } else {
      const stTab = l ? getStudyTabForLesson(l) : activeStudyTabId;
      openInspector("study", stTab, (l && l.refTables) || []);
    }
  });

  document.getElementById("closeRefModal").addEventListener("click", closeInspector);
  document.getElementById("refBackdrop").addEventListener("click", closeInspector);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      hideItPopover();
      if (modalOpen) closeInspector();
    }
  });
  document.querySelectorAll(".ref-mode-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      inspectorMode = btn.dataset.mode;
      const l = curLesson();
      if (inspectorMode === "study" && l && l.chLevel === "core") activeStudyTabId = getStudyTabForLesson(l);
      if (inspectorMode === "report" && l && l.refTab) activeReportTabId = l.refTab;
      renderInspector();
    });
  });

  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  function setSearchTerm(val) {
    searchTerm = val.trim();
    searchInput.value = val;
    if (clearSearchBtn) clearSearchBtn.classList.toggle("hidden", !searchTerm);
    renderMap();
  }
  searchInput.addEventListener("input", e => setSearchTerm(e.target.value));
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      setSearchTerm("");
      searchInput.focus();
    });
  }

  document.querySelectorAll(".pill-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      if (activeTab === btn.dataset.tab && !activeLessonId) return;
      activeTab = btn.dataset.tab;
      syncLevelTabs();
      searchTerm = "";
      searchInput.value = "";
      if (clearSearchBtn) clearSearchBtn.classList.add("hidden");
      navigateToMap();
    });
  });

  document.querySelectorAll(".st-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!activeLessonId) return;
      const lesson = curLesson();
      const newStatus = btn.dataset.status;
      state.status[activeLessonId] = newStatus;
      if (lesson && Array.isArray(lesson.checklist)) {
        const len = lesson.checklist.length;
        if (newStatus === "done") {
          state.checks[activeLessonId] = Array(len).fill(true);
        } else if (newStatus === "todo") {
          state.checks[activeLessonId] = Array(len).fill(false);
        } else if (newStatus === "doing") {
          const prev = Array.isArray(state.checks[activeLessonId]) ? state.checks[activeLessonId] : [];
          if (prev.length === len && prev.every(Boolean)) {
            state.checks[activeLessonId] = Array(len).fill(false);
          }
        }
      }
      saveState();
      syncStatusButtons(newStatus);
      renderSidebar();
      if (lesson) {
        const list = getTabLessons();
        const idx = list.findIndex(n => n.id === activeLessonId);
        renderChecklist(lesson, idx, list.length);
      }
    });
  });

  document.getElementById("lNoteArea").addEventListener("input", e => {
    if (!activeLessonId) return;
    document.getElementById("lSaveBadge").textContent = "Đang lưu...";
    pendingNoteId = activeLessonId;
    pendingNoteVal = e.target.value;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      flushPendingNote();
    }, 250);
  });

  document.getElementById("prevLessonBtn").addEventListener("click", () => {
    const list = getTabLessons();
    const idx = list.findIndex(n => n.id === activeLessonId);
    if (idx > 0) navigateToLesson(list[idx - 1].id);
  });
  document.getElementById("nextLessonBtn").addEventListener("click", () => {
    const list = getTabLessons();
    const idx = list.findIndex(n => n.id === activeLessonId);
    if (idx >= 0 && idx < list.length - 1) navigateToLesson(list[idx + 1].id);
  });

  document.getElementById("exportBtn").addEventListener("click", () => {
    flushPendingNote();
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "system-design-topdown-notes.json";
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
        const parsed = JSON.parse(reader.result);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          throw new Error("Invalid root");
        }
        state = {
          status: (parsed.status && typeof parsed.status === "object") ? parsed.status : {},
          notes: (parsed.notes && typeof parsed.notes === "object") ? parsed.notes : {},
          checks: (parsed.checks && typeof parsed.checks === "object") ? parsed.checks : {}
        };
        saveState();
        if (activeLessonId) showLesson(activeLessonId);
        else renderMap();
        alert("Đã nạp lại tiến độ & ghi chú thành công!");
      } catch (err) { alert("File JSON không hợp lệ."); }
    };
    reader.readAsText(f);
    e.target.value = "";
  });

  const toggleAllChBtn = document.getElementById("toggleAllChBtn");
  if (toggleAllChBtn) {
    toggleAllChBtn.addEventListener("click", () => {
      const listCh = CHAPTERS.filter(c => c.level === activeTab);
      const isAllCollapsed = toggleAllChBtn.dataset.allCollapsed === "1";
      if (isAllCollapsed) listCh.forEach(c => collapsedChapters.delete(c.id));
      else listCh.forEach(c => collapsedChapters.add(c.id));
      renderMap();
    });
  }

  const copyCmdBtn = document.getElementById("copyCmdBtn");
  if (copyCmdBtn) {
    copyCmdBtn.addEventListener("click", () => {
      const text = document.getElementById("lCmd").textContent || "";
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          copyCmdBtn.textContent = "✅ Đã copy!";
          setTimeout(() => { copyCmdBtn.textContent = "📋 Copy mẫu"; }, 1800);
        }).catch(() => window.prompt("Copy mẫu này:", text));
      } else {
        window.prompt("Copy mẫu này:", text);
      }
    });
  }

  const toggleSidebarBtn = document.getElementById("toggleSidebarBtn");
  if (toggleSidebarBtn) {
    toggleSidebarBtn.addEventListener("click", () => {
      const sb = document.getElementById("lessonSidebar");
      if (!sb) return;
      const isOpen = sb.classList.toggle("is-mobile-open");
      toggleSidebarBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  document.querySelectorAll("#lessonJumpBar .jump-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  const toggleQuizAnsBtn = document.getElementById("toggleQuizAnsBtn");
  if (toggleQuizAnsBtn) {
    toggleQuizAnsBtn.addEventListener("click", () => {
      const box = document.getElementById("lQuizAnswer");
      if (!box) return;
      const isHidden = box.classList.toggle("hidden");
      toggleQuizAnsBtn.setAttribute("aria-expanded", String(!isHidden));
      toggleQuizAnsBtn.textContent = isHidden ? "👁️ Lật xem đáp án & giải thích" : "🙈 Ẩn đáp án đi";
    });
  }

  const btnAskAiTutor = document.getElementById("btnAskAiTutor");
  if (btnAskAiTutor) {
    btnAskAiTutor.addEventListener("click", () => {
      const lesson = curLesson();
      if (!lesson) return;
      flushPendingNote();
      const userNote = (state.notes[lesson.id] || "").trim();
      const promptMsg = [
        `Kèm 1–1 giúp mình **Bài ${lesson.code}: ${lesson.title}** nhé!`,
        userNote
          ? `- Đây là phần mình tự diễn giải / chỗ mình còn lấn cấn:\n${userNote}\n- Nhờ bạn chấm xem mình hiểu đã trúng bản chất chưa, chỉ ra chỗ hiểu lệch (nếu có) bằng ví dụ đời thường thật dễ hiểu, rồi hỏi xoáy mình 1 câu thực tế!`
          : `- Mình đang học bài này và muốn hiểu thật sâu bản chất (không học vẹt). Nhờ bạn giải thích lại thật dễ hiểu bằng 1 ví dụ đời thường gắn với App Ghi Âm, rồi hỏi kiểm tra mình 1 câu tình huống nhé!`
      ].join("\n");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(promptMsg).then(() => {
          btnAskAiTutor.textContent = "✅ Đã Copy! Dán vào chat nhé";
          setTimeout(() => { btnAskAiTutor.textContent = "💬 Nhờ AI kèm bài này"; }, 2200);
        }).catch(() => window.prompt("Copy đoạn này dán vào khung chat:", promptMsg));
      } else {
        window.prompt("Copy đoạn này dán vào khung chat:", promptMsg);
      }
    });
  }

  handleRoute();
})();
