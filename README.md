# Chironjit Das Swassa (CDS) — Video Editor Portfolio ("THE TIMELINE")

A plain HTML, CSS, and vanilla JavaScript multi-page portfolio designed around a non-linear video editing timeline aesthetic. Zero frameworks, zero build steps, zero `fetch()` calls — ready to double-click `index.html` or publish directly to **GitHub Pages**.

---

## Folder Structure (All Lowercase for GitHub Pages)

```text
cds-portfolio/
├── index.html
├── video.html
├── motion.html
├── graphics.html
├── 3d.html
├── contact.html
├── 404.html
├── css/
│   └── style.css
├── js/
│   ├── data.js            # All portfolio items, profile bio, showreel & social links
│   ├── components.js      # Shared sticky header, mobile drawer, footer & Drive preview modal
│   ├── main.js            # Scroll playhead, filters, cards, Drive thumbnails, lightbox & copy email
│   └── hero-wireframe.js  # Optional Three.js wireframe background (remove 1 script tag to disable)
├── docs/
│   └── chironjit-das-swassa-cv.txt   # Placeholder CV (replace with real PDF)
├── images/
│   ├── favicon.svg        # "CDS" SVG favicon
│   ├── video/             # video-01.svg ... video-06.svg, showreel-cover.svg
│   ├── motion/            # motion-01.svg ... motion-06.svg
│   ├── graphics/          # graphic-01.svg ... graphic-06.svg
│   ├── 3d/                # model-01.svg ... model-06.svg
│   └── profile/           # portrait-placeholder.svg
└── README.md
```

---

## How to Run Locally

Double-click **`index.html`** in File Explorer (or drag it into Chrome/Edge/Firefox). Because all project data lives in `js/data.js` and all paths are relative, every page works offline via `file://`.

---

## How to Add or Update Work (`js/data.js`)

Open `js/data.js` and edit the arrays inside `window.PORTFOLIO`:
- `PORTFOLIO.showreel` — Hero "Watch Showreel" video
- `PORTFOLIO.videos` — Video Editing clips (set `featured: true` on items you want on Home)
- `PORTFOLIO.motion` — Motion Graphics clips (`featured: true` for Home)
- `PORTFOLIO.graphics` — Graphic Design gallery (uses `image` instead of `thumbnail`)
- `PORTFOLIO.threeD` — 3D gallery (uses `image`, optional `notes`, and optional `driveLink` for turntables)

Reference format in comments:
```text
"Title | Category | Tools | Year | link"
```

---

## Google Drive Sharing & Quick Preview

1. Upload your video to Google Drive, right-click it → **Share** → **General access: Anyone with the link (Viewer)**.
2. Copy the link and paste it into `driveLink` in `js/data.js`.
3. **File links** (`https://drive.google.com/file/d/FILE_ID/view`):
   - Automatically enable the **"Quick preview"** button (opens an accessible embedded `/preview` modal) alongside **"Watch on Google Drive"**.
   - If you leave `thumbnail: ""` empty, the site automatically fetches `https://drive.google.com/thumbnail?id=FILE_ID&sz=w800` with a safe local fallback on error.
4. **Folder links** (`https://drive.google.com/drive/folders/...`):
   - Show only the **"Watch on Google Drive"** button (no Quick preview modal).

---

## Image Naming Rules

- Keep all filenames **lowercase** with hyphens and no spaces (e.g. `images/video/brand-reel.webp`, `images/profile/portrait.jpg`).
- Recommended ratios: `16:9` for `images/video/` and `images/motion/`, `4:3` for `images/graphics/` and `images/3d/`, and `4:5` for `images/profile/`.
- Swap `images/profile/portrait-placeholder.svg` with your real portrait photo and update `PORTFOLIO.profile.portrait` and the `<img>` in `index.html`.

---

## Colors & Typography

- **Background**: `#0C0C10` | **Panel**: `#15151C` | **Border**: `#26262F`
- **Text**: `#F2F1EC` | **Muted**: `#8F8F9C` | **Accent**: `#8B6BFF`
- **Playhead ONLY**: `#FF4D5E` (strictly reserved for the scroll playhead and hero timeline playhead)
- **Fonts**: `Space Grotesk` (headings), `Inter` (body), `JetBrains Mono` (timecodes, metadata, software tiles)

To remove the optional Three.js wireframe from the Home hero, delete this single line in `index.html`:
```html
<script src="js/hero-wireframe.js" defer></script>
```

---

## Deploying to GitHub Pages

1. Create a new GitHub repository and push all files in this folder to the `main` branch (with `index.html` at the repository root).
2. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/root`)**.
3. **Case-sensitive filenames**: GitHub Pages runs on Linux, which is case-sensitive (`Video-01.jpg` will 404 if your code says `video-01.jpg`). Always keep new image and doc filenames strictly lowercase.
