# PRD — CA Ventures Website

## Original Problem Statement (current, superseding earlier version)
Modern, premium, responsive website for **CA Ventures**, a **newly established** startup based in Sweden. The site must honestly represent a brand-new business (no customers/orders yet) — NO fake stats, testimonials, clients, awards, experience claims, or export numbers. Goal: introduce the company, build trust, and generate first inquiries/customers.

## Positioning & Tone
Professional, honest, transparent, modern, premium, minimalist, global outlook, trustworthy, clean Scandinavian-inspired design. Impression: "a promising, honest new company I'd like to contact."

## Design
- Light Scandinavian: **white background**, **navy (#0A2540) + blue (#1D4ED8)** accents.
- Cabinet Grotesk (headings) + Satoshi (body). Rounded buttons, subtle card shadows, smooth framer-motion animations, Lenis smooth scroll. Fully responsive, SEO-friendly.

## Structure (rebuilt)
- **Home**: hero (headline "Building Global Business Connections from Sweden" + subheading + Contact Us / Get a Free Consultation CTAs + generated Nordic-harbour hero image), Services preview (3 cards), Why Choose Us (6 principles), Vision & Mission, Contact CTA.
- **About**: honest intro (no years of experience), Why Choose Us, Vision & Mission.
- **Services**: 3 services — Fish & Seafood Export (B2B), Project Management (B2B), Digital & Consumer Services (B2C); each ends "Contact us to discuss your requirements."
- **Contact**: real details (Phone +46 793 368 095, Email mr.chandanbn@gmail.com, Address Erikshällsgatan, 15146 Södertälje, Sweden), Google Maps embed, Call/Email/WhatsApp buttons, contact form → MongoDB.
- **Legal**: Terms, Privacy, Cookie (GDPR). Footer: Home/About/Services/Contact + © 2026.
- GDPR cookie banner, sitemap.xml, robots.txt.

## Contact Details (real — locked)
Phone +46 793 368 095 · Email mr.chandanbn@gmail.com · Erikshällsgatan, 15146 Södertälje, Sweden.

## Architecture
- Frontend: React 19 + React Router (Home/About/Services/Contact/Legal/404), Tailwind, framer-motion, Lenis, shadcn/ui.
- Backend: FastAPI `/api`, MongoDB. Contact form → `contacts` collection via POST /api/contact (also /api/quote, /api/newsletter exist).

## Implemented (June 2026)
- Full re-theme dark→light; removed ALL fabricated content (stats, testimonials, client logos, ratings, regions, promos) and deleted obsolete pages (Import/Export, Locations, Gallery, Testimonials, Blog, FAQ, ServiceDetail, Quote).
- New honest copy per brief; custom generated hero image; real contact info + map + call/email/WhatsApp.

## Backlog (P1/P2)
- P1: Admin inbox to view submissions; email notification on new inquiry (Resend).
- P2: English/Swedish language toggle; blog for content marketing when ready; analytics (GA/Meta Pixel) once launching ads.
