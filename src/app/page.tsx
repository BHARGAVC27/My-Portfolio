import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Download, Mail, MapPin, GraduationCap, Award, Github, Linkedin } from 'lucide-react';
import { getAboutSettings, getAchievements, getEducation, getExperience, getProjects } from '@/lib/cms';
import ProjectCard from '@/components/project-card';
import { type Project } from '@/lib/types';
import ContactForm from '@/components/contact-form';

export default async function HomePage() {
  const [projects, education, achievements, experience, about] = await Promise.all([
    getProjects(),
    getEducation(),
    getAchievements(),
    getExperience(),
    getAboutSettings(),
  ]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1">
        <section id="about" className="w-full py-24 md:py-32 lg:py-40 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl xl:text-6xl/none">
                    {about.name}
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    {about.bio}
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="#projects">
                      View My Work
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                     <a href={about.resumeUrl} download>
                      Download Resume <Download className="ml-2 h-5 w-5" />
                    </a>
                  </Button>
                </div>
                 <div className="mt-4 flex space-x-4">
                  <Button asChild variant="outline" size="icon" className="rounded-full">
                    <a href={about.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                      <Github className="h-5 w-5" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="icon" className="rounded-full">
                    <a href={about.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="icon" className="rounded-full">
                    <a href={`mailto:${about.email}`} aria-label="Email">
                      <Mail className="h-5 w-5" />
                    </a>
                  </Button>
                </div>
              </div>
               <Image
                src={about.profileImageUrl}
                alt="Profile Picture"
                width={600}
                height={600}
                className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                data-ai-hint="portrait man"
              />
            </div>
          </div>
        </section>

        <section id="projects" className="w-full py-24 md:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                 <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">My Projects</div>
                <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">Crafting Digital Experiences</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Here are some of the projects I'm proud to have worked on. Each one represents a unique challenge and a learning opportunity.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-2">
              {projects.map((project: Project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {experience.length > 0 && (
          <section id="experience" className="w-full py-24 md:py-32">
            <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
              <div className="space-y-3">
                <h2 className="font-headline text-4xl font-bold tracking-tighter md:text-5xl">Experience</h2>
                <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Roles and internships where I've put what I've learned into practice.
                </p>
              </div>
              <div className="mx-auto w-full max-w-4xl pt-12">
                <div className="grid gap-6">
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
          </section>
        )}

        <section id="education" className="w-full py-24 md:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
               <h2 className="font-headline text-4xl font-bold tracking-tighter md:text-5xl">Education & Achievements</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                My academic journey and the milestones I've achieved along the way.
              </p>
            </div>
            <div className="mx-auto w-full max-w-4xl pt-12">
              <div className="grid gap-12">
                <div>
                  <h3 className="mb-6 flex items-center justify-center gap-3 text-2xl font-bold tracking-tighter sm:text-3xl font-headline">
                    <GraduationCap className="h-8 w-8 text-primary" />
                    Academic History
                  </h3>
                  <div className="grid gap-6">
                    {education.map((edu) => (
                      <Card key={edu.id} className="text-left">
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle className="font-headline text-xl">{edu.institution}</CardTitle>
                              <CardDescription className="pt-1 text-base font-medium text-primary">{edu.degree}</CardDescription>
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
                 <div>
                  <h3 className="mb-6 flex items-center justify-center gap-3 text-2xl font-bold tracking-tighter sm:text-3xl font-headline">
                    <Award className="h-8 w-8 text-primary" />
                    Honors & Awards
                  </h3>
                   <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                     {achievements.map((ach) => (
                       <Card key={ach.id} className="text-left">
                         <CardHeader>
                           <CardTitle className="font-headline text-xl">{ach.title}</CardTitle>
                           <CardDescription className="pt-1">{ach.issuer} - {ach.date}</CardDescription>
                         </CardHeader>
                         <CardContent>
                           <p className="text-sm text-muted-foreground">{ach.description}</p>
                         </CardContent>
                       </Card>
                     ))}
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="w-full py-24 md:py-32 border-t">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="font-headline text-4xl font-bold tracking-tighter md:text-5xl">Get in Touch</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Have a question or want to work together? Send me a message.
              </p>
            </div>
            <div className="mx-auto mt-12 w-full max-w-4xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8 text-left">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Email</h3>
                      <p className="text-muted-foreground">Direct line for all inquiries.</p>
                      <a href={`mailto:${about.email}`} className="font-medium text-primary hover:underline">
                        {about.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">Location</h3>
                      <p className="text-muted-foreground">Based in Bengaluru. Open to remote opportunities.</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-lg border bg-card p-8 text-left">
                  <h3 className="font-headline text-2xl font-semibold text-foreground">Contact Form</h3>
                  <p className="mt-2 text-muted-foreground">Send a message directly to my inbox.</p>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
