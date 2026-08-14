import { config } from 'dotenv';
config({ path: '.env.local' });

import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { achievements, education, experience, projects } from '../src/lib/data';

const app =
  getApps()[0] ??
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    }),
  });

const db = getFirestore(app);

const ABOUT = {
  name: 'C Bhargav',
  bio: 'I am a third-year student with a strong academic record and a passion for building innovative projects. I thrive on solving complex problems and leveraging technology to create practical, real-world solutions.',
  resumeUrl: '/resume.pdf',
  githubUrl: 'https://github.com/BHARGAVC27',
  linkedinUrl: 'https://www.linkedin.com/in/bhargavc05/',
  email: 'bhargave2005@gmail.com',
  profileImageUrl: '/images/my-image.jpg',
};

async function seed() {
  const batch = db.batch();
  const timestamps = { createdAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() };

  for (const { id, ...rest } of projects) {
    batch.set(db.collection('projects').doc(id), { ...rest, ...timestamps });
  }
  for (const { id, ...rest } of education) {
    batch.set(db.collection('education').doc(id), { ...rest, ...timestamps });
  }
  for (const { id, ...rest } of achievements) {
    batch.set(db.collection('achievements').doc(id), { ...rest, ...timestamps });
  }
  for (const { id, ...rest } of experience) {
    batch.set(db.collection('experience').doc(id), { ...rest, ...timestamps });
  }
  batch.set(db.collection('settings').doc('about'), {
    ...ABOUT,
    updatedAt: FieldValue.serverTimestamp(),
  });

  await batch.commit();

  console.log(
    `Seeded ${projects.length} projects, ${education.length} education entries, ${achievements.length} achievements, ${experience.length} experience entries, and the about section.`
  );
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Seeding failed:', err);
    process.exit(1);
  });
