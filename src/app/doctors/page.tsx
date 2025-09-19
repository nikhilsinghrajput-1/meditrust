import { doctors, DoctorProfile } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

function DoctorCard({ doctor }: { doctor: DoctorProfile }) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative h-56 w-full">
            <Image
                src={doctor.image}
                alt={`Portrait of ${doctor.name}`}
                data-ai-hint={doctor.imageHint}
                fill
                className="object-cover"
            />
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <h3 className="text-xl font-headline font-bold">{doctor.name}</h3>
        <p className="text-primary font-semibold">{doctor.specialty}</p>
        <p className="text-sm mt-2 text-muted-foreground">{doctor.experience} years of experience</p>
        <CardDescription className="mt-4 text-sm">{doctor.bio}</CardDescription>
        <div className="flex items-center mt-4 gap-1">
            {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < Math.floor(doctor.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
            ))}
            <span className="ml-2 text-sm font-medium text-muted-foreground">
                {doctor.rating.toFixed(1)}/5.0
            </span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href="/book-appointment">Book Appointment</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}


export default function DoctorsPage() {
  return (
    <div className="bg-secondary">
      <div className="container py-12">
        <div className="flex flex-col items-center text-center mb-12">
          <h1 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
            Find Your Doctor
          </h1>
          <p className="max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Search our directory of world-class physicians to find the right care for you.
          </p>
          <div className="mt-8 w-full max-w-lg">
             <Input type="search" placeholder="Search by name, specialty, condition..." className="h-12 text-base"/>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map(doctor => (
                <DoctorCard key={doctor.name} doctor={doctor} />
            ))}
        </div>
      </div>
    </div>
  );
}
