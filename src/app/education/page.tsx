import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getEducation } from '@/lib/cms';

export const metadata = {
  title: 'Education | My Portfolio',
  description: 'Academic history and qualifications.',
};

export default async function EducationPage() {
  const education = await getEducation();

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
            Education
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            My academic journey and the milestones I&apos;ve achieved along the way.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-6">
          {education.map((edu) => (
            <Card key={edu.id} className="text-left">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="font-headline text-xl">{edu.institution}</CardTitle>
                    <CardDescription className="pt-1 text-base font-medium text-primary">
                      {edu.degree}
                    </CardDescription>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">{edu.period}</div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{edu.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
