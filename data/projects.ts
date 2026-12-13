export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProjectCategory = "design" | "development";

export const projectCategories: Record<ProjectCategory, string> = {
  design: "UI/UX design",
  development: "Full-stack",
};

export type Project = {
  title: string;
  slug: string;
  shortDescription: string;
  summary?: string;
  projectType: string;
  role: string;
  tool: string;
  deliverable: string;
  tags: readonly string[];
  category: ProjectCategory;
  categoryLabel?: string;
  image?: ProjectImage;
  cover?: ProjectImage;
  fullPage?: Omit<ProjectImage, "alt">;
  sourceUrl?: string;
  demoPath?: `/projects/${string}/demo`;
  status?: string;
  featured?: boolean;
  highlights?: readonly { title: string; description: string }[];
};

export function projectPath(slug: string): `/projects/${string}` {
  return `/projects/${slug}`;
}

export const brewposDemoPath = "/projects/brewpos/demo";
export const brewposDemoUrl = "https://brewpos-eosin.vercel.app/demo";
export const brewposStandaloneUrl = "https://brewpos-eosin.vercel.app/";

export const brewposProject = {
  title: "BrewPOS",
  slug: "brewpos",
  shortDescription: "An offline coffee shop management system with point-of-sale, ingredient inventory, barista workflows, and business analytics.",
  projectType: "Personal Full-Stack Software Project",
  role: "Product Planning, UI/UX Design & Full-Stack Development",
  tool: "React, Vite, TypeScript, Tailwind CSS, IndexedDB, PWA, Vercel",
  deliverable: "Responsive, installable coffee shop POS application with offline functionality, recipe-based inventory, order management, and business reporting.",
  tags: ["Coffee Shop", "POS System", "Offline-first PWA"],
  category: "development",
  categoryLabel: "Full-Stack · Coffee Shop · POS System",
  demoPath: brewposDemoPath,
  image: {
    src: "/images/projects/brewpos-terminal.webp",
    alt: "BrewPOS desktop terminal showing the coffee menu, workspace navigation, and current order panel",
    width: 1440,
    height: 900,
  },
} satisfies Project;

