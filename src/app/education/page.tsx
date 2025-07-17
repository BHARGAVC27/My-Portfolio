import { education, achievements } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GraduationCap, Award } from 'lucide-react';

export const metadata = {
  title: 'Education & Achievements | Apex Portfolio',
  description: 'Details of academic background, qualifications, scholarships, and awards.',
};

export default function EducationPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
            Education & Achievements
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            My academic journey and the milestones I've achieved along the way.
          </p>
        </div>

        <section className="mt-12">
          <h2 className="mb-8 flex items-center gap-3 text-center font-headline text-3xl font-semibold text-foreground md:text-left">
            <GraduationCap className="h-8 w-8 text-primary" />
            Academic History
          </h2>
          <div className="grid gap-8 md:grid-cols-1">
            {education.map((edu) => (
              <Card key={edu.id} className="transition-shadow duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <CardTitle className="font-headline text-xl">{edu.institution}</CardTitle>
                    <p className="text-sm text-muted-foreground">{edu.period}</p>
                  </div>
                  <CardDescription className="pt-1 text-base font-medium text-primary">{edu.degree}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{edu.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="mb-8 flex items-center gap-3 text-center font-headline text-3xl font-semibold text-foreground md:text-left">
            <Award className="h-8 w-8 text-primary" />
            Honors & Awards
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((ach) => (
              <Card key={ach.id} className="transition-shadow duration-300 hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{ach.title}</CardTitle>
                  <CardDescription className="pt-1">
                    {ach.issuer} - {ach.date}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{ach.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
