import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    id: "chainsaw-sound-detection",
    title: "Edge-Based IoT Chainsaw Sound Detection System",
    description:
      "An edge-based IoT system that detects chainsaw sounds in real time to support forest monitoring. The work covered dataset preparation, machine learning model training and evaluation, IoT integration, and a real-time monitoring dashboard.",
    imageSrc: "/media/project-chainsaw.svg",
    imageAlt:
      "Illustration of a sound waveform, forest treeline, and edge IoT sensor representing chainsaw sound detection",
    tags: ["Edge Computing", "IoT", "Machine Learning", "Real-Time Monitoring"],
    featured: true,
    role: "Capstone Project Lead",
    highlights: [
      "Prepared and curated the sound dataset used for model training.",
      "Trained and evaluated the machine learning model for chainsaw sound detection.",
      "Integrated the detection model with edge IoT hardware.",
      "Developed a real-time monitoring dashboard for detection events.",
    ],
  },
];
