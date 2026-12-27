(() => {
  const rawSegment = location.pathname.split("/").filter(Boolean).pop() || "index.html";
  const currentSlug = rawSegment.replace(/\.html$/i, "").toLowerCase();
  const head = document.head;
  if (head) {
    if (!head.querySelector('link[rel="manifest"]')) {
      const manifest = document.createElement("link");
      manifest.rel = "manifest";
      manifest.href = "manifest.json";
      head.appendChild(manifest);
    }
    if (!head.querySelector('meta[name="theme-color"]')) {
      const theme = document.createElement("meta");
      theme.name = "theme-color";
      theme.content = "#0b0f17";
      head.appendChild(theme);
    }
  }

  const nav = [
    { href: "index.html", label: "Início" },
    { href: "ofertas.html", label: "Ofertas" },
    { href: "prompts.html", label: "Prompts" },
    { href: "notebooks.html", label: "Notebooks" },
  ];

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    const links = nav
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
          <a class="brand" href="index.html">Torres <span>SI</span></a>
          <nav class="nav-links">${links}</nav>
        </div>
      </header>
    `;
  }

  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    footerEl.innerHTML = `
      <footer>
        <div class="wrap">
          Torres SI — Soluções em Informática · torressi.com.br · danilo@torressi.com.br
        </div>
      </footer>
    `;
  }
  if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
})();
