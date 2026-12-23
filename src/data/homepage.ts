export interface ProjectItem {
  id: string;
  tag: string;
  developer: string;
  name: string;
  location: string;
  priceLabel: string;
  config: string;
  possession: string;
  ixScore: string;
  categories: string[];
  image: string;
  featured?: boolean;
}

export interface CityItem {
  id: string;
  name: string;
  avgPrice: string;
  ctaLabel: string;
  image: string;
}

export interface InsightItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  source: string;
  image: string;
}

export interface AwardItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  source: string;
  image: string;
}

export interface PillarItem {
  id: string;
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
}

export interface OfficeLocation {
  id: string;
  tag: string;
  city: string;
  address: string;
  hours: string;
  phone: string;
  email: string;
  image: string;
}

export interface StatItem {
  id: string;
  value: string;
  title: string;
  subtitle: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location: string;
  image: string;
  thumbnailImage?: string;
}

export interface EventItem {
  id: string;
  title: string;
  city: string;
  attendees: string;
  image: string;
  wide?: boolean;
}

export interface ProcessStep {
  number: string;
  heading: string;
  subheading: string;
  description: string;
  image: string;
}

export interface ValueItem {
  id: string;
  heading: string;
  description: string;
  icon: "shield" | "clipboard" | "handshake" | "trophy";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PARTNER_DEVELOPERS: {
  name: string;
  logo?: { src: string; width: number; height: number };
  labelWithLogo?: boolean;
}[] = [
  {
    name: "Palm Olympia",
    logo: { src: "/images/partner-palm-olympia.png", width: 876, height: 450 },
    labelWithLogo: true,
  },
  { name: "M3M", logo: { src: "/images/partner-m3m.png", width: 67, height: 33 } },
  { name: "LODHA", logo: { src: "/images/partner-lodha.png", width: 92, height: 15 } },
  { name: "DLF", logo: { src: "/images/partner-dlf.png", width: 84, height: 30 } },
  {
    name: "SOBHA REALTY",
    logo: { src: "/images/partner-sobha.png", width: 91, height: 33 },
  },
  { name: "OMAXE", logo: { src: "/images/partner-omaxe.png", width: 106, height: 31 } },
  { name: "EMAAR INDIA", logo: { src: "/images/partner-emaar.png", width: 64, height: 25 } },
];

export const PROJECT_FILTERS = [
  "Newest",
  "Highest ROI",
  "Luxury",
  "Ready To Move",
  "Under construction",
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "samsara-vilasa",
    tag: "Luxury",
    developer: "adani",
    name: "Samsara Vilasa 2.0",
    location: "Sector 63, Gurgaon",
    priceLabel: "₹ 4.97 Cr*",
    config: "3,4 BHK",
    possession: "Possession: Dec 2027",
    ixScore: "Increment Score : 9.4/10",
    categories: ["Luxury", "Highest ROI", "Under construction"],
    image: "/images/project-samsara-vilasa.png",
    featured: true,
  },
  {
    id: "ace-the-nest",
    tag: "New Launch",
    developer: "ACE",
    name: "Ace The Nest Noida",
    location: "Sector 22A, Greater Noida",
    priceLabel: "₹ 55 Lakhs*",
    config: "1 BHK residences",
    possession: "Possession: Dec 2026",
    ixScore: "Increment Score : 9.2/10",
    categories: ["Highest ROI", "Under construction"],
    image: "/images/project-ace-nest.png",
  },
  {
    id: "m3m-capital",
    tag: "Premium",
    developer: "M3M",
    name: "M3M Capital Gurgaon",
    location: "Sector 113, Gurugram",
    priceLabel: "₹ 2.93 Cr*",
    config: "2,4 BHK residences",
    possession: "Possession: Dec 2026",
    ixScore: "Increment Score : 9.0/10",
    categories: ["Luxury", "Ready To Move"],
    image: "/images/project-m3m-capital.png",
  },
  {
    id: "emaar-urban-oasis",
    tag: "High ROI",
    developer: "EMAAR",
    name: "Emaar Urban Oasis",
    location: "Sector 71, Gurgaon",
    priceLabel: "₹ 4 Cr*",
    config: "3,4 BHK residences",
    possession: "Possession: Dec 2027",
    ixScore: "Increment Score : 9.4/10",
    categories: ["Highest ROI", "Ready To Move", "Luxury"],
    image: "/images/project-emaar-urban-oasis.png",
  },
];

