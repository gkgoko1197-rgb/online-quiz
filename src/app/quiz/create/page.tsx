
'use client';

import { CreateQuizForm } from "@/components/quiz/create-quiz-form";
import Image from "next/image";
import placeholderImages from "@/lib/placeholder-images.json";

const createQuizImage = placeholderImages.scoredQuiz;

export default function CreateQuizPage() {
  return (
    <div className="relative h-[calc(100vh-4rem)] overflow-hidden md:grid md:grid-cols-2">
      {/* Left Column: Image */}
      <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r md:flex">
        <div className="absolute inset-0 bg-zinc-900" />
        <div className="relative z-20 flex items-center text-lg font-medium">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2 h-6 w-6"
          >
            <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
          </svg>
          Vortex Quizzes
        </div>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg">
              &ldquo;The beautiful thing about learning is that no one can take it away from you.&rdquo;
            </p>
            <footer className="text-sm">B.B. King</footer>
          </blockquote>
        </div>
      </div>

      {/* Right Column: Create Quiz Form */}
      <div className="container relative flex h-full flex-col items-center justify-center lg:px-0 overflow-y-auto">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[400px] py-12">
            <div className="text-center lg:text-left mb-4">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight font-headline">Create a New Quiz</h1>
                <p className="text-muted-foreground mt-2">
                    Tell us what you want to learn, and we'll generate a quiz just for you.
                </p>
            </div>
            <CreateQuizForm />
        </div>
      </div>
    </div>
  );
}
