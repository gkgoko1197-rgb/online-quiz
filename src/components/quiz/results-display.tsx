
'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Label } from "recharts";
import { Linkedin, Twitter, Facebook, Repeat } from "lucide-react";
import type { QuizHistory } from "@/lib/types";
import { useTranslation } from "@/hooks/use-translation";

type ResultsDisplayProps = {
  score: number;
  total: number;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeTaken: number;
};

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--muted))'];

export function ResultsDisplay({ score, total, topic, difficulty, timeTaken }: ResultsDisplayProps) {
  const [shareUrl, setShareUrl] = useState("");
  const { t } = useTranslation();

  useEffect(() => {
    if (typeof window !== "undefined") {
      setShareUrl(window.location.href);

      // Save quiz result to localStorage
      const newHistoryItem: QuizHistory = {
        id: new Date().toISOString(),
        topic,
        score,
        totalQuestions: total,
        date: new Date().toISOString(),
        difficulty,
        timeTaken,
      };

      try {
        const historyJSON = localStorage.getItem('quizHistory');
        const history: QuizHistory[] = historyJSON ? JSON.parse(historyJSON) : [];
        history.push(newHistoryItem);
        localStorage.setItem('quizHistory', JSON.stringify(history));
      } catch (error) {
        console.error("Failed to save quiz history to localStorage", error);
      }
    }
  }, [score, total, topic, difficulty, timeTaken]);

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const chartData = [
    { name: t('results.chart.correct'), value: score },
    { name: t('results.chart.incorrect'), value: total - score },
  ];

  const shareText = t('results.share.text', { score, total, topic });
  const resultsDescription = t('results.description')?.replace('{topic}', topic) || `Here's how you did on the "${topic}" quiz.`;


  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
      <Card className="text-center">
        <CardHeader>
          <CardTitle className="text-3xl md:text-4xl font-bold font-headline">{t('results.title')}</CardTitle>
          <CardDescription>{resultsDescription}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                 <Tooltip 
                    cursor={{ fill: 'hsl(var(--accent) / 0.5)'}}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-background/80 backdrop-blur-sm p-2 border rounded-lg shadow-lg">
                            <p className="label">{`${payload[0].name} : ${payload[0].value}`}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                   <Label
                    content={({ viewBox }) => {
                        if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                            return (
                                <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                                    <tspan x={viewBox.cx} y={viewBox.cy} className="text-3xl font-bold fill-primary">
                                        {`${percentage}%`}
                                    </tspan>
                                </text>
                            );
                        }
                    }}
                />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">{t('results.share.title')}</h3>
            <div className="flex justify-center gap-4">
              <Button asChild variant="outline" size="icon">
                <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer">
                  <Twitter className="h-5 w-5" />
                </a>
              </Button>
              <Button asChild variant="outline" size="icon">
                 <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer">
                  <Facebook className="h-5 w-5" />
                </a>
              </Button>
              <Button asChild variant="outline" size="icon">
                 <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button asChild className="w-full">
            <Link href="/quiz/create">
              <Repeat className="mr-2 h-4 w-4" />
              {t('results.newQuiz')}
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
