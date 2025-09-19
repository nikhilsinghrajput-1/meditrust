import { Button } from '@/components/ui/button';
import { placeholderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="w-full relative">
       <div className="absolute inset-0 h-[600px] lg:h-[700px] xl:h-[800px] -z-10">
         <Image
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80"
            alt="A diverse team of medical professionals smiling and collaborating in a modern, well-lit healthcare facility, representing trust and expertise."
            data-ai-hint="medical team"
            fill
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
       </div>
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-8 text-center min-h-[600px] lg:min-h-[700px] xl:min-h-[800px] pt-24 pb-12">
            <div className="max-w-3xl">
                <h1 className="text-4xl font-headline font-extrabold tracking-tighter text-primary sm:text-5xl md:text-6xl lg:text-7xl">
                  Compassionate Care, Advanced Medicine
                </h1>
                <p className="mt-6 text-lg font-medium text-foreground/90 md:text-xl">
                  At MediTrust Digital, we combine 25+ years of medical excellence with a patient-first approach. Get world-class, personalized healthcare from specialists who truly care.
                </p>
            </div>
            <div className="flex flex-col gap-4 min-[400px]:flex-row">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-base font-bold shadow-lg transition-transform hover:scale-105">
                <Link href="/book-appointment">Book Your Appointment</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base font-bold bg-background/80 backdrop-blur-sm shadow-lg transition-transform hover:scale-105">
                <Link href="/doctors">Find a Specialist</Link>
              </Button>
            </div>
             <p className="text-sm font-semibold text-foreground/80 tracking-wide pt-4">
              HIPAA Compliant • JCI Accredited • 98% Patient Satisfaction
            </p>
        </div>
      </div>
    </section>
  );
}
