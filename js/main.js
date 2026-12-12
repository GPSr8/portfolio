/* ==========================================================================
   Chironjit Das Swassa — Main Interactivity (js/main.js)
   Handles mobile drawer, scroll playhead, Drive thumbnail & preview modal,
   filterable video/motion grids, accessible lightbox with swipe, and copy email.
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO;
  const UI = window.CDS_UI;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     1. Google Drive Helpers (File ID Detection, Thumbnail Fallback, Preview)
     ------------------------------------------------------------------------ */
  function extractDriveFileId(url) {
    if (!url || typeof url !== "string") return null;
    if (url.includes("REPLACE ME") || url.includes("/folders/")) return null;
    const matchFile = url.match(/\/file\/d\/([a-zA-Z0-9_-]{10,})/);
    if (matchFile) return matchFile[1];
    const matchParam = url.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
    if (matchParam) return matchParam[1];
    return null;
  }

  function isRealDriveUrl(url) {
    return Boolean(url && /^https?:\/\//i.test(url) && !url.includes("REPLACE ME"));
  }

  function resolveThumb(item, fallbackPath) {
    if (item.thumbnail) return item.thumbnail;
    const fileId = extractDriveFileId(item.driveLink);
    if (fileId) return `https://drive.google.com/thumbnail?id=${fileId}&sz=w800`;
    return fallbackPath;
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const openBtn = document.getElementById("open-menu-btn");
    const closeBtn = document.getElementById("close-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("mobile-backdrop");
    if (!openBtn || !drawer || !backdrop) return;

    function open() {
      drawer.hidden = false;
      backdrop.hidden = false;
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      drawer.hidden = true;
      backdrop.hidden = true;
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      openBtn.focus();
    }

    openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", close);
    drawer.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  /* ------------------------------------------------------------------------
     3. Accessible Google Drive Quick Preview Modal
     ------------------------------------------------------------------------ */
  let lastPreviewTrigger = null;

  function openDrivePreview(title, driveLink, triggerEl) {
    const fileId = extractDriveFileId(driveLink);
    if (!fileId) return;
    const modal = document.getElementById("drive-preview-modal");
    const heading = document.getElementById("preview-modal-title");
    const iframe = document.getElementById("preview-modal-iframe");
    const extLink = document.getElementById("preview-modal-ext");
    const closeBtn = document.getElementById("preview-modal-close");
    if (!modal || !iframe) return;

    lastPreviewTrigger = triggerEl || document.activeElement;
    if (heading) heading.textContent = title;
    iframe.src = `https://drive.google.com/file/d/${fileId}/preview`;
    if (extLink) extLink.href = driveLink;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeDrivePreview() {
    const modal = document.getElementById("drive-preview-modal");
    const iframe = document.getElementById("preview-modal-iframe");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (iframe) iframe.src = "";
    document.body.style.overflow = "";
    if (lastPreviewTrigger) lastPreviewTrigger.focus();
  }

  function initDrivePreviewModal() {
    const modal = document.getElementById("drive-preview-modal");
    const closeBtn = document.getElementById("preview-modal-close");
    if (!modal) return;
    if (closeBtn) closeBtn.addEventListener("click", closeDrivePreview);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeDrivePreview();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeDrivePreview();
    });
  }

  /* ------------------------------------------------------------------------
     4. Copy Email Buttons
     ------------------------------------------------------------------------ */
  function initCopyEmailButtons() {
    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const email = DATA.social.email;
        const feedbackId = btn.getAttribute("data-feedback-id");
        const feedback = feedbackId ? document.getElementById(feedbackId) : null;

        function confirmCopied() {
          const orig = btn.getAttribute("data-orig-label") || btn.textContent;
          btn.setAttribute("data-orig-label", orig);
          btn.textContent = "Copied!";
          if (feedback) feedback.textContent = `Copied ${email} to clipboard.`;
          setTimeout(() => {
            btn.textContent = orig;
          }, 2200);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(confirmCopied).catch(() => {
            window.prompt("Copy email address:", email);
          });
        } else {
          window.prompt("Copy email address:", email);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Scroll-Following Red Playhead (Home Page)
     ------------------------------------------------------------------------ */
  function initScrollPlayhead() {
    const marker = document.getElementById("scroll-playhead-marker");
    const tcEl = document.getElementById("scroll-playhead-tc");
    if (!marker || !tcEl) return;

    function update() {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      marker.style.left = `${(pct * 100).toFixed(2)}%`;

      // Map scroll progress to 90-second timeline at 24fps (00:00:00:00 -> 00:01:30:00)
      const totalFrames = Math.round(pct * 90 * 24);
      const frames = totalFrames % 24;
      const totalSec = Math.floor(totalFrames / 24);
      const secs = totalSec % 60;
      const mins = Math.floor(totalSec / 60);
      const pad = (n) => String(n).padStart(2, "0");
      tcEl.textContent = `00:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
  }

  /* ------------------------------------------------------------------------
     6. Card Builders & Page Controllers
     ------------------------------------------------------------------------ */
  function buildVideoMotionCard(item, trackType, index) {
    const fallback = trackType === "motion" ? "images/motion/motion-01.svg" : "images/video/video-01.svg";
    const thumbSrc = resolveThumb(item, fallback);
    const hasFilePreview = Boolean(extractDriveFileId(item.driveLink));
    const tc = `00:0${index + 1}:12:08`;
    const href = isRealDriveUrl(item.driveLink) ? item.driveLink : "https://drive.google.com/";

    return `
      <article class="clip-card ${trackType === "motion" ? "clip-card--motion" : ""}">
        <div class="clip-card__media">
          <img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(item.title)}" width="800" height="450" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';">
          <span class="clip-card__tc">${tc}</span>
        </div>
        <div class="clip-card__body">
          <div class="clip-card__meta">
            <span class="tag">${escapeHtml(item.category)}</span>
            <span>${escapeHtml(item.year)}</span>
          </div>
          <h3 class="clip-card__title">${escapeHtml(item.title)}</h3>
          <p class="clip-card__desc">${escapeHtml(item.description)}</p>
          <div class="clip-card__tools">${escapeHtml(item.tools)}</div>
          <div class="clip-card__actions">
            <a class="btn btn--primary btn--sm" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">
              Watch on Google Drive ${UI.icons.external}
            </a>
            ${
              hasFilePreview
                ? `<button type="button" class="btn btn--secondary btn--sm" data-quick-preview data-title="${escapeHtml(item.title)}" data-link="${escapeHtml(item.driveLink)}">${UI.icons.play} Quick preview</button>`
                : ""
            }
          </div>
        </div>
      </article>
    `;
  }

  function bindQuickPreviewButtons(root) {
    (root || document).querySelectorAll("[data-quick-preview]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openDrivePreview(btn.getAttribute("data-title"), btn.getAttribute("data-link"), btn);
      });
    });
  }

  function initHomePage() {
    initScrollPlayhead();

    // Wire "Watch Showreel" button: Quick preview modal if real Drive file link, else open Drive link
    const reelBtn = document.getElementById("watch-showreel-btn");
    if (reelBtn && DATA.showreel) {
      const fileId = extractDriveFileId(DATA.showreel.driveLink);
      if (fileId) {
        reelBtn.addEventListener("click", (e) => {
          e.preventDefault();
          openDrivePreview(DATA.showreel.title, DATA.showreel.driveLink, reelBtn);
        });
      } else {
        reelBtn.setAttribute("href", isRealDriveUrl(DATA.showreel.driveLink) ? DATA.showreel.driveLink : "video.html");
        if (isRealDriveUrl(DATA.showreel.driveLink)) {
          reelBtn.setAttribute("target", "_blank");
          reelBtn.setAttribute("rel", "noopener noreferrer");
        }
      }
    }

    // Render 3 featured items (2 from Video Editing + 1 from Motion Graphics)
    const featuredGrid = document.getElementById("home-featured-grid");
    if (featuredGrid) {
      const featVideos = DATA.videos.filter((v) => v.featured).slice(0, 2).map((v) => ({ item: v, type: "video" }));
      const featMotion = DATA.motion.filter((m) => m.featured).slice(0, 1).map((m) => ({ item: m, type: "motion" }));
      const combined = [...featVideos, ...featMotion];
      featuredGrid.innerHTML = combined.map((entry, idx) => buildVideoMotionCard(entry.item, entry.type, idx)).join("");
      bindQuickPreviewButtons(featuredGrid);
    }
  }

  function initVideoOrMotionPage(trackType) {
    const items = trackType === "motion" ? DATA.motion : DATA.videos;
    const chipsSlot = document.getElementById("filter-chips");
    const searchInput = document.getElementById("work-search");
    const countEl = document.getElementById("work-count");
    const grid = document.getElementById("work-grid");
    if (!grid) return;

    const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
    let activeCat = "All";

    if (chipsSlot) {
      chipsSlot.innerHTML = categories
        .map((c) => `<button type="button" class="chip" data-cat="${escapeHtml(c)}" aria-pressed="${c === "All"}">${escapeHtml(c)}</button>`)
        .join("");
    }

    function render() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const filtered = items.filter((item) => {
        const okCat = activeCat === "All" || item.category === activeCat;
        const okQ = !q || `${item.title} ${item.category} ${item.tools} ${item.description} ${item.year}`.toLowerCase().includes(q);
        return okCat && okQ;
      });

      if (countEl) {
        countEl.textContent = `SHOWING ${filtered.length} OF ${items.length} CLIPS`;
      }

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1/-1;">
            <p class="muted" style="margin-inline:auto;margin-bottom:1rem;">No clips match that filter.</p>
            <button type="button" class="btn btn--secondary btn--sm" id="clear-work-filters">Clear filters</button>
          </div>
        `;
        const clearBtn = document.getElementById("clear-work-filters");
        if (clearBtn) {
          clearBtn.addEventListener("click", () => {
            activeCat = "All";
            if (searchInput) searchInput.value = "";
            syncChips();
            render();
          });
        }
        return;
      }

      grid.innerHTML = filtered.map((item, idx) => buildVideoMotionCard(item, trackType, idx)).join("");
      bindQuickPreviewButtons(grid);
    }

    function syncChips() {
      if (!chipsSlot) return;
      chipsSlot.querySelectorAll("[data-cat]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === activeCat));
      });
    }

    if (chipsSlot) {
      chipsSlot.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-cat");
          syncChips();
          render();
        });
      });
    }
    if (searchInput) searchInput.addEventListener("input", render);
    render();
  }

  function initGalleryPage(kind) {
    const items = kind === "3d" ? DATA.threeD : DATA.graphics;
    const fallback = kind === "3d" ? "images/3d/model-01.svg" : "images/graphics/graphic-01.svg";
    const chipsSlot = document.getElementById("gallery-chips");
    const searchInput = document.getElementById("gallery-search");
    const countEl = document.getElementById("gallery-count");
    const grid = document.getElementById("gallery-grid");
    const lightbox = document.getElementById("gallery-lightbox");
    const lbImg = document.getElementById("lb-img");
    const lbTitle = document.getElementById("lb-title");
    const lbCaption = document.getElementById("lb-caption");
    const lbMeta = document.getElementById("lb-meta");
    const lbNotes = document.getElementById("lb-notes");
    const lbDrive = document.getElementById("lb-drive");
    const lbCounter = document.getElementById("lb-counter");
    const lbPrev = document.getElementById("lb-prev");
    const lbNext = document.getElementById("lb-next");
    const lbClose = document.getElementById("lb-close");
    if (!grid) return;

    const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
    let activeCat = "All";
    let filtered = items;
    let lbIndex = 0;
    let lastTrigger = null;

    if (chipsSlot) {
      chipsSlot.innerHTML = categories
        .map((c) => `<button type="button" class="chip" data-cat="${escapeHtml(c)}" aria-pressed="${c === "All"}">${escapeHtml(c)}</button>`)
        .join("");
    }

    function updateLightbox() {
      const item = filtered[lbIndex];
      if (!item || !lbImg) return;
      lbImg.src = item.image;
      lbImg.alt = item.title;
      lbImg.onerror = function () {
        this.onerror = null;
        this.src = fallback;
      };
      if (lbTitle) lbTitle.textContent = item.title;
      if (lbCaption) lbCaption.textContent = item.description;
      if (lbMeta) lbMeta.textContent = `${item.category} · ${item.tools} · ${item.year}`;
      if (lbCounter) lbCounter.textContent = `${lbIndex + 1} / ${filtered.length}`;
      if (lbNotes) {
        lbNotes.hidden = !item.notes;
        lbNotes.textContent = item.notes ? `Notes: ${item.notes}` : "";
      }
      if (lbDrive) {
        if (item.driveLink) {
          lbDrive.hidden = false;
          lbDrive.href = isRealDriveUrl(item.driveLink) ? item.driveLink : "https://drive.google.com/";
          lbDrive.textContent = kind === "3d" ? "Watch turntable on Drive" : "Open on Google Drive";
        } else {
          lbDrive.hidden = true;
        }
      }
    }

    function openLightbox(idx, triggerEl) {
      lbIndex = idx;
      lastTrigger = triggerEl;
      updateLightbox();
      if (lightbox) {
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
      }
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastTrigger) lastTrigger.focus();
    }

    function stepLightbox(dir) {
      if (!filtered.length) return;
      lbIndex = (lbIndex + dir + filtered.length) % filtered.length;
      updateLightbox();
    }

    if (lbPrev) lbPrev.addEventListener("click", () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener("click", () => stepLightbox(1));
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });

      // Touch swipe support for mobile lightbox
      let touchStartX = 0;
      lightbox.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      lightbox.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(dx) > 45) stepLightbox(dx < 0 ? 1 : -1);
      }, { passive: true });
    }

    document.addEventListener("keydown", (e) => {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    });

    function render() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      filtered = items.filter((item) => {
        const okCat = activeCat === "All" || item.category === activeCat;
        const okQ = !q || `${item.title} ${item.category} ${item.tools} ${item.description} ${item.notes || ""}`.toLowerCase().includes(q);
        return okCat && okQ;
      });

      if (countEl) {
        countEl.textContent = `SHOWING ${filtered.length} OF ${items.length} WORKS`;
      }

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1/-1;">
            <p class="muted" style="margin-inline:auto;margin-bottom:1rem;">No works match that filter.</p>
            <button type="button" class="btn btn--secondary btn--sm" id="clear-gallery-filters">Clear filters</button>
          </div>
        `;
        const clearBtn = document.getElementById("clear-gallery-filters");
        if (clearBtn) {
          clearBtn.addEventListener("click", () => {
            activeCat = "All";
            if (searchInput) searchInput.value = "";
            syncChips();
            render();
          });
        }
        return;
      }

      grid.innerHTML = filtered
        .map((item, idx) => {
          const driveHref = isRealDriveUrl(item.driveLink) ? item.driveLink : "https://drive.google.com/";
          return `
          <article class="clip-card ${kind === "3d" ? "clip-card--3d" : "clip-card--graphics"}">
            <div class="clip-card__media clip-card__media--4-3">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" width="800" height="600" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';">
            </div>
            <div class="clip-card__body">
              <div class="clip-card__meta">
                <span class="tag">${escapeHtml(item.category)}</span>
                <span>${escapeHtml(item.year)}</span>
              </div>
              <h3 class="clip-card__title">${escapeHtml(item.title)}</h3>
              <p class="clip-card__desc">${escapeHtml(item.description)}</p>
              ${item.notes ? `<p class="clip-card__tools" style="color:var(--muted);">Note: ${escapeHtml(item.notes)}</p>` : ""}
              <div class="clip-card__tools">${escapeHtml(item.tools)}</div>
              <div class="clip-card__actions">
                <button type="button" class="btn btn--primary btn--sm" data-open-lb="${idx}">Inspect in Lightbox</button>
                ${
                  kind === "3d" && item.driveLink
                    ? `<a class="btn btn--secondary btn--sm" href="${escapeHtml(driveHref)}" target="_blank" rel="noopener noreferrer">Watch turntable on Drive ${UI.icons.external}</a>`
                    : ""
                }
              </div>
            </div>
          </article>
        `;
        })
        .join("");

      grid.querySelectorAll("[data-open-lb]").forEach((btn) => {
        btn.addEventListener("click", () => openLightbox(Number(btn.getAttribute("data-open-lb")), btn));
      });
    }

    function syncChips() {
      if (!chipsSlot) return;
      chipsSlot.querySelectorAll("[data-cat]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === activeCat));
      });
    }

    if (chipsSlot) {
      chipsSlot.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-cat");
          syncChips();
          render();
        });
      });
    }
    if (searchInput) searchInput.addEventListener("input", render);
    render();
  }

  /* ------------------------------------------------------------------------
     7. Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    UI.renderHeader();
    UI.renderFooter();
    initMobileMenu();
    initDrivePreviewModal();
    initCopyEmailButtons();

    const page = document.body.getAttribute("data-page");
    if (page === "home") initHomePage();
    if (page === "video") initVideoOrMotionPage("video");
    if (page === "motion") initVideoOrMotionPage("motion");
    if (page === "graphics") initGalleryPage("graphics");
    if (page === "3d") initGalleryPage("3d");
  });
})();
