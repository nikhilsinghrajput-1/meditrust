import { Button } from '@/components/ui/button';
import { placeholderImages } from '@/lib/placeholder-images';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const features = [
  'Advanced Diagnostic Equipment',
  'Telemedicine Capabilities',
  'Electronic Health Records',
  'AI-Assisted Diagnosis Tools',
  'Joint Commission Accredited',
];

export default function FacilitiesSection() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
            State-of-the-Art Facilities
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Our modern, welcoming facilities are equipped with the latest technology to ensure you receive the best care possible.
          </p>
          <ul className="mt-8 space-y-4">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-3">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <span className="font-medium text-lg">{feature}</span>
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-8">
            <Link href="#">Take a Virtual Tour</Link>
          </Button>
        </div>
        <div className="relative min-h-[300px] md:min-h-[450px] w-full overflow-hidden rounded-lg shadow-lg">
          <Image
            src={placeholderImages.facility.imageUrl}
            alt="Modern interior of a medical facility"
            data-ai-hint={placeholderImages.facility.imageHint}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
