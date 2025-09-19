import { trustSignals } from '@/lib/data';

export default function TrustSignalsBar() {
  return (
    <section className="bg-background border-y">
      <div className="container py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-8 gap-x-4 text-center justify-items-center">
          {trustSignals.map((signal) => (
            <div
              key={signal.text}
              className="flex flex-col items-center gap-2"
            >
              {signal.icon}
              <div className="font-bold font-headline text-2xl text-foreground">
                {signal.value}
              </div>
              <p className="text-sm text-muted-foreground">{signal.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
