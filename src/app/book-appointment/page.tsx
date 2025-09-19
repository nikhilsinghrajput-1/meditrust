'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { getBookingSuggestion } from './actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, Loader2, PartyPopper } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const availableDoctors = ['Any Available', 'Dr. Emily Carter', 'Dr. Ben Hanson', 'Dr. Olivia Chen'];
const preferredDays = ['Weekdays', 'Weekends', 'Any Day'];
const preferredTimes = ['Morning', 'Afternoon', 'Evening', 'Any Time'];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Getting Suggestion...
        </>
      ) : (
        'Find Appointment'
      )}
    </Button>
  );
}

export default function BookAppointmentPage() {
  const { toast } = useToast();
  const initialState = { suggestion: null, error: null };
  const [state, formAction] = useActionState(getBookingSuggestion, initialState);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl text-primary text-center">
          Smart Appointment Booking
        </h1>
        <p className="mt-4 text-muted-foreground md:text-xl text-center">
          Describe your symptoms, and our AI will suggest the best appointment slot for you.
        </p>

        <Card className="mt-8">
          <form action={formAction}>
            <CardHeader>
              <CardTitle>Describe your needs</CardTitle>
              <CardDescription>
                The more details you provide, the better our suggestion will be.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="symptoms">Symptoms</Label>
                <Textarea
                  id="symptoms"
                  name="symptoms"
                  placeholder="e.g., 'I have a persistent cough, fever, and shortness of breath...'"
                  required
                  rows={4}
                />
              </div>

              <div>
                <Label>Available Doctors</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {availableDoctors.map((doctor) => (
                    <div key={doctor} className="flex items-center space-x-2">
                      <Checkbox id={`doc-${doctor}`} name="availableDoctors" value={doctor} />
                      <Label htmlFor={`doc-${doctor}`} className="font-normal">{doctor}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Preferred Days</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {preferredDays.map((day) => (
                    <div key={day} className="flex items-center space-x-2">
                      <Checkbox id={`day-${day}`} name="preferredDays" value={day} />
                      <Label htmlFor={`day-${day}`} className="font-normal">{day}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Preferred Times</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {preferredTimes.map((time) => (
                    <div key={time} className="flex items-center space-x-2">
                      <Checkbox id={`time-${time}`} name="preferredTimes" value={time} />
                      <Label htmlFor={`time-${time}`} className="font-normal">{time}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>

        {state.suggestion && (
          <Alert className="mt-8 bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
            <PartyPopper className="h-4 w-4 !text-green-600" />
            <AlertTitle className="text-green-800 dark:text-green-300 font-headline">
              We found a spot for you!
            </AlertTitle>
            <AlertDescription className="text-green-700 dark:text-green-400">
              <p className="font-bold text-lg mt-2">
                {state.suggestion.suggestedAppointmentTime}
              </p>
              <div className="mt-4 flex items-start gap-3 bg-green-100 dark:bg-green-900/50 p-3 rounded-md">
                 <Lightbulb className="h-5 w-5 flex-shrink-0 text-green-600 mt-1" />
                 <div>
                    <h4 className="font-semibold">Reasoning:</h4>
                    <p className="text-sm">{state.suggestion.reasoning}</p>
                 </div>
              </div>
              <Button className="mt-4 w-full">Confirm This Appointment</Button>
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
}
