export interface BranchInfo {
  id: "sriram-nagar" | "kalanivasal";
  label: string;
  badge: string;
  address: string;
  landmark: string;
  hours: string;
  status: string;
}

export interface DayChapter {
  id: string;
  time: string;
  quote: string;
  subtitle: string;
  garmentTag: string;
  image: string;
  thumbLabel: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: "SHIRTS" | "PANTS" | "T-SHIRTS";
  fitBadge: string;
  price: number;
  colorsCount: number;
  swatches: string[];
  fabric: string;
  branchAvailability: string;
  image: string;
  description: string;
}

export interface ConfigOption {
  id: string;
  name: string;
  category: "Shirts" | "Denim & Chinos" | "Graphic Tees";
  subtitle: string;
  fabricSpec: string;
  fitLabel: string;
  price: number;
  image: string;
  swatches: { name: string; hex: string; note: string }[];
}

export interface LovePillar {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  highlight: string;
  image: string;
}

export interface PresenceCard {
  id: string;
  label: string;
  description: string;
  pillTitle: string;
  pillMeta: string;
  image: string;
  accent?: "crimson" | "gold" | "neutral";
}

export const SHOP_META = {
  brand: "Men's Club Fashions",
  shortBrand: "MEN'S CLUB",
  tamilName: "மென்ஸ் கிளப்",
  instagram: "@mensclub29",
  instagramUrl: "https://www.instagram.com/mensclub29/",
  founder: "@thamizhan_dheena_kittu",
  phoneDisplay: "96000 97430",
  phoneHref: "tel:+919600097430",
  rating: "4.9 ★",
  postsCount: "94+",
  followersCount: "735+",
  city: "Karaikudi, Tamil Nadu – 630106",
  hours: "Open Daily · 9:00 AM – 9:30 PM",
  demoNotice:
    "Interactive Concept Showcase Demo — crafted for Men's Club Fashions (Karaikudi) using shop details. Not a live e-commerce checkout.",
};

export const BRANCHES: BranchInfo[] = [
  {
    id: "sriram-nagar",
    label: "Branch 01 · Flagship",
    badge: "SRIRAM NAGAR",
    address: "121 & 122, Sethu Complex, Sriram Nagar, Karaikudi – 630106",
    landmark: "Thiruchi Main Road · Near Route 185 & 29",
    hours: "9:00 AM – 9:30 PM",
    status: "Flagship Storefront",
  },
  {
    id: "kalanivasal",
    label: "Branch 02 · New Expansion",
    badge: "KALANIVASAL",
    address:
      "Door No: 150/2, RCC Complex, First Floor, Kottaiyur Main Road, Kalanivasal, Karaikudi",
    landmark: "Kottaiyur Main Road · First Floor Showroom",
    hours: "9:00 AM – 9:30 PM",
    status: "Grand Opening Edition",
  },
];

export const DAY_CHAPTERS: DayChapter[] = [
  {
    id: "morning",
    time: "8:30 AM",
    quote: "“Breathable ivory linen for Karaikudi’s bright morning sun.”",
    subtitle: "Morning espresso at Sriram Nagar · Relaxed Linen Overshirt",
    garmentTag: "SETHU LINEN · IVORY",
    image: "/images/hero-portrait.jpg",
    thumbLabel: "8:30 AM",
  },
  {
    id: "midday",
    time: "11:15 AM",
    quote: "“Fresh morning racks, steamed and sorted by tone.”",
    subtitle: "Daily stock drop at 121 & 122, Sethu Complex",
    garmentTag: "PASTEL & EARTH POLOS",
    image: "/images/shirts-rack.jpg",
    thumbLabel: "11:15 AM",
  },
  {
    id: "afternoon",
    time: "2:00 PM",
    quote: "“Olive botanical cotton paired with crisp cream chinos.”",
    subtitle: "Afternoon walk through Chettinad colonnades",
    garmentTag: "CHETTINAD CHINO EDIT",
    image: "/images/olive-shirt-chinos.jpg",
    thumbLabel: "2:00 PM",
  },
  {
    id: "golden",
    time: "5:30 PM",
    quote: "“Tailored slate navy built for golden-hour streets.”",
    subtitle: "Across Kottaiyur Main Road to our Kalanivasal showroom",
    garmentTag: "KALANIVASAL FIT",
    image: "/images/karaikudi-lifestyle.jpg",
    thumbLabel: "5:30 PM",
  },
  {
    id: "evening",
    time: "7:45 PM",
    quote: "“Festive crimson mandarin collars under warm string lights.”",
    subtitle: "Pongal & Diwali occasion wear · Sethu Complex",
    garmentTag: "FESTIVE MANDARIN",
    image: "/images/festive-portrait.jpg",
    thumbLabel: "7:45 PM",
  },
  {
    id: "night",
    time: "9:10 PM",
    quote: "“Heavyweight obsidian & crimson tees for late-night rides.”",
    subtitle: "240 GSM combed cotton · Everyday Karaikudi staples",
    garmentTag: "MC GRAPHIC TEES",
    image: "/images/graphic-tees.jpg",
    thumbLabel: "9:10 PM",
  },
];

