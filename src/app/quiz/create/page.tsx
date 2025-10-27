
'use client';

import { CreateQuizForm } from "@/components/quiz/create-quiz-form";
import { BrainCircuit, Check, Percent, Target } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { StatsChart } from "@/components/profile/stats-chart";
import { RecentQuizzes } from "@/components/profile/recent-quizzes";
import type { QuizHistory } from "@/lib/types";

// Mock data for quiz history (copied from profile page)
const quizHistory: QuizHistory[] = [
  { id: '1', topic: 'Space', score: 8, totalQuestions: 10, date: '2024-05-20', averageScore: 6 },
  { id: '2', topic: 'History', score: 6, totalQuestions: 10, date: '2024-05-18', averageScore: 7 },
  { id: '3', topic: 'Science', score: 9, totalQuestions: 10, date: '2024-05-15', averageScore: 8 },
  { id: '4', topic: 'Geography', score: 7, totalQuestions: 10, date: '2024-05-12', averageScore: 9 },
  { id: '5', topic: 'Art', score: 5, totalQuestions: 10, date: '2024-05-10', averageScore: 5 },
];


export default function CreateQuizPage() {
  const overallScore = quizHistory.reduce((acc, q) => acc + q.score, 0);
  const totalQuestions = quizHistory.reduce((acc, q) => acc + q.totalQuestions, 0);
  const averagePerformance = totalQuestions > 0 ? (overallScore / totalQuestions) * 100 : 0;
  const topicsCovered = new Set(quizHistory.map(q => q.topic)).size;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Profile Content */}
            <div className="lg:col-span-2 space-y-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold font-headline mb-2">Dashboard</h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    <Card className="bg-blue-500 text-blue-50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Quizzes Taken</CardTitle>
                            <Target className="h-4 w-4 text-blue-200" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{quizHistory.length}</div>
                            <p className="text-xs text-blue-200">Total quizzes completed</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-yellow-500 text-yellow-50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
                            <Percent className="h-4 w-4 text-yellow-200" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{averagePerformance.toFixed(0)}%</div>
                            <p className="text-xs text-yellow-200">Across all quizzes</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-red-500 text-red-50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Correct Answers</CardTitle>
                            <Check className="h-4 w-4 text-red-200" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{overallScore}</div>
                            <p className="text-xs text-red-200">Total questions answered correctly</p>
                        </CardContent>
                    </Card>
                    <Card className="bg-purple-500 text-purple-50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Topics Covered</CardTitle>
                            <BrainCircuit className="h-4 w-4 text-purple-200" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{topicsCovered}</div>
                            <p className="text-xs text-purple-200">Unique subjects explored</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <StatsChart data={quizHistory}/>
                    </div>
                    <div className="lg:col-span-1">
                        <RecentQuizzes data={quizHistory} />
                    </div>
                </div>
            </div>

            {/* Right Column: Create Quiz Form */}
            <div className="lg:col-span-1">
                <div className="text-center lg:text-left mb-8">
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