export const projects: readonly Project[] = [
  {
    title: "Sundial Sustainable Solutions Inc.",
    slug: "sundial-sustainable-solutions",
    summary: "An editorial construction website with a custom content management system.",
    fullPage: { src: "/images/projects/full/sundial-sustainable-solutions.webp", width: 1200, height: 3624 },
    shortDescription: "Corporate website showcasing construction capabilities, projects, and company information through a polished editorial experience. Includes a custom CMS, project and media management, inquiries, role-based administration, and technical SEO.",
    projectType: "Construction company website",
    role: "UI/UX Design & Full-Stack Development",
    tool: "Figma, Next.js, Laravel, Filament",
    deliverable: "Responsive corporate website and custom CMS",
    tags: ["Corporate Website", "CMS Development", "Responsive Design"],
    category: "development",
    image: { src: "/images/projects/sundial-sustainable-solutions.webp", alt: "Sundial Sustainable Solutions homepage featuring its construction capabilities and editorial layout", width: 1600, height: 1000 },
    sourceUrl: "https://sundialssi.com/",
  },
  {
    title: "Liquidblue Water Sports Siquijor",
    slug: "liquidblue-watersports-siquijor",
    summary: "A multilingual watersports site with customer inquiries and booking management.",
    fullPage: { src: "/images/projects/full/liquidblue-watersports-siquijor.webp", width: 1200, height: 3768 },
    shortDescription: "Multilingual watersports website showcasing Siquijor’s ocean adventures, featuring immersive browsing, customer inquiries, and a custom CMS for content and booking management.",
    projectType: "Multilingual tourism website",
    role: "UI/UX Design & Full-Stack Development",
    tool: "Next.js, Laravel, Filament, TypeScript",
    deliverable: "Responsive multilingual website and custom CMS",
    tags: ["Tourism Website", "Multilingual Experience", "Custom CMS"],
    category: "development",
    image: { src: "/images/projects/liquidblue-watersports-siquijor.webp", alt: "Liquidblue homepage showing a speedboat off Siquijor and the site’s watersports introduction", width: 1600, height: 1000 },
    sourceUrl: "https://liquidblue-watersports-siquijor.vercel.app/",
  },
  brewposProject,
  {
    title: "Hotel Management System",
    slug: "hotel-management-system",
    shortDescription: "A locally developed hotel management system designed to streamline cash vouchers, purchase requests, maintenance tickets, and internal approval workflows.",
    projectType: "Hotel operations software",
    role: "UI/UX Design & Full-Stack Development",
    tool: "Laravel, PHP, SQLite, Blade, JavaScript",
    deliverable: "Hotel operations management prototype",
    tags: ["Full-Stack Development", "Management System", "Workflow Automation"],
    category: "development",
    categoryLabel: "Full-Stack Web Application",
    image: {
      src: "/images/projects/hotel-management-dashboard.webp",
      alt: "Anonymized Hotel Management System dashboard with Cash Voucher, Purchase Request, Maintenance Ticket, and Administration workspaces",
      width: 1920,
      height: 1200,
    },
    status: "Commissioned prototype — not presented to or deployed by the intended business.",
    highlights: [
      { title: "Requests and maintenance", description: "Cash Vouchers, Purchase Requests, and Maintenance Tickets share one operations application." },
      { title: "Access and approvals", description: "Role-based access and approval workflows organize who can take action on requests." },
      { title: "Financial records", description: "Petty cash tracking, digital signatures, printable financial documents, and audit trails support record-keeping." },
    ],
  },
  {
    title: "Velora Coffee & Provisions",
    slug: "velora-coffee-provisions",
    cover: { src: "/images/projects/covers/velora-coffee-provisions.webp", alt: "Velora Coffee and Provisions homepage with its coffee collection and shopping navigation", width: 1600, height: 1000 },
    fullPage: { src: "/images/projects/full/velora-coffee-provisions.webp", width: 1200, height: 5254 },
    shortDescription: "A responsive e-commerce homepage concept for a coffee and provisions brand, presented across desktop and mobile screens.",
    projectType: "E-commerce website design",
    category: "design",
    role: "UI/UX and web design",
    tool: "Figma",
    deliverable: "Responsive homepage design",
    tags: ["E-commerce", "Responsive design", "Food & beverage"],
    image: { src: "/images/projects/velora-coffee.webp", alt: "Velora Coffee and Provisions responsive e-commerce homepage shown on laptop and mobile devices", width: 1448, height: 1086 },
    sourceUrl: "https://www.figma.com/proto/DwtT7RUeCrjIfUW4tZQjpO/Velora-homepage?node-id=1-838&viewport=252%2C348%2C0.12&t=Ngt83acGWovxhBGa-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A838&page-id=0%3A1&hide-ui=1",
    featured: true,
  },
  {
    title: "Play District",
    slug: "play-district",
    cover: { src: "/images/projects/covers/play-district.webp", alt: "Play District homepage with booking links and soft-play service highlights", width: 1562, height: 976 },
    fullPage: { src: "/images/projects/full/play-district.webp", width: 1200, height: 5705 },
    shortDescription: "A responsive homepage for a kids’ play rental service, with package comparison, booking actions, and playful visual styling.",
    projectType: "Play rental website design",
    category: "design",
    role: "UI/UX and web design",
    tool: "Figma",
    deliverable: "Responsive single-page homepage",
    tags: ["Booking website", "Responsive design", "Playful UI"],
    image: { src: "/images/projects/play-district.webp", alt: "Play District responsive kids’ play rental homepage with package and service sections", width: 1600, height: 1920 },
    sourceUrl: "https://www.figma.com/proto/kh2YRGumWNjFpZHyNqpFn3/Play-District-Soft-Play?node-id=1-243&viewport=-1178%2C32%2C0.18&t=1t4ZfiicbcQdzLXV-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&hide-ui=1",
    featured: true,
  },
  {
    title: "3N Moving Solutions",
    slug: "3n-moving-solutions",
    cover: { src: "/images/projects/covers/3n-moving-solutions.webp", alt: "3N Moving Solutions homepage with the moving service introduction and booking actions", width: 1440, height: 900 },
    fullPage: { src: "/images/projects/full/3n-moving-solutions.webp", width: 1200, height: 3873 },
    shortDescription: "A professional service-business website concept organizing moving services, pricing, process steps, and contact information.",
    projectType: "Moving company website design",
    category: "design",
    role: "UI/UX and web design",
    tool: "Figma",
    deliverable: "Responsive business website",
    tags: ["Service business", "Booking flow", "Responsive design"],
    image: { src: "/images/projects/3n-moving-solutions.webp", alt: "3N Moving Solutions website design showing moving services, process, pricing, and contact sections", width: 1600, height: 1920 },
    sourceUrl: "https://www.figma.com/proto/XLYT78Bdfm4wHxt4s0OOEw/3N-moving-solutions-inc.?node-id=2-361&viewport=-1644%2C-133%2C0.28&t=cq9HYu5qnaAFFO58-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&hide-ui=1",
  },
  {
    title: "Cebu Steel",
    slug: "cebu-steel",
    cover: { src: "/images/projects/covers/cebu-steel.webp", alt: "Cebu Steel homepage featuring deformed bars and a quote request", width: 1440, height: 900 },
    fullPage: { src: "/images/projects/full/cebu-steel.webp", width: 1200, height: 3833 },
    shortDescription: "An industrial homepage design presenting steel products, pricing information, delivery details, and quote-focused actions.",
    projectType: "Industrial homepage design",
    category: "design",
    role: "UI/UX and web design",
    tool: "Figma",
    deliverable: "Business homepage design",
    tags: ["B2B website", "Industrial design", "Landing page"],
    image: { src: "/images/projects/cebu-steel.webp", alt: "Cebu Steel industrial homepage design with product, pricing, delivery, and quotation sections", width: 1600, height: 1920 },
    sourceUrl: "https://www.figma.com/proto/HzyeEWwhtG7Nu5M9pPqtKp/Cebu-Steel-Corp-Home-Page-Design?node-id=1-2020&viewport=-5412%2C-878%2C0.66&t=JqlYcEjGd6WYdPdV-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&hide-ui=1",
  },
  {
    title: "First Cebu Fund Ventures",
    slug: "first-cebu-fund-ventures",
    cover: { src: "/images/projects/covers/first-cebu-fund-ventures.webp", alt: "First Cebu Fund Ventures homepage showing its financing services and loan application actions", width: 1440, height: 900 },
    fullPage: { src: "/images/projects/full/first-cebu-fund-ventures.webp", width: 1200, height: 3163 },
    shortDescription: "A financing website design that structures loan services, application guidance, requirements, and trust-building content.",
    projectType: "Financing website design",
    category: "design",
    role: "UI/UX and web design",
    tool: "Figma",
    deliverable: "Responsive finance website",
    tags: ["Finance website", "Application flow", "Responsive design"],
    image: { src: "/images/projects/first-cebu-fund-ventures.webp", alt: "First Cebu Fund Ventures financing website with loan services and application guidance", width: 1600, height: 1920 },
    sourceUrl: "https://www.figma.com/proto/mAvdC4V4NazbM9d4g9RJ7G/First-Cebu-Fund-venture-Inc.?node-id=1-191&viewport=-1364%2C-1376%2C0.4&t=8bYIJfoqRohY3f11-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&hide-ui=1",
  },
  {
    title: "Ocean Equipment & Services",
    slug: "ocean-equipment-services",
    cover: { src: "/images/projects/covers/ocean-equipment-services.webp", alt: "Ocean Equipment and Services homepage showing marine equipment and spare parts", width: 1600, height: 1000 },
    fullPage: { src: "/images/projects/full/ocean-equipment-services.webp", width: 1200, height: 2509 },
    shortDescription: "A marine-industry website design presenting equipment, spare parts, technical services, and quote-focused pathways.",
    projectType: "Marine website design",
    category: "design",
    role: "UI/UX and web design",
    tool: "Figma",
    deliverable: "Responsive B2B website",
    tags: ["Marine industry", "B2B website", "Responsive design"],
    image: { src: "/images/projects/ocean-equipment-services.webp", alt: "Ocean Equipment and Services marine website with equipment, products, services, and quotation sections", width: 1600, height: 1920 },
    sourceUrl: "https://www.figma.com/proto/J1fyGCPfv2Qlg3vmOAcm4D/Ocean-Equipment---Services?node-id=1-13&viewport=-33%2C-722%2C0.18&t=KDp6nzUQoSNm9sSc-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&hide-ui=1",
  },
];
