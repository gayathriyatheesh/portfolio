# Gayathri — Engineering Portfolio

Static personal portfolio designed around a **Simulated Agent Build** visual concept. Built with vanilla HTML, CSS, and JavaScript (plus GSAP via CDN for the optional intro sequence). No build tools, bundlers, or UI libraries required.

---

## File Structure

- `index.html` — Semantic markup (full content in the DOM from first paint for ATS, crawlers, and screen readers) + OG/Twitter metadata.
- `styles.css` — Design tokens, condensed/grotesk/monospace typography, red-duotone portrait treatment, responsive layout, and editor-UI selection styling.
- `data.js` — **Single source of truth** (`window.PORTFOLIO_DATA`) for all text, links, stats, projects, stack, certifications, and education.
- `app.js` — Hydrates the page from `data.js`, handles Systems Matrix filtering, portrait fallback, email copy, and accessible `#SYS-01` / `#SYS-02` detail drawers.
- `sim.js` — Client-side GSAP simulation layer (`SIMULATED BUILD`, 6 stack-named cursors, real component counter, `SKIP` / `REPLAY`, `prefers-reduced-motion` support, and subtle desktop-only ambient cursors).
- `favicon.svg` — Static SVG favicon.
- `assets/` — Place `portrait.jpg` and `resume.pdf` here.

---

## Quick Edit Guide (30 Seconds)

All content and links live in `data.js`. Open `data.js` and edit `window.PORTFOLIO_DATA.links` at the top:

```js
links: {
  email: "gayathriyatheesh2@gmail.com",
  linkedin: "https://www.linkedin.com/in/gayathri-yatheesh/",
  github: "https://github.com/gayathriyatheesh",
  resumePdf: "assets/resume.pdf",
  portraitImg: "assets/portrait.jpg",
  projects: {
    streamcart: {
      github: "https://github.com/gayathriyatheesh/streamcart",
      live: "" // Leave empty ("") to hide the Live button completely
    },
    recommender: {
      github: "https://github.com/gayathriyatheesh/hybrid-recommendation-system",
      live: ""
    }
    // ...
  }
}
```

- **Optional links:** Any project with an empty `""` URL for `github` or `live` automatically hides that button in both the Systems Matrix grid and the project detail drawer.
- **Assets:**
  - Add your portrait photo at `assets/portrait.jpg`. CSS applies the red duotone treatment automatically. If the file is missing, the frame gracefully renders a red duotone block with `GY` initials.
  - Add your resume PDF at `assets/resume.pdf`.

---

## Local Preview

Serve the directory with any static HTTP server (avoid opening `index.html` over `file://` if testing `sessionStorage` or relative assets across browsers):

```bash
# Python
python -m http.server 8080

# Or Node.js
npx serve .
```

Then open `http://localhost:8080`.

---

## Deployment

### Option 1: Vercel
1. Push this repository to GitHub.
2. In Vercel, click **Add New -> Project** and import the repository.
3. Leave **Framework Preset** as `Other` and **Build Command** empty (static site).
4. Click **Deploy**.

Or deploy directly with the Vercel CLI:

```bash
npx vercel --prod
```

### Option 2: GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings -> Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`. Relative asset paths (`assets/portrait.jpg`, `assets/resume.pdf`) work both at root domains and GitHub Pages subpaths.
