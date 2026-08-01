// Central content for CA Ventures. Contact details are placeholders — edit freely.

export const COMPANY = {
  name: "CA Ventures",
  tagline: "Connecting Markets, Delivering Quality",
  legalName: "CA Ventures — Enskild Näringsverksamhet",
  country: "Sweden",
  address: "Storgatan 1, 111 51 Stockholm, Sweden",
  phone: "+46 70 000 00 00",
  whatsapp: "+46 70 000 00 00",
  email: "info@caventures.se",
  orgNumber: "XXXXXX-XXXX",
  vat: "SE-XXXXXXXXXXXX01 (pending)",
  eori: "SEXXXXXXXXXXXX (pending)",
  socials: {
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
  },
};

export const IMG = {
  heroShip: "https://images.unsplash.com/photo-1682636150538-1180181f9fa6?crop=entropy&cs=srgb&fm=jpg&q=85&w=2000",
  shipSunset: "https://images.unsplash.com/photo-1557493969-3c05a99eb4f6?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
  seafood: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
  seafood2: "https://images.unsplash.com/photo-1563557908-b7787229f123?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  studio: "https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
  camera: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200",
  driving: "https://images.unsplash.com/photo-1514861787601-05e5681e4cf9?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
  stockholm: "https://images.unsplash.com/photo-1588653818221-2651ec1a6423?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600",
  warehouse: "https://images.unsplash.com/photo-1620388640785-892616248ec8?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
  handshake: "https://images.unsplash.com/photo-1521791136064-7986c2920216?crop=entropy&cs=srgb&fm=jpg&q=85&w=1400",
};

export const SERVICES = [
  {
    slug: "wholesale-trade",
    index: "01",
    title: "Wholesale Trade",
    short: "Sourcing and distributing quality goods at scale for retailers, distributors, and HoReCa partners.",
    audience: "B2B — Retailers, Distributors, HoReCa",
    image: IMG.seafood,
    hero: IMG.seafood,
    intro:
      "From Nordic seafood to consumer goods, CA Ventures builds reliable supply lines that keep your shelves stocked and your margins healthy. We handle sourcing, quality control, and bulk fulfilment across Europe and beyond.",
    categories: [
      "Fresh & frozen seafood (fish, shellfish)",
      "Food & beverage consumer goods",
      "Packaging & non-food supplies",
      "Private-label sourcing",
    ],
    points: [
      { t: "Curated Sourcing", d: "Vetted suppliers and cold-chain integrity from origin to delivery." },
      { t: "Flexible Volumes", d: "From pilot pallets to full-container-load wholesale programmes." },
      { t: "Transparent Pricing", d: "Clear tiered pricing with bulk-order discounts for partners." },
    ],
  },
  {
    slug: "import-export",
    index: "02",
    title: "Import & Export",
    short: "End-to-end trade facilitation — customs, logistics, and compliance across borders.",
    audience: "B2B — Global Trade Partners",
    image: IMG.shipSunset,
    hero: IMG.heroShip,
    intro:
      "We move goods across borders with confidence. CA Ventures coordinates freight, customs clearance, and documentation so your consignments arrive on time and in full — fully compliant with EU trade regulations.",
    categories: [
      "Sea, air & road freight coordination",
      "Customs clearance & documentation",
      "EU trade compliance (VAT / EORI)",
      "Incoterms advisory & insurance",
    ],
    points: [
      { t: "Global Corridors", d: "Established routes connecting the Nordics, EU, Asia, and the Middle East." },
      { t: "Compliance First", d: "EORI, VAT, and certificate handling done right the first time." },
      { t: "Live Visibility", d: "Milestone updates from booking to final-mile delivery." },
    ],
  },
  {
    slug: "photography",
    index: "03",
    title: "Photography Services",
    short: "Commercial, product, and editorial photography that makes brands look world-class.",
    audience: "B2B & B2C — Brands, Retailers, Creators",
    image: IMG.studio,
    hero: IMG.studio,
    intro:
      "Great trade deserves great imagery. Our studio and on-location photography turns products into desire — clean packshots, lifestyle campaigns, and editorial stories built for e-commerce and marketing.",
    categories: [
      "Studio product & packshot photography",
      "Lifestyle & campaign shoots",
      "E-commerce catalogue imagery",
      "Post-production & retouching",
    ],
    points: [
      { t: "Studio & Location", d: "Controlled studio lighting or on-site storytelling — your call." },
      { t: "Conversion-Ready", d: "Assets optimised for marketplaces, web, and print." },
      { t: "Fast Turnaround", d: "Edited galleries delivered on agreed deadlines." },
    ],
  },
  {
    slug: "driving-instruction",
    index: "04",
    title: "Driving Instruction",
    short: "Patient, professional driving tuition for confident, safe drivers.",
    audience: "B2C — Learners & Professionals",
    image: IMG.driving,
    hero: IMG.driving,
    intro:
      "Beyond trade, CA Ventures shares expertise on the road. Our driving instruction blends structured theory with calm, practical coaching to build genuinely confident and safety-first drivers.",
    categories: [
      "Beginner & refresher lessons",
      "Theory & hazard-perception coaching",
      "Test preparation",
      "Defensive & eco-driving techniques",
    ],
    points: [
      { t: "Structured Path", d: "A clear lesson plan tailored to your pace and goals." },
      { t: "Patient Coaching", d: "A calm, supportive environment that builds real confidence." },
      { t: "Safety First", d: "Modern, well-maintained vehicles and best-practice methods." },
    ],
  },
];

