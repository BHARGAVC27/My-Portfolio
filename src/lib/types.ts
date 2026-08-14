export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  imageUrl: string;
  imageHint: string;
  outcome: string;
  liveUrl?: string;
  repoUrl?: string;
  order: number;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  description: string;
  order: number;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  order: number;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  order: number;
}

export type ProjectInput = Omit<Project, 'id'>;
export type EducationInput = Omit<Education, 'id'>;
export type AchievementInput = Omit<Achievement, 'id'>;
export type ExperienceInput = Omit<Experience, 'id'>;

export interface AboutSettings {
  name: string;
  bio: string;
  resumeUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  profileImageUrl: string;
}