export const CONFIGURATOR_ITEMS: ConfigOption[] = [
  {
    id: "shirts",
    name: "Sethu Tailored Shirt",
    category: "Shirts",
    subtitle: "Airy cotton-linen weaves & pastel collars curated for Tamil Nadu weather.",
    fabricSpec: "165 GSM Breathable Cotton Linen",
    fitLabel: "MODERN TAILORED",
    price: 1199,
    image: "/images/shirts-rack.jpg",
    swatches: [
      { name: "Sage Mist", hex: "#7B8B77", note: "Signature pastel rack tone" },
      { name: "Ivory Cream", hex: "#EDE8DC", note: "Sun-reflective linen" },
      { name: "Slate Blue", hex: "#5D7082", note: "Smart-casual staple" },
      { name: "Crimson Velvet", hex: "#9E2330", note: "Festive mandarin edit" },
    ],
  },
  {
    id: "denim",
    name: "MC Signature Denim",
    category: "Denim & Chinos",
    subtitle: "Raw indigo, ice-blue washes & cream chinos hung on branded oak.",
    fabricSpec: "12 oz Comfort-Stretch Twill",
    fitLabel: "TAPERED STRAIGHT",
    price: 1499,
    image: "/images/denim-flatlay.jpg",
    swatches: [
      { name: "Raw Indigo", hex: "#233044", note: "Deep selvedge weave" },
      { name: "Ice Wash", hex: "#8FAAC2", note: "Daytime washed denim" },
      { name: "Ecru Chino", hex: "#EAE3D2", note: "Tailored cotton chino" },
      { name: "Obsidian", hex: "#171717", note: "Clean matte black" },
    ],
  },
  {
    id: "tees",
    name: "Karaikudi Heavy Tee",
    category: "Graphic Tees",
    subtitle: "Dense 240 GSM combed cotton tees with crisp collar retention.",
    fabricSpec: "240 GSM Bio-Washed Jersey",
    fitLabel: "RELAXED BOXY",
    price: 799,
    image: "/images/graphic-tees.jpg",
    swatches: [
      { name: "MC Crimson", hex: "#B92432", note: "Inspired by the ₹500 Drop" },
      { name: "Obsidian Black", hex: "#141414", note: "Everyday monochrome" },
      { name: "Olive Earth", hex: "#5E6B52", note: "Washed tonal finish" },
      { name: "Warm Stone", hex: "#DDD6C8", note: "Neutral layering base" },
    ],
  },
];

