
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { QuizHistory } from "@/lib/types";
import { BrainCircuit, Check, Percent, Star, Target } from "lucide-react";
import { StatsChart } from "@/components/profile/stats-chart";
import { RecentQuizzes } from "@/components/profile/recent-quizzes";

// Mock data for quiz history
const quizHistory: QuizHistory[] = [
  { id: '1', topic: 'Space', score: 8, totalQuestions: 10, date: '2024-05-20' },
  { id: '2', topic: 'History', score: 6, totalQuestions: 10, date: '2024-05-18' },
  { id: '3', topic: 'Science', score: 9, totalQuestions: 10, date: '2024-05-15' },
  { id: '4', topic: 'Geography', score: 7, totalQuestions: 10, date: '2024-05-12' },
  { id: '5', topic: 'Art', score: 5, totalQuestions: 10, date: '2024-05-10' },
];

export default function ProfilePage() {
  const overallScore = quizHistory.reduce((acc, q) => acc + q.score, 0);
  const totalQuestions = quizHistory.reduce((acc, q) => acc + q.totalQuestions, 0);
  const averagePerformance = totalQuestions > 0 ? (overallScore / totalQuestions) * 100 : 0;
  const topicsCovered = new Set(quizHistory.map(q => q.topic)).size;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 bg-background">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Goko!</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Quizzes Taken</CardTitle>
                  <BrainCircuit className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{quizHistory.length}</div>
                  <p className="text-xs text-muted-foreground">Total quizzes completed</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Average Score</CardTitle>
                  <Target className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{averagePerformance.toFixed(0)}%</div>
                   <p className="text-xs text-muted-foreground">Across all quizzes</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Correct Answers</CardTitle>
                  <Check className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{overallScore}</div>
                  <p className="text-xs text-muted-foreground">Total correct answers</p>
              </CardContent>
          </Card>
           <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Topics Covered</CardTitle>
                  <Star className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">{topicsCovered}</div>
                  <p className="text-xs text-muted-foreground">Number of unique topics</p>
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
  );
}
