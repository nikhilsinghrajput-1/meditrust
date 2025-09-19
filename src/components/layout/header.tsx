'use client';

import Link from 'next/link';
import { Menu, Siren } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@/components/ui/sheet';

const navLinks = [
  { href: '/specialties', label: 'Specialties' },
  { href: '/doctors', label: 'Find a Doctor' },
  { href: '/symptom-checker', label: 'Symptom Checker' },
  { href: '/insurance', label: 'Insurance' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleEmergencyClick = () => {
    // You can customize this based on your needs
    window.location.href = 'tel:911'; // or your emergency number
    // Alternative: redirect to emergency page
    // window.location.href = '/emergency';
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-auto flex items-center gap-4">
          <Link href="/" className="flex items-center space-x-2">
            <Logo className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              MediTrust Digital
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-6 text-sm lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-foreground/60 transition-colors hover:text-foreground/80 focus:text-foreground/80 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-4 ml-4">
          <Button asChild className="hidden sm:flex">
            <Link href="/book-appointment">Book Now</Link>
          </Button>

          <Button
            variant="destructive"
            onClick={handleEmergencyClick}
            className="focus:ring-2 focus:ring-destructive focus:ring-offset-2"
            aria-label="Emergency - Call for immediate medical assistance"
          >
            <Siren className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">EMERGENCY</span>
          </Button>

          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button
                variant="outline"
                size="icon"
                aria-label="Open mobile navigation menu"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <SheetHeader>
                <Link
                  href="/"
                  className="flex items-center"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="MediTrust Digital - Home"
                >
                  <Logo className="h-6 w-6 text-primary" />
                  <span className="ml-2 font-bold font-headline">MediTrust Digital</span>
                </Link>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-4" aria-label="Mobile navigation">
                {[...navLinks, { href: '/book-appointment', label: 'Book Now' }].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground focus:text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
