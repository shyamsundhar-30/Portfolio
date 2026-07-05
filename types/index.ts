export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  features?: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  duration: string;
  location: string;
  detail: string;
}

export interface SkillCategory {
  id: 'programming' | 'web' | 'database' | 'frameworks' | 'core' | 'learning';
  label: string;
  items: string[];
}

export interface TimelineItem {
  year: string;
  title: string;
  org?: string;
  role?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  period: string;
  url?: string;
}

export interface ProfileStat {
  label: string;
  value: number;
  suffix?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'email';
}

export interface NavLink {
  label: string;
  href: string;
  sectionId: string;
}