export const INQUIRY_TYPES = ["Wholesale", "Import / Export", "Photography", "Driving Instruction", "General"];

export const TRUST = [
  "Registered in Sweden",
  "EU Trade Compliant",
  "GDPR Aligned",
  "Secure Payments",
  "VAT / EORI Ready",
  "Verified Business",
  "Cold-Chain Certified",
  "Global Logistics Network",
];

export const REGIONS = [
  { name: "Sweden (HQ)", city: "Stockholm", note: "Headquarters & primary warehouse", primary: true, x: 54, y: 22 },
  { name: "European Union", city: "Rotterdam · Hamburg", note: "Distribution & customs hubs", x: 47, y: 33 },
  { name: "United Kingdom", city: "London", note: "Trade partner network", x: 44, y: 30 },
  { name: "Middle East", city: "Dubai", note: "Re-export gateway", x: 62, y: 46 },
  { name: "Asia", city: "Singapore · Shanghai", note: "Sourcing corridors", x: 78, y: 48 },
  { name: "North America", city: "New York", note: "Export markets", x: 22, y: 36 },
];

export const STATS = [
  { value: "40+", label: "Trade partners worldwide" },
  { value: "12", label: "Countries served" },
  { value: "99%", label: "On-time delivery rate" },
  { value: "4", label: "Specialised service lines" },
];

export const TESTIMONIALS = [
  { quote: "CA Ventures rebuilt our seafood supply chain end-to-end. Reliable volumes, spotless cold-chain, and pricing we can actually plan around.", name: "Elin Karlsson", role: "Head of Procurement, Nordic Retail Group", tag: "Wholesale" },
  { quote: "Customs used to be our nightmare. Now our containers clear without drama and we always know where our cargo is.", name: "Marcus Feldt", role: "Operations Director, Baltic Distributors", tag: "Import / Export" },
  { quote: "The product photography lifted our marketplace conversion noticeably. Clean, premium, and delivered on time.", name: "Sofia Lindqvist", role: "Founder, Atelier Home", tag: "Photography" },
  { quote: "Calm, structured, and genuinely reassuring instruction. I passed first time with real confidence.", name: "Johan Berg", role: "Private Client", tag: "Driving Instruction" },
];

export const CLIENTS = ["NORDIC RETAIL", "BALTIC DIST.", "ATELIER HOME", "SEAFRESH CO.", "HANSA LOGISTICS", "AURORA FOODS"];

export const BLOG = [
  { slug: "eu-import-rules-2026", tag: "Trade News", date: "May 2026", title: "What EU Import Rules Mean for Nordic Wholesalers in 2026", excerpt: "New compliance touchpoints for VAT and EORI are reshaping how small traders move goods across the bloc. Here's a practical checklist.", read: "5 min read", image: IMG.warehouse },
  { slug: "cold-chain-seafood", tag: "Market Insight", date: "April 2026", title: "Cold-Chain Integrity: The Hidden Margin in Seafood Trade", excerpt: "Temperature excursions quietly erode quality and profit. We break down how disciplined cold-chain management protects both.", read: "4 min read", image: IMG.seafood2 },
  { slug: "product-photography-conversion", tag: "Marketing", date: "March 2026", title: "How Better Product Photography Raises Marketplace Conversion", excerpt: "Imagery is your silent salesperson. A look at the packshot and lifestyle choices that move the needle on e-commerce.", read: "6 min read", image: IMG.camera },
];

export const PROMOS = [
  { title: "10% Off Your First Bulk Order", desc: "New wholesale partners get 10% off their first qualifying bulk order. Join the newsletter to claim it.", badge: "New Partners" },
  { title: "Seasonal Seafood Programme", desc: "Lock in seasonal pricing on fresh & frozen seafood with a quarterly supply commitment.", badge: "Seasonal" },
  { title: "Referral Rewards", desc: "Refer a trade partner and both parties earn credit toward logistics fees.", badge: "Referral" },
];

export const FAQS = [
  { q: "What products do you supply for wholesale?", a: "We specialise in fresh & frozen seafood alongside food, beverage, packaging, and private-label consumer goods. Tell us your category and we'll advise on sourcing and volumes." },
  { q: "Do you handle customs and import documentation?", a: "Yes. We coordinate customs clearance, documentation, and EU trade compliance including VAT and EORI handling, plus Incoterms and insurance advisory." },
  { q: "Which countries and regions do you serve?", a: "Headquartered in Sweden, we operate across the EU, UK, Middle East, Asia, and North America through an established logistics partner network." },
  { q: "How do I request a wholesale price?", a: "Use the Get a Quote form with your product, volume, and destination. We respond with tiered pricing and available bulk-order discounts, typically within one business day." },
  { q: "Do you offer photography for products you don't supply?", a: "Absolutely. Our photography services are open to any brand or retailer — studio packshots, lifestyle campaigns, and e-commerce catalogues." },
  { q: "Is my data handled in line with GDPR?", a: "Yes. As an EU-based business we handle personal data in line with GDPR. See our Privacy Policy for details and manage cookies via the consent banner." },
];
