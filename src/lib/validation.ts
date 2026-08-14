import { z } from 'zod';

export const loginSchema = z.object({
  password: z.string().min(1, 'Password is required.'),
});

export const projectSchema = z.object({
  title: z.string().min(1, 'Title is required.'),
  description: z.string().min(1, 'Short description is required.'),
  longDescription: z.string().min(1, 'Long description is required.'),
  technologies: z.array(z.string().min(1)).min(1, 'Add at least one technology.'),
  imageUrl: z.string().min(1, 'An image is required.'),
  imageHint: z.string().min(1, 'Image hint is required.'),
  outcome: z.string().min(1, 'Outcome is required.'),
  liveUrl: z.string().optional().or(z.literal('')),
  repoUrl: z.string().optional().or(z.literal('')),
});

export const educationSchema = z.object({
  institution: z.string().min(1, 'Institution is required.'),
  degree: z.string().min(1, 'Degree is required.'),
  period: z.string().min(1, 'Period is required.'),
  description: z.string().min(1, 'Description is required.'),
});

export const achievementSchema = z.object({
  title: z.string().min(1, 'Title is required.'),
  issuer: z.string().min(1, 'Issuer is required.'),
  date: z.string().min(1, 'Date is required.'),
  description: z.string().min(1, 'Description is required.'),
});

export const experienceSchema = z.object({
  company: z.string().min(1, 'Company is required.'),
  role: z.string().min(1, 'Role is required.'),
  period: z.string().min(1, 'Period is required.'),
  description: z.string().min(1, 'Description is required.'),
});

export const aboutSchema = z.object({
  name: z.string().min(1, 'Name is required.'),
  bio: z.string().min(1, 'Bio is required.'),
  resumeUrl: z.string().min(1, 'Resume URL is required.'),
  githubUrl: z.string().optional().or(z.literal('')),
  linkedinUrl: z.string().optional().or(z.literal('')),
  email: z.string().email('Enter a valid email address.'),
  profileImageUrl: z.string().min(1, 'A profile picture is required.'),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;
export type EducationFormValues = z.infer<typeof educationSchema>;
export type AchievementFormValues = z.infer<typeof achievementSchema>;
export type ExperienceFormValues = z.infer<typeof experienceSchema>;
export type AboutFormValues = z.infer<typeof aboutSchema>;
