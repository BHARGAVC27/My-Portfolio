import Image from 'next/image';
import { type Project } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from './ui/button';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const { id, title, description, imageUrl, technologies, imageHint } = project;

  return (
    <Link href={`/projects/${id}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 flex flex-col bg-card">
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
        <CardHeader className="flex-1">
          <div className="flex justify-between items-start">
            <CardTitle className="font-headline text-xl group-hover:text-primary">{title}</CardTitle>
            <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:text-primary group-hover:rotate-45" />
          </div>
          <CardDescription className="pt-2">{description}</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-wrap gap-2 mt-auto">
                {technologies.map((tech) => (
                <Badge key={tech} variant="secondary">{tech}</Badge>
                ))}
            </div>
        </CardContent>
      </Card>
    </Link>
  );
}