export const CITIES: CityItem[] = [
  {
    id: "gurgaon",
    name: "Gurgaon",
    avgPrice: "₹ 16,500/ sq. ft.",
    ctaLabel: "Explore Gurgaon",
    image: "/images/city-gurgaon.png",
  },
  {
    id: "noida",
    name: "Noida",
    avgPrice: "₹ 6,250/ sq. ft.",
    ctaLabel: "Explore Noida",
    image: "/images/city-noida.png",
  },
  {
    id: "pune",
    name: "Pune",
    avgPrice: "₹ 8,200/ sq. ft.",
    ctaLabel: "Explore Pune",
    image: "/images/city-pune.png",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    avgPrice: "₹ 27,000/ sq. ft.",
    ctaLabel: "Explore Mumbai",
    image: "/images/city-mumbai.png",
  },
  {
    id: "bangalore",
    name: "Bangalore",
    avgPrice: "₹ 11,000/ sq. ft.",
    ctaLabel: "Explore Bangalore",
    image: "/images/city-bangalore.png",
  },
];

export const MARKET_INSIGHTS: InsightItem[] = [
  {
    id: "insight-1",
    badge: "Market Insights",
    title: "Regional Plan 2041: A New Era for NCR",
    subtitle: "Featured by United News of India...",
    source: "UNI",
    image: "/images/market-insight-1.png",
  },
  {
    id: "insight-2",
    badge: "Market Insights",
    title: "What Really Determines Real Estate Returns Today",
    subtitle:
      "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.",
    source: "Outlook",
    image: "/images/market-insight-2.png",
  },
  {
    id: "insight-3",
    badge: "Market Insights",
    title:
      "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%",
    subtitle:
      "Analyzing how the Jewar Airport corridor has transformed Yamuna Expressway into one of NCR's fastest-growing investment...",
    source: "News18",
    image: "/images/market-insight-3.png",
  },
  {
    id: "insight-4",
    badge: "Market Insights",
    title: "North Chennai's New Momentum",
    subtitle:
      "Exploring the transformation of North Chennai from an industrial hub to an emerging residential destination.",
    source: "TIMESPROPERTY",
    image: "/images/market-insight-4.png",
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: "award-1",
    badge: "Award",
    title: "Excellent Iconic Real Estate Consultancy",
    subtitle: "Awarded at ET Now Business Conclave & Awards",
    source: "Economic Times",
    image: "/images/award-iconic-consultancy.png",
  },
  {
    id: "award-2",
    badge: "Award",
    title: "Excellence in Real Estate Consultancy (2025)",
    subtitle: "Awarded in ET Leadership Excellence Awards (North)",
    source: "Media Coverage",
    image: "/images/award-leadership-2025.png",
  },
  {
    id: "award-3",
    badge: "Award",
    title: "Emerging Proptech Brand of the Year",
    subtitle: "Awarded at ET Young Industry Leaders Awards 2025",
    source: "Economic Times",
    image: "/images/award-emerging-proptech.png",
  },
  {
    id: "award-4",
    badge: "Media Coverage",
    title: "Excellence in Real Estate Advisory Services (2024)",
    subtitle: "Awarded in Times Realty & Infrastructure Conclave",
    source: "Times Realty",
    image: "/images/award-times-realty.png",
  },
];

