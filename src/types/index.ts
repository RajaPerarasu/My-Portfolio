export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  tech: string[];
  category: 'Full Stack' | 'Frontend' | 'Backend' | 'Games';
  featured: boolean;
  githubUrl: string;
  liveUrl?: string;
  features: string[];
  architecture?: string[];
  role: string;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools & Platforms';
  icon: string;
  proficiency: number; // percentage
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  deliverables: string[];
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  type: 'degree' | 'training';
  description: string;
  skillsAcquired: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  iconName: string;
  skills: string[];
}

export interface HighlightStat {
  id: string;
  number: number;
  suffix: string;
  label: string;
  description: string;
  iconName: string;
}
