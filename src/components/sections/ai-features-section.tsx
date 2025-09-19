import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AiFeaturesSection() {
  return (
    <section id="ai-features" className="py-16 lg:py-24 bg-secondary">
      <div className="container">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
            AI-Powered Patient Tools
          </h2>
          <p className="max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Leverage our intelligent tools to make informed decisions about your health and schedule appointments with ease.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <Card className="overflow-hidden flex flex-col">
            <div className="relative h-56 w-full">
              <Image
                src={placeholderImages.symptomChecker.imageUrl}
                alt="AI Symptom Checker"
                data-ai-hint={placeholderImages.symptomChecker.imageHint}
                fill
                className="object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">AI Symptom Checker</CardTitle>
              <CardDescription>
                Concerned about a symptom? Get instant triage advice and find the right specialist.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow" />
            <div className="p-6 pt-0">
              <Button asChild>
                <Link href="/symptom-checker">
                  Check Symptoms <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>
          <Card className="overflow-hidden flex flex-col">
            <div className="relative h-56 w-full">
              <Image
                src={placeholderImages.smartBooking.imageUrl}
                alt="Smart Appointment Booking"
                data-ai-hint={placeholderImages.smartBooking.imageHint}
                fill
                className="object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Smart Appointment Booking</CardTitle>
              <CardDescription>
                Our AI suggests the best appointment times based on your needs and our doctors' availability.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow" />
            <div className="p-6 pt-0">
              <Button asChild>
                <Link href="/book-appointment">
                  Book Smarter <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
