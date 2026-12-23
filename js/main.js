(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA || !DATA.translations) return;

  const VALID_VIEWS = [
    "home",
    "books",
    "academic",
    "photography",
    "screenwriting",
    "info"
  ];

  const state = {
    lang: getInitialLang(),
    theme: getInitialTheme(),
    view: getViewFromHash(),
    photoFilter: "all",
    lightboxIndex: -1,
    lastFocusedEl: null,
    toastTimer: null
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "tr" || saved === "en") return saved;
    } catch (_) {}
    return "tr";
  }

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "dark";
  }

  function getViewFromHash() {
    const raw = (window.location.hash || "").replace(/^#/, "").trim().toLowerCase();
    return VALID_VIEWS.includes(raw) ? raw : "home";
  }

  function t() {
    return DATA.translations[state.lang] || DATA.translations.tr;
  }

  function escapeHtml(val) {
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  const EXT_ICON = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

  function railIcon(id) {
    if (id === "book") {
      return `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;
    }
    if (id === "academia") {
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/></svg>`;
    }
    if (id === "thesis") {
      return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`;
    }
    if (id === "instagram") {
      return `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`;
    }
    if (id === "x") {
      return `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;
    }
    return "";
  }

  /* --------------------------------------------------------------------------
     Theme & Language
     -------------------------------------------------------------------------- */
  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    try {
      localStorage.setItem("theme", state.theme);
    } catch (_) {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", state.theme === "light" ? "#faf9f6" : "#08090a");
    updateThemeLabel();
  }

  function updateThemeLabel() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    btn.setAttribute(
      "aria-label",
      state.theme === "dark" ? t().a11y.themeToLight : t().a11y.themeToDark
    );
  }

  function setLanguage(lang) {
    state.lang = lang === "en" ? "en" : "tr";
    document.documentElement.setAttribute("lang", state.lang);
    try {
      localStorage.setItem("lang", state.lang);
    } catch (_) {}
    render();
    if (state.lightboxIndex >= 0) updateLightbox();
  }

  /* --------------------------------------------------------------------------
     View Routing
     -------------------------------------------------------------------------- */
  function setView(view, updateHash) {
    if (!VALID_VIEWS.includes(view)) view = "home";
    state.view = view;

    document.body.classList.toggle("is-home-view", view === "home");

    document.querySelectorAll(".view").forEach((panel) => {
      const match = panel.getAttribute("data-view") === view;
      panel.hidden = !match;
      panel.classList.toggle("is-active", match);
    });

    document.querySelectorAll(".nav-tab, .mobile-nav-tab").forEach((link) => {
      const match = link.getAttribute("data-view-link") === view;
      link.classList.toggle("is-active", match);
      if (match) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    if (updateHash && window.location.hash !== `#${view}`) {
      try {
        history.pushState(null, "", `#${view}`);
      } catch (_) {
        window.location.hash = view;
      }
    }

    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* --------------------------------------------------------------------------
     Render All Views
     -------------------------------------------------------------------------- */
  function render() {
    const copy = t();

    document.title = copy.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", copy.meta.description);

    setText("brandSubtitle", copy.subtitle);
    setText("skipLink", copy.a11y.skipToContent);
    setText("footerCopy", copy.footer.copyright);
    const primaryNav = document.getElementById("primaryNav");
    if (primaryNav) primaryNav.setAttribute("aria-label", copy.a11y.primaryNav);
    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.textContent = state.lang === "tr" ? "EN" : "TR";
      langBtn.setAttribute("aria-label", copy.a11y.langSwitchLabel);
    }
    const lbClose = document.getElementById("lightboxClose");
    const lbPrev = document.getElementById("lightboxPrev");
    const lbNext = document.getElementById("lightboxNext");
    if (lbClose) lbClose.setAttribute("aria-label", copy.a11y.closeLightbox);
    if (lbPrev) lbPrev.setAttribute("aria-label", copy.a11y.prevPhoto);
    if (lbNext) lbNext.setAttribute("aria-label", copy.a11y.nextPhoto);
    updateThemeLabel();

    document.querySelectorAll("[data-view-link]").forEach((el) => {
      if (el.classList.contains("brand")) return;
      const key = el.getAttribute("data-view-link");
      if (copy.nav[key]) el.textContent = copy.nav[key];
    });

    renderCollageHome();
    renderBooksView();
    renderAcademicView();
    renderPhotographyView();
    renderScreenwritingView();
    renderInfoView();
  }

  function renderCollageHome() {
    const copy = t();
    const galleryItems = copy.gallery.items;
    const canvas = document.getElementById("collageCanvas");
    if (canvas && Array.isArray(DATA.collageItems)) {
      canvas.innerHTML = DATA.collageItems
        .map((item) => {
          const style = `left:${item.left};top:${item.top};width:${item.width};z-index:${item.z};`;
          const toneClass = item.tone ? `tone-${item.tone}` : "";

          if (item.type === "book") {
            const series = state.lang === "en" ? item.seriesEn : item.seriesTr;
            return `
              <button
                type="button"
                class="collage-tile ${toneClass}"
                style="${style}"
                data-view-link="books"
                aria-label="${escapeHtml(copy.a11y.openBook)}: ${escapeHtml(item.title)}"
              >
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="eager" />
                <span class="collage-tile-label">
                  <span class="collage-label-kicker">${escapeHtml(series)}</span>
                  <span class="collage-label-title">${escapeHtml(item.title)}</span>
                </span>
              </button>`;
          }

          const photo = galleryItems[item.galleryIndex];
          if (!photo) return "";
          return `
            <button
              type="button"
              class="collage-tile ${toneClass}"
              style="${style}"
              data-gallery-index="${item.galleryIndex}"
              aria-label="${escapeHtml(copy.a11y.openPhoto)}: ${escapeHtml(photo.title)}"
            >
              <img src="${escapeHtml(photo.image)}" alt="${escapeHtml(photo.alt)}" loading="eager" />
              <span class="collage-tile-label">
                <span class="collage-label-kicker">${escapeHtml(photo.series)}</span>
                <span class="collage-label-title">${escapeHtml(photo.title)}</span>
              </span>
            </button>`;
        })
        .join("");
    }

    const rail = document.getElementById("collageRail");
    if (rail && DATA.rail) {
      const renderGroup = (label, list) => `
        <div class="rail-group">
          <span class="rail-label">${escapeHtml(label)}</span>
          <div class="rail-icons">
            ${list
              .map((link) => {
                const aria = state.lang === "en" ? link.labelEn : link.labelTr;
                return `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="rail-icon-link" title="${escapeHtml(aria)}" aria-label="${escapeHtml(aria)}">${railIcon(link.id)}</a>`;
              })
              .join("")}
          </div>
        </div>`;
      rail.innerHTML =
        renderGroup(copy.rail.readLabel, DATA.rail.read) +
        renderGroup(copy.rail.followLabel, DATA.rail.follow);
    }
  }

  function renderBooksView() {
    const b = t().books;
    setText("booksEyebrow", b.eyebrow);
    setText("booksHeading", b.heading);
    setText("booksLead", b.lead);
    setText("booksNote", b.note);

    const featured = b.items.find((x) => x.featured);
    const others = b.items.filter((x) => !x.featured);

    const featEl = document.getElementById("booksFeatured");
    if (featEl && featured) {
      featEl.innerHTML = `
        <article class="book-featured">
          <div class="book-cover-media">
            <img src="${escapeHtml(featured.cover)}" alt="${escapeHtml(featured.coverAlt)}" loading="lazy" />
          </div>
          <div>
            <span class="mono-eyebrow">${escapeHtml(b.featuredBadge)}</span>
            <h2 class="book-featured-title">${escapeHtml(featured.title)}</h2>
            <p class="book-author">${escapeHtml(featured.authors)}</p>
            <div class="book-meta">${featured.specs.map((s) => `<span>${escapeHtml(s)}</span>`).join("")}</div>
            <p class="book-desc">${escapeHtml(featured.description)}</p>
            <a href="${escapeHtml(featured.url)}" target="_blank" rel="noopener noreferrer" class="btn-sharp btn-sharp-primary">
              <span>${escapeHtml(featured.ctaLabel)}</span>${EXT_ICON}
            </a>
          </div>
        </article>`;
    }

    const gridEl = document.getElementById("booksGrid");
    if (gridEl) {
      gridEl.innerHTML = others
        .map(
          (book) => `
          <article class="book-card${book.coverRatio === "banner" ? " is-banner" : ""}">
            <div class="book-card-cover${book.coverRatio === "banner" ? " is-banner" : ""}">
              <img src="${escapeHtml(book.cover)}" alt="${escapeHtml(book.coverAlt)}" loading="lazy" />
            </div>
            <div>
              ${book.coAuthored ? `<span class="mono-eyebrow">${escapeHtml(b.coAuthorBadge)}</span>` : ""}
              <h3 class="book-card-title">${escapeHtml(book.title)}</h3>
              <p class="book-author">${escapeHtml(book.authors)}</p>
              <div class="book-meta">${book.specs.map((s) => `<span>${escapeHtml(s)}</span>`).join("")}</div>
              <p class="book-desc">${escapeHtml(book.description)}</p>
              <a href="${escapeHtml(book.url)}" target="_blank" rel="noopener noreferrer" class="btn-sharp btn-sharp-ghost">
                <span>${escapeHtml(book.ctaLabel)}</span>${EXT_ICON}
              </a>
            </div>
          </article>`
        )
        .join("");
    }
  }

  function renderAcademicView() {
    const a = t().academic;
    setText("academicEyebrow", a.eyebrow);
    setText("academicHeading", a.heading);
    setText("academicLead", a.lead);
    setText("thesesLabel", a.thesesLabel);

    const thesesEl = document.getElementById("thesesList");
    if (thesesEl) {
      thesesEl.innerHTML = a.theses
        .map(
          (th) => `
          <article class="thesis-entry">
            <span class="mono-eyebrow">${escapeHtml(th.degree)}</span>
            <h3 class="thesis-title">${escapeHtml(th.title)}</h3>
            <p class="thesis-advisor">${escapeHtml(th.advisor)}</p>
            <div class="book-meta">${th.meta.map((m) => `<span>${escapeHtml(m)}</span>`).join("")}</div>
            <p class="thesis-summary">${escapeHtml(th.summary)}</p>
            <div class="thesis-actions">
              <a href="${escapeHtml(th.url)}" target="_blank" rel="noopener noreferrer" class="btn-sharp btn-sharp-primary">
                <span>${escapeHtml(th.ctaLabel)}</span>${EXT_ICON}
              </a>
              ${
                th.secondaryUrl
                  ? `<a href="${escapeHtml(th.secondaryUrl)}" target="_blank" rel="noopener noreferrer" class="btn-sharp btn-sharp-ghost">
                      <span>${escapeHtml(th.secondaryLabel)}</span>${EXT_ICON}
                    </a>`
                  : ""
              }
            </div>
          </article>`
        )
        .join("");
    }

    const artEl = document.getElementById("articlesSection");
    if (artEl) {
      const art = a.articles;
      artEl.innerHTML = `
        <div class="articles-head">
          <div>
            <span class="mono-eyebrow">${escapeHtml(art.label)}</span>
            <h2 class="articles-heading">${escapeHtml(art.title)}</h2>
            <p class="articles-desc">${escapeHtml(art.description)}</p>
          </div>
          <a href="${escapeHtml(art.url)}" target="_blank" rel="noopener noreferrer" class="btn-sharp btn-sharp-primary">
            <span>${escapeHtml(art.ctaLabel)}</span>${EXT_ICON}
          </a>
        </div>
        <ul class="articles-list">
          ${art.items
            .map(
              (item) => `
              <li class="article-row">
                <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="article-link">
                  <span>
                    <span class="article-title">${escapeHtml(item.title)}</span>
                    <span class="article-pub">${escapeHtml(item.publication)} · ${escapeHtml(item.year)}</span>
                  </span>
                  <span class="article-arrow">${EXT_ICON}</span>
                </a>
              </li>`
            )
            .join("")}
        </ul>`;
    }
  }

  function buildMasonryTile(item, index) {
    const copy = t();
    return `
      <button type="button" class="masonry-tile" data-gallery-index="${index}" aria-label="${escapeHtml(copy.a11y.openPhoto)}: ${escapeHtml(item.title)}">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" loading="lazy" />
        <span class="masonry-hover" aria-hidden="true">
          <span class="masonry-series">${escapeHtml(item.series)}</span>
          <span class="masonry-title">${escapeHtml(item.title)}</span>
        </span>
      </button>`;
  }

  function buildPhotoCard(item, index) {
    const copy = t();
    const awardHtml = item.award
      ? `<span class="photo-award-badge">${escapeHtml(copy.photography.awardBadge || "SERGİLEME")}</span>`
      : "";
    return `
      <figure class="photo-card${item.award ? " is-award" : ""}">
        <button type="button" class="masonry-tile" data-gallery-index="${index}" aria-label="${escapeHtml(copy.a11y.openPhoto)}: ${escapeHtml(item.title)}">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.alt)}" loading="lazy" />
        </button>
        <figcaption class="photo-caption">
          ${awardHtml}
          <span class="photo-cap-series">${escapeHtml(item.series)}</span>
          <span class="photo-cap-title">${escapeHtml(item.title)}</span>
          <span class="photo-cap-desc">${escapeHtml(item.caption)}</span>
        </figcaption>
      </figure>`;
  }

  function renderPhotographyView() {
    const copy = t();
    setText("photoEyebrow", copy.photography.eyebrow);
    setText("photoHeading", copy.photography.heading);
    setText("photoLead", copy.photography.lead);
    setText("photoNote", copy.photography.note);

    const filtersEl = document.getElementById("photoFilters");
    if (filtersEl) {
      filtersEl.innerHTML = copy.photography.filters
        .map((f) => {
          const active = f.id === state.photoFilter;
          return `<button type="button" class="filter-tab${active ? " is-active" : ""}" data-photo-filter="${escapeHtml(f.id)}" aria-pressed="${String(active)}">${escapeHtml(f.label)}</button>`;
        })
        .join("");
    }

    const masonryEl = document.getElementById("photoMasonry");
    if (!masonryEl) return;

    const indexed = copy.gallery.items
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => state.photoFilter === "all" || item.category === state.photoFilter);

    const cols = [[], [], []];
    indexed.forEach((entry, i) => cols[i % 3].push(entry));
    masonryEl.innerHTML = cols
      .map((col) => `<div class="masonry-col">${col.map(({ item, idx }) => buildPhotoCard(item, idx)).join("")}</div>`)
      .join("");
  }

  function renderScreenwritingView() {
    const s = t().screenwriting;
    setText("screenEyebrow", s.eyebrow);
    setText("screenHeading", s.heading);
    setText("screenLead", s.lead);
    setText("screenFramesLabel", s.framesLabel);

    const pEl = document.getElementById("screenParagraphs");
    if (pEl) pEl.innerHTML = s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");

    const pillarsEl = document.getElementById("screenPillars");
    if (pillarsEl) {
      pillarsEl.innerHTML = s.pillars
        .map(
          (p) => `
          <div>
            <span class="screen-pillar-num">${escapeHtml(p.num)}</span>
            <h3 class="screen-pillar-title">${escapeHtml(p.title)}</h3>
            <p class="screen-pillar-text">${escapeHtml(p.text)}</p>
          </div>`
        )
        .join("");
    }

    const framesEl = document.getElementById("screenFramesGrid");
    if (framesEl) {
      const items = t().gallery.items;
      const picks = DATA.screenwritingShowcaseIndexes || [1, 0, 2];
      framesEl.innerHTML = picks
        .filter((idx) => items[idx])
        .map((idx) => buildMasonryTile(items[idx], idx))
        .join("");
    }
  }

  function renderInfoView() {
    const info = t().info;
    setText("infoEyebrow", info.eyebrow);
    setText("infoHeading", info.heading);
    setText("infoLead", info.lead);
    setText("infoFeatureCaption", info.featureCaption);
    setText("infoDisciplinesLabel", info.disciplinesLabel);
    setText("infoContactLabel", info.contactLabel);

    const img = document.getElementById("infoFeatureImage");
    if (img) {
      img.setAttribute("src", info.featureImage);
      img.setAttribute("alt", info.featureAlt);
    }

    const bioEl = document.getElementById("infoBio");
    if (bioEl) bioEl.innerHTML = info.bio.map((p) => `<p class="info-bio-p">${escapeHtml(p)}</p>`).join("");

    const discEl = document.getElementById("infoDisciplines");
    if (discEl) discEl.innerHTML = info.disciplines.map((d) => `<span class="info-tag">${escapeHtml(d)}</span>`).join("");

    const socialsEl = document.getElementById("infoSocials");
    if (socialsEl) {
      const rows = DATA.profile.socials.map(
        (s) => `
        <div class="info-social-row">
          <div class="info-social-id">
            <span class="info-social-platform">${escapeHtml(s.label)}</span>
            <span class="info-social-handle">${escapeHtml(s.handle)}</span>
          </div>
          <div class="info-social-actions">
            <button type="button" class="btn-sharp btn-sharp-ghost" data-copy="${escapeHtml(s.handle)}" data-copy-msg="${escapeHtml(info.copiedToast)}">${escapeHtml(info.copyLabel)}</button>
            <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="btn-sharp btn-sharp-primary">${escapeHtml(info.visitLabel)} ${EXT_ICON}</a>
          </div>
        </div>`
      );
      if (DATA.profile.email && DATA.profile.email.trim()) {
        const em = DATA.profile.email.trim();
        rows.push(`
          <div class="info-social-row">
            <div class="info-social-id">
              <span class="info-social-platform">${escapeHtml(info.emailLabel)}</span>
              <span class="info-social-handle">${escapeHtml(em)}</span>
            </div>
            <div class="info-social-actions">
              <button type="button" class="btn-sharp btn-sharp-ghost" data-copy="${escapeHtml(em)}" data-copy-msg="${escapeHtml(info.copiedToast)}">${escapeHtml(info.copyLabel)}</button>
              <a href="mailto:${escapeHtml(em)}" class="btn-sharp btn-sharp-primary">${escapeHtml(info.emailLabel)}</a>
            </div>
          </div>`);
      }
      socialsEl.innerHTML = rows.join("");
    }
  }

  /* --------------------------------------------------------------------------
     Lightbox
     -------------------------------------------------------------------------- */
  function openLightbox(index, triggerEl) {
    const items = t().gallery.items;
    if (!items[index]) return;
    state.lightboxIndex = index;
    state.lastFocusedEl = triggerEl || document.activeElement;
    updateLightbox();

    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    const closeBtn = document.getElementById("lightboxClose");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb || !lb.classList.contains("is-open")) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    state.lightboxIndex = -1;
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
    state.lastFocusedEl = null;
  }

  function stepLightbox(delta) {
    const items = t().gallery.items;
    if (!items.length) return;
    state.lightboxIndex = (state.lightboxIndex + delta + items.length) % items.length;
    updateLightbox();
  }

  function updateLightbox() {
    const items = t().gallery.items;
    const item = items[state.lightboxIndex];
    if (!item) return;
    const img = document.getElementById("lightboxImage");
    if (img) {
      img.setAttribute("src", item.image);
      img.setAttribute("alt", item.alt);
    }
    setText("lightboxSeries", item.award ? `${t().photography.awardBadge} · ${item.series}` : item.series);
    setText("lightboxTitle", item.title);
    setText("lightboxDesc", item.caption);
    setText("lightboxCounter", `${state.lightboxIndex + 1} / ${items.length}`);
  }

  /* --------------------------------------------------------------------------
     Mobile Menu & Toast
     -------------------------------------------------------------------------- */
  function setMobileMenu(open) {
    const menu = document.getElementById("mobileMenu");
    const toggle = document.getElementById("menuToggle");
    if (!menu || !toggle) return;
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? t().a11y.closeMenu : t().a11y.openMenu);
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function copyText(value, prefix) {
    const done = () => showToast(`${prefix} ${value}`);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(done).catch(() => {
        fallbackCopy(value);
        done();
      });
    } else {
      fallbackCopy(value);
      done();
    }
  }

  function fallbackCopy(value) {
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
  }

  /* --------------------------------------------------------------------------
     Events
     -------------------------------------------------------------------------- */
  function bindEvents() {
    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    const langToggle = document.getElementById("langToggle");
    if (langToggle) {
      langToggle.addEventListener("click", () => {
        setLanguage(state.lang === "tr" ? "en" : "tr");
      });
    }

    const menuToggle = document.getElementById("menuToggle");
    if (menuToggle) {
      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setMobileMenu(!isOpen);
      });
    }

    document.addEventListener("click", (e) => {
      const viewLink = e.target.closest("[data-view-link]");
      if (viewLink) {
        e.preventDefault();
        setView(viewLink.getAttribute("data-view-link"), true);
        return;
      }

      const photoBtn = e.target.closest("[data-gallery-index]");
      if (photoBtn) {
        const idx = Number(photoBtn.getAttribute("data-gallery-index"));
        if (!Number.isNaN(idx)) openLightbox(idx, photoBtn);
        return;
      }

      const filterBtn = e.target.closest("[data-photo-filter]");
      if (filterBtn) {
        state.photoFilter = filterBtn.getAttribute("data-photo-filter") || "all";
        renderPhotographyView();
        return;
      }

      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        copyText(
          copyBtn.getAttribute("data-copy") || "",
          copyBtn.getAttribute("data-copy-msg") || ""
        );
      }
    });

    const lb = document.getElementById("lightbox");
    const lbClose = document.getElementById("lightboxClose");
    const lbPrev = document.getElementById("lightboxPrev");
    const lbNext = document.getElementById("lightboxNext");
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener("click", () => stepLightbox(1));
    if (lb) {
      lb.addEventListener("click", (e) => {
        if (e.target === lb) closeLightbox();
      });
    }

    window.addEventListener("popstate", () => setView(getViewFromHash(), false));
    window.addEventListener("hashchange", () => setView(getViewFromHash(), false));

    document.addEventListener("keydown", (e) => {
      if (state.lightboxIndex >= 0) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
        return;
      }
      if (e.key === "Escape") setMobileMenu(false);
    });
  }

  function init() {
    applyTheme(state.theme);
    render();
    setView(state.view, false);
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
