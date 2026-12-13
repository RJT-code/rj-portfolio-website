export const technologyNames = {
  figma: "Figma",
  "responsive-design": "Responsive & accessible design",
  nextdotjs: "Next.js",
  react: "React",
  vite: "Vite",
  tailwindcss: "Tailwind CSS",
  laravel: "Laravel",
  filament: "Filament",
  blade: "Blade",
  typescript: "TypeScript",
  javascript: "JavaScript",
  php: "PHP",
  sqlite: "SQLite",
  indexeddb: "IndexedDB",
  wordpress: "WordPress",
  elementor: "Elementor",
  bricks: "Bricks Builder",
  git: "Git",
  github: "GitHub",
  vercel: "Vercel",
  vscode: "VS Code",
  microsoftexcel: "Microsoft Excel",
  opusclip: "OpusClip",
  instagram: "Instagram",
  youtube: "YouTube",
  wondersharefilmora: "Wondershare Filmora",
} as const;

export type Technology = keyof typeof technologyNames;
type Skill = { tools: readonly Technology[]; use: string };
type SkillGroup = { title: string; skills: readonly Skill[] };

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Design",
    skills: [
      { tools: ["figma"], use: "Wireframes, interactive prototypes, and reusable interface systems." },
      { tools: ["responsive-design"], use: "Layouts, navigation, and interactions shaped for different screens and input methods." },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { tools: ["nextdotjs", "react"], use: "Responsive interfaces and page architecture for Liquidblue, Sundial, and this portfolio." },
      { tools: ["tailwindcss"], use: "Responsive styling and shared design tokens for this portfolio." },
      { tools: ["vite"], use: "Development server and production builds for BrewPOS." },
    ],
  },
  {
    title: "Backend",
    skills: [
      { tools: ["laravel", "filament"], use: "Application logic and CMS administration for Liquidblue and Sundial." },
      { tools: ["blade"], use: "Server-rendered Laravel templates for internal operations workflows." },
    ],
  },
  {
    title: "Languages",
    skills: [
      { tools: ["typescript"], use: "Typed components and application data in Next.js projects." },
      { tools: ["javascript"], use: "Browser interactions in web applications for internal operations." },
      { tools: ["php"], use: "Server-side workflows in Laravel applications." },
    ],
  },
  {
    title: "Databases",
    skills: [
      { tools: ["sqlite"], use: "A relational database used in a locally developed operations application." },
      { tools: ["indexeddb"], use: "Browser database for offline BrewPOS data." },
    ],
  },
  {
    title: "Publishing",
    skills: [
      { tools: ["wordpress", "elementor", "bricks"], use: "Website content entry, migration, publishing, and product-layout updates." },
    ],
  },
  {
    title: "Workflow",
    skills: [
      { tools: ["git", "github", "vercel", "vscode"], use: "Version control, development, and deployment workflows." },
    ],
  },
];
