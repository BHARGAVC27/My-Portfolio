import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getProject, getProjects } from '@/lib/cms';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Globe, Github } from 'lucide-react';
import Link from 'next/link';
import AISuggestions from '@/components/ai-suggestions';

type ProjectPageProps = {
  params: Promise<{ id: string }>;
};

export const dynamicParams = true;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = await getProject(id);
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }
  return {
    title: `${project.title} | My Portfolio`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    notFound();
  }

  const { title, longDescription, technologies, imageUrl, outcome, liveUrl, repoUrl, imageHint } = project;

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-center font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
            {title}
          </h1>

          <div className="my-8 overflow-hidden rounded-lg border shadow-lg">
            <Image
              src={imageUrl}
              alt={title}
              width={1200}
              height={675}
              className="h-full w-full object-cover"
              data-ai-hint={imageHint}
            />
          </div>

          <div className="prose prose-lg max-w-none dark:prose-invert">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
              <div className="md:col-span-2">
                <h2 className="font-headline text-2xl font-semibold">About the Project</h2>
                <p className="text-muted-foreground">{longDescription}</p>

                <h2 className="mt-8 font-headline text-2xl font-semibold">Outcome</h2>
                <p className="text-muted-foreground">{outcome}</p>
              </div>

              <div>
                <div className="rounded-lg border bg-card p-6">
                  <h3 className="mb-4 font-headline text-xl font-semibold">Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">{tech}</Badge>
                    ))}
                  </div>

                  {(liveUrl || repoUrl) && (
                    <>
                      <h3 className="mb-4 mt-6 font-headline text-xl font-semibold">Links</h3>
                      <div className="flex flex-col space-y-3">
                        {liveUrl && (
                          <Button asChild variant="outline">
                            <Link href={liveUrl} target="_blank" rel="noopener noreferrer">
                              <Globe className="mr-2 h-4 w-4" /> Live Demo
                            </Link>
                          </Button>
                        )}
                        {repoUrl && (
                          <Button asChild variant="outline">
                            <Link href={repoUrl} target="_blank" rel="noopener noreferrer">
                              <Github className="mr-2 h-4 w-4" /> Source Code
                            </Link>
                          </Button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16">
            <AISuggestions projectDescription={longDescription} />
          </div>
        </div>
      </div>
    </div>
  );
}
