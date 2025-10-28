
'use client';

import { Header } from "@/components/header";
import { PerformanceChart } from "@/components/quiz/performance-chart";
import { ScoreChart } from "@/components/quiz/score-chart";
import type { QuizHistory } from "@/lib/types";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { DashboardStats } from "@/components/dashboard-stats";

export default function ProfilePage() {
  const [quizHistory] = useLocalStorage<QuizHistory[]>('quizHistory', []);

  // Process the last 7 quizzes for the performance chart
  const performanceData = quizHistory.slice(-7).map((item, index) => ({
      date: `Quiz ${quizHistory.length - 6 + index}`,
      Passed: item.score,
      Wrong: item.totalQuestions - item.score,
      Missed: 0, // Assuming no "missed" data for now
      Time: 0, // Assuming no "time" data for now
  }));

  const overallScore = quizHistory.reduce((acc, q) => acc + q.score, 0);
  const totalQuestions = quizHistory.reduce((acc, q) => acc + q.totalQuestions, 0);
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

        <DashboardStats 
          totalQuestions={totalQuestions}
          averagePerformance={averagePerformance}
          correctAnswers={overallScore}
          topicsCovered={topicsCovered}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <PerformanceChart data={performanceData} />
            <ScoreChart score={averagePerformance} total={100} />
        </div>
      </div>
      </main>
    </>
  );
}
