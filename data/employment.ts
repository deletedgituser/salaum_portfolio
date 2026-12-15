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
    tags: ["Next.js", "FastAPI", "PostgreSQL"],
    logoSrc: "/media/aneco-logo.png",
    logoAlt: "Agusan del Norte Electric Cooperative (ANECO) logo",
  },
];
