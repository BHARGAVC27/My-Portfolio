import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getExperience } from '@/lib/cms';

export const metadata = {
  title: 'Experience | My Portfolio',
  description: 'Roles and internships.',
};

export default async function ExperiencePage() {
  const experience = await getExperience();

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
            Experience
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Roles and internships where I&apos;ve put what I&apos;ve learned into practice.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-6">
          {experience.length === 0 && (
            <p className="text-center text-muted-foreground">No experience listed yet.</p>
          )}
          {experience.map((exp) => (
            <Card key={exp.id} className="text-left">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="font-headline text-xl">{exp.role}</CardTitle>
                    <CardDescription className="pt-1 text-base font-medium text-primary">
                      {exp.company}
                    </CardDescription>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">{exp.period}</div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{exp.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
