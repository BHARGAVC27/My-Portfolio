import { getProjects } from '@/lib/cms';
import ProjectCard from '@/components/project-card';
import { type Project } from '@/lib/types';

export const metadata = {
  title: 'Projects | My Portfolio',
  description: 'A collection of academic and personal projects.',
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
            My Work
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Here are some of the projects I'm proud to have worked on. Each one represents a unique challenge and a learning opportunity.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {projects.map((project: Project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
