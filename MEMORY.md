# MEMORY — Mannat Insulation Engineering Website

## Project
- **Name:** Mannat Insulation Engineering — corporate website
- **Purpose:** Premium, responsive marketing site for an industrial insulation
  engineering & contracting firm (thermal, cold, acoustic insulation + HVAC/AC ducting).
- **Status:** Built + **fully redesigned (editorial / architectural direction)**, running and verified (desktop + mobile). tsc + production build pass; console clean.

## Tech stack
- React 18 + TypeScript + Vite 5
- Tailwind CSS 3 (config: `tailwind.config.js`)
- Framer Motion (animations), lucide-react (icons)
- React Router v6 (multi-page)

## Run / build
- Dev: `npm run dev` → http://localhost:5173
- Build: `npm run build` → outputs to `dist/`
- Preview build: `npm run preview`
- (A `.claude/launch.json` config "mannat" also starts the dev server.)

## Folder structure
- `src/data/site.ts` — **all content** (company info, services, industries, references, gallery, stats). Edit here to change copy.
- `src/components/` — shared UI (Navbar, Footer, Logo, Reveal, Stat, Lightbox, PageHeader, Icon, WhatsAppButton, ScrollToTop, usePageMeta, SectionHeading)
- `src/components/sections/` — page sections (Hero, Marquee, CompanyIntro, StatsBand, ServicesGrid, HowWeWork, WhyChooseUs, IndustriesGrid, Founder, References, CtaBand). `SectionHeading.tsx` is now unused (headings are written inline per section).
- `src/pages/` — Home, About, Services, ServiceDetail, Industries, Projects, Gallery, Contact, NotFound
- `public/images/` — optimized site images (served at `/images/...`)
- `public/favicon.png` — trimmed MIE badge
- `source-images/` — the 4 original hi-res photos the user supplied (not used by the app directly)

## What's built & working
- Minimal nav: logo left, **centered** links (flex-1 justify-center, not absolute), slim "Request a Quote" CTA right; transparent over hero → solid on scroll; elegant mobile overlay menu (numbered 01–07 + phones/email)
- Cinematic hero: full-bleed photo (parallax + ken-burns zoom), left-weighted grading (no grid/SVG clutter), oversized headline, bottom editorial meta strip; followed by a scrolling keyword **Marquee**
- Home order (editorial, alternating environments): Hero → Marquee → CompanyIntro (offwhite) → StatsBand (steel) → Services (navy) → HowWeWork (offwhite) → Industries (navy) → Founder (steel) → References (offwhite) → Gallery preview (navy) → CtaBand (navy)
- Services shown as **large alternating editorial rows** (image/text flip, big index numerals, hover zoom) — not a card grid. 4 detail pages (`/services/:slug`) are editorial case studies (numbered material lists + diamond-bullet applications, no boxed sidebars).
- HowWeWork: horizontal process timeline w/ connecting line + nodes + big ghost numerals. Industries: **asymmetric bento** (varied tile sizes). References: **typographic ruled client directory** (offwhite, no logo cards). Founder: large portrait panel (RP placeholder) + pull quote, not a profile card.
- Gallery: masonry (borderless) + filters (underline style) + lightbox. Contact: **split editorial** (huge heading + typographic details left; underlined-input form, no container box, right).
- Contact form still opens prefilled **email (mailto)** / **WhatsApp** / **click-to-call**. No backend (by choice). Per-page SEO, lazy images, responsive, reduced-motion respected.

## Key decisions
- **Design system (redesign):** editorial/asymmetric, three background "environments" — navy (dark/hero/footer), **offwhite** (warm-white editorial), **steel** (transition). Deliberately **anti-card**: content organised with photography, oversized type and whitespace, hairline rules instead of bordered boxes. Orange used sparingly (labels, key CTAs, accents).
  - New utilities in `src/index.css`: `container-wide` (max 1600), fluid `display-hero/-xl/-lg` + `numeral` (clamp()), `eyebrow` + `rule`, `ulink` (animated-underline link using currentColor — works on light/dark), `field-line` (underlined inputs), `hairline`/`hairline-ink`, `section-pad-lg`, `marquee-track`, `animate-kenburns`. `tailwind.config.js` adds `marquee` + `kenburns` keyframes (dropped draw-line/pulse-slow/card shadow/eyebrow-only extras kept).
  - Base layer forces `h1–h5` white, so **light sections must set `text-ink` explicitly**.
  - Content copy unchanged. **Art-direction pass:** Founder is type-led (no placeholder box; `tone` prop — light on Home, dark on About); Home + Projects galleries use a **staggered contact-sheet** (distinct from the Industries **bento**); homepage photos de-duplicated; Industries' redundant "not listed" band removed; service-row numbering unified to one bold index; `svc-hvac.jpg` re-assigned to real photos in `src/data/site.ts`.
- **Contact form:** mailto + WhatsApp + tel (no backend, no keys). To get automatic inbox delivery later, wire Web3Forms/Formspree (needs an access key) in `src/pages/Contact.tsx`.
- **Branding:** typographic wordmark + "MIE" monogram in brand colours (navbar/footer). Supplied magenta badge kept as favicon + `/images/mie-logo.png` (swappable).
- **Image integrity:** authentic on-site photos from the company profile PDF → Project Gallery. Hero + 4 polished shots → decorative/section imagery (never labelled as a specific named project). No invented certifications, awards, addresses or project values.
- **Palette:** navy #101D2B, steel #192F40, orange #F36B38, offwhite #F5F4F0, metal #A9B4BC, ink #18232E. **Fonts:** Space Grotesk (headings), Inter (body), IBM Plex Mono (numbers) via Google Fonts.

## Placeholders to replace (clearly marked in UI)
- **Founder portrait** — the founder section (`src/components/sections/Founder.tsx`) is now **type-led** (quote-hero + a small "RP" monogram chip, caption "portrait to be added"), not a placeholder box. When a real photo exists, add it beside the quote.
- **Client logos** — shown as text placeholders in `src/components/sections/References.tsx`.
- `public/images/svc-hvac.jpg` (low-res ~488px, AI-style) is now **retired from use** (HVAC service → `proj_x162_2.jpg`, Industrial Manufacturing → `proj_x164_1.jpg`); the file can be deleted.
- Hero source (`public/images/hero.jpg`) is ~1376px wide — fine, but a larger original would be sharper on big screens.

## Environment variables
- **None required** currently (no backend). `.env.local` not needed for the current setup.

## Possible next steps
- Deploy (Netlify/Vercel/static host — `dist/` is ready).
- Replace founder photo + client logos; add any additional real project photos.
- Optional: connect the form to a real submission service for automatic inbox delivery.
