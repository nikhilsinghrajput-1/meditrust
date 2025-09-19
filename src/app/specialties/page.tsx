import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { specialties } from '@/lib/data';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function SpecialtiesPage() {
  return (
    <div className="bg-secondary">
        <div className="container py-12">
            <div className="flex flex-col items-center text-center mb-12">
                <h1 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
                    Our Medical Specialties
                </h1>
                <p className="max-w-[700px] text-muted-foreground md:text-xl mt-4">
                    Explore our comprehensive range of medical fields. Our expert teams are dedicated to every aspect of your health.
                </p>
                <div className="mt-8 w-full max-w-lg">
                    <Input type="search" placeholder="Search for a specialty..." className="h-12 text-base"/>
                </div>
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
                    <CardFooter>
                        <Link href="/book-appointment" className="text-sm font-semibold text-primary hover:underline">
                        Book Now <ArrowRight className="inline h-4 w-4" />
                        </Link>
                    </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    </div>
  );
}
