async function render_newtab() {
    const sites = await browser.topSites.get({
        newtab: true,
        includeFavicon: true,
        limit: 10,
    });
    const container = document.getElementById("top-site-grid");
    for (const site of sites) {
        const a = document.createElement("a");
        a.className = "top-site-card";
        a.href = site.url;
        a.innerHTML = `
      <img class="top-site-cover" src="${site.favicon || ""}" alt="">
      <span class="top-site-title">${site.title || site.url}</span>
    `;
        container.appendChild(a);
    }
}

render_newtab();