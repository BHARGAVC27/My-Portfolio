import { Copyright } from 'lucide-react';
import Logo from '@/components/logo';

export default function Footer() {
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row">
          <Logo />
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Copyright className="h-4 w-4" /> 
            {new Date().getFullYear()} Apex Portfolio. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
