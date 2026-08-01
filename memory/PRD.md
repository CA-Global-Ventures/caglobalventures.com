# PRD — CA Ventures Website

## Original Problem Statement
Professional, mobile-responsive, multi-page business website for **CA Ventures**, a Sweden-based sole trader (enskild näringsverksamhet) operating internationally in wholesale trade, import/export, photography services, and driving instruction. Targets global B2B & B2C audiences.

## User Choices (locked)
- Text-based logo (user will upload own later)
- Palette: navy (#0A1128) + gold (#C5A059); tagline "Connecting Markets, Delivering Quality"
- Placeholder contact details (editable in `/app/frontend/src/lib/data.js` → COMPANY)
- Front-end MVP; contact/quote/newsletter forms save to MongoDB
- Advanced integrations (multi-language, multi-currency, live chat, Mailchimp, GA, payments) deferred

## Architecture
- **Frontend**: React 19 + React Router (SPA), Tailwind, framer-motion, Lenis smooth scroll, react-fast-marquee, shadcn/ui. Award-level art direction (kinetic hero, bento grid, manifesto, marquee, parallax).
- **Backend**: FastAPI, `/api` prefix, MongoDB (motor). Collections: `quotes`, `contacts`, `newsletter`.
- **SEO**: per-page meta (PageMeta), sitemap.xml, robots.txt, semantic headings.
- **Compliance**: GDPR cookie consent banner, legal pages (Terms/Privacy/Cookies/Refund).

## Implemented (June 2026)
- Pages: Home, About, Services + 4 dynamic ServiceDetail pages, Import/Export, Locations (interactive map), Get a Quote, Gallery (filter + lightbox), Testimonials, Blog, FAQ, Contact, Legal, 404.
- Shared: Navbar (sticky glass), Footer (newsletter + contact), CookieBanner, LeadForm (quote/contact), TrustMarquee, Reveal/Stagger motion helpers, ui-kit.
- Backend endpoints: POST/GET /api/quote, /api/contact; POST /api/newsletter (409 on duplicate).
- Verified: testing agent iteration_1 — backend 8/8, all frontend flows 100%.

## Personas
- B2B wholesale buyer / distributor requesting bulk pricing
- Import/export trade partner needing logistics + compliance
- Brand/retailer needing product photography
- B2C learner seeking driving instruction

## Backlog (prioritized)
- P1: Multi-language (EN/SV), Google Analytics + Meta Pixel, Mailchimp/Resend email for form leads
- P1: Admin dashboard to view quote/contact submissions
- P2: Multi-currency auto-detect, live chat/WhatsApp widget, blog article detail pages + CMS
- P2: Product catalog with B2B bulk-order quote, order tracking, payments (Stripe/Klarna)
- P2: Careers page, referral/affiliate program page, per-item FAQ testids

## Next Tasks
See finish Next Action Items.
