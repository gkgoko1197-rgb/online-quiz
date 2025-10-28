

'use client';

import { CreateQuizForm } from "@/components/quiz/create-quiz-form";

export default function CreateQuizPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12 flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <div className="w-full max-w-md space-y-6">
            <div className="text-center mb-4">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">Create a New Quiz</h1>
                <p className="text-muted-foreground mt-2">
                    Tell us what you want to learn, and we'll generate a quiz just for you.
                </p>
            </div>
            <CreateQuizForm />
        </div>
    </div>
  );
}
