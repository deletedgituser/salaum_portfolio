export type IsoMonth = `${number}-${number}`;

export type EndDate = IsoMonth | "present";

export interface ProfilePhoto {
  src: string;
  alt: string;
  caption?: string;
  position?: string;
}

export interface Profile {
  name: string;
  headline: string;
  intro?: string;
  focusAreas?: string[];
  bio: string[];
  location?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  resumeUrl?: string;
  photos?: ProfilePhoto[];
}

export interface AcademicEntry {
  id: string;
  institution: string;
  credential: string;
  field?: string;
  location?: string;
  startDate: IsoMonth;
  endDate?: EndDate;
  details?: string[];
}

export type ArchitectureCategory =
  | "idea"
  | "architecture"
  | "frontend"
  | "backend";

export interface ProjectArchitecture {
  idea?: string[];
  architecture?: string[];
  frontend?: string[];
  backend?: string[];
}

export interface ProjectGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: ArchitectureCategory;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  url?: string;
  repoUrl?: string;
  imageSrc?: string;
  imageAlt?: string;
  tags?: string[];
  featured?: boolean;
  role?: string;
  highlights?: string[];
  features?: string[];
  confidentialNote?: string;
  architecture?: ProjectArchitecture;
  gallery?: ProjectGalleryItem[];
}

export interface EmploymentEntry {
  id: string;
  employer: string;
  role: string;
  location?: string;
  startDate: IsoMonth;
  endDate?: EndDate;
  achievements?: string[];
  features?: string[];
  impact?: string[];
  experienceGained?: string[];
  logoSrc?: string;
  logoAlt?: string;
  tags?: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: IsoMonth;
  credentialId?: string;
  credentialUrl?: string;
  imageSrc?: string;
  imageAlt?: string;
  skills?: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  url: string;
  icon?: string;
}

export interface ContactDetails {
  email: string;
  phone?: string;
  location?: string;
  socials: SocialLink[];
}
