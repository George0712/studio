import Link from 'next/link';
import { Mountain, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Mountain className="h-6 w-6" />
          <span className="font-headline text-lg">Granite Mesa</span>
        </div>
        <p className="text-sm text-center sm:text-left text-primary-foreground/80">
          © {new Date().getFullYear()} Granite Mesa. Todos los derechos reservados.
        </p>
        <div className="flex items-center gap-4">
          <Link href="#" aria-label="Facebook" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
            <Facebook className="h-5 w-5" />
          </Link>
          <Link href="#" aria-label="Instagram" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
            <Instagram className="h-5 w-5" />
          </Link>
          <Link href="#" aria-label="Twitter" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
            <Twitter className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
