# Tang Sonika — Personal Portfolio

An **editorial** personal portfolio for **Tang Sonika** — Software Engineering student at CADT and full-stack developer. Designed to read like a well-set digital magazine, not a startup landing page: typography and white space do the work, projects are told as long-form case studies, and animation stays invisible. Warm near-monochrome palette (paper & ink) with full light/dark support.

> Design language: Read.cv · Stripe Docs · Linear · Apple · The Browser Company. **No** gradient blobs, neon, glassmorphism, floating shapes, or project cards — by design.

### Design principles applied
- **Typography first** — Inter (text) + IBM Plex Mono (figures/labels); hierarchy comes from weight & scale, not colour.
- **Near-monochrome** — warm off-white / warm-gray / ink; the only "accent" is ink itself. No decorative colour.
- **8-point spacing**, strict measure (max-width), generous margins, hairline rules as dividers.
- **Asymmetric, varied layouts** — statement lead, numbered work index, sticky meta sidebars, two-up editorial splits — cohesive but never repetitive.
- **Case studies, not cards** — each project is a narrative: Overview → Problem → Research → Design → Solution → Architecture → Implementation → Contribution → Challenges → Results → Lessons → Timeline → Gallery.
- **Invisible animation** — short fades and small slides only. No bounce, spin, float, or count-up.

## ✨ Tech stack

- **React 18** + **TypeScript** (strict)
- **Vite** — fast dev & optimized builds with route-level code splitting
- **Tailwind CSS** — custom design-token system (HSL variables, light/dark)
- **Framer Motion** — page transitions, reveals, hover & timeline animations
- **React Router v6** — multi-page app with lazy-loaded routes
- **Lucide Icons**

## 🗂 Pages

| Route | Page |
|---|---|
| `/` | Home — hero + portrait, current status, in-brief highlights, figures, featured technologies, 3 featured works, career arc, recent recognition, GitHub (incl. contribution graph), CTA |
| `/about` | About — story, values, how I solve problems, mission/vision, career-journey timeline, capabilities, languages, goals |
| `/experience` | Experience — Internship in Japanese company, leadership, volunteering (responsibilities, outcomes, lessons, gallery) |
| `/projects` | Work — a numbered typographic index of case studies (no cards) |
| `/projects/:slug` | Case study — Overview → Problem → Research → Design → Solution → Architecture → Implementation → Contribution → Challenges → Results → Lessons → Timeline → Gallery |
| `/achievements` | Achievements — filterable, categorized |
| `/certificates` | Certificates — filterable gallery, each opens in a modal |
| `/gallery` | Photo gallery — masonry layout, filter + lightbox |
| `/blog` | Blog — structure prepared (posts marked "coming soon") |
| `/resume` | Interactive resume + PDF download |
| `/contact` | Contact — channels + message form (opens email client) |

## 🚀 Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build → dist/
npm run preview   # preview the production build
```

## 🔌 Live GitHub integration

The Home page pulls **real** data, no token required:

- **Profile, repos, languages, recent activity** — public GitHub REST API (`useGitHub` hook), cached 30 min.
- **Contribution graph** — real contribution counts for the last year via a public contributions API (`ContributionGraph`), cached 6 h, rendered as an ink-toned heatmap.

Both fail gracefully: if an API is unavailable the section says so rather than displaying invented numbers.

## 🖼 Adding your images & content (IMPORTANT)

The site is fully built with **real content** from your CV, GitHub and project READMEs. Wherever a photo, screenshot or certificate is needed, the UI shows a **labelled dashed placeholder** ("Image to be added") so nothing looks broken. To finish it off, drop in real assets:

### 1. Professional portrait
The portrait lives on the **About** page. Add `public/portrait.jpg`, then in `src/pages/About.tsx` set the `<Media ... />` in the bio split to `src="/portrait.jpg"` and remove `pending`. (The `Media` component renders a quiet framed placeholder until you do.)

### 2. Project screenshots & diagrams
The **first** gallery image of each project is also used as the case-study lead image, so add that one first for the biggest visual impact.
In `src/data/projects.ts`, each project has a `gallery: [{ src, caption, pending }]`.
Add images to `public/projects/` and set `src: "/projects/xxx.png"` and `pending: false`.

### 3. Certificates
In `src/data/certificates.ts`, set each certificate's `image` to a file in `public/certificates/` and `pending: false`. Add more entries to reach your "20+" — the grid, filtering and modal all scale automatically.

### 4. Gallery photos
In `src/data/gallery.ts`, set `src` (from `public/gallery/`) and `pending: false`. Categories, masonry and lightbox already work.

### 5. Experience & achievement photos
`src/data/experience.ts` and `src/data/achievements.ts` have `gallery` / `media` arrays — same pattern.

### 6. Open Graph image
Add `public/og-image.png` (1200×630) for rich link previews.

## ⚠️ Content that needs your input

### Please verify first — the Japan internship stack

You listed **Next.js, React Admin, NestJS, Prisma, Material UI and TypeScript** as your featured technologies. None of these appear in your public GitHub (which is React/Express/MySQL/Flutter), so I attributed the enterprise admin stack — **TypeScript · NestJS · Prisma · React Admin · Material UI · MySQL** — to the **Automobile Management System** built during your Japan internship, since that's your only production business system.

**This is a reasoned inference, not a verified fact.** It now appears in `src/data/projects.ts` → `automobile-management-system`, `src/data/experience.ts` → `japan-internship`, and throughout the About page narrative. Please confirm or correct it — it's the most load-bearing claim on the site.

Also still needed for that project: **company name, exact dates, screenshots and specific features you built.**

Other items scaffolded with "add details" prompts:
- **Face Recognition Research** — add scope, methods, results.
- **GreenLink** — add problem, solution, features, tech and links.
- **Certificates** — real titles, issuers, dates and images (the CV said "20+"; placeholders are grouped by category).
- **Competitions/Hackathons** — the CV mentions "leading various technology and innovation contests"; add specific names, placements and photos in `src/data/achievements.ts`.

> **LinkedIn note:** LinkedIn blocks automated access, so LinkedIn-specific data (recommendations, detailed skills, exact experience dates) could not be auto-imported. The About/Experience/Resume pages are structured to hold this — add anything extra to the relevant files in `src/data/`.

## 🎨 Customizing the design

- **Colors / theme:** `src/index.css` (`:root` and `.dark` HSL variables — paper, ink, line).
- **Fonts:** loaded in `index.html` (Inter + IBM Plex Mono).
- **Type scale, spacing & tokens:** `tailwind.config.js`.
- **Site info** (name, email, phone, socials, stats, hero roles): `src/data/site.ts`.

## ♿ Accessibility & SEO

- Skip-to-content link, semantic landmarks, keyboard-navigable nav & modals (Esc to close), visible focus rings, `aria-label`s.
- `prefers-reduced-motion` respected throughout.
- Per-page `<title>`/meta via `src/components/Seo.tsx`; Open Graph + Twitter cards; JSON-LD `Person` structured data; `robots.txt` + `sitemap.xml`.

## 📦 Deploy

Optimized for **Vercel** (`vercel.json` includes SPA rewrites and asset caching):

```bash
npm i -g vercel
vercel
```

Also works on Netlify, Cloudflare Pages, GitHub Pages, or any static host — serve `dist/` with an SPA fallback to `index.html`.

---

Built with care — React, TypeScript, Tailwind & Framer Motion.
