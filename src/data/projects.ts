export type Project = {
  id: string;
  title: string;
  category: string;
  /** your role on the project */
  role?: string;
  summary: string;
  description: string[];
  /** picture under /public (an SVG illustration or a real screenshot); a generated preview is used otherwise */
  image?: string;
  /** two colours behind the preview */
  gradient: [string, string];
  skills: string[];
  live?: string;
  github?: string;
};

// From the resume (Selected Projects), plus this site.
const projects: Project[] = [
  {
    id: "iposg",
    title: "IPOSG — POS System",
    category: "Point of Sale",
    role: "Full Stack Developer & System Architect",
    summary: "A modular monolith POS system serving 4,000+ organizations.",
    description: [
      "Development and architecture of a modular monolith POS system serving 4,000+ organizations.",
      "Implemented the repository pattern, real-time reporting, multi-level access and analytics dashboards.",
      "Managed a dev team, conducted code reviews, and contributed hands-on to key modules.",
    ],
    image: "/projects/iposg.svg",
    gradient: ["#082f49", "#0c4a6e"],
    skills: ["laravel", "php", "nextjs", "inertia", "mysql", "aws"],
  },
  {
    id: "thai99",
    title: "Thai99 — Gaming Platform",
    category: "Gaming",
    role: "Full Stack Developer",
    summary: "A full-featured gaming platform with leaderboards, achievements and real-time play.",
    description: [
      "Developed a full-featured gaming platform, including user management, game sessions, leaderboards, achievements, and real-time player interactions.",
      "Built a REST API, real-time dashboards, and role-based access control.",
      "Integrated SMS/email modules and handled deployment, CI/CD, and AWS server configuration.",
    ],
    image: "/projects/thai99.svg",
    gradient: ["#2e1065", "#701a75"],
    skills: ["laravel", "php", "vue", "mysql", "aws"],
  },
  {
    id: "falcon-express",
    title: "Falcon Express",
    category: "Courier Service",
    role: "Full Stack Developer",
    summary: "A courier web app with real-time tracking, route optimization and online payments.",
    description: [
      "Developed real-time tracking, route optimization, QR codes, SMS gateway, and payment gateway integration.",
      "Implemented secure HNB CyberSource payment gateway integrations with PCI compliance, webhook handling, and transaction reconciliation.",
    ],
    image: "/projects/falcon-express.svg",
    gradient: ["#431407", "#7c2d12"],
    skills: ["laravel", "php", "vue", "postgres", "aws", "REST API"],
  },
  {
    id: "bell-rent",
    title: "Bell Rent",
    category: "Rent-a-Car",
    role: "Full Stack Developer",
    summary: "A rent-a-car system built on a modern Laravel stack.",
    description: [
      "Designed the system architecture and database schema.",
      "Built a scalable frontend and backend with the modern Laravel stack.",
      "Managed a dev team, conducted code reviews, and contributed hands-on development.",
    ],
    image: "/projects/bell-rent.svg",
    gradient: ["#042f2e", "#134e4a"],
    skills: ["laravel", "php", "Alpine.js", "tailwind", "postgres"],
  },
  {
    id: "dismex",
    title: "Dismex",
    category: "E-commerce",
    role: "Full Stack Developer",
    summary: "A full e-commerce platform with catalog, checkout and inventory.",
    description: ["Planned the database schema and built a full e-commerce platform with catalog, checkout, and inventory."],
    image: "/projects/dismex.svg",
    gradient: ["#500724", "#831843"],
    skills: ["WordPress", "Elementor", "mysql", "aws"],
  },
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
    image: "/projects/portfolio.svg",
    gradient: ["#0f172a", "#312e81"],
    skills: ["nextjs", "react", "ts", "threejs", "tailwind"],
    github: "https://github.com/Sandalanka/sandalanka",
  },
];

export default projects;