export const PILLARS: PillarItem[] = [
  {
    id: "verified",
    title: "Verified Network",
    description:
      "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
    iconBg: "bg-pink-100",
    iconColor: "text-[#e51a4b]",
  },
  {
    id: "strategic",
    title: "Strategic Advisory",
    description:
      "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
  {
    id: "research",
    title: "Research-Led Insights",
    description:
      "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance.",
    iconBg: "bg-sky-100",
    iconColor: "text-sky-600",
  },
  {
    id: "assistance",
    title: "End-to-End Assistance",
    description:
      "From property selection to post-sales support, we stay with you throughout your investment journey.",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
  },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "noida-hq",
    tag: "Head Office",
    city: "Noida HQ",
    address: "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/location-noida.png",
  },
  {
    id: "gurgaon",
    tag: "Experience Centre",
    city: "Gurgaon",
    address: "612-615, 6th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/location-gurgaon.png",
  },
  {
    id: "dubai",
    tag: "Experience Centre",
    city: "Dubai",
    address: "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/location-dubai.png",
  },
  {
    id: "mumbai",
    tag: "Experience Centre",
    city: "Mumbai (Thane West)",
    address: "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/location-mumbai.png",
  },
  {
    id: "pune",
    tag: "Head Office",
    city: "Pune",
    address: "Floor 9, Office 910 & 911, Nyati Emporious, Baner, Pune, Maharashtra 411045",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/location-pune.png",
  },
  {
    id: "bangalore",
    tag: "Head Office",
    city: "Bangalore",
    address: "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/location-bangalore.png",
  },
  {
    id: "hyderabad",
    tag: "Head Office",
    city: "Hyderabad",
    address: "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/location-hyderabad.png",
  },
  {
    id: "kolkata",
    tag: "Head Office",
    city: "Kolkata",
    address: "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156",
    hours: "Mon - Fri: 9:30 AM - 6:30 PM",
    phone: "+91 98800 83870",
    email: "info@investoxpert.com",
    image: "/images/location-kolkata.png",
  },
];

export const STATS: StatItem[] = [
  {
    id: "centres",
    value: "8",
    title: "Experience Centres",
    subtitle: "Across India's key markets",
  },
  {
    id: "advisors",
    value: "200+",
    title: "Investment Advisors",
    subtitle: "Certified real estate experts",
  },
  {
    id: "meetings",
    value: "5,000+",
    title: "Client Meetings",
    subtitle: "Successful consultations",
  },
  {
    id: "pan-india",
    value: "Pan India Presence",
    title: "",
    subtitle: "Strong footprint. Local expertise. National reach.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      '"Buying a home seemed difficult at first, but the InvestoXpert team made everything easy to understand. They guided us at every step and helped us make the right decision without any pressure."',
    author: "Rahul & Nisha Malhotra,",
    location: "Homebuyers, Noida",
    image: "/images/testimonial-family.png",
    thumbnailImage: "/images/testimonial-family-thumb.png",
  },
  {
    id: "t2",
    quote:
      '"Their Mumbai advisory team helped us evaluate Thane West corridors with complete clarity on RERA timelines and rental yield."',
    author: "Vikram Mehta",
    location: "InvestoXpert in Mumbai",
    image: "/images/skyline-balcony-couple.png",
    thumbnailImage: "/images/testimonial-family-thumb.png",
  },
  {
    id: "t3",
    quote:
      '"Transparent pricing and end-to-end loan assistance made our Gurugram home purchase completely stress-free."',
    author: "Rahul Sharma",
    location: "InvestoXpert in Gurugram",
    image: "/images/family-living-room.jpg",
    thumbnailImage: "/images/testimonial-rahul-thumb.png",
  },
  {
    id: "t4",
    quote:
      '"We compared multiple Baner developments and locked in the right unit with zero hidden charges."',
    author: "Rajeev Mehta",
    location: "InvestoXpert in Pune",
    image: "/images/couple-skyline-sunset.jpg",
    thumbnailImage: "/images/testimonial-rajeev-thumb.png",
  },
];

