(() => {
  const DEFAULT_NAV = [
    { href: "/", label: "Início" },
    { href: "/ofertas.html", label: "Ofertas" },
    { href: "/notebooks.html", label: "Notebooks" },
    { href: "/checador.html", label: "Checador" },
    { href: "/prompts.html", label: "Prompts IA", cta: true }
  ];

  function currentPath() {
    const p = window.location.pathname || "/";
    if (p === "" || p === "/index.html") return "/";
    return p;
  }

  function resolvePageConfig(cfg, path) {
    const pages = cfg && typeof cfg.pages === "object" ? cfg.pages : {};
    if (pages[path]) return pages[path];
    if (!path.endsWith(".html") && pages[path + ".html"]) return pages[path + ".html"];
    return {};
  }

  function applyBackdrops(slides, intervalMs = 9000) {
    const list = Array.isArray(slides) ? slides.filter(Boolean) : [];
    const stageA = document.getElementById("bgStageA");
    const stageB = document.getElementById("bgStageB");
    if (!stageA || !stageB || !list.length) return;

    stageA.style.backgroundImage = `url("${list[0]}")`;
    stageA.classList.add("is-active");
    stageB.classList.remove("is-active");

    if (list.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let idx = 0;
    let frontA = true;
    if (window.__tsiBgTimer) clearInterval(window.__tsiBgTimer);

    window.__tsiBgTimer = setInterval(() => {
      idx = (idx + 1) % list.length;
      const next = frontA ? stageB : stageA;
      const prev = frontA ? stageA : stageB;
      next.style.backgroundImage = `url("${list[idx]}")`;
      next.classList.add("is-active");
      prev.classList.remove("is-active");
      frontA = !frontA;
    }, intervalMs);
  }

  function renderHeaderFooter(navItems, activePath) {
    const headerHost = document.getElementById("tsi-header");
    const footerHost = document.getElementById("tsi-footer");

    if (headerHost) {
      const linksHtml = navItems.map(item => {
        const isActive = activePath === item.href || (item.href.endsWith(".html") && activePath === item.href.replace(/\.html$/, ""));
        const cls = [
          isActive ? "active" : "",
          item.cta ? "nav-cta" : ""
        ].filter(Boolean).join(" ");
        return `<a href="${item.href}"${cls ? ` class="${cls}"` : ""}>${item.label}</a>`;
      }).join("");

      headerHost.innerHTML = `
        <header class="topbar">
          <div class="topbar-inner">
            <a href="/" class="brand"><span class="brand-mark">TS</span>Torres <span>SI</span></a>
            <nav class="nav-links" aria-label="Navegação principal">${linksHtml}</nav>
          </div>
        </header>
      `;
    }

    if (footerHost) {
      const year = new Date().getFullYear();
      const footerLinks = navItems
        .filter(item => item.href !== "/")
        .map(item => `<a href="${item.href}">${item.label}</a>`)
        .join("");

      footerHost.innerHTML = `
        <footer>
          <div class="container footer-inner">
            <p>© ${year} Torres SI — Tecnologia prática e curadoria independente.</p>
            <div class="footer-links">${footerLinks}</div>
          </div>
        </footer>
      `;
    }
  }

  async function mountShell(options = {}) {
    const activePath = currentPath();
    let cfg = {};

    try {
      const r = await fetch("/site-config.json", { cache: "no-store" });
      if (r.ok) cfg = await r.json();
    } catch (_) {}

    const navItems = Array.isArray(cfg.nav) && cfg.nav.length ? cfg.nav : DEFAULT_NAV;
    const pageCfg = resolvePageConfig(cfg, activePath);

    renderHeaderFooter(navItems, activePath);

    const pageSlides = Array.isArray(pageCfg.backdropImages) && pageCfg.backdropImages.length
      ? pageCfg.backdropImages
      : null;
    const globalSlides = Array.isArray(cfg.backdropImages) && cfg.backdropImages.length
      ? cfg.backdropImages
      : (Array.isArray(options.backdropImages) ? options.backdropImages : []);

    applyBackdrops(pageSlides || globalSlides, options.intervalMs || 9000);
  }

  window.TSIShell = { mountShell };
})();