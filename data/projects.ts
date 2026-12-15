import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    id: "project-1",
    title: "[Project Title]",
    description:
      "[One or two sentences describing what the project does and the problem it solves.]",
    url: "https://example.com",
    repoUrl: "https://github.com/your-username/your-repo",
    imageSrc: "/media/project-placeholder.svg",
    imageAlt: "Preview image for [Project Title]",
    tags: ["[Technology]", "[Technology]"],
  },
  {
    id: "project-2",
    title: "[Another Project]",
    description:
      "[A short summary of this project, its purpose, and what makes it notable.]",
    repoUrl: "https://github.com/your-username/another-repo",
    imageSrc: "/media/project-placeholder-alt.svg",
    imageAlt: "Preview image for [Another Project]",
    tags: ["[Technology]", "[Technology]"],
  },
];
