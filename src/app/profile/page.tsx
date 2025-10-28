
'use client';

import { Header } from "@/components/header";
import { PerformanceChart } from "@/components/quiz/performance-chart";
import { ScoreChart } from "@/components/quiz/score-chart";
import type { QuizHistory } from "@/lib/types";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { DashboardStats } from "@/components/dashboard-stats";

export default function ProfilePage() {
  const [quizHistory] = useLocalStorage<QuizHistory[]>('quizHistory', []);

  const performanceData = quizHistory.reduce((acc, item) => {
      const week = `Week ${Math.ceil(new Date(item.date).getDate() / 7)}`;
      let weekData = acc.find(d => d.date === week);
      if (!weekData) {
          weekData = { date: week, Passed: 0, Wrong: 0, Missed: 0, Time: 0 };
          acc.push(weekData);
      }
      weekData.Passed += item.score;
      weekData.Wrong += item.totalQuestions - item.score;
      
      return acc;
  }, [] as { date: string; Passed: number; Wrong: number; Missed: number, Time: number }[]);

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
