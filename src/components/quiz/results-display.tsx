'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Linkedin, Twitter, Facebook, Repeat, Lightbulb } from "lucide-react";
import { getAdaptiveDifficulty } from "@/lib/actions";
import { Skeleton } from "../ui/skeleton";

type ResultsDisplayProps = {
  score: number;
  total: number;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
};

type AdaptiveDifficultyResult = {
  adjustedDifficulty: 'easy' | 'medium' | 'hard';
  reason: string;
} | null;

const COLORS = ['#009688', '#F44336']; // Accent for correct, a red for incorrect

export function ResultsDisplay({ score, total, topic, difficulty }: ResultsDisplayProps) {
  const [adaptiveResult, setAdaptiveResult] = useState<AdaptiveDifficultyResult>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setShareUrl(window.location.href);
    }
    
    getAdaptiveDifficulty({
      userPerformance: total > 0 ? score / total : 0,
      topic,
      difficulty,
    }).then(result => {
      setAdaptiveResult(result);
      setIsLoading(false);
    });
  }, [score, total, topic, difficulty]);

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const chartData = [
    { name: 'Correct', value: score },
    { name: 'Incorrect', value: total - score },
  ];

  const shareText = `I scored ${score}/${total} on a ${topic} quiz on QuizMe!`;

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
      <Card className="text-center">
        <CardHeader>
          <CardTitle className="text-3xl md:text-4xl font-bold font-headline">Quiz Complete!</CardTitle>
          <CardDescription>Here's how you did on the "{topic}" quiz.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div>
            <div className="text-6xl font-bold text-primary">{percentage}%</div>
            <p className="text-muted-foreground">You answered {score} out of {total} questions correctly.</p>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {isLoading ? (
            <Card className="bg-muted/50">
                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <Skeleton className="h-6 flex-1" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-4 w-3/4" />
                </CardContent>
            </Card>
          ) : adaptiveResult && (
            <Card className="bg-accent/10 border-accent/50">
              <CardHeader className="flex flex-row items-center gap-3 space-y-0">
                <Lightbulb className="h-6 w-6 text-accent" />
                <CardTitle className="text-accent text-lg">Adaptive Suggestion</CardTitle>
              </CardHeader>
              <CardContent className="text-left">
                <p>{adaptiveResult.reason} For your next quiz on this topic, we suggest trying the <span className="font-bold capitalize">{adaptiveResult.adjustedDifficulty}</span> difficulty.</p>
              </CardContent>
            </Card>
          )}

          <div>
            <h3 className="text-lg font-semibold mb-2">Share Your Results</h3>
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
              Take Another Quiz
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
