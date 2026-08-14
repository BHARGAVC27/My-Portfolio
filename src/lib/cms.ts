import 'server-only';
import { FieldValue, type DocumentData } from 'firebase-admin/firestore';
import { db } from '@/lib/firebase-admin';
import type {
  AboutSettings,
  Achievement,
  AchievementInput,
  Education,
  EducationInput,
  Experience,
  ExperienceInput,
  Project,
  ProjectInput,
} from '@/lib/types';

const DEFAULT_ABOUT: AboutSettings = {
  name: '',
  bio: '',
  resumeUrl: '/resume.pdf',
  githubUrl: '',
  linkedinUrl: '',
  email: '',
  profileImageUrl: '/images/my-image.jpg',
};

type CreateInput<T> = Omit<T, 'order'>;
type UpdateInput<T> = Partial<Omit<T, 'order'>>;

async function nextOrder(collection: string): Promise<number> {
  const snapshot = await db
    .collection(collection)
    .orderBy('order', 'desc')
    .limit(1)
    .get();
  if (snapshot.empty) return 0;
  return (snapshot.docs[0].data().order ?? -1) + 1;
}

// ---------- Projects ----------

function toProject(id: string, data: DocumentData): Project {
  return {
    id,
    title: data.title,
    description: data.description,
    longDescription: data.longDescription,
    technologies: data.technologies ?? [],
    imageUrl: data.imageUrl,
    imageHint: data.imageHint,
    outcome: data.outcome,
    liveUrl: data.liveUrl,
    repoUrl: data.repoUrl,
    order: data.order ?? 0,
  };
}

export async function getProjects(): Promise<Project[]> {
  const snapshot = await db.collection('projects').orderBy('order', 'asc').get();
  return snapshot.docs.map((doc) => toProject(doc.id, doc.data()));
}

export async function getProject(id: string): Promise<Project | null> {
  const doc = await db.collection('projects').doc(id).get();
  if (!doc.exists) return null;
  return toProject(doc.id, doc.data()!);
}

export async function createProject(data: CreateInput<ProjectInput>): Promise<string> {
  const order = await nextOrder('projects');
  const ref = await db.collection('projects').add({
    ...data,
    order,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
  return ref.id;
}

export async function updateProject(id: string, data: UpdateInput<ProjectInput>): Promise<void> {
  await db
    .collection('projects')
    .doc(id)
    .update({ ...data, updatedAt: FieldValue.serverTimestamp() });
}

export async function deleteProject(id: string): Promise<void> {
  await db.collection('projects').doc(id).delete();
}

// ---------- Education ----------

function toEducation(id: string, data: DocumentData): Education {
  return {
    id,
    institution: data.institution,
    degree: data.degree,
    period: data.period,
    description: data.description,
    order: data.order ?? 0,
  };
}

export async function getEducation(): Promise<Education[]> {
  const snapshot = await db.collection('education').orderBy('order', 'asc').get();
  return snapshot.docs.map((doc) => toEducation(doc.id, doc.data()));
}

export async function getEducationEntry(id: string): Promise<Education | null> {
  const doc = await db.collection('education').doc(id).get();
  if (!doc.exists) return null;
  return toEducation(doc.id, doc.data()!);
}

export async function createEducation(data: CreateInput<EducationInput>): Promise<string> {
  const order = await nextOrder('education');
  const ref = await db.collection('education').add({
    ...data,
    order,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
  return ref.id;
}

export async function updateEducation(id: string, data: UpdateInput<EducationInput>): Promise<void> {
  await db
    .collection('education')
    .doc(id)
    .update({ ...data, updatedAt: FieldValue.serverTimestamp() });
}

export async function deleteEducation(id: string): Promise<void> {
  await db.collection('education').doc(id).delete();
}

// ---------- Achievements ----------

function toAchievement(id: string, data: DocumentData): Achievement {
  return {
    id,
    title: data.title,
    issuer: data.issuer,
    date: data.date,
    description: data.description,
    order: data.order ?? 0,
  };
}

export async function getAchievements(): Promise<Achievement[]> {
  const snapshot = await db.collection('achievements').orderBy('order', 'asc').get();
  return snapshot.docs.map((doc) => toAchievement(doc.id, doc.data()));
}

export async function getAchievement(id: string): Promise<Achievement | null> {
  const doc = await db.collection('achievements').doc(id).get();
  if (!doc.exists) return null;
  return toAchievement(doc.id, doc.data()!);
}

export async function createAchievement(data: CreateInput<AchievementInput>): Promise<string> {
  const order = await nextOrder('achievements');
  const ref = await db.collection('achievements').add({
    ...data,
    order,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
  return ref.id;
}

export async function updateAchievement(
  id: string,
  data: UpdateInput<AchievementInput>
): Promise<void> {
  await db
    .collection('achievements')
    .doc(id)
    .update({ ...data, updatedAt: FieldValue.serverTimestamp() });
}

export async function deleteAchievement(id: string): Promise<void> {
  await db.collection('achievements').doc(id).delete();
}

// ---------- Experience ----------

function toExperience(id: string, data: DocumentData): Experience {
  return {
    id,
    company: data.company,
    role: data.role,
    period: data.period,
    description: data.description,
    order: data.order ?? 0,
  };
}

export async function getExperience(): Promise<Experience[]> {
  const snapshot = await db.collection('experience').orderBy('order', 'asc').get();
  return snapshot.docs.map((doc) => toExperience(doc.id, doc.data()));
}

export async function getExperienceEntry(id: string): Promise<Experience | null> {
  const doc = await db.collection('experience').doc(id).get();
  if (!doc.exists) return null;
  return toExperience(doc.id, doc.data()!);
}

export async function createExperience(data: CreateInput<ExperienceInput>): Promise<string> {
  const order = await nextOrder('experience');
  const ref = await db.collection('experience').add({
    ...data,
    order,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });
  return ref.id;
}

export async function updateExperience(id: string, data: UpdateInput<ExperienceInput>): Promise<void> {
  await db
    .collection('experience')
    .doc(id)
    .update({ ...data, updatedAt: FieldValue.serverTimestamp() });
}

export async function deleteExperience(id: string): Promise<void> {
  await db.collection('experience').doc(id).delete();
}

// ---------- About / hero settings ----------

export async function getAboutSettings(): Promise<AboutSettings> {
  const doc = await db.collection('settings').doc('about').get();
  if (!doc.exists) return DEFAULT_ABOUT;
  const data = doc.data() ?? {};
  return {
    name: data.name ?? DEFAULT_ABOUT.name,
    bio: data.bio ?? DEFAULT_ABOUT.bio,
    resumeUrl: data.resumeUrl ?? DEFAULT_ABOUT.resumeUrl,
    githubUrl: data.githubUrl ?? DEFAULT_ABOUT.githubUrl,
    linkedinUrl: data.linkedinUrl ?? DEFAULT_ABOUT.linkedinUrl,
    email: data.email ?? DEFAULT_ABOUT.email,
    profileImageUrl: data.profileImageUrl ?? DEFAULT_ABOUT.profileImageUrl,
  };
}

export async function updateAboutSettings(data: Partial<AboutSettings>): Promise<void> {
  await db
    .collection('settings')
    .doc('about')
    .set({ ...data, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
}
