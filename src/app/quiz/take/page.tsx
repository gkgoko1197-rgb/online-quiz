
import { createQuiz } from "@/lib/actions";
import { QuizSession } from "@/components/quiz/quiz-session";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "@/components/header";
import { Suspense } from "react";
import { useTranslation } from "@/hooks/use-translation";

function QuizContentSkeleton() {
    const { t } = useTranslation();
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
    const { t } = useTranslation();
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


export default function TakeQuizPage({
  searchParams,
}: {
  searchParams: {
    topic?: string;
    difficulty?: 'easy' | 'medium' | 'hard';
    numberOfQuestions?: string;
    questionTypes?: string;
  };
}) {
  const topic = searchParams.topic || 'General Knowledge';
  const difficulty = searchParams.difficulty || 'medium';
  const numberOfQuestions = parseInt(searchParams.numberOfQuestions || '10');
  const questionTypes = (searchParams.questionTypes?.split(',') as ('multiple-choice' | 'true/false' | 'fill-in-the-blank')[]) || ['multiple-choice'];
  
  return (
    <Suspense fallback={<QuizContentSkeleton />}>
        <QuizGenerator 
            topic={topic}
            difficulty={difficulty}
            numberOfQuestions={numberOfQuestions}
            questionTypes={questionTypes}
        />
    </Suspense>
  );
}
