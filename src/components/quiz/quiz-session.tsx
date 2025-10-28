'use client';

import type { Quiz, UserAnswer, Question } from "@/lib/types";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { QuestionCard } from "./question-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { CheckCircle, XCircle } from "lucide-react";

type QuizSessionProps = {
  quiz: Quiz;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
};

export function QuizSession({ quiz, topic, difficulty }: QuizSessionProps) {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [startTime, setStartTime] = useState(Date.now());

  useEffect(() => {
    setStartTime(Date.now());
  }, []);

  const currentQuestion: Question = quiz[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.length) * 100;

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    const isCorrect = answer.toLowerCase() === currentQuestion.correctAnswer.toLowerCase();
    const newAnswer: UserAnswer = {
      questionIndex: currentQuestionIndex,
      answer,
      isCorrect,
    };
    setUserAnswers((prev) => [...prev.filter(a => a.questionIndex !== currentQuestionIndex), newAnswer]);
    setIsAnswered(true);
  };

  const handleNext = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);
    if (currentQuestionIndex < quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Last question, so submit
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    const score = userAnswers.filter((a) => a.isCorrect).length;
    const endTime = Date.now();
    const timeTaken = Math.round((endTime - startTime) / 1000); // in seconds

    const query = new URLSearchParams({
      score: score.toString(),
      total: quiz.length.toString(),
      topic,
      difficulty,
      timeTaken: timeTaken.toString(),
    });
    router.push(`/quiz/results?${query.toString()}`);
  };

  const isLastQuestion = currentQuestionIndex === quiz.length - 1;

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
      <div className="mb-4">
        <h1 className="text-3xl font-bold tracking-tight capitalize font-headline">{topic} Quiz</h1>
        <p className="text-muted-foreground">Difficulty: <span className="capitalize">{difficulty}</span></p>
      </div>

      <div className="mb-4 space-y-2">
        <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {quiz.length}</p>
        <Progress value={progress} />
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold">{currentQuestion.question}</h2>
        </CardHeader>
        <CardContent>
          <QuestionCard
            question={currentQuestion}
            onAnswer={handleAnswer}
            isAnswered={isAnswered}
            selectedAnswer={selectedAnswer}
            userAnswer={userAnswers.find(a => a.questionIndex === currentQuestionIndex)}
          />
        </CardContent>
      </Card>
      
      {isAnswered && (
          <div className={`mt-4 rounded-lg p-4 flex items-center ${userAnswers.find(a => a.questionIndex === currentQuestionIndex)?.isCorrect ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'}`}>
              {userAnswers.find(a => a.questionIndex === currentQuestionIndex)?.isCorrect ? <CheckCircle className="mr-2 h-5 w-5"/> : <XCircle className="mr-2 h-5 w-5"/>}
              <span>
                {userAnswers.find(a => a.questionIndex === currentQuestionIndex)?.isCorrect ? 'Correct!' : `The correct answer is: ${currentQuestion.correctAnswer}`}
              </span>
          </div>
      )}

      <div className="mt-6 flex justify-between items-center">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline">End Quiz</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will end your current quiz attempt. Your progress will be calculated based on the answers provided so far.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleSubmit}>End Quiz</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <Button onClick={handleNext} disabled={!isAnswered}>
          {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
        </Button>
      </div>
    </div>
  );
}
