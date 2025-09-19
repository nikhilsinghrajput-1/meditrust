import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import Logo from '@/components/logo';

const footerLinks = {
  company: [
    { href: '#', label: 'About Us' },
    { href: '#', label: 'Careers' },
    { href: '#', label: 'Press' },
    { href: '/#insurance', label: 'Insurance Partners' },
  ],
  patients: [
    { href: '/doctors', label: 'Find a Doctor' },
    { href: '/book-appointment', label: 'Book Appointment' },
    { href: '#', label: 'Patient Portal' },
    { href: '/symptom-checker', label: 'Symptom Checker' },
  ],
  resources: [
    { href: '#', label: 'Blog' },
    { href: '#', label: 'Health Library' },
    { href: '#', label: 'FAQs' },
    { href: '#', label: 'Contact Us' },
  ],
};

const socialLinks = [
  { href: '#', icon: Facebook, label: 'Facebook' },
  { href: '#', icon: Twitter, label: 'Twitter' },
  { href: '#', icon: Linkedin, label: 'LinkedIn' },
  { href: '#', icon: Instagram, label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">
                MediTrust Digital
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Your Health, Our Priority.
            </p>
            <div className="mt-6 flex space-x-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>
          <FooterLinkGroup title="Company" links={footerLinks.company} />
          <FooterLinkGroup title="For Patients" links={footerLinks.patients} />
          <FooterLinkGroup title="Resources" links={footerLinks.resources} />
        </div>
        <div className="mt-12 border-t pt-8 text-sm text-muted-foreground">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p>&copy; {new Date().getFullYear()} MediTrust Digital. All Rights Reserved.</p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-primary">Privacy Policy</Link>
              <Link href="#" className="hover:text-primary">Terms of Service</Link>
              <Link href="#" className="hover:text-primary">Accessibility</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h3 className="font-headline font-bold uppercase tracking-wider">
        {title}
      </h3>
      <ul className="mt-4 space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-muted-foreground hover:text-primary"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
