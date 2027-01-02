(() => {
  const NAV_ITEMS = [
    { href: "/", label: "Início" },
    { href: "/ofertas.html", label: "Ofertas" },
    { href: "/notebooks.html", label: "Notebooks" },
    { href: "/checador.html", label: "Checador" },
    { href: "/prompts.html", label: "Prompts IA", cta: true }
  ];

  function currentPath() {
    const p = window.location.pathname;
    return p === "" || p === "/index.html" ? "/" : p;
  }

  function mountShell(options = {}) {
    const active = currentPath();
    const headerHost = document.getElementById("tsi-header");
    const footerHost = document.getElementById("tsi-footer");

    if (headerHost) {
      const linksHtml = NAV_ITEMS.map(item => {
        const cls = [
          active === item.href ? "active" : "",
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
      footerHost.innerHTML = `
        <footer>
          <div class="container footer-inner">
            <p>© ${year} Torres SI — Tecnologia prática e curadoria independente.</p>
            <div class="footer-links">
              <a href="/ofertas.html">Ofertas</a>
              <a href="/notebooks.html">Notebooks</a>
              <a href="/checador.html">Checador</a>
              <a href="/prompts.html">Prompts</a>
            </div>
          </div>
        </footer>
      `;
    }

    const slides = Array.isArray(options.backdropImages) ? options.backdropImages.filter(Boolean) : [];
    if (slides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const stageA = document.getElementById("bgStageA");
      const stageB = document.getElementById("bgStageB");
      if (stageA && stageB) {
        let idx = 0;
        let frontA = true;
        stageA.style.backgroundImage = `url("${slides[0]}")`;
        stageA.classList.add("is-active");

        setInterval(() => {
          idx = (idx + 1) % slides.length;
          const next = frontA ? stageB : stageA;
          const prev = frontA ? stageA : stageB;
          next.style.backgroundImage = `url("${slides[idx]}")`;
          next.classList.add("is-active");
          prev.classList.remove("is-active");
          frontA = !frontA;
        }, options.intervalMs || 9000);
      }
    }
  }

  window.TSIShell = { mountShell };
})();