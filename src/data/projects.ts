export type Project = {
  id: string;
  title: string;
  category: string;
  summary: string;
  description: string[];
  /** optional screenshot under /public; a generated preview is used otherwise */
  image?: string;
  /** two colours for the generated preview */
  gradient: [string, string];
  skills: string[];
  live?: string;
  github?: string;
};

// Replace these with your own projects.
const projects: Project[] = [
  {
    id: "portfolio",
    title: "3D Portfolio",
    category: "Portfolio",
    summary: "This site: a playable 3D keyboard, particles and scroll animations.",
    description: [
      "A personal portfolio built with Next.js and React Three Fiber.",
      "Every keycap on the 3D keyboard is a skill — hover, click or press the matching key on your own keyboard.",
      "Smooth scrolling with Lenis and reveal animations with Motion.",
    ],
    gradient: ["#0f172a", "#334155"],
    skills: ["nextjs", "react", "ts", "threejs", "tailwind"],
    live: "#",
    github: "#",
  },
  {
    id: "shop",
    title: "Storefront",
    category: "E-commerce",
    summary: "A fast online shop with cart, checkout and an admin dashboard.",
    description: [
      "Product catalogue with search and filters.",
      "Secure checkout flow and order tracking.",
      "Admin dashboard for inventory and sales reports.",
    ],
    gradient: ["#1e1b4b", "#7c3aed"],
    skills: ["nextjs", "ts", "postgres", "tailwind", "docker"],
    live: "#",
    github: "#",
  },
  {
    id: "chat",
    title: "Realtime Chat",
    category: "Web App",
    summary: "Rooms, typing indicators and presence over WebSockets.",
    description: [
      "Realtime messaging with rooms and direct messages.",
      "Online presence, typing indicators and read receipts.",
      "Messages persisted in MongoDB.",
    ],
    gradient: ["#052e16", "#16a34a"],
    skills: ["react", "nodejs", "express", "mongodb"],
    github: "#",
  },
  {
    id: "dashboard",
    title: "Analytics Dashboard",
    category: "Dashboard",
    summary: "Charts and KPIs that replace a pile of spreadsheets.",
    description: [
      "Interactive charts with date ranges and drill-downs.",
      "Scheduled data imports and CSV export.",
    ],
    gradient: ["#431407", "#ea580c"],
    skills: ["react", "ts", "python", "postgres"],
    live: "#",
  },
  {
    id: "notes",
    title: "Notes App",
    category: "Mobile-first",
    summary: "Offline-friendly notes with sync and sharing.",
    description: [
      "Works offline and syncs when you are back online.",
      "Share notes with a link; Firebase auth.",
    ],
    gradient: ["#0c4a6e", "#0ea5e9"],
    skills: ["react", "firebase", "tailwind"],
    github: "#",
  },
  {
    id: "cli",
    title: "Dev Toolkit CLI",
    category: "Tooling",
    summary: "A command-line tool that scaffolds and deploys projects.",
    description: [
      "One command to scaffold a project from templates.",
      "Built-in deploy and environment checks.",
    ],
    gradient: ["#3f3f46", "#a1a1aa"],
    skills: ["nodejs", "ts", "git", "linux"],
    github: "#",
  },
];

export default projects;
