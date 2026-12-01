export type Experience = {
  id: number;
  title: string;
  company: string;
  start: string;
  end: string;
  description: string[];
  /** names from SKILLS */
  skills: string[];
};

// Replace these with your own roles.
export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    title: "Full Stack Developer",
    company: "Your Company · Remote",
    start: "Jan 2025",
    end: "Present",
    description: [
      "Building and shipping product features end-to-end, from database schema to UI.",
      "Improved page load times by optimising images, caching and bundle size.",
      "Set up CI with preview deployments for every pull request.",
    ],
    skills: ["nextjs", "react", "ts", "nodejs", "postgres", "tailwind", "docker"],
  },
  {
    id: 2,
    title: "Freelance Web Developer",
    company: "Self-employed",
    start: "Jun 2023",
    end: "Dec 2024",
    description: [
      "Delivered websites and dashboards for small businesses, from first call to handover.",
      "Built admin panels so clients could manage their own content.",
      "Hosted and maintained client projects with automated backups.",
    ],
    skills: ["react", "js", "express", "mongodb", "firebase", "figma"],
  },
];
