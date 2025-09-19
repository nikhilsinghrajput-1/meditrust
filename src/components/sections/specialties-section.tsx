import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { specialties } from '@/lib/data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function SpecialtiesSection() {
  return (
    <section id="specialties" className="py-16 lg:py-24 bg-background">
      <div className="container">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
            Our Medical Specialties
          </h2>
          <p className="max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Comprehensive care across a wide range of medical fields. Our expert teams are here to support your health journey.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialties.map((specialty) => (
            <Card
              key={specialty.name}
              className="flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <CardHeader className="flex-row items-center gap-4">
                {specialty.icon}
                <CardTitle className="font-headline text-xl">
                  {specialty.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{specialty.description}</CardDescription>
              </CardContent>
              <div className="p-6 pt-0">
                 <Link href="/book-appointment" className="text-sm font-semibold text-primary hover:underline">
                  Book Now <ArrowRight className="inline h-4 w-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
                <Link href="/specialties">
                    View All Specialties
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
