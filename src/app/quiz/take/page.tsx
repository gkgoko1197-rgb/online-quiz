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
    )
}

async function QuizGenerator({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const quizParams = {
    topic: (searchParams.topic as string) || 'General Knowledge',
    difficulty: (searchParams.difficulty as 'easy' | 'medium' | 'hard') || 'medium',
    numberOfQuestions: parseInt(searchParams.numberOfQuestions as string) || 10,
    questionTypes: ((searchParams.questionTypes as string)?.split(',') as ('multiple-choice' | 'true/false' | 'fill-in-the-blank')[]) || ['multiple-choice'],
  };

  const data = await createQuiz(quizParams);

  if (!data || !data.quiz) {
    return (
        <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
            <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Error Generating Quiz</AlertTitle>
                <AlertDescription>
                We couldn't generate a quiz with the specified options. Please try again or adjust your settings.
                <div className="mt-4">
                    <Button asChild>
                        <Link href="/quiz/create">Go Back</Link>
                    </Button>
                </div>
                </AlertDescription>
            </Alert>
        </div>
    );
  }
  
  return <QuizSession quiz={data.quiz} topic={quizParams.topic} difficulty={quizParams.difficulty} />;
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
    <>
      <Header />
      <main>
        <Suspense fallback={<LoadingState />}>
            <QuizGenerator searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}
