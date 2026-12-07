# Portfolio 3D Rebuild — Content & Assets

Source of truth: `~/workspace/sinismail-portfolio/index.html`, `app.js`, `styles.css`
(README.md contains only the title "SinIsmail" — no facts).
Every fact below is copied from those files. Anything not in them is listed under **GAPs** — do not invent it.

---

## 1. Identity (verified)

- **Name:** Md Ismail (site brand: "MD.ISMAIL")
- **Role line:** Software Developer · MCA student @ CMRIT, Bengaluru
- **Availability badge:** "Available for hire — internships"
- **Location:** Whitefield, Bengaluru
- **Email:** devmdismail@gmail.com
- **Phone:** +91 9448768611
- **GitHub:** https://github.com/sinismail
- **LinkedIn:** https://www.linkedin.com/in/devmdismail
- **Portfolio (canonical):** https://sinismail.github.io/portfolio/
- **Portfolio (live Vercel build):** https://mdismail-portfolio.vercel.app
- **Resume file:** `resume.pdf` in `~/workspace/sinismail-portfolio/` (32,576 bytes; the site's "Download Resume" button links to it)

## 2. Section-by-section copy

### Hero

- Eyebrow / badge: **Available for hire — internships**
- Name: **MD ISMAIL**
- Role: **Software Developer · MCA student @ CMRIT, Bengaluru**
- Lede (verbatim from source): "MCA student at CMRIT, Bengaluru. I build mobile apps and web tools with React Native, React, and Java — including an AI food scanner and a finance insights tool."
- CTAs: **Download Resume** · **View GitHub** · **Contact Me**
- Contact line: devmdismail@gmail.com · +91 9448768611 · Whitefield, Bengaluru
- At-a-glance card (verbatim):
  - Studying: MCA @ CMRIT, Bengaluru, 2026–2028
  - Admitted via: Karnataka PGCET
  - B.Voc result: CGPA 7.96 / 10, JSS College, Mysore
  - Shipped: 2 full-stack projects
  - Based in: Whitefield, Bengaluru

### About

- MCA student at CMRIT, Bengaluru (2026–2028, pursuing, admitted through Karnataka PGCET).
- B.Voc completed at JSS College of Arts, Science and Commerce, Mysore — CGPA **7.96 / 10**, last-semester SGPA **9.0**.
- PUC completed 2023 at Government Boys College, Mudigere.
- Journey timeline (verbatim from `app.js` slider readouts):
  - **2023** — PUC done — Government Boys College, Mudigere. B.Voc begins at JSS College, Mysore.
  - **2024** — B.Voc, year two — JSS College, Mysore.
  - **2025** — B.Voc, final year — JSS College, Mysore.
  - **2026** — B.Voc done, CGPA 7.96/10. MCA begins at CMRIT, Bengaluru (Karnataka PGCET).
  - **2027** — MCA, year two — in progress.
  - **2028** — MCA done, expected — first full-time role.
- Note: "2028 — MCA done, expected — first full-time role" is a forward-looking expectation from the source, not a completed fact.

### Skills

Chips (verbatim groupings from source):

- **Languages:** Java, Python, JavaScript, TypeScript, C
- **Frontend & Mobile:** React, Next.js, React Native, Expo, HTML5, CSS3
- **Databases:** SQL (MySQL), MongoDB, Firebase, Supabase
- **Tools & Practices:** Git, GitHub, REST APIs, SEO / GEO

Self-rated levels (source labels these explicitly as self-rated — "how confident I feel using each one day to day, not exam scores"; show them as self-rated, never as test scores):

- Java — 85%
- Python — 80%
- JavaScript / TypeScript — 80%
- React & React Native — 80%

### Projects

Three projects only. No "expense tracker" project exists in the source (see GAPs).

#### 1. Food Scanner App — React Native Mobile App (Mobile, AI)

> AI-powered mobile app that scans product barcodes and explains food quality in plain words — nutrition and ingredients rated against FSSAI and WHO standards, with AI-generated insights and product ratings.

- Points: Barcode scanning and product lookup · AI nutrition analysis and product rating · Clean, readable mobile experience
- Tags: React Native, Expo, Nvidia AI, Supabase, Firebase
- Link: https://github.com/sinismail (profile link only — no per-project repo URL in source)

#### 2. FinSight — AI Financial Statement Analyzer — Web Application (Web, AI)

> Privacy-focused web app for analysing PDF and CSV bank statements — interactive spending visualisation, income and expense summaries by category, and AI-generated insights, processed locally so statements stay private.

- Points: Parse and extract data from PDF and CSV statements · Visualise income, expenses, categories and trends · AI-powered insights and transaction categorisation
- Tags: React, TypeScript, Python, Supabase, SQL
- Link: https://github.com/sinismail (profile link only — no per-project repo URL in source)

#### 3. Portfolio Website — Web Application (Web)

> Personal portfolio built with plain HTML, CSS and JavaScript — several switchable visual styles, a component catalogue, and pages for projects, skills and experience.

- Points: Built from scratch, no framework · Switchable themes and layouts · Deployed on Vercel
- Tags: HTML, CSS, JavaScript
- Link: https://mdismail-portfolio.vercel.app

### Experience

**No verified content.** The source lists no jobs, employers, roles, or dates. The only adjacent facts:

- "Shipped: 2 full-stack projects" (at-a-glance card)
- Journey timeline above (education only)

Do not invent an Experience section from these. Options for the build agent: omit the section, or render it as "Projects shipped" reusing the two full-stack projects above. Sin to decide.

### Certifications

(From source; no dates, links, or credential IDs — see GAPs.)

- **Mastering Test Automation with Playwright & TypeScript** — Udemy / Industry Certification
- **Predictive Modeling with Python** — Industry Certification

### Contact

- Heading copy: "Or reach me directly"
- Email: devmdismail@gmail.com
- Phone: +91 9448768611
- GitHub: github.com/sinismail
- LinkedIn: linkedin.com/in/devmdismail
- Form note (verbatim): "Sending opens your own email app with the message filled in — nothing is stored here."
- Site claim (unverified, keep labelled as site copy if reused): "Replies usually within a day."
- Footer (verbatim): "© 2026 Md Ismail · Whitefield, Bengaluru" / "Built with Sakuga VFX (MIT) — UI controls that react like anime." (Source repo: https://github.com/finktheartist/sakuga-vfx)

### Source design tokens (for reference only — the 3D rebuild uses its own dark-studio tokens)

From `styles.css` (Sakuga manga theme): paper `#fffef8`, ink `#1d1a4a`, violet `#8f8df7`, lavender `#b8b3ff`, pink `#ff5fa8` (text cut `#c2185b` in light mode); dark theme paper `#14122a`, card `#1d1938`. Fonts: Archivo Black (display) + Space Grotesk (body).

---

## 3. Asset inventory

### Hero 3D model — `assets/hero.glb` ✅

| Field | Value |
|---|---|
| File | `~/workspace/portfolio/3d-rebuild/assets/hero.glb` |
| Model | "Laptop" by **Kenney** |
| Source page | https://poly.pizza/m/GnbwSUiVty |
| Direct file URL | https://static.poly.pizza/8190e659-7079-442f-9ed9-083f67b1746b.glb |
| License | **CC0 1.0 Universal** (public domain; no attribution required; confirmed on the Poly Pizza model page and in the Stores3D credits listing for this model) |
| Size | **12,932 bytes** (limit was 2 MB — well under) |
| Format | glTF 2.0 binary (`glTF` magic verified, version 2, declared length matches file size) |
| Contents | 2 meshes (`laptop`, `laptop_1`), 3 materials (`metalDark`, `metal`, `metalMedium`), 0 textures (vertex-coloured low-poly), 0 animations, static |
| Fit | Open laptop — reads as a developer portfolio hero in a dark studio; low-poly flat colours suit the Sakuga/manga-adjacent look and keep the page light |

### Character asset — `assets/character.png` ❌ MISSING (GAP)

**No standalone Sakuga character portrait exists** in `~/workspace/sinismail-portfolio/`:

- `sakuga/` contains only JavaScript web components (`button.js`, `toggle.js`, `slider.js`, `tabs.js`, `progress.js`, `input.js`, `toast.js`, `tooltip.js`) — no image files.
- `shots/` contains only full-page screenshots of the site (e.g. `01-sakuga-desktop.png`, `full-sakuga.png`) — no character art.
- The only Sakuga visuals on disk are effect art, not a character:
  - Toggle animation sprite sheet embedded as base64 webp inside `sakuga/toggle.js` (2400×1950 px, toggle-switch splash frames — **not a character portrait**; do not use as `character.png`).
  - Onomatopoeia word art in `~/workspace/github-skills/finktheartist-sakuga-vfx/art/words/*.webp` (`don`, `gogo`, `kachi`, `pon`, `shu`, `zuza`) and `toggle/frames.webp` — effect art, not a character.
- No "character" string appears in any other `~/workspace/portfolio/*.html` or `*.css` — there is no earlier split-screen build file holding the portrait.
- Note: `~/workspace/portfolio/3d-rebuild/index.html` (written by another agent) already references `assets/character.png` with an `onerror` fallback that hides the figure gracefully, so the page does not break — but the pinned rail will be empty until a portrait is supplied.
- `~/workspace/profile-images/user-profile-reference.jpg` is Sin's real 150×150 photo, **not** a Sakuga character portrait — do not substitute it without his say-so.

### Not used

- `~/workspace/portfolio/assets/model.glb` (2,092,180 bytes) — pre-existing file, **over the 2 MB limit**, 10+ generically named meshes, unknown subject, no license recorded. Not copied, not used.

---

## 4. GAP list

1. **Character portrait missing** — no `character.png` asset exists. Needs Sin to supply a portrait or approve a newly generated Sakuga-style portrait. The pinned rail in the split-screen layout currently falls back to empty.
2. **No work experience** — no employers, roles, or dates anywhere in the source. The Experience section has no verified content; do not invent any.
3. **No "expense tracker" project** — the task brief named one, but the source lists only Food Scanner App, FinSight, and Portfolio Website. FinSight is finance-related but is a statement analyzer, not an expense tracker. Do not add an expense-tracker project.
4. **No per-project repo URLs** — Food Scanner and FinSight link only to the GitHub profile (https://github.com/sinismail). Do not guess repo names/URLs.
5. **Resume not staged in 3d-rebuild** — `resume.pdf` exists only in `~/workspace/sinismail-portfolio/`; the rebuild's "Download Resume" target is undecided (copy it in or link out).
6. **Certifications lack dates/links/credential IDs** — only titles + "Udemy / Industry Certification" / "Industry Certification" are verified.
7. **B.Voc years not stated** — only the journey-slider years (2023–2025) imply the span; PUC year is 2023. Do not state a B.Voc start/end year as fact.
8. **"Replies usually within a day" is unverified site copy** — a claim from the old site, not a measured fact.
9. **Skill bars are self-rated** — must be labelled as such wherever shown; they are not exam scores or endorsements.
10. **"2 full-stack projects" count** — the at-a-glance card says 2, but the Projects section lists 3 (Food Scanner, FinSight, Portfolio Website). Likely the portfolio site itself isn't counted as "full-stack". Keep both wordings as-is from the source; do not reconcile by inventing a definition.
