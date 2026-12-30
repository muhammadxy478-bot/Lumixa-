export const BRAND = {
  name: "LUMIXATECH",
  domain: "lumixatech.com",
  websiteUrl: "https://lumixatech.com",
  phoneLocal: "03292208744",
  phoneInternational: "+92 329 2208744",
  phoneHref: "tel:+923292208744",
  whatsappNumber: "923292208744",
  whatsappBase: "https://wa.me/923292208744",
  heroWhatsAppUrl:
    "https://wa.me/923292208744?text=Hi%20LUMIXATECH%2C%20I%20want%20to%20discuss%20a%20project.",
  email: "muhammadxy478@gmail.com",
  emailHref: "mailto:muhammadxy478@gmail.com",
  responsePromise: "Average reply time: Under 15 minutes on WhatsApp",
  copyright: "© 2026 LUMIXATECH. All rights reserved.",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `${BRAND.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;

export type ServiceId =
  | "web"
  | "mobile"
  | "ai"
  | "software"
  | "marketing"
  | "branding";

export interface ServiceItem {
  id: ServiceId;
  shortLabel: string;
  title: string;
  benefit: string;
  deliverables: string[];
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "web",
    shortLabel: "Website",
    title: "Website Development",
    benefit:
      "Clean, mobile-friendly websites that represent your business well and make it easy for customers to contact or buy from you.",
    deliverables: [
      "Company & Service Websites",
      "Online Stores with Smooth Checkout",
      "Fast Loading on Phones & Desktops",
      "Easy Content Updates & Google Setup",
    ],
    whatsappMessage:
      "Hi LUMIXATECH, I need a website for my business. Can we discuss the details?",
  },
  {
    id: "mobile",
    shortLabel: "Mobile App",
    title: "Mobile App Development",
    benefit:
      "Smooth iPhone and Android apps designed for everyday use—whether for shopping, bookings, delivery, or customer loyalty.",
    deliverables: [
      "iPhone (iOS) & Android Apps",
      "Booking, Store & Delivery Apps",
      "Instant Alerts & Smooth Navigation",
      "Publishing on App Store & Play Store",
    ],
    whatsappMessage:
      "Hi LUMIXATECH, I want to build a mobile app for my business. Let's talk about my idea.",
  },
  {
    id: "ai",
    shortLabel: "AI & Chatbots",
    title: "AI & Smart Automation",
    benefit:
      "Helpful AI assistants and automation tools that answer customer questions day and night and save your team hours of manual work.",
    deliverables: [
      "24/7 Website & WhatsApp Chatbots",
      "Automatic Lead Replies & Follow-Ups",
      "Smart Customer Support Assistants",
      "Simple Sales & Activity Dashboards",
    ],
    whatsappMessage:
      "Hi LUMIXATECH, I'm interested in AI Chatbots or Smart Automation for my business. Can we discuss?",
  },
  {
    id: "software",
    shortLabel: "Business Software",
    title: "Custom Business Software",
    benefit:
      "Practical software built specifically around your daily workflow—so you can track orders, stock, and staff without messy spreadsheets.",
    deliverables: [
      "Customer & Sales Management (CRM)",
      "Stock, Billing & Inventory Portals",
      "Staff, Order & Booking Systems",
      "Custom Web Tools Built for Your Team",
    ],
    whatsappMessage:
      "Hi LUMIXATECH, I need custom software to manage my business better. Let's discuss what I need.",
  },
  {
    id: "marketing",
    shortLabel: "Marketing & SEO",
    title: "Digital Marketing & SEO",
    benefit:
      "Bring the right people to your business through Google search and targeted social media campaigns that focus on real inquiries.",
    deliverables: [
      "Google Search Ranking (SEO)",
      "Facebook, Instagram & Google Ads",
      "More Calls, Messages & Store Visits",
      "Honest Monthly Progress Updates",
    ],
    whatsappMessage:
      "Hi LUMIXATECH, I want more leads and customers through Digital Marketing & SEO. Can you help?",
  },
  {
    id: "branding",
    shortLabel: "Branding & Design",
    title: "Branding & UI/UX Design",
    benefit:
      "A clear, polished visual identity and thoughtful website or app design that helps people recognize and trust your brand.",
    deliverables: [
      "Logo & Complete Brand Look",
      "Clean Website & App Layouts",
      "Design Previews Before We Build",
      "Fresh Redesign for Outdated Websites",
    ],
    whatsappMessage:
      "Hi LUMIXATECH, I'm looking for Branding or Website/App Design. Let's connect.",
  },
];

export const ESTIMATOR_TIMELINES = [
  {
    id: "urgent",
    label: "Urgent",
    sublabel: "2 – 4 Weeks",
    note: "Fast-track delivery for quick launches",
  },
  {
    id: "standard",
    label: "1–2 Months",
    sublabel: "Standard Pace",
    note: "Comfortable timeline for full projects",
  },
  {
    id: "flexible",
    label: "Flexible",
    sublabel: "Just Planning",
    note: "No rush—let's plan it step by step",
  },
] as const;

export type PortfolioCategory = "All" | "Web" | "Mobile" | "AI & Data" | "Software";

export interface PortfolioProject {
  id: string;
  title: string;
  clientIndustry: string;
  category: Exclude<PortfolioCategory, "All">;
  mockupType: "web-commerce" | "mobile-fintech" | "ai-copilot" | "software-erp" | "web-saas" | "ai-analytics";
  problemSolved: string;
  impactMetric: string;
  techStack: string[];
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Web",
  "Mobile",
  "AI & Data",
  "Software",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "retail-storefront",
    title: "Modern Clothing & Retail Store",
    clientIndustry: "Retail & E-Commerce",
    category: "Web",
    mockupType: "web-commerce",
    problemSolved:
      "Built a clean, fast online store where customers browse collections easily on their phones, place orders in a few taps, and get automatic confirmations.",
    impactMetric: "Smooth Mobile Shopping & Faster Orders",
    techStack: ["Online Store", "Easy Checkout", "Mobile Friendly", "Order Alerts"],
  },
  {
    id: "clinic-assistant",
    title: "24/7 Clinic Appointment Assistant",
    clientIndustry: "Healthcare & Clinics",
    category: "AI & Data",
    mockupType: "ai-copilot",
    problemSolved:
      "Created a friendly AI chat helper on the website and WhatsApp that answers common patient questions, books time slots, and sends appointment reminders.",
    impactMetric: "Instant Replies Even After Closing Hours",
    techStack: ["24/7 AI Chat", "Auto Booking", "WhatsApp Ready", "Reminders"],
  },
  {
    id: "delivery-tracking-app",
    title: "Customer & Rider Delivery App",
    clientIndustry: "Delivery & Logistics",
    category: "Mobile",
    mockupType: "mobile-fintech",
    problemSolved:
      "Designed a pair of simple apps for customers and riders with live map tracking, quick status updates, and proof of delivery upon arrival.",
    impactMetric: "Live Tracking & Fewer Support Calls",
    techStack: ["iPhone & Android", "Live Map", "Order Alerts", "Easy Tracking"],
  },
  {
    id: "branch-inventory-portal",
    title: "Multi-Branch Stock & Billing Portal",
    clientIndustry: "Wholesale & Distribution",
    category: "Software",
    mockupType: "software-erp",
    problemSolved:
      "Replaced scattered Excel sheets with one clear portal where managers check stock levels across branches, record sales, and view daily summaries.",
    impactMetric: "Clear Stock Control Across Branches",
    techStack: ["Stock Control", "Billing", "Branch Reports", "Staff Roles"],
  },
  {
    id: "business-sales-dashboard",
    title: "Monthly Sales & Expense Dashboard",
    clientIndustry: "Finance & Services",
    category: "AI & Data",
    mockupType: "ai-analytics",
    problemSolved:
      "Turned weekly manual bookkeeping into an easy-to-read visual dashboard showing monthly revenue, expenses, and top-performing services at a glance.",
    impactMetric: "Clear Numbers in One Place",
    techStack: ["Sales Overview", "Visual Charts", "Auto Reports", "Easy Export"],
  },
  {
    id: "corporate-business-site",
    title: "Corporate Company Website & Lead Form",
    clientIndustry: "Professional Services",
    category: "Web",
    mockupType: "web-saas",
    problemSolved:
      "Redesigned an outdated company profile into a sharp, trustworthy website with clear service pages, WhatsApp chat, and Google-friendly structure.",
    impactMetric: "Stronger First Impression & More Inquiries",
    techStack: ["Business Website", "WhatsApp Chat", "Google SEO", "Fast Loading"],
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Free Discovery Call",
    duration: "Day 1",
    description:
      "Share what you want to build over a quick call or WhatsApp chat. We listen carefully and send back a clear plan and honest quote.",
  },
  {
    number: "02",
    title: "Design Preview & Plan",
    duration: "Week 1",
    description:
      "Before building starts, we show you clean mockups of your website or app so you can review the look and request any tweaks early.",
  },
  {
    number: "03",
    title: "Build & Weekly Updates",
    duration: "Build Phase",
    description:
      "We build your project step by step and share live preview links on WhatsApp every week so you can see real progress as it happens.",
  },
  {
    number: "04",
    title: "Launch & Ongoing Support",
    duration: "Go-Live+",
    description:
      "We test everything across devices, publish it live, walk your team through how to use it, and stay available whenever you need help.",
  },
] as const;

export const WHY_US_BENEFITS = [
  {
    title: "Clear Pricing, No Surprises",
    description:
      "You see the full scope, timeline, and payment steps upfront before work starts—never unexpected extra charges halfway through.",
  },
  {
    title: "Direct Communication on WhatsApp",
    description:
      "No tickets or waiting days for an email reply. You speak directly with the people actually building your project.",
  },
  {
    title: "Easy to Use & Built to Grow",
    description:
      "Everything we create is clean, fast, and simple for both your customers and your staff—with complete ownership in your name.",
  },
  {
    title: "Respect for Your Timeline",
    description:
      "Weekly updates and clear milestones keep your project moving steadily so you launch when you planned.",
  },
  {
    title: "Support Even After Launch",
    description:
      "We don't disappear once your site goes live. Whenever you need updates, fixes, or new features, we're one message away.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Working with LUMIXATECH was genuinely smooth. They listened to what our store needed, kept us updated on WhatsApp every week, and delivered a clean website our customers actually find easy to order from.",
    author: "Tariq Mahmood",
    role: "Business Owner",
    company: "Lahore Wholesale Traders",
    projectTag: "Online Store",
  },
  {
    quote:
      "Most agencies talk in confusing technical terms, but this team explained everything clearly from day one. Our clinic's appointment assistant saves our reception hours every single day.",
    author: "Dr. Sarah Al-Mansoor",
    role: "Clinic Director",
    company: "Al-Noor Medical Care",
    projectTag: "AI Assistant",
  },
  {
    quote:
      "We needed a simple system to track stock across our shops without dealing with messy Excel files. They built exactly what our staff asked for and patiently walked everyone through how to use it.",
    author: "Kamran Siddiqui",
    role: "Operations Manager",
    company: "Prime Supply Co.",
    projectTag: "Business Software",
  },
] as const;

export const FAQS = [
  {
    question: "How long does it usually take to build a website or app?",
    answer:
      "Most company websites are ready in 2 to 3 weeks. Online stores, mobile apps, and custom business systems usually take 4 to 8 weeks depending on the features you want. We always share a clear schedule before you commit.",
  },
  {
    question: "How do pricing and payments work?",
    answer:
      "We give you a clear fixed quote based on your exact requirements—not vague hourly estimates. Payments are split into comfortable milestones so you only pay the next step after seeing real progress.",
  },
  {
    question: "Can I ask for changes if I want to adjust the design?",
    answer:
      "Yes, of course. We share visual previews before building and send weekly live links along the way, so adjusting colors, text, or layouts is simple and stress-free.",
  },
  {
    question: "What happens if I need help after my project goes live?",
    answer:
      "We include post-launch support to make sure everything runs smoothly, and you can reach out on WhatsApp anytime later if you want updates, new pages, or extra features.",
  },
  {
    question: "Will I fully own my website, domain, and files?",
    answer:
      "Yes, 100%. Everything—your domain, hosting accounts, designs, and website or app—stays completely in your ownership.",
  },
  {
    question: "How can we start discussing my project?",
    answer:
      "Send us a quick message on WhatsApp (+92 329 2208744) or use the 3-step Free Quote tool on this page. We usually reply within 15 minutes and give you honest advice with no obligation.",
  },
] as const;
