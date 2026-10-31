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
    instagram: "https://www.instagram.com/ca_global_ventures",
    facebook: "https://www.facebook.com/share/1APGkifm43/?mibextid=wwXIfr",
    linkedin: "", // Coming soon — link to be added later
  },
};

export const IMG = {
  hero: "https://static.prod-images.emergentagent.com/jobs/da9b9971-28c9-40ba-a1c3-444f25b7371f/images/19527ed2e08e2e05e8b1ec42ab6e90ac1fd523933609a44cd4f1f8c0cb83d404.jpeg",
  seafood: "https://images.pexels.com/photos/10545132/pexels-photo-10545132.jpeg?auto=compress&cs=tinysrgb&w=1200",
  project: "https://images.pexels.com/photos/7693101/pexels-photo-7693101.jpeg?auto=compress&cs=tinysrgb&w=1200",
  digital: "https://images.pexels.com/photos/5793947/pexels-photo-5793947.jpeg?auto=compress&cs=tinysrgb&w=1200",
};

export const HERO = {
  headline: "Connecting Businesses and Customers Across Borders",
  sub: "A Sweden-based company offering trade, project management and customer services, built on trust, transparency and quality.",
};

export const ABOUT = {
  intro:
    "CA Global Ventures is a newly launched venture based in Sweden with a vision to connect global markets through quality products and professional services. While we are at the beginning of our journey, we are committed to professionalism, integrity, and delivering value to every customer.",
};

export const SERVICE_CATEGORIES = [
  {
    id: "import-export",
    title: "Import & Export",
    audience: "B2B",
    intro:
      "Connecting European buyers with reliable suppliers, starting with fish and seafood. We introduce, coordinate and support each trade from first enquiry to delivery.",
    button: { label: "Request a Quote", to: "/contact" },
    tiles: [
      {
        icon: "Fish",
        title: "Fish & Seafood Trade",
        line: "Reliable sourcing and coordination, from first enquiry to delivery.",
      },
    ],
  },
  {
    id: "project-management",
    title: "Project Management Services",
    audience: "B2B & B2C",
    intro:
      "Structured planning and hands-on coordination for events, communities and business projects, delivered on time and with care.",
    button: { label: "Book a Consultation", to: "/contact" },
    tiles: [
      {
        icon: "CalendarHeart",
        title: "Event Management",
        line: "Memorable events, planned and delivered around your needs.",
        detail: {
          type: "chips",
          items: ["Weddings", "Birthdays", "Cultural Events", "Corporate Events", "Cricket Tournaments & Sports Events", "Custom Events"],
          note: "Have something else in mind? Contact us.",
        },
      },
      {
        icon: "Users",
        title: "Fan Club Management",
        line: "Active, engaged supporter communities, built and managed for you.",
        detail: {
          type: "list",
          items: ["Membership Management", "Fan Engagement & Communication", "Match-Day Meetups", "Social Media & Community Management"],
        },
      },
      {
        icon: "Briefcase",
        title: "Project Management Consulting",
        line: "Proven expertise to deliver projects on time, in scope and on budget.",
        detail: {
          type: "list",
          items: ["Project Planning & Execution", "Stakeholder Management & Reporting", "Scrum Facilitation & Process Improvement", "Resource & Risk Management"],
        },
      },
    ],
  },
  {
    id: "digital-customer",
    title: "Digital & Customer Services",
    audience: "B2C",
    intro: "Personal, professional services for individuals and small businesses.",
    button: { label: "Book a Consultation", to: "/contact" },
    tiles: [
      {
        icon: "Car",
        title: "Private Driving Courses",
        line: "Personalised driving lessons, tailored to your pace and goals.",
      },
      {
        icon: "Camera",
        title: "Photography Services",
        line: "Professional photography for individuals, events and businesses.",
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
  "Import & Export",
  "Project Management",
  "Digital & Customer Services",
  "General Inquiry",
];
