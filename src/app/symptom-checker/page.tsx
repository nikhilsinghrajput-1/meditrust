'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { getSymptomAnalysis } from './actions';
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
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { HeartPulse, Loader2, ShieldAlert } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing Symptoms...
        </>
      ) : (
        'Analyze Symptoms'
      )}
    </Button>
  );
}

export default function SymptomCheckerPage() {
  const { toast } = useToast();
  const initialState = { analysis: null, error: null };
  const [state, formAction] = useActionState(getSymptomAnalysis, initialState);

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
          AI Symptom Checker
        </h1>
        <p className="mt-4 text-muted-foreground md:text-xl text-center">
          Get instant triage advice and find the right specialist. <br/>
          <span className="text-sm">This tool is for informational purposes only and is not a substitute for professional medical advice.</span>
        </p>

        <Card className="mt-8">
          <form action={formAction}>
            <CardHeader>
              <CardTitle>Describe your symptoms</CardTitle>
              <CardDescription>
                Please provide as much detail as possible for the most accurate analysis.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="symptoms">Symptoms</Label>
                <Textarea
                  id="symptoms"
                  name="symptoms"
                  placeholder="e.g., 'For the past 3 days, I've had a sharp pain in my lower back, especially when I bend over. It gets worse in the morning...'"
                  required
                  rows={5}
                />
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>

        {state.analysis && (
          <div className="mt-8 space-y-6">
            <Alert className="bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800">
                <ShieldAlert className="h-4 w-4 !text-blue-600" />
                <AlertTitle className="text-blue-800 dark:text-blue-300 font-headline">
                    Triage Advice
                </AlertTitle>
                <AlertDescription className="text-blue-700 dark:text-blue-400">
                    {state.analysis.triageAdvice}
                </AlertDescription>
            </Alert>

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <HeartPulse className="h-5 w-5 text-primary" />
                        Suggested Specialties
                    </CardTitle>
                    <CardDescription>
                        Based on your symptoms, consider consulting with a specialist in one of the following fields.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {state.analysis.suggestedSpecialties.split(',').map(s => s.trim()).map(specialty => (
                            <Badge key={specialty} variant="secondary" className="text-base px-3 py-1">{specialty}</Badge>
                        ))}
                    </div>
                </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
