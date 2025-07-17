import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Download } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:py-24 lg:py-32">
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
                <Link href="/projects">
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
      </div>
    </div>
  );
}
