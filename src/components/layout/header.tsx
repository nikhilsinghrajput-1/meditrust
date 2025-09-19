'use client';

import Link from 'next/link';
import { Menu, Siren, X } from 'lucide-react';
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
          <nav className="hidden items-center gap-6 text-sm lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-medium text-foreground/60 transition-colors hover:text-foreground/80"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center justify-end gap-4">
           <Button asChild className='hidden sm:flex' variant="accent">
              <Link href="/book-appointment">Book Now</Link>
            </Button>
          <Button variant="destructive" asChild>
            <Link href="#">
              <Siren className="mr-2 h-4 w-4" />
              EMERGENCY
            </Link>
          </Button>
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <Link
                  href="/"
                  className="flex items-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Logo className="h-6 w-6 text-primary" />
                  <span className="ml-2 font-bold font-headline">MediTrust Digital</span>
                </Link>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-4">
                {[...navLinks, {href: '/book-appointment', label: 'Book Now'}].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
