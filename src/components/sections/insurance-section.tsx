import { insurancePartners } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '../ui/button';

export default function InsuranceSection() {
  return (
    <section id="insurance" className="py-16 lg:py-24 bg-secondary">
      <div className="container">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
            Insurance Partners
          </h2>
          <p className="max-w-[700px] text-muted-foreground md:text-xl mt-4">
            We partner with a wide range of insurance providers to make your care accessible and affordable.
          </p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-8">
          {insurancePartners.map((partner) => (
            <div key={partner.name} className="relative h-16 w-36">
              <Image
                src={partner.logoUrl}
                alt={`${partner.name} logo`}
                data-ai-hint={partner.imageHint}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline">
            <Link href="/insurance">
              View All Accepted Plans
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
