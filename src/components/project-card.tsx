import Image from 'next/image';
import { type Project } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Globe, Github } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const { title, longDescription, imageUrl, technologies, imageHint, liveUrl, repoUrl, outcome } = project;

  return (
      <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary/50 flex flex-col">
        <div className="aspect-video overflow-hidden">
          <Image
            src={imageUrl}
            alt={title}
            width={600}
            height={400}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={imageHint}
          />
        </div>
        <CardHeader>
          <CardTitle className="font-headline text-2xl group-hover:text-primary">{title}</CardTitle>
          <CardDescription className="pt-2">{longDescription}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col flex-grow">
            <h3 className="font-headline text-lg font-semibold mt-4">Technologies</h3>
             <div className="flex flex-wrap gap-2 mt-2">
                {technologies.map((tech) => (
                <Badge key={tech} variant="secondary">{tech}</Badge>
                ))}
            </div>

            <h3 className="font-headline text-lg font-semibold mt-4">Outcome</h3>
            <p className="text-muted-foreground text-sm mt-2">{outcome}</p>

            {(liveUrl || repoUrl) && (
            <div className="mt-auto pt-6 flex flex-col space-y-3">
                <h3 className="font-headline text-lg font-semibold">Links</h3>
                <div className="flex space-x-3">
                    {liveUrl && (
                    <Button asChild variant="outline" size="sm">
                        <Link href={liveUrl} target="_blank" rel="noopener noreferrer">
                        <Globe className="mr-2 h-4 w-4" /> Live Demo
                        </Link>
                    </Button>
                    )}
                    {repoUrl && (
                    <Button asChild variant="outline" size="sm">
                        <Link href={repoUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" /> Source Code
                        </Link>
                    </Button>
                    )}
                </div>
            </div>
          )}
        </CardContent>
      </Card>
  );
}
