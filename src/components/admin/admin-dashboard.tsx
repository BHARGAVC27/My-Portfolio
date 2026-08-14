'use client';

import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AboutTab from '@/components/admin/about-tab';
import AchievementsTab from '@/components/admin/achievements-tab';
import EducationTab from '@/components/admin/education-tab';
import ExperienceTab from '@/components/admin/experience-tab';
import ProjectsTab from '@/components/admin/projects-tab';
import type { AboutSettings, Achievement, Education, Experience, Project } from '@/lib/types';

type AdminDashboardProps = {
  projects: Project[];
  education: Education[];
  achievements: Achievement[];
  experience: Experience[];
  about: AboutSettings;
};

export default function AdminDashboard({
  projects,
  education,
  achievements,
  experience,
  about,
}: AdminDashboardProps) {
  const router = useRouter();

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">Portfolio Admin</h1>
          <p className="text-muted-foreground">Manage the content shown on your live site.</p>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" /> Log out
        </Button>
      </div>

      <Tabs defaultValue="projects">
        <TabsList>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="experience">Experience</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="about">About</TabsTrigger>
        </TabsList>
        <TabsContent value="projects" className="mt-6">
          <ProjectsTab projects={projects} />
        </TabsContent>
        <TabsContent value="experience" className="mt-6">
          <ExperienceTab experience={experience} />
        </TabsContent>
        <TabsContent value="education" className="mt-6">
          <EducationTab education={education} />
        </TabsContent>
        <TabsContent value="achievements" className="mt-6">
          <AchievementsTab achievements={achievements} />
        </TabsContent>
        <TabsContent value="about" className="mt-6">
          <AboutTab about={about} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
