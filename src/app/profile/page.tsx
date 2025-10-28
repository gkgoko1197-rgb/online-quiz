
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Check, Percent, Target } from "lucide-react";
import type { QuizHistory } from "@/lib/types";
import { Header } from "@/components/header";
import { PerformanceChart, data as performanceData } from "@/components/quiz/performance-chart";
import { ScoreChart } from "@/components/quiz/score-chart";


const quizHistory: QuizHistory[] = [
  { id: '1', topic: 'Space', score: 8, totalQuestions: 10, date: '2024-05-20', averageScore: 6 },
  { id: '2', topic: 'History', score: 6, totalQuestions: 10, date: '2024-05-18', averageScore: 7 },
  { id: '3', topic: 'Science', score: 9, totalQuestions: 10, date: '2024-05-15', averageScore: 8 },
  { id: '4', topic: 'Geography', score: 7, totalQuestions: 10, date: '2024-05-12', averageScore: 9 },
  { id: '5', topic: 'Art', score: 5, totalQuestions: 10, date: '2024-05-10', averageScore: 5 },
];

export default function ProfilePage() {
  const overallScore = performanceData.reduce((acc, week) => acc + week.Passed, 0);
  const totalQuestions = performanceData.reduce((acc, q) => acc + q.Passed + q.Wrong + q.Missed, 0);
  const averagePerformance = totalQuestions > 0 ? (overallScore / totalQuestions) * 100 : 0;
  const topicsCovered = new Set(quizHistory.map(q => q.topic)).size;

  return (
    <>
      <Header />
      <main>
      <div className="container mx-auto px-4 py-8 md:py-12 bg-background">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-headline mb-2">Dashboard</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-blue-500 text-blue-50">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Questions</CardTitle>
              <Target className="h-4 w-4 text-blue-200" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalQuestions}</div>
              <p className="text-xs text-blue-200">Total questions attempted</p>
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
            <Card className="lg:col-span-2 bg-[#1C162C] text-white">
                <CardHeader>
                    <CardTitle className="font-headline">Performance Over Time</CardTitle>
                </CardHeader>
                <CardContent>
                    <PerformanceChart />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-center">Overall Score</CardTitle>
                </CardHeader>
                <CardContent>
                    <ScoreChart score={averagePerformance} total={100} />
                </CardContent>
            </Card>
        </div>
      </div>
      </main>
    </>
  );
}
