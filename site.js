(() => {
  const path = location.pathname.split("/").pop() || "index.html";
  const nav = [
    { href: "index.html", label: "Início" },
    { href: "prompts.html", label: "Prompts" },
    { href: "notebooks.html", label: "Notebooks" },
  ];

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    const links = nav
      .map((item) => {
        const active = path === item.href ? ' class="active"' : "";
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
})();
