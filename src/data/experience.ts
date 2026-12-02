export type Role = {
  title: string;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM", or null while it is the current role */
  end: string | null;
  employmentType?: string;
  location?: string;
  /** On-site, Hybrid or Remote */
  workplace?: string;
  /** a short paragraph shown above the bullet points */
  summary?: string;
  description?: string[];
  /** shows a "Promoted" tag: this role was a step up from the one below it */
  promoted?: boolean;
  /** names from SKILLS (shown with their icon) or any other text, e.g. "Kubernetes" */
  skills?: string[];
};

export type Company = {
  id: string;
  company: string;
  /** shown under the company name when it has more than one role, e.g. "Full-time" */
  employmentType?: string;
  /** newest role first — several roles show as a promotion timeline */
  roles: Role[];
};

// Taken from LinkedIn (linkedin.com/in/isurusan). Newest company first.
export const EXPERIENCE: Company[] = [
  {
    id: "rightmo",
    company: "Rightmo Web Solution",
    roles: [
      {
        title: "Senior Software Engineer",
        employmentType: "Full-time",
        start: "2026-10",
        end: null,
        location: "Galle, Southern Province, Sri Lanka",
        workplace: "On-site",
      },
    ],
  },
  {
    id: "iposg",
    company: "IPOSG",
    roles: [
      {
        title: "Senior Software Engineer",
        employmentType: "Full-time",
        start: "2025-10",
        end: "2026-09",
        location: "Colombo, Western Province, Sri Lanka",
        workplace: "On-site",
        description: [
          "Developed scalable web applications following SOLID principles to ensure clean, maintainable, and modular code.",
          "Designed and optimized business processes, improving operational efficiency and compliance with internal policies.",
          "Built and tested secure, high-performance RESTful APIs, focusing on performance optimization, data validation, and endpoint security.",
          "Implemented DevOps practices using CI/CD pipelines and Kubernetes to automate deployments, enhance scalability, and streamline development workflows.",
          "Built scalable apps using Microservices, Serverless, RESTful APIs, and Docker.",
          "Architected scalable systems, enforced clean code practices, conducted code reviews, optimized solutions, and mentored junior developers to strengthen team performance.",
        ],
        skills: ["laravel", "php", "nextjs", "inertia", "mysql", "aws", "docker", "Kubernetes", "Microservices", "Software Design"],
      },
    ],
  },
  {
    id: "xflame",
    company: "XFlame Tech Design",
    roles: [
      {
        title: "Full Stack Developer",
        employmentType: "Full-time",
        start: "2024-05",
        end: "2025-09",
        location: "Dubai, United Arab Emirates",
        workplace: "On-site",
        description: [
          "Developed scalable web applications following SOLID principles to ensure clean, maintainable, and modular code.",
          "Designed and optimized business processes, improving operational efficiency and compliance with internal policies.",
        ],
        skills: ["laravel", "php", "vue", "mysql", "aws"],
      },
      {
        title: "Software Engineer",
        start: "2024-05",
        end: "2025-08",
        description: ["Built and maintained full-stack web applications with a focus on scalability and efficiency."],
      },
    ],
  },
  {
    id: "itelligence",
    company: "ITelligence Services (Pvt) Limited",
    roles: [
      {
        title: "Software Engineer",
        employmentType: "Full-time",
        start: "2022-08",
        end: "2024-05",
        location: "Colombo",
        workplace: "Remote",
        summary:
          "Analysis, architecture planning, design, implementation, testing, deployment and support. Developed and maintained scalable, high-performance full-stack web applications.",
        description: [
          "HTML5, CSS3, Bootstrap, JavaScript, jQuery, Vue.js and React.js.",
          "Object-oriented PHP with the repository design pattern on the Laravel framework.",
          "MEAN stack (MongoDB, Express.js, React.js and Node.js).",
          "Web apps and RESTful APIs, microservices and a React Native mobile app.",
          "Blockchain integration with a Dash wallet.",
          "GitHub, Docker, MySQL and MongoDB.",
        ],
        skills: ["laravel", "php", "vue", "react", "nodejs", "express", "mongodb", "mysql", "docker", "github", "js", "React Native"],
      },
    ],
  },
  {
    id: "bellvantage",
    company: "Bellvantage (Pvt) Ltd",
    employmentType: "Full-time",
    roles: [
      {
        title: "Senior Software Engineer",
        promoted: true,
        start: "2021-12",
        end: "2022-08",
        location: "Pannipitiya, Sri Lanka",
        workplace: "Hybrid",
        description: [
          "Full stack developer with PHP, MySQL and MVC frameworks.",
          "Responsible for building new HTTP APIs.",
          "Experience with multiple server-side languages and databases.",
          "Profound understanding of object-oriented PHP.",
          "Front-end development with Angular and AngularJS.",
          "Version control with Git and SVN.",
        ],
        skills: ["laravel", "php", "mysql", "git", "AngularJS"],
      },
      {
        title: "Software Engineer",
        promoted: true,
        start: "2021-04",
        end: "2021-12",
        location: "Colombo, Western Province, Sri Lanka",
        workplace: "Hybrid",
      },
      {
        title: "Associate Software Engineer",
        promoted: true,
        start: "2020-10",
        end: "2021-03",
        location: "Colombo, Western Province, Sri Lanka",
        workplace: "Remote",
      },
      {
        title: "Intern",
        start: "2020-06",
        end: "2020-09",
        location: "Colombo, Western Province, Sri Lanka",
        workplace: "Remote",
      },
    ],
  },
];
