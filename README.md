# Nexora Business Solutions — Marketing Site

A production-quality B2B SaaS marketing site for **Nexora Business Solutions** — built with React, Vite, and Tailwind CSS. Covers Website Development, AI Automation & AI Agents, and Marketing Services across Home, Services, Products, Pricing, About, Contact, Testimonials, FAQ, Blog, and Careers.

This first pass is **marketing-site only** — no authentication, no user/admin dashboards. See [Roadmap](#roadmap--not-yet-built) for what's next.

---

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build to /dist
npm run preview    # preview the production build
```

Requires Node.js 18+.

---

## Tech stack

| Layer | Choice |
|---|---|
| Build tool | Vite 5 |
| Framework | React 18 |
| Routing | React Router DOM v6 (with lazy-loaded routes) |
| Styling | Tailwind CSS 3 (custom design tokens, dark mode via `class`) |
| Animation | Framer Motion |
| Icons | Lucide React |
| SEO | react-helmet-async + per-page JSON-LD |

No backend is included in this pass — all "submit" actions (contact form, newsletter) are client-side only with local validation and a success state. Wire them to a real endpoint (see Roadmap) when ready.

---

## Design system

The palette follows the brief's pinned tokens (Primary Blue / Secondary Indigo / Accent Cyan / Support Purple / Neutral Slate) with specific hex values chosen to avoid a generic "AI SaaS" look:

| Token | Hex | Usage |
|---|---|---|
| Primary (Blue) | `#2E5AFF` | CTAs, links, active states |
| Secondary (Indigo) | `#4F3CC9` | Gradient midpoint, AI Automation accent |
| Accent (Cyan) | `#17C3E8` | Dark-mode accent, gradient endpoint |
| Support (Purple) | `#8B5CF6` | Secondary accents |
| Neutral (Slate/Ink) | `#F8FAFC` → `#0B1120` | Full 10-step scale for text/surfaces, light and dark |

**Typography**: Space Grotesk (display/headings) + Inter (body) + JetBrains Mono (eyebrows, labels, data). This pairing was chosen deliberately over an all-Inter system to give the brand a slightly technical, engineered personality that fits an automation company, without tipping into a generic "startup serif" look.

**Signature motif — the Flow Line**: Nexora's core pitch is a *pipeline* (business input → websites/AI/marketing → measurable output), so the recurring visual device across the hero, process section, and product workflow diagrams is a connected dashed line linking nodes — reinforced by `FlowLine.jsx` and `FlowNode` in `src/components/FlowLine.jsx`. This ties the visual language directly to the product rather than using generic decorative gradients or blobs.

All tokens live in `tailwind.config.js`; component-level patterns (buttons, cards, section padding) are defined once in `src/index.css` under `@layer components` to avoid class duplication and specificity conflicts.

Dark mode: `class`-based, toggled via `ThemeContext.jsx`, persisted to `localStorage` (`nexora-theme`), with a pre-hydration inline script in `index.html` to prevent a flash of unstyled theme. System preference is used as the default on first visit.

---

## Folder structure

```
src/
  components/       Reusable UI (Navbar, Footer, Hero, PricingCard, ProductCard, FAQAccordion, ...)
  pages/            Route-level views (Home, Services, ServiceDetail, Products, ProductDetail, ...)
  layouts/           MainLayout.jsx (Navbar + Footer + skip link + scroll progress)
  context/           ThemeContext.jsx (light/dark/system + persistence)
  data/               Single source of truth: services.js, products.js, pricing.js,
                       testimonials.js, faq.js, team.js, stats.js, blogs.js
public/
  robots.txt, sitemap.xml, favicon.svg
```

Nothing in the pages is hardcoded content that repeats — every card, plan, testimonial, and FAQ is rendered via `.map()` over the corresponding file in `src/data/`. To add a new AI product, service package, or testimonial, edit the relevant data file only; no component changes needed.

---

## Routing

| Path | Page |
|---|---|
| `/` | Home |
| `/services` | Services overview |
| `/services/:slug` | Service detail (website-development, ai-automation, marketing) |
| `/products` | Products grid/list with search, filter, sort |
| `/products/:slug` | Product detail (6 AI agents) |
| `/pricing` | Pricing (tabbed by service) |
| `/about` | About |
| `/contact` | Contact form |
| `/testimonials` | Testimonials + case studies |
| `/faq` | Searchable FAQ |
| `/blog` | Blog listing |
| `/careers` | Careers |
| `/privacy`, `/terms` | Legal |
| `*` | 404 |

All routes are code-split via `React.lazy` in `App.jsx`, so each page ships its own JS chunk.

---

## Accessibility (WCAG AA)

- Semantic landmarks (`header`, `nav`, `main`, `footer`) and correct heading hierarchy (single `h1` per page).
- Skip-to-content link on every page (`MainLayout.jsx`).
- Visible focus rings everywhere via `:focus-visible` in `index.css` — never removed, only restyled.
- All interactive icons have `aria-label`; decorative icons are `aria-hidden`.
- Form fields (`Contact.jsx`) have associated `<label>`s, `aria-invalid`, and `aria-describedby` linking to inline error text with `role="alert"`.
- Accordion (FAQ) uses `aria-expanded` / `aria-controls` and real `<button>` triggers inside heading elements.
- Reduced motion is respected globally (`prefers-reduced-motion` block in `index.css` disables/shortens animation and smooth scroll).
- Color contrast: body text and interactive states are checked against AA minimums on both light and dark backgrounds.

---

## SEO implementation

- `SEO.jsx` centralizes title, meta description, canonical URL, Open Graph, and Twitter Card tags per page via `react-helmet-async`.
- JSON-LD structured data per page type:
  - Home → `Organization`
  - Service detail → `Service` with `Offer` per package
  - Product detail → `Product` with `AggregateRating` and `Offer`
  - Pricing / FAQ → `FAQPage`
  - Contact → `ContactPage` / `ContactPoint`
- `public/sitemap.xml` and `public/robots.txt` are included and reference all top-level and detail routes.
- `theme-color`, `viewport`, and font preconnects are set in `index.html`.

---

## Performance strategy

- Route-level code splitting (`React.lazy` + `Suspense`) — each page is its own chunk.
- Manual vendor chunk splitting in `vite.config.js` (`react`/`react-dom`/`react-router-dom` and `framer-motion` separated from app code).
- No layout-shifting web fonts: fonts are preconnected and loaded with `display=swap`.
- Animations use GPU-friendly transforms (`opacity`, `transform`) — no animated `width`/`height`/`top`.
- Icons are tree-shaken SVG components (`lucide-react`), not icon fonts.
- Images in this pass are placeholders (gradient/dot-grid blocks) flagged with a `product preview — placeholder` label; swap in optimized WebP assets with explicit `width`/`height` before shipping to avoid CLS.

### Lighthouse checklist before shipping real images
- [ ] Replace placeholder blocks with WebP images, explicit dimensions, `loading="lazy"` below the fold
- [ ] Add a real `og-image.png` (1200×630) referenced in `index.html` and `SEO.jsx`
- [ ] Run `npm run build` + `npm run preview`, audit with Lighthouse (target 90+ across all categories)
- [ ] Verify no console errors/warnings in production build
- [ ] Confirm all routes render with JS disabled fallback (SSR/prerendering — see Roadmap) if SEO crawlability without JS execution is required

---

## Responsive strategy

Mobile-first Tailwind breakpoints, tested down to 320px:
- Navbar collapses to a slide-down mobile menu below `lg` (1024px); mega-menu becomes a flat list.
- Grids collapse `lg:grid-cols-3` → `sm:grid-cols-2` → single column.
- `container-nexora` caps content width at 1280px with fluid horizontal padding (`px-5` → `px-10`).
- No fixed pixel widths on any content container; all breakpoints use Tailwind's relative scale.

---

## Deployment (Vercel)

1. Push this project to a GitHub repository.
2. In Vercel: **New Project → Import** the repo.
3. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output directory `dist`.
4. Add a rewrite so client-side routes don't 404 on refresh — create `vercel.json`:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```
5. Deploy. Update `SITE_URL` in `src/components/SEO.jsx` and the canonical URLs in `index.html`/`sitemap.xml` to your real domain.

---

## Roadmap — not yet built

This pass intentionally scoped to the public marketing site so it would be genuinely complete and polished, rather than every requested surface being shallow. Suggested build order for the rest of the original brief:

1. **Auth (Login/Register)** — JWT-based, business + admin roles, social login, forgot-password flow.
2. **User Dashboard** — profile, purchased services, invoices, saved products, support tickets, notification settings (requires auth).
3. **Admin Dashboard** — analytics/revenue charts, product/service/testimonial/FAQ/blog CRUD, order and user management (requires auth + role gating).
4. **Global search** — cross-entity search (products, services, blog, FAQ) with a command-palette style UI; can be built client-side over the existing `data/` files as a first pass.
5. **Backend** — Node/Express + MongoDB to persist contact submissions, orders, and CMS-editable content that currently lives in `src/data/*.js`.
6. **Blog detail pages** — individual `/blog/:slug` pages with full article content and related posts (listing page is live; detail routes are stubbed as plain links today).

---

## Component reference

Reusable, prop-driven components in `src/components/`: `Navbar`, `Footer`, `Button`, `Hero`, `SectionHeading`, `PricingCard`, `ProductCard`, `TestimonialCard`, `FAQAccordion`/`FAQItem`, `ThemeToggle`, `Stats`, `CTA`, `Newsletter`, `ProcessFlow`, `EmptyState`, `FlowLine`/`FlowNode`, `Loader`, `ScrollProgress`, `BackToTop`, `AnnouncementBar`, `SEO`.