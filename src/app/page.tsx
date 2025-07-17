import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Download, Mail, Phone, MapPin, GraduationCap, Award } from 'lucide-react';
import { projects, education, achievements } from '@/lib/data';
import ProjectCard from '@/components/project-card';
import { type Project } from '@/lib/types';
import ContactForm from '@/components/contact-form';

export default function HomePage() {
  return (
    <div className="bg-background">
      <section id="about" className="container mx-auto px-4 py-16 sm:py-24 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="flex justify-center lg:order-last">
            <Card className="w-full max-w-sm overflow-hidden rounded-xl shadow-2xl transition-transform duration-300 hover:scale-105">
              <CardContent className="p-0">
                <Image
                  src="https://placehold.co/400x400.png"
                  alt="Student's Profile Picture"
                  width={400}
                  height={400}
                  className="h-full w-full object-cover"
                  data-ai-hint="professional headshot"
                />
              </CardContent>
            </Card>
          </div>
          <div className="text-center lg:text-left">
            <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl md:text-6xl">
              Apex Portfolio
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground mx-auto lg:mx-0">
              A dedicated and innovative student with a passion for developing solutions that make a difference. Exploring the intersection of technology and user-centric design.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="#projects">
                  View My Work <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <a href="/resume.pdf" download>
                  Download Resume <Download className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="bg-background py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
              My Work
            </h2>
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
      </section>

      <section id="education" className="bg-background py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
              Education & Achievements
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              My academic journey and the milestones I've achieved along the way.
            </p>
          </div>

          <div className="mt-12">
            <h3 className="mb-8 flex items-center justify-center gap-3 text-center font-headline text-3xl font-semibold text-foreground md:text-left">
              <GraduationCap className="h-8 w-8 text-primary" />
              Academic History
            </h3>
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
          </div>

          <div className="mt-16">
            <h3 className="mb-8 flex items-center justify-center gap-3 text-center font-headline text-3xl font-semibold text-foreground md:text-left">
              <Award className="h-8 w-8 text-primary" />
              Honors & Awards
            </h3>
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
          </div>
        </div>
      </section>

      <section id="contact" className="bg-background py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
              Get In Touch
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              I'm open to new opportunities and collaborations. Feel free to reach out.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="rounded-lg border bg-card p-8">
              <h3 className="font-headline text-2xl font-semibold text-foreground">Contact Form</h3>
              <p className="mt-2 text-muted-foreground">Send a message directly to my inbox.</p>
              <ContactForm />
            </div>

            <div className="space-y-8">
               <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Email</h3>
                  <p className="text-muted-foreground">Direct line for all inquiries.</p>
                  <a href="mailto:hello@apexportfolio.com" className="text-primary hover:underline">
                    hello@apexportfolio.com
                  </a>
                </div>
              </div>
               <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Phone</h3>
                  <p className="text-muted-foreground">Available for calls during business hours.</p>
                  <a href="tel:+1234567890" className="text-primary hover:underline">
                    +1 (234) 567-890
                  </a>
                </div>
              </div>
               <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Location</h3>
                  <p className="text-muted-foreground">Based in Tech City, USA.</p>
                  <p className="text-primary">Open to remote opportunities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
