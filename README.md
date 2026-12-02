# Marc Uriel Kwidja Mbianda — Portfolio

A single-page portfolio in plain HTML, CSS and JavaScript. No frameworks, no build step.

## Run it locally
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Structure
```
portfolio/
├── index.html
├── css/        style.css (design system + components) · responsive.css · animations.css
├── js/         theme.js · navigation.js · projects.js · animations.js · gallery.js · contact.js · main.js
├── assets/
│   ├── documents/cv.pdf          ← your CV (the Download CV buttons point here)
│   └── images/
│       ├── profile/              hero + about photos
│       ├── projects/             logos and project covers
│       ├── achievements/         award photos
│       └── community/            CEA bootcamp, workshops, department
└── favicon/
```

## Things you still need to fill in
Search the project for `TODO[` to find every spot (they are HTML comments in `index.html`).

| Marker | Where | What to do |
|---|---|---|
| `TODO[PORTFOLIO_DOMAIN]` | `<head>` of `index.html` (canonical + og:url + og:image) | Replace `[PORTFOLIO_DOMAIN]` with your real domain, e.g. `marcuriel.dev` |
| `TODO[HERO_INTRO]` | Hero | Rewrite the intro paragraph in your own words |
| `TODO[PROFESSIONAL_STATUS]` | Hero | Edit "Open to opportunities" or delete that line |
| `TODO[FINAL_ABOUT_TEXT]` | About | Refine the three paragraphs |
| `TODO[SEMS_TECHNOLOGIES]`, `SEMS_LIVE_URL`, `SEMS_GITHUB_URL`, `SEMS_IMAGE` | Projects, card 1 | Add tech tags, buttons and a screenshot when available |
| `TODO[CERTIFICATE_LIVE_URL]`, `CERTIFICATE_IMAGE` | Projects, card 2 | Add a "View Project" button and a screenshot (GitHub link is already set) |
| `TODO[OPENTEK_MARKETING_IMAGE]` | Projects, card 5 | Optional image |
| `TODO[STEM_EVENT_DETAILS]`, `TODO[STEM_EVENT_IMAGES]` | Community → Speaking | Add the date/venue and photos of the STEM AINNOVATOR launch |
| `TODO[ADDITIONAL_ACHIEVEMENTS]`, `TODO[ADDITIONAL_CERTIFICATIONS]` | Achievements / Education | Add more cards or list items |
| `TODO[CONTACT_FORM_ENDPOINT]` | `<form id="contact-form" data-endpoint="">` | See "Contact form" below |

Project cover tiles (SEMS, CLM, MKT) are simple designed placeholders, not fake screenshots.
To use a real image, replace the `<div class="project-card__media project-card__cover">…</div>` with:

```html
<div class="project-card__media"><img src="assets/images/projects/sems.webp" width="1100" height="700" alt="Describe the screenshot" loading="lazy"></div>
```

## Swapping photos
Put optimized images (WebP or JPG, ideally ≤1200px wide, <150 KB) in the matching `assets/images/` folder and update the `src`, `width`, `height` and `alt` in `index.html`. Always keep meaningful `alt` text.

## Contact form
Nothing is "sent" until you connect a service. Until then, submitting opens the visitor's email app with the message pre-filled (mailto fallback) and the page says so.

To enable real sending, create a free form on [Formspree](https://formspree.io) (or Netlify Forms / EmailJS / your own API) and put its URL in the form:

```html
<form class="form" id="contact-form" data-endpoint="https://formspree.io/f/xxxxxxx" novalidate>
```

`js/contact.js` then posts the form as JSON-friendly `FormData` and shows success/failure messages.

## Dark / light mode
`js/theme.js` follows the visitor's system preference until they press the toggle; the choice is stored in `localStorage` under `theme`. Colors are CSS variables at the top of `css/style.css`.

## Project filters
Each project card has `data-category="…"` (space-separated). Categories shown as buttons: All, Software, Engineering, Community, Education, Marketing. Add a card and give it categories — no JS changes needed.

## SEO
Title, meta description, keywords, canonical, Open Graph / Twitter tags and a JSON-LD `Person` block are in `<head>`. After you choose your domain, update the three `[PORTFOLIO_DOMAIN]` URLs. For a nicer social preview, add a 1200×630 image and point `og:image` to it.

## Deploy
Any static host works.

**GitHub Pages**
```bash
cd portfolio
git init && git add . && git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/mbiandauriel/<repo-name>.git
git push -u origin main
```
Then: repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`. (Name the repo `mbiandauriel.github.io` for the URL `https://mbiandauriel.github.io`.)

**Netlify / Vercel / Cloudflare Pages:** drag the folder in, or connect the GitHub repo. No build command; publish directory is the project root.

## Custom domain
1. Buy a domain and, in your host's dashboard, add it as a custom domain.
2. At your registrar, add the DNS records the host shows (GitHub Pages: four `A` records to `185.199.108–111.153` or a `CNAME` for `www` to `mbiandauriel.github.io`; Netlify/Vercel give their own).
3. Enable HTTPS in the host's settings.
4. Update `[PORTFOLIO_DOMAIN]` in `index.html`.

## Accessibility notes
Skip link, semantic landmarks, one `h1`, visible focus rings, labelled form fields with inline errors, `aria-expanded` on the menu, `aria-pressed` on filters and theme toggle, keyboard-operable lightbox (Esc, ← →), and `prefers-reduced-motion` support.
