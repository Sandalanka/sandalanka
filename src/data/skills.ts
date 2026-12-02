export type Skill = {
  name: string;
  label: string;
  /** short text printed on the 3D keycap */
  abbr: string;
  description: string;
  /** brand colour (HTML glow) */
  color: string;
  /** keycap plastic colour */
  keyColor: string;
  /** legend colour on the keycap */
  legend?: string;
  icon: string;
};

const devicon = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;

// Order = keycap layout (6 per row). Physical keys Q W E R T Y … trigger them.
export const SKILLS: Skill[] = [
  { name: "js", label: "JavaScript", abbr: "JS", description: "The language of the web — and of most of my late nights.", color: "#f0db4f", keyColor: "#f7c518", legend: "#1a1a1a", icon: devicon("javascript/javascript-original.svg") },
  { name: "ts", label: "TypeScript", abbr: "TS", description: "JavaScript with a seatbelt. Catches the bug before the user does.", color: "#3178c6", keyColor: "#2f74c0", icon: devicon("typescript/typescript-original.svg") },
  { name: "react", label: "React", abbr: "⚛", description: "Components all the way down. My default for building UIs.", color: "#61dafb", keyColor: "#16b5d8", legend: "#0b1d26", icon: devicon("react/react-original.svg") },
  { name: "vue", label: "Vue.js", abbr: "VU", description: "4+ years of reactive UIs — my go-to frontend next to Laravel.", color: "#42b883", keyColor: "#3fb27f", legend: "#0f2a20", icon: devicon("vuejs/vuejs-original.svg") },
  { name: "nextjs", label: "Next.js", abbr: "N", description: "Routing, rendering and APIs in one box. This site runs on it.", color: "#ffffff", keyColor: "#26282b", icon: devicon("nextjs/nextjs-original.svg") },
  { name: "tailwind", label: "Tailwind", abbr: "TW", description: "Utility classes that keep styling fast and consistent.", color: "#38bdf8", keyColor: "#0ea5c6", icon: devicon("tailwindcss/tailwindcss-original.svg") },
  { name: "php", label: "PHP", abbr: "PHP", description: "The language behind most of what I ship on the server.", color: "#8892bf", keyColor: "#777bb4", icon: devicon("php/php-original.svg") },
  { name: "laravel", label: "Laravel", abbr: "LV", description: "My main backend for 5+ years — APIs, queues and clean architecture.", color: "#ff2d20", keyColor: "#f0352a", icon: devicon("laravel/laravel-original.svg") },
  { name: "inertia", label: "Inertia.js", abbr: "IN", description: "The glue for single-page apps on a Laravel backend, no separate API needed.", color: "#9553e9", keyColor: "#7c3aed", icon: devicon("inertiajs/inertiajs-original.svg") },
  { name: "nodejs", label: "Node.js", abbr: "NO", description: "JavaScript on the server: APIs, workers and tooling.", color: "#6cc24a", keyColor: "#3e8e2f", icon: devicon("nodejs/nodejs-original.svg") },
  { name: "nestjs", label: "NestJS", abbr: "NS", description: "Structured, typed Node.js backends with modules and DI.", color: "#e0234e", keyColor: "#d81e47", icon: devicon("nestjs/nestjs-original.svg") },
  { name: "express", label: "Express", abbr: "EX", description: "Minimal, dependable HTTP server for quick backends.", color: "#ffffff", keyColor: "#3a3d42", icon: devicon("express/express-original.svg") },
  { name: "postgres", label: "PostgreSQL", abbr: "PG", description: "The relational database I reach for first.", color: "#336791", keyColor: "#336791", icon: devicon("postgresql/postgresql-original.svg") },
  { name: "mysql", label: "MySQL", abbr: "MY", description: "Behind most of the production systems I have built.", color: "#4479a1", keyColor: "#00758f", icon: devicon("mysql/mysql-original.svg") },
  { name: "mongodb", label: "MongoDB", abbr: "MG", description: "Document storage when the schema needs room to grow.", color: "#4faa41", keyColor: "#13aa52", icon: devicon("mongodb/mongodb-original.svg") },
  { name: "firebase", label: "Firebase", abbr: "FB", description: "Auth, realtime data and hosting for fast prototypes.", color: "#ffca28", keyColor: "#ff9100", legend: "#1a1a1a", icon: devicon("firebase/firebase-original.svg") },
  { name: "aws", label: "AWS", abbr: "AWS", description: "Servers, storage and deployments for production apps.", color: "#ff9900", keyColor: "#232f3e", legend: "#ff9900", icon: devicon("amazonwebservices/amazonwebservices-original.svg") },
  { name: "vercel", label: "Vercel", abbr: "▲", description: "Push to deploy. Preview links for every branch.", color: "#ffffff", keyColor: "#0d0d0d", icon: devicon("vercel/vercel-original.svg") },
  { name: "git", label: "Git", abbr: "GIT", description: "Version control — commit early, commit often.", color: "#f1502f", keyColor: "#e84d31", icon: devicon("git/git-original.svg") },
  { name: "github", label: "GitHub", abbr: "GH", description: "Code reviews, CI and open source.", color: "#ffffff", keyColor: "#181717", icon: devicon("github/github-original.svg") },
  { name: "docker", label: "Docker", abbr: "DK", description: "Same environment on my laptop and in production.", color: "#2496ed", keyColor: "#1d91e6", icon: devicon("docker/docker-original.svg") },
  { name: "linux", label: "Linux", abbr: "LX", description: "Home turf. The terminal is where things get done.", color: "#fcc624", keyColor: "#f4c20d", legend: "#1a1a1a", icon: devicon("linux/linux-original.svg") },
  { name: "figma", label: "Figma", abbr: "FG", description: "Where layouts get sketched before they get coded.", color: "#a259ff", keyColor: "#a259ff", icon: devicon("figma/figma-original.svg") },
  { name: "threejs", label: "Three.js", abbr: "3D", description: "WebGL made friendly — like the keyboard you are pressing.", color: "#ffffff", keyColor: "#e9ecef", legend: "#111", icon: devicon("threejs/threejs-original.svg") },
];
