'use client';

import { useState, useEffect, useTransition } from 'react';
import { createQuiz } from '@/lib/actions';
import { QuizSession } from '@/components/quiz/quiz-session';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, RefreshCw, Clock } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Header } from '@/components/header';
import type { GenerateQuizFromTopicOutput } from '@/ai/flows/generate-quiz-from-topic';

interface PageProps {
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  numberOfQuestions: number;
  questionTypes: ('multiple-choice' | 'true/false' | 'fill-in-the-blank')[];
}

function LoadingState() {
  return (
    <>
      <Header />
      <main>
        <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
          <div className="space-y-4 mb-8">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
          </div>
          <div className="space-y-6">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
          <div className="mt-8 flex justify-between">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
          </div>
          <p className="text-center text-muted-foreground mt-6 text-sm animate-pulse">
            Generating your quiz with AI... This may take a moment.
          </p>
        </div>
      </main>
    </>
  );
}

function QuizClientPage({ topic, difficulty, numberOfQuestions, questionTypes }: PageProps) {
  const [quiz, setQuiz] = useState<GenerateQuizFromTopicOutput | null>(null);
  const [errorType, setErrorType] = useState<'rate_limit' | 'overload' | 'unknown' | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [countdown, setCountdown] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  const generate = () => {
    setIsLoading(true);
    setErrorType(null);
    setErrorMessage('');
    setCountdown(0);
    startTransition(async () => {
      try {
        const data = await createQuiz({ topic, difficulty, numberOfQuestions, questionTypes });
        setQuiz(data ?? null);
      } catch (err: any) {
        try {
          const parsed = JSON.parse(err.message);
          setErrorType(parsed.type);
          setErrorMessage(parsed.message);
          if (parsed.type === 'rate_limit') {
            setCountdown(parsed.retryAfterSeconds ?? 60);
          }
        } catch {
          setErrorType('unknown');
          setErrorMessage(err.message || 'An unknown error occurred.');
        }
      } finally {
        setIsLoading(false);
      }
    });
  };

  useEffect(() => {
    generate();
  }, []);

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  if (isLoading || isPending) return <LoadingState />;

  if (quiz?.quiz) {
    return (
      <>
        <Header />
        <main>
          <QuizSession quiz={quiz.quiz} topic={topic} difficulty={difficulty} />
        </main>
      </>
    );
  }

  // Error state
  return (
    <>
      <Header />
      <main>
        <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
          <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>
              {errorType === 'rate_limit' ? '⏳ AI Rate Limit Reached' :
               errorType === 'overload' ? '🔄 AI Temporarily Overloaded' :
               'Error Generating Quiz'}
            </AlertTitle>
            <AlertDescription>
              <p className="mt-1">{errorMessage}</p>
              {errorType === 'rate_limit' && countdown > 0 && (
                <div className="flex items-center gap-2 mt-3 text-sm">
                  <Clock className="h-4 w-4" />
                  <span>Auto-retry in <strong>{countdown}s</strong>...</span>
                </div>
              )}
              <div className="mt-4 flex gap-2">
                <Button
                  onClick={generate}
                  disabled={errorType === 'rate_limit' && countdown > 0}
                  className="flex items-center gap-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  {errorType === 'rate_limit' && countdown > 0
                    ? `Wait ${countdown}s...`
                    : 'Try Again'}
                </Button>
                <Button asChild variant="outline">
                  <Link href="/home">Go Back</Link>
                </Button>
              </div>
            </AlertDescription>
          </Alert>
        </div>
      </main>
    </>
  );
}

export default function TakeQuizPageClient({ topic, difficulty, numberOfQuestions, questionTypes }: PageProps) {
  return <QuizClientPage topic={topic} difficulty={difficulty} numberOfQuestions={numberOfQuestions} questionTypes={questionTypes} />;
}
