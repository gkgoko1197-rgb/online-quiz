import { ResultsDisplay } from "@/components/quiz/results-display";
import { Suspense } from "react";
import { Header } from "@/components/header";

function ResultsFallback() {
    return <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">Loading results...</div>
}

export default function ResultsPage({
    searchParams,
}: {
    searchParams: {
        score: string;
        total: string;
        topic: string;
        difficulty: 'easy' | 'medium' | 'hard';
    };
}) {
    const score = parseInt(searchParams.score || '0');
    const total = parseInt(searchParams.total || '0');
    const topic = searchParams.topic || 'your quiz';
    const difficulty = searchParams.difficulty || 'medium';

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
                />
            </Suspense>
        </main>
        </>
    );
}
