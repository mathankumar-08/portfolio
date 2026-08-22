export type ThemeMode = 'dark' | 'light';

export interface Project {
  id: string;
  title: string;
  category: 'Full-Stack' | 'Frontend' | 'AI & ML' | 'All';
  tagline: string;
  problem: string;
  solution: string;
  technologies: string[];
  achievements: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  featured: boolean;
  metrics?: string;
  architectureHighlights?: string[];
  iconName: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string;
  highlights: string[];
  skills: string[];
  badgeColor?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  scoreType: 'CGPA' | 'Percentage';
  scoreValue: number;
  maxScore: number;
  details?: string[];
  keyCourses?: string[];
}

export interface SkillCategory {
  title: string;
  categoryKey: 'languages' | 'frontend' | 'backend' | 'ai' | 'tools' | 'soft';
  icon: string;
  description: string;
  skills: {
    name: string;
    level: number; // 1-100
    experience: string;
    tag?: string;
    atsKeyword?: boolean;
    description?: string;
  }[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skillsCovered: string[];
  link?: string;
  highlight?: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  roles: string[];
  tagline: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  phoneRaw: string;
  linkedin: string;
  github: string;
  portfolioUrl: string;
  availability: string;
  experienceYears: string;
  completedProjects: number;
  internshipsCount: number;
  coreCompetencies: string[];
  stats: { label: string; value: string; subtext: string }[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  roleType: 'Full-Time' | 'Internship' | 'Project Collaboration' | 'General Query';
  message: string;
}
