// Central content for CA Global Ventures — a newly established company. Honest, no fabricated claims.

export const COMPANY = {
  name: "CA Global Ventures",
  tagline: "Building Global Business Connections from Sweden",
  country: "Sweden",
  phone: "+46793325345",
  phoneDigits: "46793325345",
  email: "info.caglobalventures@gmail.com",
  address: {
    line1: "Erikshällsgatan",
    line2: "151 46 Södertälje",
    line3: "Sweden",
  },
  socials: {
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
  },
};

export const IMG = {
  hero: "https://static.prod-images.emergentagent.com/jobs/da9b9971-28c9-40ba-a1c3-444f25b7371f/images/19527ed2e08e2e05e8b1ec42ab6e90ac1fd523933609a44cd4f1f8c0cb83d404.jpeg",
  seafood: "https://images.pexels.com/photos/10545132/pexels-photo-10545132.jpeg?auto=compress&cs=tinysrgb&w=1200",
  project: "https://images.pexels.com/photos/7693101/pexels-photo-7693101.jpeg?auto=compress&cs=tinysrgb&w=1200",
  digital: "https://images.pexels.com/photos/5793947/pexels-photo-5793947.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

export const HERO = {
  headline: "Building Global Business Connections from Sweden",
  sub: "CA Global Ventures is a newly established company connecting businesses and customers through quality products and professional services. We are excited to begin our journey and look forward to building long-term relationships based on trust, transparency, and quality.",
};

export const ABOUT = {
  intro:
    "CA Global Ventures is a newly launched venture based in Sweden with a vision to connect global markets through quality products and professional services. While we are at the beginning of our journey, we are committed to professionalism, integrity, and delivering value to every customer.",
};

export const SERVICES = [
  {
    slug: "fish-seafood-export",
    icon: "Fish",
    title: "Fish & Seafood Export",
    audience: "B2B",
    short: "Helping international buyers source seafood products from India through trusted partnerships.",
    image: IMG.seafood,
    cta: "Contact us to discuss your requirements.",
  },
  {
    slug: "project-management",
    icon: "ClipboardList",
    title: "Project Management Services",
    audience: "B2B",
    short: "Providing project coordination, planning, and consulting support for businesses and consultancies.",
    image: IMG.project,
    cta: "Contact us to discuss your requirements.",
  },
  {
    slug: "digital-consumer-services",
    icon: "Laptop",
    title: "Digital & Consumer Services",
    audience: "B2C",
    short: "Offering digital solutions and customer-focused services for individuals and small businesses.",
    image: IMG.digital,
    cta: "Contact us to discuss your requirements.",
    offerings: [
      {
        icon: "Camera",
        title: "Photography",
        desc: "Customised Plan for Photography, Professional Portrait and Editing. Contact for more details and book your slots.",
      },
      {
        icon: "Car",
        title: "Private Driving Instruction",
        desc: "Customised Private Driving Instruction Course. Contact for more details and book your slots.",
      },
    ],
  },
];

export const WHY = [
  { icon: "HeartHandshake", title: "Customer-first approach", desc: "Your needs guide every decision we make and every solution we offer." },
  { icon: "MessageSquare", title: "Honest communication", desc: "Clear, transparent conversations — no jargon, no overpromising." },
  { icon: "BadgeCheck", title: "Quality-focused", desc: "We care about doing things well, from first contact to final delivery." },
  { icon: "Handshake", title: "Reliable partnerships", desc: "We aim to be a dependable partner you can build a future with." },
  { icon: "Globe", title: "Global vision", desc: "A Swedish base with an outlook that reaches across international markets." },
  { icon: "LifeBuoy", title: "Personalized support", desc: "Direct, attentive support tailored to your specific goals." },
];

export const VISION =
  "To build lasting business relationships across international markets through trust, quality, and continuous growth.";

export const MISSION =
  "To provide dependable business solutions while growing together with our customers and partners.";

export const INQUIRY_TYPES = [
  "Fish & Seafood Export",
  "Project Management",
  "Digital & Consumer Services",
  "General Inquiry",
];
