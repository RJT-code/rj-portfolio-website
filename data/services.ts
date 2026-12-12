type Service = { title: string; description: string; deliverables: readonly string[] };

export const services: readonly Service[] = [
  {
    title: "UI/UX design",
    description: "I map user journeys, define the visual direction, and prototype interfaces you can test before development.",
    deliverables: ["Figma prototypes", "Responsive UI design", "Reusable design systems"],
  },
  {
    title: "Full-stack websites",
    description: "I build responsive websites with a custom CMS when a team needs to manage its own content.",
    deliverables: ["Next.js websites", "Laravel & Filament CMS", "Multilingual experiences"],
  },
  {
    title: "Internal web applications",
    description: "I build tools that give teams a clear way to submit requests, handle approvals, and track what happened.",
    deliverables: ["Role-based access", "Approval workflows", "Printable documents"],
  },
];
