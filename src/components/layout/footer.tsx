import { Copyright } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-center text-center sm:flex-row sm:justify-between">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Copyright className="h-4 w-4" /> 
            {new Date().getFullYear()} Apex Portfolio. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
