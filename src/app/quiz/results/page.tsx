import { ResultsDisplay } from "@/components/quiz/results-display";
import { Suspense } from "react";
import { Header } from "@/components/header";

function ResultsFallback() {
    return <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">Loading results...</div>
}

export default async function ResultsPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const params = await searchParams;
    const score = parseInt(params.score as string || '0');
    const total = parseInt(params.total as string || '0');
    const topic = params.topic as string || 'your quiz';
    const difficulty = (params.difficulty as 'easy' | 'medium' | 'hard') || 'medium';
    const timeTaken = parseInt(params.timeTaken as string || '0');

    return (
        <>
        <Header />
        <main>
            <Suspense fallback={<ResultsFallback />}>
                <ResultsDisplay 
                    score={score}
                    total={total}
                    topic={topic}
                    difficulty={difficulty}
                    timeTaken={timeTaken}
                />
            </Suspense>
        </main>
        </>
    );
}
