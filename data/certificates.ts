import type { Certificate } from "@/lib/types";

export const certificates: Certificate[] = [
  {
    id: "certificate-placeholder-1",
    title: "[Certificate Title]",
    issuer: "[Issuing Organization]",
    issueDate: "2025-06",
    credentialId: "CERT-0000-0001",
    credentialUrl: "https://example.com/verify/placeholder",
    imageSrc: "/media/certificate-badge.svg",
    imageAlt: "Placeholder certificate badge",
    skills: ["Placeholder Skill", "Another Skill"],
  },
  {
    id: "certificate-placeholder-2",
    title: "[Another Certificate]",
    issuer: "[Issuing Organization]",
    issueDate: "2024-11",
    imageSrc: "/media/certificate-badge.svg",
    imageAlt: "Placeholder certificate badge",
  },
];