export const SIGNATURE_PRODUCTS: ProductItem[] = [
  {
    id: "sethu-linen-series",
    name: "THE SETHU LINEN",
    category: "SHIRTS",
    fitBadge: "TAILORED FIT",
    price: 1299,
    colorsCount: 4,
    swatches: ["#7B8B77", "#5D7082", "#EDE8DC", "#1E1E1E"],
    fabric: "100% Cotton-Linen Blend",
    branchAvailability: "Sriram Nagar & Kalanivasal",
    image: "/images/shirts-rack.jpg",
    description:
      "Pressed pastel and neutral collared shirts on warm oak hangers, built for crisp drape from morning commute to evening dinner.",
  },
  {
    id: "kalanivasal-denim",
    name: "KALANIVASAL DENIM",
    category: "PANTS",
    fitBadge: "SLIM TAPER",
    price: 1499,
    colorsCount: 3,
    swatches: ["#233044", "#8FAAC2", "#EAE3D2"],
    fabric: "12oz Comfort Stretch Denim",
    branchAvailability: "Sriram Nagar & Kalanivasal",
    image: "/images/denim-flatlay.jpg",
    description:
      "Clean enzyme-washed indigo, ice blue, and structured cream chinos with reinforced tonal bar-tack stitching.",
  },
  {
    id: "mc-crown-tee",
    name: "MC CROWN TEE",
    category: "T-SHIRTS",
    fitBadge: "RELAXED",
    price: 799,
    colorsCount: 3,
    swatches: ["#B92432", "#141414", "#DDD6C8"],
    fabric: "240 GSM Combed Jersey",
    branchAvailability: "Sriram Nagar Flagship",
    image: "/images/graphic-tees.jpg",
    description:
      "Heavyweight bio-washed jersey with thick ribbed crew neck and bold crimson or stealth obsidian finishing.",
  },
  {
    id: "olive-botanical-set",
    name: "OLIVE BOTANICAL",
    category: "SHIRTS",
    fitBadge: "RESORT COLLAR",
    price: 1199,
    colorsCount: 2,
    swatches: ["#5C6A4F", "#EAE3D2"],
    fabric: "Breathable Slub Cotton",
    branchAvailability: "Sriram Nagar & Kalanivasal",
    image: "/images/olive-shirt-chinos.jpg",
    description:
      "Earthy olive cotton paired effortlessly with sand-toned chinos—straight from our @mensclub29 studio flat-lays.",
  },
  {
    id: "pongal-mandarin",
    name: "FESTIVE MANDARIN",
    category: "SHIRTS",
    fitBadge: "REGULAR FIT",
    price: 1399,
    colorsCount: 3,
    swatches: ["#7C1E28", "#1A1A1A", "#EFE9DC"],
    fabric: "Textured Dobby Cotton",
    branchAvailability: "Both Karaikudi Branches",
    image: "/images/festive-portrait.jpg",
    description:
      "Rich crimson-burgundy band-collar tailoring designed for Pongal, Diwali, and Chettinad family celebrations.",
  },
  {
    id: "selvedge-craft-pant",
    name: "HERITAGE TWILL",
    category: "PANTS",
    fitBadge: "STRAIGHT FIT",
    price: 1349,
    colorsCount: 3,
    swatches: ["#1C2433", "#141414", "#C8BFA8"],
    fabric: "Mercerized Cotton Twill",
    branchAvailability: "Kalanivasal Showroom",
    image: "/images/macro-fabric.jpg",
    description:
      "Precision single-needle seam work, horn-finish hardware, and subtle stretch for effortless all-day movement.",
  },
];

export const LOVE_PILLARS: LovePillar[] = [
  {
    id: "curated-stocks",
    title: "Curated Weekly Stocks",
    eyebrow: "FRESH ARRIVALS",
    description:
      "Every week brings tightly edited color stories across pastel linens, washed denims, and heavyweight tees—no cluttered racks, only wearable pieces.",
    highlight: "94+ Instagram stock stories & counting",
    image: "/images/shirts-rack.jpg",
  },
  {
    id: "two-branches",
    title: "Two Karaikudi Flagships",
    eyebrow: "ACCESSIBLE EVERYWHERE",
    description:
      "Shop our established flagship at Sethu Complex in Sriram Nagar or explore our expanded First Floor showroom at RCC Complex in Kalanivasal.",
    highlight: "Sriram Nagar & Kalanivasal · Open 9 AM – 9:30 PM",
    image: "/images/storefront-kkd.jpg",
  },
  {
    id: "festive-rewards",
    title: "Festive Drops & Coin Offers",
    eyebrow: "COMMUNITY CELEBRATIONS",
    description:
      "From Pongal & Diwali lookbooks to grand-opening Silver Coin giveaways on ₹1,000+ festive drops and ₹500 style coupons, every season feels special.",
    highlight: "Signature @mensclub29 festive traditions",
    image: "/images/festive-portrait.jpg",
  },
  {
    id: "honest-tailoring",
    title: "Honest Everyday Craft",
    eyebrow: "4.9★ LOCAL REPUTATION",
    description:
      "Single-needle collar stitching, breathable GSM cottons suited to Karaikudi heat, and dependable fits rated 4.9 stars by local patrons.",
    highlight: "Call or WhatsApp +91 96000 97430",
    image: "/images/macro-fabric.jpg",
  },
];

