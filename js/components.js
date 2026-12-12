/* ==========================================================================
   Chironjit Das Swassa — Shared Components (js/components.js)
   Injects sticky header, mobile drawer, footer, and Drive preview modal.
   ========================================================================== */

(function () {
  const ICONS = {
    menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>`,
    play: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/></svg>`,
    arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="11 18 5 12 11 6"/></svg>`,
    external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
  };

  const NAV_ITEMS = [
    { href: "index.html", label: "Home" },
    { href: "video.html", label: "Video Editing" },
    { href: "motion.html", label: "Motion Graphics" },
    { href: "graphics.html", label: "Graphic Design" },
    { href: "3d.html", label: "3D" },
    { href: "contact.html", label: "Contact" }
  ];

  const currentFile = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();

  function renderHeader() {
    const slot = document.getElementById("site-header");
    if (!slot) return;
    const p = window.PORTFOLIO.profile;

    slot.innerHTML = `
      <a href="#main-content" class="skip-link">Skip to content</a>
      <header class="site-header" role="banner">
        <div class="header-inner">
          <a href="index.html" class="brand" aria-label="${p.name} — Home">
            <span class="brand__mark">${p.initials}</span>
            <span class="brand__name">${p.name}</span>
          </a>

          <nav class="primary-nav" aria-label="Primary Navigation">
            <ul class="nav-list">
              ${NAV_ITEMS.map(
                (item) => `
                <li>
                  <a class="nav-link" href="${item.href}" ${currentFile === item.href ? 'aria-current="page"' : ""}>${item.label}</a>
                </li>
              `
              ).join("")}
            </ul>
          </nav>

          <button type="button" class="mobile-menu-btn" id="open-menu-btn" aria-expanded="false" aria-controls="mobile-drawer">
            ${ICONS.menu}
            <span>Menu</span>
          </button>
        </div>
      </header>

      <div class="mobile-drawer-backdrop" id="mobile-backdrop" hidden></div>
      <aside class="mobile-drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile Menu" hidden>
        <div class="mobile-drawer__head">
          <span class="brand__mark">${p.initials}</span>
          <button type="button" class="mobile-menu-btn" id="close-menu-btn">
            ${ICONS.close}
            <span>Close</span>
          </button>
        </div>
        <nav aria-label="Mobile Navigation" style="display:flex;flex-direction:column;gap:0.25rem;">
          ${NAV_ITEMS.map(
            (item) => `
            <a class="drawer-link" href="${item.href}" ${currentFile === item.href ? 'aria-current="page"' : ""}>${item.label}</a>
          `
          ).join("")}
        </nav>
      </aside>
    `;
  }

  function renderFooter() {
    const slot = document.getElementById("site-footer");
    if (!slot) return;
    const { profile, social } = window.PORTFOLIO;

    slot.innerHTML = `
      <footer class="site-footer" role="contentinfo">
        <div class="container">
          <div class="footer-inner">
            <div>
              <a href="index.html" class="brand" style="margin-bottom:0.75rem;">
                <span class="brand__mark">${profile.initials}</span>
                <span>${profile.name}</span>
              </a>
              <p class="muted" style="font-size:0.9rem;max-width:44ch;">${profile.title} · ${profile.location}</p>
            </div>

            <nav aria-label="Footer Navigation">
              <ul class="footer-links">
                ${NAV_ITEMS.map((item) => `<li><a href="${item.href}">${item.label}</a></li>`).join("")}
              </ul>
              <ul class="footer-links" style="margin-top:0.85rem;">
                <li><a href="mailto:${social.email}">${social.email}</a></li>
                <li><a href="${social.phoneTel}">${social.phoneDisplay}</a></li>
                <li><a href="${social.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                <li><a href="${social.instagramUrl}" target="_blank" rel="noopener noreferrer">Instagram (@${social.instagramHandle})</a></li>
              </ul>
            </nav>
          </div>

          <div class="footer-bottom">
            <span>&copy; ${new Date().getFullYear()} ${profile.name}</span>
            <span>TC 00:00:00:00 // DHAKA, BANGLADESH</span>
          </div>
        </div>
      </footer>

      <!-- Accessible Google Drive Quick Preview Modal -->
      <div class="modal-backdrop" id="drive-preview-modal" role="dialog" aria-modal="true" aria-labelledby="preview-modal-title" hidden>
        <div class="modal-dialog">
          <div class="modal-head">
            <div>
              <span class="timecode-label" style="margin-bottom:0.2rem;">QUICK PREVIEW</span>
              <h2 id="preview-modal-title" style="margin:0;font-size:1.25rem;">Preview</h2>
            </div>
            <button type="button" class="btn btn--secondary btn--sm" id="preview-modal-close">${ICONS.close}<span>Close</span></button>
          </div>
          <div class="preview-frame-wrap">
            <iframe id="preview-modal-iframe" title="Google Drive Video Preview" allow="autoplay; fullscreen" allowfullscreen></iframe>
          </div>
          <div style="margin-top:0.9rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem;">
            <span class="muted" style="font-size:0.84rem;">If playback does not start inside the frame, open directly on Google Drive.</span>
            <a id="preview-modal-ext" class="btn btn--primary btn--sm" href="#" target="_blank" rel="noopener noreferrer">Watch on Google Drive ${ICONS.external}</a>
          </div>
        </div>
      </div>
    `;
  }

  window.CDS_UI = {
    icons: ICONS,
    renderHeader,
    renderFooter
  };
})();
