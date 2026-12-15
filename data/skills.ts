import type { SkillGroup } from "@/lib/types";

export const skills: SkillGroup[] = [
  {
    id: "development",
    title: "Development & Systems",
    items: [
      "Web Application Development",
      "Database Management",
      "System Integration",
    ],
  },
  {
    id: "data-ml",
    title: "Data & Machine Learning",
    items: [
      "Dataset Preparation",
      "Model Training & Evaluation",
      "Edge Deployment",
    ],
  },
  {
    id: "iot-monitoring",
    title: "IoT & Monitoring",
    items: ["IoT Integration", "Real-Time Dashboards"],
  },
];
