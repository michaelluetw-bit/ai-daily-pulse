(function () {
  // Merge all datasets, letting newer entries in AI_NEWS_DAILY override duplicates by date
  const rawEditions = [
    ...(window.AI_NEWS_NOV || []),
    ...(window.AI_NEWS_DEC || []),
    ...(window.AI_NEWS_DAILY || [])
  ];
  const byDate = new Map();
  for (const ed of rawEditions) {
    if (ed && ed.date) byDate.set(ed.date, ed);
  }
  const EDITIONS = Array.from(byDate.values()).sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  const ALL_STORIES = EDITIONS.flatMap((ed) =>
    (ed.items || []).map((item) => ({
      ...item,
      editionDate: ed.date,
      editionWindow: ed.window,
      id: `${ed.date}-${item.rank}`
    }))
  );

  const ALL_CATEGORIES = [
    { key: "all", label: "全部領域" },
    { key: "ai_semi", label: "AI 與半導體" },
    { key: "global_tech", label: "全球科技趨勢" },
    { key: "geopolitics", label: "地緣政治" },
    { key: "macro", label: "總體經濟" },
    { key: "climate_energy", label: "氣候能源" },
    { key: "models", label: "模型與研究" },
    { key: "agents", label: "AI 代理與工具" },
    { key: "infra", label: "晶片與算力" },
    { key: "policy", label: "安全與治理" },
    { key: "biz", label: "產業與資本" }
  ];

  const CAT_LABELS = Object.fromEntries(
    ALL_CATEGORIES.filter((c) => c.key !== "all").map((c) => [c.key, c.label])
  );

  function readStoredTheme() {
    try {
      const saved = localStorage.getItem("ai_pulse_theme");
      return saved === "light" || saved === "dark" ? saved : null;
    } catch {
      return null;
    }
  }

  const state = {
    edition: EDITIONS[0]?.date || "all",
    category: "all",
    entity: "全部",
    query: "",
    savedOnly: false,
    view: localStorage.getItem("ai_pulse_view") || "grid",
    theme: readStoredTheme(),
    fontScale: localStorage.getItem("ai_pulse_font_scale") || "md",
    savedIds: new Set(JSON.parse(localStorage.getItem("ai_pulse_saved") || "[]"))
  };

  const els = {
    brandSub: document.getElementById("brandSub"),
    editionTabs: document.getElementById("editionTabs"),
    editionMeta: document.getElementById("editionMeta"),
    editionBanner: document.getElementById("editionBanner"),
    overviewSection: document.getElementById("overviewSection"),
    feedSectionHeader: document.getElementById("feedSectionHeader"),
    feedSectionTitle: document.getElementById("feedSectionTitle"),
    toggleAllAnalysisBtn: document.getElementById("toggleAllAnalysisBtn"),
    categoryFilters: document.getElementById("categoryFilters"),
    entityFilters: document.getElementById("entityFilters"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    resultsSummary: document.getElementById("resultsSummary"),
    newsFeed: document.getElementById("newsFeed"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    savedToggleBtn: document.getElementById("savedToggleBtn"),
    savedCount: document.getElementById("savedCount"),
    viewGridBtn: document.getElementById("viewGridBtn"),
    viewListBtn: document.getElementById("viewListBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    colorSchemeMeta: document.querySelector('meta[name="color-scheme"]'),
    fontScaleBtns: document.querySelectorAll("[data-font-scale]")
  };

  const oldestDate = EDITIONS[EDITIONS.length - 1]?.date?.replace(/-/g, "/") || "";
  const newestDate = EDITIONS[0]?.date?.replace(/-/g, "/") || "";
  if (els.brandSub && oldestDate && newestDate) {
    els.brandSub.textContent = `全球科技、半導體、地緣政治、總經與氣候能源每日深度脈動 · ${oldestDate} – ${newestDate}`;
  }

  function applyTheme() {
    const scheme = state.theme === "light" || state.theme === "dark" ? state.theme : "light dark";
    if (els.colorSchemeMeta) {
      els.colorSchemeMeta.content = scheme;
    }
    try {
      if (state.theme) {
        localStorage.setItem("ai_pulse_theme", state.theme);
      } else {
        localStorage.removeItem("ai_pulse_theme");
      }
    } catch {
      // Ignore storage errors when site data is restricted
    }
  }

  function applyFontScale() {
    const allowed = ["md", "lg", "xl"];
    if (!allowed.includes(state.fontScale)) {
      state.fontScale = "md";
    }
    document.body.dataset.fontScale = state.fontScale;
    els.fontScaleBtns.forEach((btn) => {
      const isActive = btn.dataset.fontScale === state.fontScale;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
    localStorage.setItem("ai_pulse_font_scale", state.fontScale);
  }

  function applyView() {
    els.newsFeed.classList.toggle("list-mode", state.view === "list");
    els.viewGridBtn.classList.toggle("active", state.view === "grid");
    els.viewListBtn.classList.toggle("active", state.view === "list");
    localStorage.setItem("ai_pulse_view", state.view);
  }

  function persistSaved() {
    localStorage.setItem("ai_pulse_saved", JSON.stringify([...state.savedIds]));
    els.savedCount.textContent = String(state.savedIds.size);
    els.savedToggleBtn.classList.toggle("active", state.savedOnly);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeUrl(url) {
    try {
      const parsed = new URL(url);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch {
      return "#";
    }
    return "#";
  }

  function formatInline(text, query) {
    let html = escapeHtml(text)
      .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
    if (!query || !query.trim()) return html;
    const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return html.replace(
      new RegExp(`(<[^>]+>)|(${escaped})`, "gi"),
      (match, tag, hit) => (tag ? tag : `<mark>${hit}</mark>`)
    );
  }

  function splitIntoParagraphs(text) {
    const raw = String(text || "").trim();
    if (!raw) return [];
    const explicit = raw
      .split(/\n{2,}|\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    if (explicit.length > 1 || raw.length <= 160) return explicit;

    // Auto-split legacy wall-of-text summaries at sentence boundaries
    const sentences = raw.match(/[^。！？]+[。！？]?/g) || [raw];
    const paragraphs = [];
    let current = "";
    for (const sentence of sentences) {
      const s = sentence.trim();
      if (!s) continue;
      if (current && current.length + s.length > 165) {
        paragraphs.push(current);
        current = s;
      } else {
        current += s;
      }
    }
    if (current) paragraphs.push(current);
    return paragraphs;
  }

  function renderParagraphs(text, query, wrapperClass) {
    const paragraphs = splitIntoParagraphs(text);
    if (paragraphs.length === 0) return "";
    return `<div class="${wrapperClass}">${paragraphs
      .map((p) => `<p>${formatInline(p, query)}</p>`)
      .join("")}</div>`;
  }

  function highlightText(text, query) {
    return formatInline(text, query);
  }

  function getScopeStories() {
    if (state.savedOnly) {
      return ALL_STORIES.filter((s) => state.savedIds.has(s.id));
    }
    if (state.edition !== "all") {
      return ALL_STORIES.filter((s) => s.editionDate === state.edition);
    }
    return ALL_STORIES;
  }

  function getActiveCategories() {
    const scope = getScopeStories();
    const present = new Set(scope.map((s) => s.category));
    const filtered = ALL_CATEGORIES.filter(
      (c) => c.key === "all" || present.has(c.key)
    );
    return filtered;
  }

  function getActiveEntities() {
    const scope = getScopeStories();
    const counts = new Map();
    for (const story of scope) {
      for (const ent of story.entities || []) {
        counts.set(ent, (counts.get(ent) || 0) + 1);
      }
    }
    const sorted = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 12)
      .map(([ent]) => ent);
    return ["全部", ...sorted];
  }

  function renderEditionTabs() {
    els.editionMeta.textContent = `共 ${EDITIONS.length} 期 · ${ALL_STORIES.length} 則精選`;
    const allTab = `
      <button class="edition-tab ${state.edition === "all" ? "active" : ""}" data-edition="all" role="tab" aria-selected="${state.edition === "all"}">
        <span class="tab-date">全部 ${EDITIONS.length} 期</span>
        <span class="tab-sub">${ALL_STORIES.length} 則總覽</span>
      </button>
    `;
    const tabs = EDITIONS.map((ed, idx) => {
      const shortDate = ed.date.slice(5).replace("-", "/");
      const label = idx === 0 ? "最新深度版" : ed.weekday;
      return `
        <button class="edition-tab ${state.edition === ed.date ? "active" : ""}" data-edition="${ed.date}" role="tab" aria-selected="${state.edition === ed.date}">
          <span class="tab-date">${shortDate}</span>
          <span class="tab-sub">${label}</span>
        </button>
      `;
    }).join("");
    els.editionTabs.innerHTML = tabs + allTab;
  }

  function renderFilters() {
    const categories = getActiveCategories();
    if (!categories.some((c) => c.key === state.category)) {
      state.category = "all";
    }
    els.categoryFilters.innerHTML = categories
      .map(
        (cat) => `
        <button class="filter-chip ${state.category === cat.key ? "active" : ""}" data-category="${cat.key}" type="button">
          ${escapeHtml(cat.label)}
        </button>
      `
      )
      .join("");

    const entities = getActiveEntities();
    if (!entities.includes(state.entity)) {
      state.entity = "全部";
    }
    els.entityFilters.innerHTML = entities
      .map(
        (ent) => `
        <button class="filter-chip ${state.entity === ent ? "active" : ""}" data-entity="${escapeHtml(ent)}" type="button">
          ${escapeHtml(ent)}
        </button>
      `
      )
      .join("");
  }

  function getFilteredStories() {
    let list = getScopeStories();

    if (state.category !== "all") {
      list = list.filter((s) => s.category === state.category);
    }

    if (state.entity !== "全部") {
      list = list.filter((s) => (s.entities || []).includes(state.entity));
    }

    if (state.query.trim()) {
      const q = state.query.trim().toLowerCase();
      list = list.filter((s) => {
        const analysisText = s.analysis
          ? `${s.analysis.longTermImpact || ""} ${s.analysis.perspectives?.industry || ""} ${s.analysis.perspectives?.policy || ""} ${s.analysis.perspectives?.market || ""}`
          : "";
        const hay = `${s.title} ${s.summary} ${(s.entities || []).join(" ")} ${s.editionDate} ${analysisText}`.toLowerCase();
        return hay.includes(q);
      });
    }

    return list;
  }

  function renderBannerAndOverview(filteredCount) {
    if (state.savedOnly) {
      els.editionBanner.innerHTML = `
        <div>
          <h2>已收藏的焦點消息</h2>
          <p>跨期數儲存於本機瀏覽器的重點清單（共 ${state.savedIds.size} 則）。</p>
        </div>
      `;
      els.overviewSection.classList.add("hidden");
      els.overviewSection.replaceChildren();
      return;
    }

    if (state.edition === "all") {
      els.editionBanner.innerHTML = `
        <div>
          <h2>全部期數總覽（${oldestDate} – ${newestDate}）</h2>
          <p>涵蓋 ${EDITIONS.length} 天共 ${ALL_STORIES.length} 則精選消息，目前顯示 ${filteredCount} 則。</p>
        </div>
      `;
      els.overviewSection.classList.add("hidden");
      els.overviewSection.replaceChildren();
      return;
    }

    const ed = EDITIONS.find((e) => e.date === state.edition);
    if (!ed) return;

    const sourcesHtml = (ed.digests || [])
      .map(
        (d) =>
          `<a class="source-pill" href="${safeUrl(d.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(d.label)} ↗</a>`
      )
      .join("");

    els.editionBanner.innerHTML = `
      <div>
        <h2>${escapeHtml(ed.date)} 深度脈動日報（${escapeHtml(ed.window)}）</h2>
        <p>${escapeHtml(ed.headline)}</p>
      </div>
      <div class="banner-sources">${sourcesHtml}</div>
    `;

    if (ed.overview && !state.query.trim()) {
      const metricsHtml = (ed.overview.keyMetrics || [])
        .map(
          (m) => `
          <div class="metric-card">
            <span class="metric-label">${escapeHtml(m.label)}</span>
            <span class="metric-value">${escapeHtml(m.value)}</span>
            <span class="metric-note">${escapeHtml(m.note)}</span>
          </div>
        `
        )
        .join("");

      const linksHtml = (ed.overview.crossLinks || [])
        .map((line) => `<li>${formatInline(line, state.query)}</li>`)
        .join("");

      els.overviewSection.innerHTML = `
        <div class="overview-header">
          <div>
            <span class="section-label">重點概覽 EXECUTIVE OVERVIEW</span>
            <h3>今日全球主軸與跨領域連鎖脈絡</h3>
          </div>
        </div>
        ${renderParagraphs(ed.overview.summary, state.query, "overview-summary")}
        ${metricsHtml ? `<div class="metrics-grid">${metricsHtml}</div>` : ""}
        ${
          linksHtml
            ? `<div class="cross-links">
                <div class="cross-links-title">跨領域連動主線</div>
                <ul class="cross-links-list">${linksHtml}</ul>
              </div>`
            : ""
        }
      `;
      els.overviewSection.classList.remove("hidden");
    } else {
      els.overviewSection.classList.add("hidden");
      els.overviewSection.replaceChildren();
    }
  }

  function syncToggleAllButton() {
    const detailsList = els.newsFeed.querySelectorAll("details.deep-analysis");
    if (detailsList.length === 0) {
      els.toggleAllAnalysisBtn.classList.add("hidden");
      return;
    }
    els.toggleAllAnalysisBtn.classList.remove("hidden");
    const allOpen = Array.from(detailsList).every((d) => d.open);
    els.toggleAllAnalysisBtn.setAttribute("aria-expanded", String(allOpen));
  }

  function renderAnalysisBlock(item, openByDefault) {
    if (!item.analysis) return "";
    const p = item.analysis.perspectives || {};
    return `
      <details class="deep-analysis" ${openByDefault ? "open" : ""}>
        <summary>深度分析：長期影響與產業界／政策面／市場反應多重視角</summary>
        <div class="analysis-body">
          ${
            item.analysis.longTermImpact
              ? `<div class="impact-callout">
                  <div class="impact-label">長期重要性與連鎖反應</div>
                  ${renderParagraphs(item.analysis.longTermImpact, state.query, "impact-text")}
                </div>`
              : ""
          }
          <div class="perspectives-grid">
            ${
              p.industry
                ? `<div class="perspective-box">
                    <span class="perspective-tag">產業界視角</span>
                    ${renderParagraphs(p.industry, state.query, "perspective-text")}
                  </div>`
                : ""
            }
            ${
              p.policy
                ? `<div class="perspective-box">
                    <span class="perspective-tag">政策面視角</span>
                    ${renderParagraphs(p.policy, state.query, "perspective-text")}
                  </div>`
                : ""
            }
            ${
              p.market
                ? `<div class="perspective-box">
                    <span class="perspective-tag">市場反應</span>
                    ${renderParagraphs(p.market, state.query, "perspective-text")}
                  </div>`
                : ""
            }
          </div>
        </div>
      </details>
    `;
  }

  function renderFeed() {
    const stories = getFilteredStories();
    renderBannerAndOverview(stories.length);
    els.resultsSummary.textContent = `顯示 ${stories.length} 則`;
    els.clearSearchBtn.classList.toggle("hidden", !state.query.trim());

    const hasAnyAnalysis = stories.some((s) => Boolean(s.analysis));
    els.feedSectionHeader.classList.toggle("hidden", stories.length === 0 || !hasAnyAnalysis);

    if (stories.length === 0) {
      els.newsFeed.replaceChildren();
      els.emptyState.classList.remove("hidden");
      syncToggleAllButton();
      return;
    }

    els.emptyState.classList.add("hidden");
    const showHero =
      state.edition !== "all" &&
      !state.savedOnly &&
      state.category === "all" &&
      state.entity === "全部" &&
      !state.query.trim();

    els.newsFeed.innerHTML = stories
      .map((item, idx) => {
        const isHero = showHero && idx === 0;
        const isSaved = state.savedIds.has(item.id);
        const catLabel = CAT_LABELS[item.category] || item.category;
        const hasAnalysis = Boolean(item.analysis);
        const openByDefault = hasAnalysis && (idx === 0 || Boolean(state.query.trim()));
        const entityHtml = (item.entities || [])
          .map(
            (e) =>
              `<button class="entity-tag" type="button" data-pick-entity="${escapeHtml(e)}">${escapeHtml(e)}</button>`
          )
          .join("");
        const sourcesHtml = (item.sources || [])
          .map(
            (src) => `
              <a class="source-link" href="${safeUrl(src.url)}" target="_blank" rel="noopener noreferrer">
                <span>${escapeHtml(src.name)}</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            `
          )
          .join("");

        return `
          <article class="story-card ${isHero ? "hero-card" : ""} ${hasAnalysis ? "has-analysis" : ""}">
            <div class="card-top">
              <div class="card-badges">
                <span class="rank-badge">#${String(item.rank).padStart(2, "0")}</span>
                <span class="cat-badge cat-${escapeHtml(item.category)}">${escapeHtml(catLabel)}</span>
                ${state.edition === "all" || state.savedOnly ? `<span class="date-tag">${escapeHtml(item.editionDate)}</span>` : ""}
              </div>
              <button class="bookmark-btn ${isSaved ? "saved" : ""}" type="button" data-bookmark="${escapeHtml(item.id)}" aria-label="收藏此消息" title="${isSaved ? "取消收藏" : "收藏此消息"}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
              </button>
            </div>
            <h3 class="story-title">${highlightText(item.title, state.query)}</h3>
            ${renderParagraphs(item.summary, state.query, "story-summary")}
            ${renderAnalysisBlock(item, openByDefault)}
            <div class="card-footer">
              <div class="entity-tags">${entityHtml}</div>
              <div class="story-sources">${sourcesHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");

    syncToggleAllButton();
  }

  els.editionTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-edition]");
    if (!btn) return;
    state.savedOnly = false;
    state.edition = btn.dataset.edition;
    state.category = "all";
    state.entity = "全部";
    persistSaved();
    renderEditionTabs();
    renderFilters();
    renderFeed();
  });

  els.categoryFilters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    renderFilters();
    renderFeed();
  });

  els.entityFilters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-entity]");
    if (!btn) return;
    state.entity = btn.dataset.entity;
    renderFilters();
    renderFeed();
  });

  els.searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    if (state.query.trim() && state.edition !== "all" && !state.savedOnly) {
      state.edition = "all";
      renderEditionTabs();
      renderFilters();
    }
    renderFeed();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    state.query = "";
    els.searchInput.value = "";
    renderFeed();
  });

  els.toggleAllAnalysisBtn.addEventListener("click", () => {
    const detailsList = els.newsFeed.querySelectorAll("details.deep-analysis");
    const shouldExpand = els.toggleAllAnalysisBtn.getAttribute("aria-expanded") !== "true";
    for (const d of detailsList) {
      d.open = shouldExpand;
    }
    syncToggleAllButton();
  });

  els.newsFeed.addEventListener(
    "toggle",
    (e) => {
      if (e.target && e.target.matches && e.target.matches("details.deep-analysis")) {
        syncToggleAllButton();
      }
    },
    { capture: true }
  );

  els.newsFeed.addEventListener("click", (e) => {
    const bmBtn = e.target.closest("[data-bookmark]");
    if (bmBtn) {
      const id = bmBtn.dataset.bookmark;
      if (state.savedIds.has(id)) {
        state.savedIds.delete(id);
      } else {
        state.savedIds.add(id);
      }
      persistSaved();
      renderFeed();
      return;
    }

    const entBtn = e.target.closest("[data-pick-entity]");
    if (entBtn) {
      const picked = entBtn.dataset.pickEntity;
      const activeEntities = getActiveEntities();
      if (activeEntities.includes(picked)) {
        state.entity = picked;
        renderFilters();
        renderFeed();
      }
    }
  });

  els.savedToggleBtn.addEventListener("click", () => {
    state.savedOnly = !state.savedOnly;
    persistSaved();
    renderFilters();
    renderFeed();
  });

  els.viewGridBtn.addEventListener("click", () => {
    state.view = "grid";
    applyView();
  });

  els.viewListBtn.addEventListener("click", () => {
    state.view = "list";
    applyView();
  });

  els.themeToggleBtn.addEventListener("click", () => {
    const systemScheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const renderedScheme = state.theme || systemScheme;
    const targetScheme = renderedScheme === "dark" ? "light" : "dark";
    state.theme = targetScheme === systemScheme ? null : targetScheme;
    applyTheme();
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "ai_pulse_theme") {
      state.theme = readStoredTheme();
      applyTheme();
    }
  });

  els.fontScaleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.fontScale = btn.dataset.fontScale;
      applyFontScale();
    });
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    state.category = "all";
    state.entity = "全部";
    state.query = "";
    state.savedOnly = false;
    state.edition = EDITIONS[0]?.date || "all";
    els.searchInput.value = "";
    persistSaved();
    renderEditionTabs();
    renderFilters();
    renderFeed();
  });

  applyTheme();
  applyFontScale();
  applyView();
  persistSaved();
  renderEditionTabs();
  renderFilters();
  renderFeed();
})();
