import { insurancePartners } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function InsurancePage() {
  return (
    <div className="bg-secondary">
        <div className="container py-12">
            <div className="flex flex-col items-center text-center mb-12">
                <h1 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
                    Accepted Insurance Plans
                </h1>
                <p className="max-w-[700px] text-muted-foreground md:text-xl mt-4">
                    We partner with a wide range of insurance providers. Find your provider below to see how we can help you.
                </p>
                 <div className="mt-8 w-full max-w-lg">
                    <Input type="search" placeholder="Search for your insurance provider..." className="h-12 text-base"/>
                </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {insurancePartners.map((partner) => (
                    <Card key={partner.name} className="flex items-center justify-center p-6 hover:shadow-md transition-shadow">
                        <div className="relative h-20 w-40">
                            <Image
                                src={partner.logoUrl}
                                alt={`${partner.name} logo`}
                                data-ai-hint={partner.imageHint}
                                fill
                                className="object-contain"
                            />
                        </div>
                    </Card>
                ))}
                 {/* Add more placeholder cards for a fuller look */}
                 {[...Array(8)].map((_, i) => (
                     <Card key={i} className="flex items-center justify-center p-6 bg-muted/50">
                        <div className="h-20 w-40 flex items-center justify-center">
                            <span className="text-muted-foreground">Provider Logo</span>
                        </div>
                     </Card>
                 ))}
            </div>
        </div>
    </div>
  );
}
