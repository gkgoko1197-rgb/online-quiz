
'use server';

import { createQuiz } from "@/lib/actions";
import { QuizSession } from "@/components/quiz/quiz-session";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "@/components/header";
import { Suspense, useEffect } from "react";
import { useTranslation } from "@/hooks/use-translation";
import { useLoading } from "@/components/loading-provider";
import type { Quiz } from "@/lib/types";

function LoadingState() {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-16 items-center">
                    <Skeleton className="h-8 w-24" />
                    <div className="flex-1" />
                    <Skeleton className="h-8 w-8 rounded-full" />
                </div>
            </header>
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
                </div>
            </main>
        </div>
    )
}


function QuizComponentInternal({ data, quizParams }: { data: { quiz: Quiz } | null, quizParams: any }) {
  const { t } = useTranslation();
  const { hideLoading } = useLoading();

  useEffect(() => {
    hideLoading();
  }, [hideLoading]);
  
  if (!data || !data.quiz) {
    return (
        <>
            <Header />
            <main>
                <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
                     <Alert variant="destructive">
                        <Terminal className="h-4 w-4" />
                        <AlertTitle>{t('takeQuiz.error.title')}</AlertTitle>
                        <AlertDescription>
                        {t('takeQuiz.error.description')}
                        <div className="mt-4">
                            <Button asChild>
                                <Link href="/home">{t('takeQuiz.error.goBack')}</Link>
                            </Button>
                        </div>
                        </AlertDescription>
                    </Alert>
                </div>
            </main>
        </>
    );
  }
  
  return (
    <>
        <Header />
        <main>
            <QuizSession quiz={data.quiz} topic={quizParams.topic} difficulty={quizParams.difficulty} />
        </main>
    </>
  );
}

function QuizClientWrapper(props: { data: { quiz: Quiz } | null, quizParams: any }) {
    'use client';
    return <QuizComponentInternal {...props} />;
}


async function QuizGenerator({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const quizParams = {
    topic: (searchParams.topic as string) || 'General Knowledge',
    difficulty: (searchParams.difficulty as 'easy' | 'medium' | 'hard') || 'medium',
    numberOfQuestions: parseInt(searchParams.numberOfQuestions as string) || 10,
    questionTypes: ((searchParams.questionTypes as string)?.split(',') as ('multiple-choice' | 'true/false' | 'fill-in-the-blank')[]) || ['multiple-choice'],
  };

  const data = await createQuiz(quizParams);
  
  return <QuizClientWrapper data={data} quizParams={quizParams} />;
}

export default function TakeQuizPage({
  searchParams,
}: {
  searchParams: {
    topic: string;
    difficulty: 'easy' | 'medium' | 'hard';
    numberOfQuestions: string;
    questionTypes: string;
  };
}) {
  
  return (
    <Suspense fallback={<LoadingState />}>
        <QuizGenerator searchParams={searchParams} />
    </Suspense>
  );
}
