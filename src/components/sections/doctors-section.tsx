import { doctors } from '@/lib/data';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Star } from 'lucide-react';

export default function DoctorsSection() {
  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="container">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
            Meet Our Physicians
          </h2>
          <p className="max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Our board-certified doctors are dedicated to providing personalized and compassionate care.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {doctors.map((doctor, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full flex flex-col">
                    <CardHeader className="items-center">
                      <div className="relative h-32 w-32 rounded-full overflow-hidden">
                        <Image
                          src={doctor.image}
                          alt={`Portrait of ${doctor.name}`}
                          data-ai-hint={doctor.imageHint}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="flex-grow text-center">
                      <h3 className="text-xl font-headline font-bold">{doctor.name}</h3>
                      <p className="text-primary font-semibold">{doctor.specialty}</p>
                      <p className="text-sm text-muted-foreground mt-2">{doctor.bio}</p>
                       <div className="flex items-center justify-center mt-4 gap-1">
                        {[...Array(5)].map((_, i) => (
                           <Star key={i} className={`h-5 w-5 ${i < Math.floor(doctor.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                        ))}
                        <span className="ml-2 text-sm font-medium text-muted-foreground">
                            {doctor.rating.toFixed(1)}/5.0
                        </span>
                       </div>
                    </CardContent>
                    <CardFooter className="justify-center">
                      <Button asChild>
                        <Link href="/book-appointment">Book with {doctor.name.split(' ')[1]}</Link>
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
         <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
                <Link href="/doctors">
                    See All Doctors
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
