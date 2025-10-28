
'use client';

import { Header } from "@/components/header";
import { PerformanceChart } from "@/components/quiz/performance-chart";
import { ScoreChart } from "@/components/quiz/score-chart";
import type { QuizHistory } from "@/lib/types";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { DashboardStats } from "@/components/dashboard-stats";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { BrainCircuit } from "lucide-react";

function DashboardLoadingSkeleton() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Skeleton className="h-[109px]" />
        <Skeleton className="h-[109px]" />
        <Skeleton className="h-[109px]" />
        <Skeleton className="h-[109px]" />
      </div>
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="lg:col-span-2 h-[426px]" />
          <Skeleton className="h-[256px]" />
      </div>
    </>
  );
}

export default function ProfilePage() {
  const [quizHistory] = useLocalStorage<QuizHistory[]>('quizHistory', []);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Process the last 7 quizzes for the performance chart
  const performanceData = quizHistory.slice(-7).map((item, index) => ({
      date: `Quiz ${quizHistory.length - 6 + index}`,
      Passed: item.score,
      Wrong: item.totalQuestions - item.score,
      Missed: 0, // Assuming no "missed" data for now
      Time: item.timeTaken / 60, // Convert seconds to minutes
  }));

  const overallScore = quizHistory.reduce((acc, q) => acc + q.score, 0);
  const totalQuestionsAttempted = quizHistory.reduce((acc, q) => acc + q.totalQuestions, 0);
  const averagePerformance = totalQuestionsAttempted > 0 ? (overallScore / totalQuestionsAttempted) * 100 : 0;
  
  const uniqueTopics = [...new Set(quizHistory.map(q => q.topic))];
  const topicsCovered = uniqueTopics.length;

  const totalPassed = performanceData.reduce((acc, data) => acc + data.Passed, 0);
  const totalWrong = performanceData.reduce((acc, data) => acc + data.Wrong, 0);
  const totalMissed = performanceData.reduce((acc, data) => acc + data.Missed, 0);
  const totalQuestions = totalPassed + totalWrong + totalMissed;


  return (
    <>
      <Header />
      <main>
      <div className="container mx-auto px-4 py-8 md:py-12 bg-background">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-headline mb-2">Dashboard</h1>
        </div>

        {!isClient ? (
          <DashboardLoadingSkeleton />
        ) : (
          <>
            <DashboardStats 
              totalQuestions={totalQuestions}
              averagePerformance={averagePerformance}
              correctAnswers={totalPassed}
              topicsCovered={topicsCovered}
              uniqueTopics={uniqueTopics}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <PerformanceChart data={performanceData} />
                <ScoreChart score={averagePerformance} total={100} />
            </div>
          </>
        )}
      </div>
      </main>
    </>
  );
}
