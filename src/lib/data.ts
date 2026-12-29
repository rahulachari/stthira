export interface Development {
  id: string;
  slug: string;
  name: string;
  brand: string;
  tagline: string;
  category: "Upcoming" | "Ongoing" | "Completed";
  statusBadge: string;
  location: string;
  acres: string;
  plotsCount: string;
  priceGuide: string;
  description: string;
  shortIntro: string;
  heroImage: string;
  coverImage: string;
  highlights: string[];
  reraStatus: string;
}

export const COMPANY_INFO = {
  name: "ROVERA",
  legalEntity: "ROVERA Sanctuary",
  foundationYear: 2026,
  director: "Lokesh Mudhaliar",
  directorTitle: "Founder & Director",
  tagline: "WHERE LUXURY FINDS ITS ADDRESS.",
  brandStatement: "THOUGHTFULLY BUILT. TIMELESSLY ENVISIONED.",
  address: "Devanahalli, Doddaballapura Main Rd, Kasaba Hobli, Shivapura, Doddaballapur, Karnataka 562163",
  phone: "+91 70134 85016",
  salesPhone: "+91 70134 85016",
  email: "enquiry@rovera.in",
  operatingHours: "Monday to Saturday: 09:30 AM – 06:30 PM IST",
  socials: {
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
};

export const DEVELOPMENTS: Development[] = [
  {
    id: "rovera",
    slug: "rovera",
    name: "ROVERA",
    brand: "ROVERA",
    tagline: "An exclusive 3-acre luxury plotted sanctuary in North Bengaluru.",
    category: "Upcoming",
    statusBadge: "24 Sovereign Plots • Now Open",
    location: "Devanahalli–Doddaballapura Road, North Bengaluru",
    acres: "3.00 Acres",
    plotsCount: "24 Villa Plots",
    priceGuide: "₹ 85 Lakhs Onwards",
    shortIntro:
      "ROVERA is an exclusive 3-acre boutique plotted living sanctuary on Devanahalli–Doddaballapura Road, featuring double-height basalt entrance gates, concealed subterranean utilities, and 40% botanical green spine.",
    description:
      "ROVERA is a curated 3-acre luxury plotted community limited to 24 sovereign villa plots in North Bengaluru, combining monolithic architectural restraint with serene biophilic landscaping.",
    heroImage: "/images/rovera/rovera-grand-double-height-gate.jpg",
    coverImage: "/images/rovera/rovera-aerial-3acres.jpg",
    highlights: [
      "3.00-Acre Low-Density Plotted Sanctuary • 24 Sovereign Plots",
      "8-Meter Monumental Double-Height Flamed Basalt Gatehouse",
      "100% Subterranean Utilities & 40% Preserved Botanical Canopy",
    ],
    reraStatus: "Karnataka RERA Approved: PRM/KA/RERA/1250/301/PR/200224/006646",
  },
];

export const JOURNAL_ARTICLES: {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
}[] = [];

export const FAQS: { id: string; category: string; question: string; answer: string }[] = [];
