import type { EmploymentEntry } from "@/lib/types";

export const employment: EmploymentEntry[] = [
  {
    id: "role-1",
    employer: "[Company Name]",
    role: "[Job Title]",
    location: "[City, Country]",
    startDate: "2022-01",
    endDate: "present",
    achievements: [
      "[Responsibility, project, or measurable achievement]",
      "[Responsibility, project, or measurable achievement]",
    ],
    logoSrc: "/media/logo-placeholder.svg",
    logoAlt: "Logo for [Company Name]",
  },
  {
    id: "role-2",
    employer: "[Previous Company]",
    role: "[Previous Job Title]",
    location: "[City, Country]",
    startDate: "2020-06",
    endDate: "2021-12",
    achievements: ["[Key contribution or outcome]"],
  },
];
