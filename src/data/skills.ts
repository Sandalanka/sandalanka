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
  { name: "nextjs", label: "Next.js", abbr: "N", description: "Routing, rendering and APIs in one box. This site runs on it.", color: "#ffffff", keyColor: "#26282b", icon: devicon("nextjs/nextjs-original.svg") },
  { name: "tailwind", label: "Tailwind", abbr: "TW", description: "Utility classes that keep styling fast and consistent.", color: "#38bdf8", keyColor: "#0ea5c6", icon: devicon("tailwindcss/tailwindcss-original.svg") },
  { name: "threejs", label: "Three.js", abbr: "3D", description: "WebGL made friendly — like the keyboard you are pressing.", color: "#ffffff", keyColor: "#e9ecef", legend: "#111", icon: devicon("threejs/threejs-original.svg") },
  { name: "nodejs", label: "Node.js", abbr: "NO", description: "JavaScript on the server: APIs, workers and tooling.", color: "#6cc24a", keyColor: "#3e8e2f", icon: devicon("nodejs/nodejs-original.svg") },
  { name: "express", label: "Express", abbr: "EX", description: "Minimal, dependable HTTP server for quick backends.", color: "#ffffff", keyColor: "#3a3d42", icon: devicon("express/express-original.svg") },
  { name: "python", label: "Python", abbr: "PY", description: "Scripts, automation and data wrangling.", color: "#ffd43b", keyColor: "#3776ab", icon: devicon("python/python-original.svg") },
  { name: "postgres", label: "PostgreSQL", abbr: "PG", description: "The relational database I reach for first.", color: "#336791", keyColor: "#336791", icon: devicon("postgresql/postgresql-original.svg") },
  { name: "mongodb", label: "MongoDB", abbr: "MG", description: "Document storage when the schema needs room to grow.", color: "#4faa41", keyColor: "#13aa52", icon: devicon("mongodb/mongodb-original.svg") },
  { name: "firebase", label: "Firebase", abbr: "FB", description: "Auth, realtime data and hosting for fast prototypes.", color: "#ffca28", keyColor: "#ff9100", legend: "#1a1a1a", icon: devicon("firebase/firebase-original.svg") },
  { name: "git", label: "Git", abbr: "GIT", description: "Version control — commit early, commit often.", color: "#f1502f", keyColor: "#e84d31", icon: devicon("git/git-original.svg") },
  { name: "github", label: "GitHub", abbr: "GH", description: "Code reviews, CI and open source.", color: "#ffffff", keyColor: "#181717", icon: devicon("github/github-original.svg") },
  { name: "docker", label: "Docker", abbr: "DK", description: "Same environment on my laptop and in production.", color: "#2496ed", keyColor: "#1d91e6", icon: devicon("docker/docker-original.svg") },
  { name: "linux", label: "Linux", abbr: "LX", description: "Home turf. The terminal is where things get done.", color: "#fcc624", keyColor: "#f4c20d", legend: "#1a1a1a", icon: devicon("linux/linux-original.svg") },
  { name: "figma", label: "Figma", abbr: "FG", description: "Where layouts get sketched before they get coded.", color: "#a259ff", keyColor: "#a259ff", icon: devicon("figma/figma-original.svg") },
  { name: "vercel", label: "Vercel", abbr: "▲", description: "Push to deploy. Preview links for every branch.", color: "#ffffff", keyColor: "#0d0d0d", icon: devicon("vercel/vercel-original.svg") },
];
