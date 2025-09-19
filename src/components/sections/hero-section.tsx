import { Button } from '@/components/ui/button';
import { placeholderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="w-full bg-secondary">
      <div className="container grid lg:grid-cols-2 gap-8 items-center py-12 md:py-24">
        <div className="flex flex-col items-start space-y-6">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary">
            Your Health, Our Priority
          </h1>
          <h2 className="text-2xl font-headline font-bold tracking-tighter text-foreground sm:text-3xl">
            Exceptional Care You Can Trust
          </h2>
          <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
            Award-winning multi-specialty healthcare with 25+ years of excellence. We are committed to providing you with accessible, transparent, and high-quality medical services.
          </p>
          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/book-appointment">Book Appointment Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/doctors">Find a Doctor</Link>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            HIPAA Compliant • JCI Accredited • 98% Patient Satisfaction
          </p>
        </div>
        <div className="relative h-64 md:h-96 w-full overflow-hidden rounded-lg shadow-lg">
          <Image
            src={placeholderImages.heroTeam.imageUrl}
            alt="A diverse team of medical professionals"
            data-ai-hint={placeholderImages.heroTeam.imageHint}
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
