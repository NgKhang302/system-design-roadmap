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
  let activeTab = "tabs12";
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
    if (activeTab === "tabs12" && typeof window.updateTabs12Stats === "function") {
      window.updateTabs12Stats();
      return;
    }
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
      ? `<strong>Nhịp học trực quan:</strong> Bấm thẳng link <strong>🌐 Mở Tab Drive ↗</strong> ngay đầu mỗi bài → đối chiếu đọc <strong>Cấu trúc · Luồng · Trade-off</strong> rồi tự thuyết trình lại!`
      : `<strong>Mẹo:</strong> Học sau khi xong 7 Chương chính để sẵn sàng phỏng vấn hệ thống lớn.`;
    nav.appendChild(tip);
  }

  const CHAPTER_TO_DRIVE_TAB = {
    ch0: "p06_story",
    ch1: "p01_arch",
    ch2: "p02_db_5c",
    ch3: "p03a_seq_up",
    ch4: "p03b_seq_auth",
    ch5: "p05_dflow",
    ch6: "p08_deploy",
    scale: "p00_master"
  };

  function getDriveTabUrl(pageId) {
    if (typeof window.getGDriveTabUrl === "function") return window.getGDriveTabUrl(pageId);
    const pid = pageId || "p00_master";
    return `https://app.diagrams.net/#G1-3HvZJdlGnU8xmN8QwV3MDZMwWJt5fn3#%7B%22pageId%22%3A%22${encodeURIComponent(pid)}%22%7D`;
  }

  function renderMap() {
    const zoomGrp = document.querySelector(".tree-zoom-group");
    if (zoomGrp) zoomGrp.classList.toggle("hidden", activeTab === "tabs12");
    if (activeTab === "tabs12" && typeof window.renderTabs12Map === "function") {
      window.renderTabs12Map(searchTerm);
      return;
    }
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
      const driveTabId = CHAPTER_TO_DRIVE_TAB[ch.id] || "p00_master";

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

      const driveLink = document.createElement("a");
      driveLink.href = getDriveTabUrl(driveTabId);
      driveLink.target = "_blank";
      driveLink.rel = "noopener noreferrer";
      driveLink.className = "rm-ch-drive-link";
      driveLink.title = `Mở thẳng ${getTabShortLabel(driveTabId)} trên Google Drive Draw.io`;
      driveLink.textContent = `🌐 ${getTabShortLabel(driveTabId)} ↗`;
      driveLink.addEventListener("click", (e) => e.stopPropagation());

      const drawioBtn = document.createElement("button");
      drawioBtn.type = "button";
      drawioBtn.className = "rm-ch-drawio-btn";
      drawioBtn.title = isScaleCh ? "Mở Bản Chốt 12 Tab tại chỗ" : "Mở Bản Giảng Draw.io của chương này tại chỗ";
      drawioBtn.textContent = isScaleCh ? "📋 Xem 12 Tab" : "🎨 Bản Giảng";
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

      headActions.appendChild(driveLink);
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
            <span class="rm-step-dot is-lab-dot" aria-hidden="true">${s === "done" ? "✓" : (lab.id === "c6_grad" ? "🎓" : "🔬")}</span>
            <span class="rm-step-main">
              <span class="rm-lab-kicker">${lab.id === "c6_grad" ? "🎓 TỔNG KẾT · GIẢI PHẪU TAB 08 (DEPLOY) & TAB 00 (MASTER MAP)" : "🔬 GIẢI PHẪU TRỰC QUAN NGUYÊN TAB BẢN CHÍNH · MỞ LINK DRIVE ĐỐI CHIẾU"}</span>
              <span class="rm-step-top">
                <span class="rm-step-title">${escapeHtml(formatLabButtonText(lab))}</span>
                ${isNext ? `<span class="rm-next-pill">👉 HỌC TIẾP</span>` : ""}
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
    const tabView = document.getElementById("viewTabStudy");
    if (tabView) tabView.classList.add("hidden");
    document.getElementById("viewMap").classList.add("hidden");
    document.getElementById("viewLesson").classList.remove("hidden");

    document.getElementById("lBreadcrumb").textContent = `${lesson.chBadge}  ·  ${lesson.tag}`;
    document.getElementById("lTitle").textContent = lesson.isLab ? lesson.title : `Bài ${lesson.code}: ${lesson.title}`;

    // 1-Sentence Crystal-Clear Focus Goal (ZERO vagueness!)
    const focusBox = document.getElementById("lFocusBox");
    if (focusBox) {
      const focusText = lesson.focus || lesson.sub || "";
      focusBox.innerHTML = `<span class="focus-badge">🎯 BÀI NÀY DẠY ĐÚNG 1 VIỆC</span><p class="focus-text">${formatRichMd(focusText)}</p>`;
    }

    // Slim, quiet 1-line context strip inside Hero (replaces giant bridge box)
    const bridgeCard = document.getElementById("lBridgeCard");
    const bridgeEl = document.getElementById("lBridge");
    if (lesson.bridge && (lesson.bridge.from || lesson.bridge.next)) {
      bridgeCard.classList.remove("hidden");
      const parts = [];
      if (lesson.bridge.from) parts.push(`<span class="b-strip-item"><strong>⬅️ Trước đó:</strong> ${formatRichMd(lesson.bridge.from)}</span>`);
      if (lesson.bridge.next) parts.push(`<span class="b-strip-item"><strong>➡️ Tiếp theo:</strong> ${formatRichMd(lesson.bridge.next)}</span>`);
      bridgeEl.innerHTML = parts.join('<span class="b-strip-sep">·</span>');
    } else {
      bridgeCard.classList.add("hidden");
      bridgeEl.innerHTML = "";
    }

    // Collapsible 1-line IT Glossary Bar (CLOSED by default so it never blocks reading!)
    const primerDrawer = document.getElementById("secItPrimer");
    const primerGrid = document.getElementById("lItPrimer");
    const primerCount = document.getElementById("lPrimerCount");
    const primerSumText = document.getElementById("lPrimerSummaryText");
    if (primerDrawer && primerGrid) {
      primerDrawer.open = false;
      const itTerms = extractLessonItTerms(lesson);
      if (itTerms.length > 0) {
        primerDrawer.classList.remove("hidden");
        if (primerCount) primerCount.textContent = `${itTerms.length} từ IT`;
        if (primerSumText) primerSumText.textContent = `Cần giải nghĩa nhanh ${itTerms.length} thuật ngữ IT có nhắc trong bài?`;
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
        primerDrawer.classList.add("hidden");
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

    // 4B. Oral Tab Dissection Mastery Check & 1-click AI Quiz Prompt
    const assignCard = document.getElementById("lAssignmentCard");
    const jumpAssignPill = document.getElementById("jumpAssignPill");
    if (assignCard) {
      if (lesson.assignment && lesson.assignment.prompt) {
        assignCard.classList.remove("hidden");
        if (jumpAssignPill) jumpAssignPill.classList.remove("hidden");
        const reportTabIdsForAssign = Array.isArray(lesson.refTabs) && lesson.refTabs.length
          ? lesson.refTabs
          : (lesson.refTab ? [lesson.refTab] : []);
        const tabLabels = reportTabIdsForAssign.map(tid => getTabShortLabel(tid)).join(" + ");
        document.getElementById("lAssignBody").innerHTML = `<p><strong>🎙️ Mục tiêu làm chủ nguyên trang (${escapeHtml(tabLabels || lesson.code)}):</strong> Mở thẳng link <strong>Draw.io Google Drive</strong> bên cạnh, nhìn vào sơ đồ thật và tự nói thành lời đủ 4 ý: <em>(1) Cấu trúc từng khối · (2) Luồng chạy từng mũi tên · (3) Lý do chọn &amp; Trade-off · (4) Xóa chốt chặn nào thì hệ thống chết ở đâu</em>!</p>`;
        document.getElementById("lAssignRubric").innerHTML = (lesson.assignment.rubric || [])
          .map(r => `<li><strong>Ý phải tự giải thích được:</strong> ${formatInlineMd(r)}</li>`)
          .join("");
        const copyBtn = document.getElementById("btnCopySubmitPrompt");
        if (copyBtn) {
          copyBtn.textContent = "💬 Copy Prompt Nhờ AI Hỏi Xoáy Nguyên Tab";
          copyBtn.onclick = () => {
            flushPendingNote();
            const userNote = (state.notes[id] || "").trim();
            const submitMsg = [
              `Mình vừa học trực quan xong **${lesson.title}** (${tabLabels || lesson.code}) trên bản vẽ gốc Draw.io Drive:`,
              userNote ? `- Tự tóm tắt của mình:\n${userNote}` : `- (Mình đã xem trực tiếp sơ đồ + phần giải phẫu 5 tầng của Tab này)`,
              `- Nhờ bạn đóng vai Tech Lead **hỏi xoáy mình từng câu một** phủ đủ 4 mảng: (1) Cấu trúc từng khối; (2) Luồng chạy / Workflow / Rẽ nhánh; (3) Tại sao chọn phương án này & Trade-off; (4) Thiếu khối này thì hệ thống chết ở đâu — chấm câu trả lời của mình tới khi làm chủ 100% Tab này!`
            ].join("\n");
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(submitMsg).then(() => {
                copyBtn.textContent = "✅ Đã Copy! Dán vào chat để AI hỏi xoáy";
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

    // Visual Tab Dissection Studio + Direct Google Drive Deep-Links (NO hidden spoilers!)
    renderDissectionStudio(lesson);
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
    const tabView = document.getElementById("viewTabStudy");
    if (tabView) tabView.classList.add("hidden");
    document.getElementById("viewLesson").classList.add("hidden");
    document.getElementById("viewMap").classList.remove("hidden");
    syncLevelTabs();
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
    if (h.startsWith("#tab/") && typeof window.openTabStudyView === "function") {
      activeLessonId = null;
      activeTab = "tabs12";
      syncLevelTabs();
      hideItPopover();
      window.openTabStudyView(h.replace("#tab/", ""));
    } else if (h.startsWith("#lesson/")) {
      showLesson(h.replace("#lesson/", ""));
    } else {
      showMap();
    }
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
      const activeDriveHref = getDriveTabUrl(chosenId === "ALL" ? "p00_master" : chosenId);
      body.innerHTML = `
        <div class="drawio-top-bar">
          <div id="drawioTabPills" class="ref-tab-pills">${pillsHtml}</div>
          <div class="drawio-toolbar-right">
            ${kind === "report" ? `<a id="btnOpenActiveDrive" href="${activeDriveHref}" target="_blank" rel="noopener noreferrer" class="btn-ref btn-ref-drive" title="Mở thẳng đúng Tab này trên Google Drive Draw.io của bạn">🌐 Mở Tab này trên Drive ↗</a>` : ""}
            ${kind === "report" ? `<button id="btnToggleReportView" class="btn-ref btn-ref-ghost" title="Chuyển sang dạng thẻ chữ đọc nhanh (chạy được khi offline)">📄 Dạng thẻ chữ</button>` : ""}
            <button id="btnToggleEditMode" class="btn-ref ${drawioEditMode ? "btn-ref-gold" : "btn-ref-ghost"}" title="Bật/tắt thanh công cụ vẽ của Draw.io">${drawioEditMode ? "👁️ Chế độ xem gọn" : "✏️ Bật thanh vẽ"}</button>
            <a id="btnDownloadActiveDrawio" href="${meta.url}" download class="btn-ref btn-ref-blue">⬇️ Tải ${kind === "study" ? "Bản Giảng" : "Bản Chốt"}</a>
          </div>
        </div>
        <div id="drawioHintStrip" class="drawio-hint-strip">${buildDrawioHintHtml(kind, meta, chosenId)}</div>
        <div class="drawio-stage-wrap">
          <div id="drawioLoadingOverlay" class="drawio-loading-overlay">
            <div>⏳ Đang nạp sơ đồ Draw.io trực tiếp...</div>
            <small>Cần kết nối internet để tải khung Draw.io — hoặc bấm "🌐 Mở Tab này trên Drive ↗" để mở thẳng trên Google Drive.</small>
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
            <small>Bạn có thể bấm mở thẳng trên Google Drive hoặc tải file <strong>${escapeHtml(meta.filename)}</strong> về máy!</small>
            <div class="ref-actions" style="margin-top:8px;">
              ${kind === "report" ? `<a href="${activeDriveHref}" target="_blank" rel="noopener noreferrer" class="btn-ref btn-ref-drive">🌐 Mở thẳng trên Drive ↗</a>` : ""}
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
      const activeDriveHref = getDriveTabUrl(chosenId === "ALL" ? "p00_master" : chosenId);
      const existingDrive = document.getElementById("btnOpenActiveDrive");
      if (kind === "report") {
        if (existingDrive) {
          existingDrive.href = activeDriveHref;
        } else if (toolbarRight) {
          const a = document.createElement("a");
          a.id = "btnOpenActiveDrive";
          a.href = activeDriveHref;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.className = "btn-ref btn-ref-drive";
          a.textContent = "🌐 Mở Tab này trên Drive ↗";
          toolbarRight.prepend(a);
        }
      } else if (existingDrive) {
        existingDrive.remove();
      }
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

  function buildSingleDissectionHtml(pageId, tables) {
    const map = window.TAB_DISSECTIONS || {};
    const d = map[pageId];
    if (!d) return "";
    const driveUrl = getDriveTabUrl(d.pageId);
    const structHtml = (d.structure || []).map(item => `
      <div class="dissect-struct-item">
        <div class="dissect-struct-name">🧩 ${formatRichMd(item.name)}</div>
        <div class="dissect-struct-role">${formatRichMd(item.role)}</div>
      </div>
    `).join("");
    const flowHtml = (d.flowSteps || []).map(s => `<li>${formatRichMd(s)}</li>`).join("");
    const tradeRows = (d.tradeoffs || []).map(t => `
      <tr>
        <td class="cell-pick">✅ ${formatRichMd(t.pick)}</td>
        <td class="cell-skip">❌ ${formatRichMd(t.skip)}</td>
        <td class="cell-why">${formatRichMd(t.why)}</td>
      </tr>
    `).join("");
    const dangerHtml = (d.ifMissing || []).map(s => `<li>${formatRichMd(s)}</li>`).join("");
    const oralHtml = (d.oralCheck || []).map(s => `<li>${formatRichMd(s)}</li>`).join("");

    return `
      <div class="dissect-hero-strip">
        <div style="flex:1; min-width:240px;">
          <div class="dissect-meta-type">📐 ${escapeHtml(d.diagramType)}</div>
          <div class="dissect-how"><strong>Cách đọc trang này:</strong> ${formatRichMd(d.howToRead)}</div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <a href="${driveUrl}" target="_blank" rel="noopener noreferrer" class="btn-ref btn-ref-drive">🌐 Mở Thẳng ${escapeHtml(getTabShortLabel(d.pageId))} Trên Drive ↗</a>
          <button type="button" class="btn-ref btn-ref-blue js-open-report-tab" data-tid="${escapeHtml(d.pageId)}">📋 Xem Nhanh Tại Đây</button>
          ${tables && tables.length ? `<button type="button" class="btn-ref btn-ref-green js-open-sql-tab">🗄️ Soi ${tables.length} Bảng SQL</button>` : ""}
        </div>
      </div>

      <div class="dissect-block">
        <h4 class="c-cyan">① Cấu Trúc Khối &amp; Vai Trò Từng Vùng Trên Trang Này</h4>
        <div class="dissect-struct-grid">${structHtml}</div>
      </div>

      <div class="dissect-block">
        <h4 class="c-blue">② Luồng Chạy &amp; Workflow Từng Bước (Đọc Khớp Mũi Tên Trên Hình)</h4>
        <ol class="dissect-flow-list">${flowHtml}</ol>
      </div>

      ${tradeRows ? `
      <div class="dissect-block">
        <h4 class="c-amber">③ Tại Sao Thiết Kế Như Vậy? (Quyết Định Kỹ Thuật &amp; Trade-off)</h4>
        <table class="choice-table">
          <thead>
            <tr>
              <th class="col-pick">Chọn Cách Này Trên Bản Vẽ</th>
              <th class="col-skip">Không Chọn Cách Này</th>
              <th class="col-why">Lý Do Thực Chiến &amp; Đánh Đổi</th>
            </tr>
          </thead>
          <tbody>${tradeRows}</tbody>
        </table>
      </div>` : ""}

      <div class="dissect-block">
        <h4 class="c-rose">④ Nếu Xóa Hoặc Vẽ Sai Chỗ Này Thì Hệ Thống Chết Ở Đâu?</h4>
        <ul class="dissect-danger-list">${dangerHtml}</ul>
      </div>

      <div class="dissect-block">
        <h4 class="c-gold">⑤ Tự Nhìn Tab Gốc &amp; Thuyết Trình Lại Bằng Miệng (Không Cần Vẽ Mù)</h4>
        <ol class="dissect-oral-list">${oralHtml}</ol>
      </div>
    `;
  }

  function wireDissectionButtons(rootEl, tables) {
    if (!rootEl) return;
    rootEl.querySelectorAll(".js-open-report-tab").forEach(btn => {
      btn.addEventListener("click", () => openInspector("report", btn.dataset.tid, tables || []));
    });
    rootEl.querySelectorAll(".js-open-sql-tab").forEach(btn => {
      btn.addEventListener("click", () => openInspector("db", "p02_db_5c", tables || []));
    });
  }

  function renderDissectionStudio(lesson) {
    const sec = document.getElementById("secDissection");
    const jumpPill = document.getElementById("jumpDissectPill");
    const inlineDrawer = document.getElementById("inlineDissectDrawer");
    const inlineSum = document.getElementById("inlineDissectSummary");
    const inlineBody = document.getElementById("inlineDissectBody");
    const map = window.TAB_DISSECTIONS || {};

    const reportTabIds = Array.isArray(lesson.refTabs) && lesson.refTabs.length
      ? lesson.refTabs
      : (lesson.refTab ? [lesson.refTab] : []);
    const availableIds = reportTabIds.filter(tid => !!map[tid]);
    const tables = lesson.refTables || [];

    if (lesson.isLab && availableIds.length > 0 && sec) {
      sec.classList.remove("hidden");
      if (jumpPill) jumpPill.classList.remove("hidden");
      if (inlineDrawer) {
        inlineDrawer.classList.add("hidden");
        inlineDrawer.open = false;
      }

      let currentDissectTab = availableIds[0];
      const renderActiveTab = () => {
        const tabsBar = availableIds.length > 1
          ? `<div class="dissect-tabs">${availableIds.map(tid =>
              `<button type="button" class="dissect-tab-pill ${tid === currentDissectTab ? "active" : ""}" data-tid="${escapeHtml(tid)}">📑 ${escapeHtml(map[tid].tabLabel)}</button>`
            ).join("")}</div>`
          : "";
        sec.innerHTML = `
          <div class="nhip-kicker">🔬 HỌC TRỰC QUAN TỪ BẢN MẪU CHÍNH — MỞ LINK DRIVE BÊN CẠNH RỒI ĐỐI CHIẾU TỪNG MỤC</div>
          <div class="dissect-head">
            <h3 class="sec-title c-cyan" style="margin:0;">Giải Phẫu Chi Tiết: ${escapeHtml(map[currentDissectTab].tabLabel)}</h3>
          </div>
          ${tabsBar}
          <div id="dissectStage">${buildSingleDissectionHtml(currentDissectTab, tables)}</div>
        `;
        sec.querySelectorAll(".dissect-tab-pill").forEach(btn => {
          btn.addEventListener("click", () => {
            currentDissectTab = btn.dataset.tid;
            renderActiveTab();
          });
        });
        wireDissectionButtons(sec, tables);
      };
      renderActiveTab();
    } else {
      if (sec) {
        sec.classList.add("hidden");
        sec.innerHTML = "";
      }
      if (jumpPill) jumpPill.classList.add("hidden");

      // On regular theory lessons with a matching Tab dissection, expose a 1-click expandable drawer!
      if (inlineDrawer && inlineBody && availableIds.length > 0) {
        const primaryId = availableIds[0];
        inlineDrawer.classList.remove("hidden");
        inlineDrawer.open = false;
        if (inlineSum) {
          inlineSum.textContent = `🔬 Bấm xem Giải Phẫu Nguyên ${map[primaryId].tabLabel} ngay tại đây (Cấu trúc · Luồng · Trade-off · Lỗi chết người)`;
        }
        inlineBody.innerHTML = buildSingleDissectionHtml(primaryId, tables);
        wireDissectionButtons(inlineBody, tables);
      } else if (inlineDrawer) {
        inlineDrawer.classList.add("hidden");
        inlineDrawer.open = false;
        if (inlineBody) inlineBody.innerHTML = "";
      }
    }
  }

  function renderLessonLinks(lesson) {
    const quickBar = document.getElementById("lessonQuickDriveBar");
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

    function appendDriveLinks(container) {
      if (!container) return;
      const ids = reportTabIds.length > 0 ? reportTabIds : (isCore ? [CHAPTER_TO_DRIVE_TAB[lesson.chId] || "p00_master"] : ["p00_master"]);
      ids.forEach(tid => {
        const aDrive = document.createElement("a");
        aDrive.href = getDriveTabUrl(tid);
        aDrive.target = "_blank";
        aDrive.rel = "noopener noreferrer";
        aDrive.className = "btn-ref btn-ref-drive";
        aDrive.textContent = `🌐 Mở ${getTabShortLabel(tid)} Trên Drive ↗`;
        aDrive.title = `Mở trực tiếp đúng Tab ${getTabShortLabel(tid)} trên Draw.io Google Drive của bạn`;
        container.appendChild(aDrive);
      });
    }

    function appendRefButtons(container) {
      if (!container) return;
      appendDriveLinks(container);
      reportTabIds.forEach(tid => {
        const bRep = document.createElement("button");
        bRep.type = "button";
        bRep.className = "btn-ref btn-ref-blue";
        bRep.textContent = `📋 Xem Nhanh: ${getTabShortLabel(tid)}`;
        bRep.title = "Xem nhanh đúng Tab này ngay trong cửa sổ web";
        bRep.addEventListener("click", () => openInspector("report", tid, tables));
        container.appendChild(bRep);
      });
      if (isCore) {
        const bStudy = document.createElement("button");
        bStudy.type = "button";
        bStudy.className = "btn-ref btn-ref-gold";
        bStudy.textContent = lesson.id === "c0_2" ? "🎨 Bản Giảng (Vẽ Tiến Hóa 4 Vòng)" : `🎨 Bản Giảng (${shortCh})`;
        bStudy.title = "Mở bảng giảng giải thích dễ hiểu của chương này";
        bStudy.addEventListener("click", () => openInspector("study", studyTabId, tables));
        container.appendChild(bStudy);
      }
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
      appendDriveLinks(container);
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

    // 1. TOP QUICK DRIVE BAR — Always visible right under lesson focus on EVERY lesson!
    if (quickBar) {
      quickBar.innerHTML = `<span class="quick-drive-label">📐 Bản vẽ chính tương ứng bài này (Mở xem trực quan ngay):</span>`;
      appendDriveLinks(quickBar);
      if (tables.length > 0) {
        const bDbTop = document.createElement("button");
        bDbTop.type = "button";
        bDbTop.className = "btn-ref btn-ref-green";
        bDbTop.textContent = `🗄️ Soi ${tables.length} Bảng SQL`;
        bDbTop.addEventListener("click", () => openInspector("db", "p02_db_5c", tables));
        quickBar.appendChild(bDbTop);
      }
      quickBar.classList.remove("hidden");
    }

    // 2. INLINE DIAGRAM CITATION BAR (Step 2.2) — Always direct & transparent, NEVER hidden!
    if (citeBox) citeBox.classList.remove("is-lab-warn");
    if (citeQuote) {
      citeQuote.innerHTML = lesson.isLab
        ? `<strong>🔬 Điểm cần soi kỹ trên Bản Vẽ Gốc:</strong> ${formatInlineMd(lesson.lookAt || "Mở thẳng link Drive bên dưới, đối chiếu từng khối, mũi tên luồng chạy và bảng Trade-off ở khung Giải Phẫu phía trên.")}`
        : `<strong>📌 Đối chiếu trực tiếp trên Bản Vẽ Gốc:</strong> ${formatInlineMd(lesson.lookAt || "Bấm nút xanh bên dưới để mở thẳng đúng Tab của bài này trên Draw.io Google Drive và đối chiếu từng khối!")}`;
    }
    if (bar) {
      bar.classList.remove("hidden");
      bar.innerHTML = `<span class="lesson-link-label">👉 Mở đối chiếu ngay:</span>`;
      appendRefButtons(bar);
    }

    // 3. BOTTOM DOWNLOAD / OFFLINE DRAWER
    if (extraSum) {
      extraSum.textContent = "📎 Mở trên Google Drive hoặc Tải File .drawio Về Mở Offline (VS Code / Draw.io Desktop)";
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
    if (activeTab === "tabs12" && typeof window.getNextTabs12Target === "function") {
      const nextTab = window.getNextTabs12Target();
      if (nextTab) location.hash = `#tab/${nextTab.pageId}`;
      return;
    }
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
    if (activeTab === "tabs12" || (l && l.chLevel === "scale") || (!l && activeTab === "scale")) {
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
      const onMap = !document.getElementById("viewMap").classList.contains("hidden");
      if (activeTab === btn.dataset.tab && onMap) return;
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

  window.SD_APP_BRIDGE = {
    escapeHtml,
    formatInlineMd,
    formatRichMd,
    getStatus,
    setStatus: (id, val) => {
      state.status[id] = val;
      saveState();
    },
    getNote: (id) => state.notes[id] || "",
    setNote: (id, val) => {
      state.notes[id] = val;
      saveState();
    },
    openInspector,
    goHomeToTabs12: () => {
      activeTab = "tabs12";
      syncLevelTabs();
      navigateToMap();
    }
  };

  handleRoute();
})();
