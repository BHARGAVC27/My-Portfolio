import AdminDashboard from '@/components/admin/admin-dashboard';
import { getAboutSettings, getAchievements, getEducation, getExperience, getProjects } from '@/lib/cms';

export const metadata = {
  title: 'Admin | My Portfolio',
};

export default async function AdminPage() {
  const [projects, education, achievements, experience, about] = await Promise.all([
    getProjects(),
    getEducation(),
    getAchievements(),
    getExperience(),
    getAboutSettings(),
  ]);

  return (
    <AdminDashboard
      projects={projects}
      education={education}
      achievements={achievements}
      experience={experience}
      about={about}
    />
  );
}
