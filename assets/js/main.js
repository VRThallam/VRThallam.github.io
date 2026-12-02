/* ==========================================================================
   Interactive Rendering, Filtering, Lightbox & Theme Controls
   ========================================================================== */

(function () {
  "use strict";

  // ---------- Theme Toggle ----------
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
  }
  function updateThemeIcon() {
    if (!themeBtn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    themeBtn.innerHTML = isDark ? "☀️" : "🌙";
  }
  updateThemeIcon();
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      updateThemeIcon();
    });
  }

  // ---------- Mobile Menu Toggle ----------
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // ---------- Toast Helper ----------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  // ---------- Lightbox ----------
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption-text");
  const lbClose = document.getElementById("lightbox-close");

  function openLightbox(src, caption) {
    if (!lightbox || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = caption || "Research figure";
    if (lbCap) lbCap.textContent = caption || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Bind any static zoomable images (e.g., collaborations map)
  document.querySelectorAll("[data-zoomable]").forEach((img) => {
    img.addEventListener("click", () => {
      openLightbox(img.getAttribute("src"), img.getAttribute("data-caption") || img.alt);
    });
  });

  // ---------- Render News ----------
  const newsList = document.getElementById("news-list");
  if (newsList && SITE_DATA.news) {
    newsList.innerHTML = SITE_DATA.news
      .map(
        (n) => `<li><span class="news-date">${n.date}</span><span>${n.text}</span></li>`
      )
      .join("");
  }

  // ---------- Render Research Projects ----------
  const projContainer = document.getElementById("projects-list");
  let activeProjFilter = "all";

  function renderProjects() {
    if (!projContainer) return;
    const filtered = SITE_DATA.projects.filter(
      (p) => activeProjFilter === "all" || p.category === activeProjFilter
    );

    projContainer.innerHTML = filtered
      .map((p) => {
        const badgeClass =
          p.category === "current"
            ? "badge-current"
            : p.category === "previous"
            ? "badge-previous"
            : "badge-other";

        const linksHtml = p.links && p.links.length
          ? `<ul class="project-pubs">${p.links
              .map(
                (l) =>
                  `<li><a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a></li>`
              )
              .join("")}</ul>`
          : "";

        const notesHtml = p.notes
          ? `<p class="project-desc" style="margin-top:8px;margin-bottom:0;font-size:0.84rem;"><em>${p.notes}</em></p>`
          : "";

        const figHtml = p.figure
          ? `<figure class="project-figure">
               <img src="${p.figure}" alt="${p.title}" loading="lazy" data-lb-src="${p.figure}" data-lb-cap="${p.caption.replace(/"/g, "&quot;")}" />
               <figcaption>${p.caption}</figcaption>
             </figure>`
          : "";

        return `<article class="project-card ${p.figure ? "has-figure" : ""}">
          <div>
            <span class="project-badge ${badgeClass}">${p.badge}</span>
            <h3>${p.title}</h3>
            <p class="project-desc">${p.description}</p>
            ${linksHtml}
            ${notesHtml}
          </div>
          ${figHtml}
        </article>`;
      })
      .join("");

    projContainer.querySelectorAll("img[data-lb-src]").forEach((img) => {
      img.addEventListener("click", () => {
        openLightbox(img.getAttribute("data-lb-src"), img.getAttribute("data-lb-cap"));
      });
    });
  }

  document.querySelectorAll("[data-proj-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-proj-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeProjFilter = btn.getAttribute("data-proj-filter");
      renderProjects();
    });
  });
  renderProjects();

  // ---------- Render Publications with Search & Filter ----------
  const pubContainer = document.getElementById("pub-list");
  const pubCount = document.getElementById("pub-count");
  const pubSearch = document.getElementById("pub-search");
  let activePubFilter = "all";

  function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  }

  function renderPublications() {
    if (!pubContainer) return;
    const q = (pubSearch ? pubSearch.value : "").trim().toLowerCase();
    const filtered = SITE_DATA.publications.filter((pub) => {
      const matchType = activePubFilter === "all" || pub.type === activePubFilter;
      const hay = `${pub.title} ${stripHtml(pub.authors)} ${pub.venue} ${pub.year} ${pub.status || ""}`.toLowerCase();
      return matchType && (!q || hay.includes(q));
    });

    if (pubCount) {
      pubCount.textContent = `Showing ${filtered.length} of ${SITE_DATA.publications.length} publications`;
    }

    pubContainer.innerHTML = filtered
      .map((pub, idx) => {
        const doiChip = pub.doi
          ? `<a class="tag-chip doi" href="${pub.doi}" target="_blank" rel="noopener">DOI / Link ↗</a>`
          : "";
        const statusChip = pub.status
          ? `<span class="tag-chip status-chip">${pub.status}</span>`
          : "";
        return `<article class="pub-item">
          <div class="pub-year">${pub.year}</div>
          <div>
            <div class="pub-title">${pub.title}</div>
            <div class="pub-authors">${pub.authors}</div>
            <div class="pub-venue">${pub.venue}</div>
            <div class="pub-actions">
              ${doiChip}
              ${statusChip}
              <button class="tag-chip" type="button" data-copy-idx="${idx}">Copy Citation</button>
            </div>
          </div>
        </article>`;
      })
      .join("");

    pubContainer.querySelectorAll("[data-copy-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pub = filtered[Number(btn.getAttribute("data-copy-idx"))];
        const cite = `${stripHtml(pub.authors)} (${pub.year}). ${pub.title}. ${pub.venue}.${pub.doi ? " " + pub.doi : ""}`;
        navigator.clipboard.writeText(cite).then(
          () => showToast("Citation copied to clipboard"),
          () => showToast("Could not copy citation")
        );
      });
    });
  }

  document.querySelectorAll("[data-pub-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-pub-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activePubFilter = btn.getAttribute("data-pub-filter");
      renderPublications();
    });
  });
  if (pubSearch) pubSearch.addEventListener("input", renderPublications);
  renderPublications();

  // ---------- Render Grants & Awards ----------
  const grantsList = document.getElementById("grants-list");
  if (grantsList) {
    grantsList.innerHTML = SITE_DATA.grants
      .map((g) => `<li><span class="tl-year">${g.year}</span><span>${g.text}</span></li>`)
      .join("");
  }
  const awardsList = document.getElementById("awards-list");
  if (awardsList) {
    awardsList.innerHTML = SITE_DATA.awards
      .map((a) => `<li><span class="tl-year">${a.year}</span><span>${a.text}</span></li>`)
      .join("");
  }

  // ---------- Render Networks, Collaborators & GitHub Repos ----------
  const netEl = document.getElementById("networks-cloud");
  if (netEl) {
    netEl.innerHTML = SITE_DATA.networks.map((n) => `<span class="pill-tag">${n}</span>`).join("");
  }
  const collabEl = document.getElementById("collaborators-cloud");
  if (collabEl) {
    collabEl.innerHTML = SITE_DATA.collaborators.map((c) => `<span class="pill-tag">${c}</span>`).join("");
  }
  const repoEl = document.getElementById("repo-grid");
  if (repoEl) {
    repoEl.innerHTML = SITE_DATA.repos
      .map(
        (r) => `<a class="repo-card" href="https://github.com/VRThallam/${r.name}" target="_blank" rel="noopener">
          <span class="repo-name">${r.name} ↗</span>
          <span class="repo-desc">${r.desc}</span>
        </a>`
      )
      .join("");
  }

  // ---------- Scrollspy Active Nav ----------
  const sections = document.querySelectorAll("section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");
  if ("IntersectionObserver" in window && sections.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navAnchors.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((sec) => obs.observe(sec));
  }
})();
