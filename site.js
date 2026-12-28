(() => {
  // =========================================================================
  // CONFIGURAÇÃO CENTRAL DO SITE — edite só aqui para atualizar todas as páginas
  // =========================================================================
  const SITE_CONFIG = {
    brandPrefix: "Torres ",
    brandHighlight: "SI",
    brandFull: "Torres SI — Soluções em Informática",
    domain: "torressi.com.br",
    email: "contato@torressi.com.br",
    year: new Date().getFullYear(),
    themeColor: "#0b0f17",
    manifestHref: "manifest.json",
    searchIndexUrl: "search-index.json",
    fuseCdnUrl: "https://cdn.jsdelivr.net/npm/fuse.js@7.0.0/dist/fuse.min.js",
    affiliateNote:
      "Transparência: alguns links podem ser de afiliados e gerar comissão sem custo extra para você.",
    nav: [
      { href: "index.html", label: "Início" },
      { href: "notebooks.html", label: "Notebooks" },
      { href: "checador.html", label: "Checador" },
      { href: "ofertas.html", label: "Ofertas" },
      { href: "prompts.html", label: "Prompts" },
    ],
    // Quando criar a página sobre.html / privacidade.html, basta descomentar abaixo:
    footerLinks: [
      // { href: "sobre.html", label: "Sobre e Privacidade" },
      { href: "ofertas.html", label: "Ofertas" },
      { href: "prompts.html", label: "Prompts" },
    ],
  };

  window.TSI_CONFIG = SITE_CONFIG;

  const rawSegment = location.pathname.split("/").filter(Boolean).pop() || "index.html";
  const currentSlug = rawSegment.replace(/\.html$/i, "").toLowerCase();
  const head = document.head;

  if (head) {
    if (!head.querySelector('link[rel="manifest"]')) {
      const manifest = document.createElement("link");
      manifest.rel = "manifest";
      manifest.href = SITE_CONFIG.manifestHref;
      head.appendChild(manifest);
    }
    if (!head.querySelector('meta[name="theme-color"]')) {
      const theme = document.createElement("meta");
      theme.name = "theme-color";
      theme.content = SITE_CONFIG.themeColor;
      head.appendChild(theme);
    }

    // Estilos da busca e rodapé injetados automaticamente
    if (!document.getElementById("tsi-search-styles")) {
      const style = document.createElement("style");
      style.id = "tsi-search-styles";
      style.textContent = `
        .tsi-search-wrap { position: relative; display: flex; align-items: center; }
        .tsi-search-input {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.12);
          color: #e5e7eb;
          border-radius: 8px;
          padding: 7px 34px 7px 12px;
          font-size: 0.9rem;
          width: 210px;
          outline: none;
          transition: border-color .2s, width .2s, background .2s;
        }
        .tsi-search-input:focus {
          border-color: #38bdf8;
          background: rgba(255,255,255,0.09);
          width: 250px;
        }
        .tsi-search-input::placeholder { color: #94a3b8; }
        .tsi-search-kbd {
          position: absolute;
          right: 8px;
          font-size: 0.7rem;
          color: #94a3b8;
          border: 1px solid rgba(255,255,255,0.16);
          border-radius: 4px;
          padding: 1px 5px;
          pointer-events: none;
        }
        .tsi-search-results {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: 340px;
          max-width: 90vw;
          max-height: 420px;
          overflow-y: auto;
          background: #111827;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 10px;
          box-shadow: 0 16px 40px rgba(0,0,0,0.55);
          z-index: 9999;
          padding: 6px;
          display: none;
        }
        .tsi-search-results.open { display: block; }
        .tsi-sr-item {
          display: block;
          padding: 10px;
          border-radius: 8px;
          text-decoration: none;
          color: #e5e7eb;
          transition: background .15s;
        }
        .tsi-sr-item:hover { background: rgba(56,189,248,0.1); }
        .tsi-sr-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 4px;
        }
        .tsi-sr-title { font-weight: 600; font-size: 0.92rem; color: #f8fafc; }
        .tsi-sr-badge {
          font-size: 0.68rem;
          font-weight: 600;
          text-transform: uppercase;
          padding: 2px 6px;
          border-radius: 4px;
          background: rgba(56,189,248,0.15);
          color: #38bdf8;
          white-space: nowrap;
        }
        .tsi-sr-desc { font-size: 0.8rem; color: #94a3b8; line-height: 1.35; }
        .tsi-sr-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
          margin-top: 6px;
          font-size: 0.78rem;
        }
        .tsi-sr-price { color: #34d399; font-weight: 700; }
        .tsi-sr-low {
          background: rgba(52,211,153,0.14);
          color: #34d399;
          padding: 1px 6px;
          border-radius: 4px;
          font-size: 0.7rem;
        }
        .tsi-sr-coupon {
          background: rgba(251,191,36,0.15);
          color: #fbbf24;
          border: 1px dashed rgba(251,191,36,0.45);
          padding: 1px 6px;
          border-radius: 4px;
          font-size: 0.7rem;
          cursor: pointer;
        }
        .tsi-sr-empty { padding: 14px; text-align: center; font-size: 0.85rem; color: #94a3b8; }
        .tsi-footer-inner {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .tsi-footer-inner a {
          color: inherit;
          text-decoration: underline;
          text-underline-offset: 2px;
        }
        .tsi-footer-note {
          font-size: 0.8rem;
          opacity: 0.78;
        }
        @media (max-width: 720px) {
          .tsi-search-input { width: 140px; }
          .tsi-search-input:focus { width: 180px; }
          .tsi-search-kbd { display: none; }
        }
      `;
      head.appendChild(style);
    }
  }

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    const links = SITE_CONFIG.nav
      .map((item) => {
        const itemSlug = item.href.replace(/\.html$/i, "").toLowerCase();
        const isHome = itemSlug === "index" && (currentSlug === "" || currentSlug === "index");
        const active = isHome || currentSlug === itemSlug ? ' class="active"' : "";
        return `<a href="${item.href}"${active}>${item.label}</a>`;
      })
      .join("");

    headerEl.innerHTML = `
      <header>
        <div class="wrap nav">
          <a class="brand" href="index.html">${SITE_CONFIG.brandPrefix}<span>${SITE_CONFIG.brandHighlight}</span></a>
          <nav class="nav-links">${links}</nav>
          <div class="tsi-search-wrap">
            <input
              id="tsi-search-input"
              class="tsi-search-input"
              type="search"
              placeholder="Buscar..."
              autocomplete="off"
              aria-label="Buscar no site"
            />
            <span class="tsi-search-kbd">/</span>
            <div id="tsi-search-results" class="tsi-search-results" role="listbox"></div>
          </div>
        </div>
      </header>
    `;
  }

  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    const extraLinks = SITE_CONFIG.footerLinks
      .map((l) => `<a href="${l.href}">${l.label}</a>`)
      .join(" · ");

    footerEl.innerHTML = `
      <footer>
        <div class="wrap tsi-footer-inner">
          <div>
            © ${SITE_CONFIG.year} ${SITE_CONFIG.brandFull} · ${SITE_CONFIG.domain} ·
            <a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a>
            ${extraLinks ? ` · ${extraLinks}` : ""}
          </div>
          ${SITE_CONFIG.affiliateNote ? `<div class="tsi-footer-note">${SITE_CONFIG.affiliateNote}</div>` : ""}
        </div>
      </footer>
    `;
  }

  // Inicialização da busca Fuzzy (Fuse.js)
  const input = document.getElementById("tsi-search-input");
  const resultsEl = document.getElementById("tsi-search-results");
  let fuse = null;
  let searchData = [];
  let fuseLoading = false;

  const formatBRL = (val) =>
    typeof val === "number"
      ? val.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
      : "";

  const escapeHtml = (str) =>
    String(str || "").replace(/[&<>"']/g, (m) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[m]));

  const loadFuseScript = () =>
    new Promise((resolve, reject) => {
      if (window.Fuse) return resolve(window.Fuse);
      const s = document.createElement("script");
      // Se quiser offline 100%, salve o fuse.min.js em assets/ e troque fuseCdnUrl no SITE_CONFIG
      s.src = SITE_CONFIG.fuseCdnUrl;
      s.async = true;
      s.onload = () => resolve(window.Fuse);
      s.onerror = reject;
      document.head.appendChild(s);
    });

  const initSearch = async () => {
    if (fuse || fuseLoading) return;
    fuseLoading = true;
    try {
      const [FuseLib, res] = await Promise.all([
        loadFuseScript(),
        fetch(SITE_CONFIG.searchIndexUrl, { cache: "no-store" }),
      ]);
      if (!res.ok) throw new Error("search-index.json não encontrado");
      searchData = await res.json();
      fuse = new FuseLib(searchData, {
        keys: [
          { name: "titulo", weight: 0.5 },
          { name: "tags", weight: 0.25 },
          { name: "categoria", weight: 0.15 },
          { name: "resumo", weight: 0.1 },
        ],
        threshold: 0.35, // tolera erros de digitação sem trazer lixo
        ignoreLocation: true,
        minMatchCharLength: 2,
      });
      if (input.value.trim()) renderResults(input.value.trim());
    } catch {
      resultsEl.innerHTML = `<div class="tsi-sr-empty">Busca temporariamente indisponível.</div>`;
      resultsEl.classList.add("open");
    } finally {
      fuseLoading = false;
    }
  };

  const renderResults = (query) => {
    if (!query || query.length < 2) {
      resultsEl.classList.remove("open");
      resultsEl.innerHTML = "";
      return;
    }
    if (!fuse) return;

    const hits = fuse.search(query, { limit: 8 });
    if (!hits.length) {
      resultsEl.innerHTML = `<div class="tsi-sr-empty">Nenhum resultado para "<strong>${escapeHtml(query)}</strong>".</div>`;
      resultsEl.classList.add("open");
      return;
    }

    resultsEl.innerHTML = hits
      .map(({ item }) => {
        const isLowest =
          typeof item.preco === "number" &&
          typeof item.menor_preco_30d === "number" &&
          item.preco <= item.menor_preco_30d;

        const metaParts = [];
        if (typeof item.preco === "number") {
          metaParts.push(`<span class="tsi-sr-price">${formatBRL(item.preco)}</span>`);
        }
        if (isLowest) {
          metaParts.push(`<span class="tsi-sr-low">Menor preço 30d</span>`);
        }
        if (item.cupom) {
          metaParts.push(
            `<button type="button" class="tsi-sr-coupon" data-coupon="${escapeHtml(item.cupom)}">Cupom: ${escapeHtml(item.cupom)}</button>`
          );
        }

        return `
          <a class="tsi-sr-item" href="${escapeHtml(item.link)}">
            <div class="tsi-sr-top">
              <span class="tsi-sr-title">${escapeHtml(item.titulo)}</span>
              <span class="tsi-sr-badge">${escapeHtml(item.categoria)}</span>
            </div>
            <div class="tsi-sr-desc">${escapeHtml(item.resumo)}</div>
            ${metaParts.length ? `<div class="tsi-sr-meta">${metaParts.join("")}</div>` : ""}
          </a>
        `;
      })
      .join("");

    resultsEl.classList.add("open");
  };

  if (input && resultsEl) {
    input.addEventListener("focus", initSearch);
    input.addEventListener("input", (e) => {
      if (!fuse) initSearch();
      renderResults(e.target.value.trim());
    });

    resultsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".tsi-sr-coupon");
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      const code = btn.dataset.coupon;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(code).catch(() => {});
      } else {
        const ta = document.createElement("textarea");
        ta.value = code;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      btn.textContent = `Copiado: ${code}`;
      setTimeout(() => (btn.textContent = `Cupom: ${code}`), 1500);
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".tsi-search-wrap")) {
        resultsEl.classList.remove("open");
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.focus();
      } else if (e.key === "/" && !/input|textarea/i.test(document.activeElement?.tagName || "")) {
        e.preventDefault();
        input.focus();
      } else if (e.key === "Escape") {
        resultsEl.classList.remove("open");
        input.blur();
      }
    });
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
})();
