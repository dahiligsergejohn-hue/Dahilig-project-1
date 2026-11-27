# Serge John Dahilig — Personal Portfolio

A modern, responsive personal portfolio website for **Serge John Dahilig**, a 2nd Year Bachelor of Science in Information Technology student at **Kabankalan Catholic College Inc.**

## Overview

A premium minimalist portfolio built with plain HTML5, CSS3, and vanilla JavaScript — no frameworks, no Bootstrap. Designed for GitHub Pages deployment.

### Sections

- **Navigation** — sticky header with responsive mobile menu and scroll-spy
- **Hero** — name, tagline, introduction, and call-to-action buttons with a tech-themed SVG illustration
- **About** — personal introduction and quick facts
- **Skills** — beginner-level skills as clean cards (no invented percentages)
- **Projects** — three student practice projects
- **Education** — academic background at KCC Inc.
- **Location** — embedded Google Maps search view of the college area
- **Contact** — email/GitHub placeholders and a front-end contact form
- **Footer** — name, course, nav links, and copyright

### Design

- Palette: deep forest green, soft cream, muted gold, white, dark charcoal
- Typography: Playfair Display (headings) + Inter (body)
- Subtle scroll-reveal animations, smooth scrolling, hover transitions

## Project Structure

```
dahilig-project-1/
├── index.html        # Main page markup
├── css/
│   └── style.css     # All styles (CSS3 custom properties)
├── js/
│   └── script.js     # Navigation, scroll-spy, animations, form
└── README.md
```

## Setup / Run Locally

No build step or dependencies required.

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/dahilig-project-1.git
   cd dahilig-project-1
   ```
2. Open `index.html` directly in a browser, **or**
3. Serve locally (recommended):
   ```bash
   # Python
   python -m http.server 8000
   # then visit http://localhost:8000
   ```

## Deployment (GitHub Pages)

1. Push this repository to GitHub.
2. In the repo: **Settings → Pages → Source → Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`.
4. Save — the site will be live at `https://<your-username>.github.io/dahilig-project-1/`.

Since the site uses relative paths (`css/style.css`, `js/script.js`), it works correctly under a project subpath like `/dahilig-project-1/`.

## Before Publishing — Update These Placeholders

- `index.html` → Contact section: replace `your.email@example.com` and `github.com/your-username`
- `js/script.js` → contact form `mailto:` address