export const EVENTS: EventItem[] = [
  {
    id: "e1",
    title: "MAPPIC 2025",
    city: "Delhi",
    attendees: "150+ Attendees",
    image: "/images/event-mappic-2025.png",
    wide: true,
  },
  {
    id: "e2",
    title: "INVESTOXPERT PROPERTY EXPO",
    city: "Noida",
    attendees: "350+ Attendees",
    image: "/images/event-property-expo.png",
  },
  {
    id: "e3",
    title: "MAHA PROPERTY DAY 2024",
    city: "Noida",
    attendees: "500+ Attendees",
    image: "/images/event-maha-property-day-2024.png",
  },
  {
    id: "e4",
    title: "MAHA PROPERTY DAY",
    city: "Noida",
    attendees: "500+ Attendees",
    image: "/images/event-maha-property-day.png",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    heading: "Select Property",
    subheading: "Find Your Perfect Match",
    description:
      "Browse verified properties and choose the one that fits your needs and budget.",
    image: "/images/process-step-01.png",
  },
  {
    number: "02",
    heading: "Meet Our Expert",
    subheading: "Guidance Every Step Of The Way",
    description:
      "Get expert advice to help you make the right decision with confidence.",
    image: "/images/process-step-02.png",
  },
  {
    number: "03",
    heading: "Visit Property",
    subheading: "See It For Yourself",
    description:
      "Schedule a visit and experience the property firsthand before making your choice.",
    image: "/images/process-step-03.png",
  },
  {
    number: "04",
    heading: "Loan Assistance",
    subheading: "Easy Financing Options",
    description:
      "We help you find the right home loan with guidance throughout the process.",
    image: "/images/process-step-04.png",
  },
  {
    number: "05",
    heading: "Book Your Home",
    subheading: "Make It Yours",
    description:
      "Complete the paperwork with our support and book your new home.",
    image: "/images/process-step-05.png",
  },
  {
    number: "06",
    heading: "Customer Support",
    subheading: "We're Here for You",
    description:
      "Even after your purchase, we're here to help with any questions or assistance you need.",
    image: "/images/process-step-06.png",
  },
];

export const VALUES: ValueItem[] = [
  {
    id: "v1",
    heading: "INTEGRITY",
    icon: "shield",
    description:
      "We believe every relationship begins with trust. That's why transparency guides every recommendation we make.",
  },
  {
    id: "v2",
    heading: "ACCOUNTABILITY",
    icon: "clipboard",
    description:
      "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset.",
  },
  {
    id: "v3",
    heading: "CLIENT CONTEXT",
    icon: "handshake",
    description:
      "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
  },
  {
    id: "v4",
    heading: "EXCELLENCE",
    icon: "trophy",
    description:
      "We continuously raise our standards and strive for exceptional execution in everything we do.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "How does InvestXpert help me choose the right property?",
    answer:
      "We combine RERA due diligence, developer track-record checks, and micro-market appreciation data with 1-on-1 advisory to match you with verified properties that fit your budget and goals.",
  },
  {
    id: "faq-2",
    question: "Do you charge any fees for consultation?",
    answer:
      "No. Our advisory, curated shortlisting, and guided site visits are completely free for homebuyers—you receive direct developer pricing with zero hidden charges.",
  },
  {
    id: "faq-3",
    question: "Can I get expert guidance for NRI investments?",
    answer:
      "Yes. We have a dedicated NRI desk that assists with FEMA-compliant investments, virtual property walkthroughs, Power of Attorney documentation, and NRE/NRO banking coordination.",
  },
  {
    id: "faq-4",
    question: "How do I schedule a site visit or consultation?",
    answer:
      "Click 'Contact Us' or 'Book Appointment' on any office card or hero banner, share your preferred city and time, and a senior advisor will confirm your visit within 30 minutes.",
  },
  {
    id: "faq-5",
    question: "What documents are required to book a property?",
    answer:
      "Typically you need a PAN card, Aadhaar card (or passport/OCI for NRIs), passport-size photographs, and the booking amount cheque/transfer. Our team guides you through every form.",
  },
];
