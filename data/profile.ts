import type { Profile } from "@/lib/types";

export const profile: Profile = {
  name: "Wendel Rey C. Salaum",
  headline: "Computer Programmer · Web & Edge AI Developer",
  intro:
    "Information Technology graduate building web systems and edge-based IoT solutions in Butuan City.",
  focusAreas: [
    "Computer Vision",
    "Image & Video Annotation",
    "Object Detection",
    "Intelligent Environmental Monitoring",
  ],
  bio: [
    "BS Information Technology graduate from Caraga State University in Ampayon, Butuan City. I currently work as a Computer Programmer / Project Assistant II at the university's HRMS Office, after interning as a Systems Developer Intern at ANECO.",
    "I build full-stack web applications with Next.js, NestJS, Nuxt.js, and FastAPI, integrating APIs and working with Firebird, MySQL, and PostgreSQL databases, alongside software testing and technical documentation. My capstone is an edge AI chainsaw sound detection system with a real-time monitoring dashboard.",
  ],
  location: "Ampayon, Butuan City, Philippines",
  avatarSrc: "/media/avatar-headshot.jpg",
  avatarAlt: "Portrait of Wendel Rey C. Salaum",
  photos: [
    {
      src: "/media/about-graduation.jpg",
      alt: "Wendel Rey C. Salaum in academic regalia during his graduation portrait",
      caption: "Graduation portrait",
      position: "50% 25%",
    },
    {
      src: "/media/about-formal.jpg",
      alt: "Wendel Rey C. Salaum seated in a formal portrait wearing a barong tagalog",
      caption: "Formal portrait",
      position: "50% 50%",
    },
  ],
};
