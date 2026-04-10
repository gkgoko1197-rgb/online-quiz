import { createQuiz } from "@/lib/actions";
import { QuizSession } from "@/components/quiz/quiz-session";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "@/components/header";
import { Suspense } from "react";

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
                </div>
            </main>
        </>
    )
}

function ErrorState() {
    // This can be a client component if it needs hooks, or we can pass t() from parent
    return (
        <>
            <Header />
            <main>
                <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
                     <Alert variant="destructive">
                        <Terminal className="h-4 w-4" />
                        <AlertTitle>Error Generating Quiz</AlertTitle>
                        <AlertDescription>
                        We couldn't generate a quiz with the specified options. Please try again or adjust your settings.
                        <div className="mt-4">
                            <Button asChild>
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

async function QuizGenerator({ topic, difficulty, numberOfQuestions, questionTypes }: { topic: string; difficulty: 'easy' | 'medium' | 'hard'; numberOfQuestions: number; questionTypes: ('multiple-choice' | 'true/false' | 'fill-in-the-blank')[] }) {
  
  const quizParams = {
    topic,
    difficulty,
    numberOfQuestions,
    questionTypes,
  };

  const data = await createQuiz(quizParams);

  if (!data || !data.quiz) {
    return <ErrorState />;
  }
  
  return (
    <>
      <Header />
      <main>
        <QuizSession quiz={data.quiz} topic={topic} difficulty={difficulty} />
      </main>
    </>
  );
}


export default async function TakeQuizPage({
  searchParams,
}: {
  searchParams: Promise<{
    topic?: string;
    difficulty?: 'easy' | 'medium' | 'hard';
    numberOfQuestions?: string;
    questionTypes?: string;
  }>;
}) {
  const params = await searchParams;
  const topic = params.topic || 'General Knowledge';
  const difficulty = params.difficulty || 'medium';
  const numberOfQuestions = parseInt(params.numberOfQuestions || '10');
  const questionTypes = (params.questionTypes?.split(',') as ('multiple-choice' | 'true/false' | 'fill-in-the-blank')[]) || ['multiple-choice'];
  
  return (
    <Suspense fallback={<LoadingState />}>
        <QuizGenerator 
            topic={topic}
            difficulty={difficulty}
            numberOfQuestions={numberOfQuestions}
            questionTypes={questionTypes}
        />
    </Suspense>
  );
}
