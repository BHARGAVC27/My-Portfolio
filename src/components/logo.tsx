import { TerminalSquare } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        'group flex items-center gap-2 text-lg font-bold text-foreground transition-colors hover:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-md',
        className
      )}
    >
      <TerminalSquare className="h-6 w-6 text-primary transition-transform duration-300 group-hover:rotate-12" />
      <span className="font-headline">Apex Portfolio</span>
    </Link>
  );
}