export const PRESENCE_CARDS: PresenceCard[] = [
  {
    id: "silver-coin",
    label: "FREE SILVER COIN DROP",
    description:
      "Every festive ₹1,000+ purchase during our Kalanivasal branch launch celebration comes with a commemorative silver coin.",
    pillTitle: "Grand Opening · Kalanivasal",
    pillMeta: "Free Silver Coin on ₹1,000+",
    image: "/images/denim-flatlay.jpg",
    accent: "gold",
  },
  {
    id: "coupon-500",
    label: "₹500 STYLE COUPON",
    description:
      "Seasonal reel drops on @mensclub29 unlock instant ₹500 in-store vouchers across graphic tees and casual shirts.",
    pillTitle: "@mensclub29 Reel Drop",
    pillMeta: "₹500 Coupon Special",
    image: "/images/graphic-tees.jpg",
    accent: "crimson",
  },
  {
    id: "pongal-edit",
    label: "PONGAL & DIWALI EDITS",
    description:
      "Rich mandarin collars, crisp ivory trousers, and warm earth tones curated for Karaikudi’s biggest festive mornings.",
    pillTitle: "Festive Archive · 2025–26",
    pillMeta: "Pongal & Diwali Capsule",
    image: "/images/festive-portrait.jpg",
    accent: "neutral",
  },
  {
    id: "chettinad-fit",
    label: "BUILT FOR KARAIKUDI SUN",
    description:
      "Airy slub cottons and washed linens selected to stay crisp and breathable from morning errands to evening rides.",
    pillTitle: "Breathable GSM Edit",
    pillMeta: "165 GSM Cotton Linen",
    image: "/images/karaikudi-lifestyle.jpg",
    accent: "neutral",
  },
  {
    id: "storefront-pride",
    label: "SRIRAM NAGAR FLAGSHIP",
    description:
      "Step beneath the crowned MC sign at Sethu Complex for personalized sizing help and fresh-off-the-rack denim.",
    pillTitle: "121 & 122, Sethu Complex",
    pillMeta: "மென்ஸ் கிளப் · Open 9 AM",
    image: "/images/storefront-kkd.jpg",
    accent: "crimson",
  },
];

export const CRAFT_SPECS = [
  {
    title: "Combed Linen & Cotton",
    description:
      "Selected 165–240 GSM natural cottons and linen-blend weaves engineered for airflow, soft hand-feel, and crisp collar structure.",
    image: "/images/shirts-rack.jpg",
  },
  {
    title: "12oz Comfort Denim",
    description:
      "Enzyme-washed raw indigo, ice-blue, and cream chinos featuring durable bar-tack seams and signature oak-hanger presentation.",
    image: "/images/denim-flatlay.jpg",
  },
  {
    title: "Horn & Stitch Detail",
    description:
      "Matte tortoiseshell and dark horn-style buttons secured with dense single-needle stitching that holds up wash after wash.",
    image: "/images/macro-fabric.jpg",
  },
  {
    title: "Two Flagship Showrooms",
    description:
      "Visit Sethu Complex (Sriram Nagar) or RCC Complex First Floor (Kalanivasal) — rated 4.9★ across Karaikudi.",
    image: "/images/storefront-kkd.jpg",
  },
];

export const VISIT_GUIDE_STEPS = [
  {
    step: "01",
    title: "Explore the Digital Lookbook",
    detail:
      "Use the live Fit Configurator and Signature Edits above to preview Men's Club shirt tones, denim washes, and heavyweight tee silhouettes.",
  },
  {
    step: "02",
    title: "Save Your Demo Picks",
    detail:
      "Add pieces to your Saved Lookbook drawer to organize an outfit list before stepping into either Karaikudi branch.",
  },
  {
    step: "03",
    title: "Choose Your Karaikudi Branch",
    detail:
      "Visit our flagship at 121 & 122, Sethu Complex, Sriram Nagar — or our 2nd branch at Door No: 150/2, RCC Complex First Floor, Kottaiyur Main Road, Kalanivasal.",
  },
  {
    step: "04",
    title: "Verify Live Stock via WhatsApp / Call",
    detail:
      "Call +91 96000 97430 or DM @mensclub29 on Instagram to check today's fresh rack sizes and festive silver-coin or coupon promos.",
  },
  {
    step: "05",
    title: "About This Concept Demo",
    detail:
      "This Next.js experience is an interactive visual concept demo built with authentic shop details—no real payments or online orders are processed here.",
  },
];
