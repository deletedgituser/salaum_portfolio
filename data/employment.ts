import type { EmploymentEntry } from "@/lib/types";

export const employment: EmploymentEntry[] = [
  {
    id: "hrms-csu",
    employer: "Caraga State University – Human Resource Management Services (HRMS) Office",
    role: "Computer Programmer / Project Assistant II",
    location: "Ampayon, Butuan City",
    startDate: "2026-07",
    endDate: "2026-12",
    achievements: [
      "Build and maintain HRMS web applications.",
      "Manage databases and integrate office systems.",
      "Handle software testing and technical documentation.",
    ],
    features: [
      "Web-based HRMS applications supporting internal office workflows",
      "Database management and integration across administrative systems",
      "Software testing and quality checks for HRMS features",
      "Technical documentation supporting HRMS systems and processes",
    ],
    impact: [
      "Helps keep HRMS web systems, databases, and integrations dependable for university office operations.",
      "Improves software quality and maintainability through structured testing and clear documentation.",
    ],
    experienceGained: [
      "Hands-on experience supporting live HRMS systems and translating office needs into maintainable web solutions.",
      "Strengthened skills in system integration, database management, software testing, and technical documentation.",
      "Supporting real operational systems sharpened my judgment and made me a more adaptable developer.",
    ],
    tags: ["Web Development", "Database Management", "System Integration"],
    logoSrc: "/media/csu-logo.png",
    logoAlt: "Caraga State University logo",
  },
  {
    id: "aneco-systems-developer-intern",
    employer: "Agusan del Norte Electric Cooperative (ANECO)",
    role: "Systems Developer Intern",
    location: "Butuan City, Philippines",
    startDate: "2026-02",
    endDate: "2026-04",
    achievements: [
      "Designed and developed operational software systems to digitize and streamline cooperative internal workflows.",
      "Built full-stack web applications using Next.js, FastAPI, and PostgreSQL that measurably improved departmental efficiency.",
      "Collaborated with operations staff to identify process gaps and deliver targeted, scalable software solutions.",
      "Applied AI-assisted development and prompt engineering to accelerate feature delivery and improve code quality.",
    ],
    features: [
      "Operational software systems that digitize cooperative internal workflows",
      "Full-stack web applications built with Next.js, FastAPI, and PostgreSQL",
      "Targeted, scalable solutions shaped around workflow process gaps",
      "AI-assisted development and prompt-engineering workflows",
    ],
    impact: [
      "Helped digitize cooperative workflows and improve departmental efficiency through full-stack software.",
      "Delivered scalable tools shaped by direct collaboration with operations staff.",
    ],
    experienceGained: [
      "Built end-to-end full-stack experience with Next.js, FastAPI, and PostgreSQL in a real cooperative environment.",
      "Learned to identify high-impact process gaps, apply AI-assisted development responsibly, and ship features faster with cleaner code.",
      "Turning operational needs into working software made me a stronger, more resourceful developer in my field.",
    ],
    tags: ["Next.js", "FastAPI", "PostgreSQL"],
    logoSrc: "/media/aneco-logo.png",
    logoAlt: "Agusan del Norte Electric Cooperative (ANECO) logo",
  },
];
