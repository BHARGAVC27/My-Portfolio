import ContactForm from '@/components/contact-form';
import { Mail, Phone, MapPin } from 'lucide-react';

export const metadata = {
  title: 'Contact | Apex Portfolio',
  description: 'Get in touch for collaborations, questions, or opportunities.',
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
            Get In Touch
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            I'm open to new opportunities and collaborations. Feel free to reach out.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="rounded-lg border bg-card p-8">
            <h2 className="font-headline text-2xl font-semibold text-foreground">Contact Form</h2>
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
    </div>
  );
}
