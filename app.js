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
    ed.items.map((item) => ({
      ...item,
      editionDate: ed.date,
      editionWindow: ed.window,
      id: `${ed.date}-${item.rank}`
    }))
  );

  const CATEGORIES = [
    { key: "all", label: "全部主題" },
    { key: "models", label: "模型與研究" },
    { key: "agents", label: "AI 代理與工具" },
    { key: "infra", label: "晶片與算力" },
    { key: "policy", label: "安全與治理" },
    { key: "biz", label: "產業與資本" }
  ];

  const ENTITIES = [
    "全部",
    "OpenAI",
    "Anthropic",
    "Google",
    "NVIDIA",
    "Meta",
    "SpaceX / xAI",
    "Amazon / AWS",
    "Microsoft",
    "Open Source"
  ];

  const CAT_LABELS = {
    models: "模型與研究",
    agents: "AI 代理與工具",
    infra: "晶片與算力",
    policy: "安全與治理",
    biz: "產業與資本"
  };

  const state = {
    edition: EDITIONS[0]?.date || "all",
    category: "all",
    entity: "全部",
    query: "",
    savedOnly: false,
    view: localStorage.getItem("ai_pulse_view") || "grid",
    theme: localStorage.getItem("ai_pulse_theme") || "light",
    savedIds: new Set(JSON.parse(localStorage.getItem("ai_pulse_saved") || "[]"))
  };

  const els = {
    brandSub: document.getElementById("brandSub"),
    editionTabs: document.getElementById("editionTabs"),
    editionMeta: document.getElementById("editionMeta"),
    editionBanner: document.getElementById("editionBanner"),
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
    sunIcon: document.getElementById("sunIcon"),
    moonIcon: document.getElementById("moonIcon")
  };

  const oldestDate = EDITIONS[EDITIONS.length - 1]?.date?.replace(/-/g, "/") || "";
  const newestDate = EDITIONS[0]?.date?.replace(/-/g, "/") || "";
  if (els.brandSub && oldestDate && newestDate) {
    els.brandSub.textContent = `每日熱門 AI 消息彙整 · ${oldestDate} – ${newestDate}`;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    els.sunIcon.classList.toggle("hidden", state.theme !== "dark");
    els.moonIcon.classList.toggle("hidden", state.theme === "dark");
    localStorage.setItem("ai_pulse_theme", state.theme);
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
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightText(text, query) {
    const safe = escapeHtml(text);
    if (!query.trim()) return safe;
    const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${escaped})`, "gi"), "<mark>$1</mark>");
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
      const label = idx === 0 ? "最新一期" : ed.weekday;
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
    els.categoryFilters.innerHTML = CATEGORIES.map(
      (cat) => `
        <button class="filter-chip ${state.category === cat.key ? "active" : ""}" data-category="${cat.key}" type="button">
          ${cat.label}
        </button>
      `
    ).join("");

    els.entityFilters.innerHTML = ENTITIES.map(
      (ent) => `
        <button class="filter-chip ${state.entity === ent ? "active" : ""}" data-entity="${ent}" type="button">
          ${ent}
        </button>
      `
    ).join("");
  }

  function getFilteredStories() {
    let list = ALL_STORIES;
    if (state.savedOnly) {
      list = list.filter((s) => state.savedIds.has(s.id));
    } else if (state.edition !== "all") {
      list = list.filter((s) => s.editionDate === state.edition);
    }

    if (state.category !== "all") {
      list = list.filter((s) => s.category === state.category);
    }

    if (state.entity !== "全部") {
      list = list.filter((s) => (s.entities || []).includes(state.entity));
    }

    if (state.query.trim()) {
      const q = state.query.trim().toLowerCase();
      list = list.filter((s) => {
        const hay = `${s.title} ${s.summary} ${(s.entities || []).join(" ")} ${s.editionDate}`.toLowerCase();
        return hay.includes(q);
      });
    }

    return list;
  }

  function renderBanner(filteredCount) {
    if (state.savedOnly) {
      els.editionBanner.innerHTML = `
        <div>
          <h2>已收藏的 AI 消息</h2>
          <p>跨期數儲存於本機瀏覽器的重點清單（共 ${state.savedIds.size} 則）。</p>
        </div>
      `;
      return;
    }

    if (state.edition === "all") {
      els.editionBanner.innerHTML = `
        <div>
          <h2>全部期數總覽（${oldestDate} – ${newestDate}）</h2>
          <p>涵蓋 ${EDITIONS.length} 天共 ${ALL_STORIES.length} 則不重複 AI 領域重點消息，目前顯示 ${filteredCount} 則。</p>
        </div>
      `;
      return;
    }

    const ed = EDITIONS.find((e) => e.date === state.edition);
    if (!ed) return;

    const sourcesHtml = (ed.digests || [])
      .map(
        (d) =>
          `<a class="source-pill" href="${d.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(d.label)} ↗</a>`
      )
      .join("");

    els.editionBanner.innerHTML = `
      <div>
        <h2>${ed.date} 日報（${ed.window}）</h2>
        <p>${escapeHtml(ed.headline)}</p>
      </div>
      <div class="banner-sources">${sourcesHtml}</div>
    `;
  }

  function renderFeed() {
    const stories = getFilteredStories();
    renderBanner(stories.length);
    els.resultsSummary.textContent = `顯示 ${stories.length} 則`;
    els.clearSearchBtn.classList.toggle("hidden", !state.query.trim());

    if (stories.length === 0) {
      els.newsFeed.innerHTML = "";
      els.emptyState.classList.remove("hidden");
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
        const entityHtml = (item.entities || [])
          .map(
            (e) =>
              `<button class="entity-tag" type="button" data-pick-entity="${escapeHtml(e)}">${escapeHtml(e)}</button>`
          )
          .join("");
        const sourcesHtml = (item.sources || [])
          .map(
            (src) => `
              <a class="source-link" href="${src.url}" target="_blank" rel="noopener noreferrer">
                <span>${escapeHtml(src.name)}</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            `
          )
          .join("");

        return `
          <article class="story-card ${isHero ? "hero-card" : ""}">
            <div class="card-top">
              <div class="card-badges">
                <span class="rank-badge">#${String(item.rank).padStart(2, "0")}</span>
                <span class="cat-badge cat-${item.category}">${catLabel}</span>
                ${state.edition === "all" || state.savedOnly ? `<span class="date-tag">${item.editionDate}</span>` : ""}
              </div>
              <button class="bookmark-btn ${isSaved ? "saved" : ""}" type="button" data-bookmark="${item.id}" aria-label="收藏此消息" title="${isSaved ? "取消收藏" : "收藏此消息"}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
              </button>
            </div>
            <h3 class="story-title">${highlightText(item.title, state.query)}</h3>
            <p class="story-summary">${highlightText(item.summary, state.query)}</p>
            <div class="card-footer">
              <div class="entity-tags">${entityHtml}</div>
              <div class="story-sources">${sourcesHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  els.editionTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-edition]");
    if (!btn) return;
    state.savedOnly = false;
    state.edition = btn.dataset.edition;
    persistSaved();
    renderEditionTabs();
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
    }
    renderFeed();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    state.query = "";
    els.searchInput.value = "";
    renderFeed();
  });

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
      if (ENTITIES.includes(picked)) {
        state.entity = picked;
        renderFilters();
        renderFeed();
      }
    }
  });

  els.savedToggleBtn.addEventListener("click", () => {
    state.savedOnly = !state.savedOnly;
    persistSaved();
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
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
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
  applyView();
  persistSaved();
  renderEditionTabs();
  renderFilters();
  renderFeed();
})();
