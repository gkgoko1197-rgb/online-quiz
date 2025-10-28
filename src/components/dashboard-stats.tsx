
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Check, Percent, Target } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

type DashboardStatsProps = {
    totalQuestions: number;
    averagePerformance: number;
    correctAnswers: number;
    topicsCovered: number;
    uniqueTopics: string[];
};

export function DashboardStats({ totalQuestions, averagePerformance, correctAnswers, topicsCovered, uniqueTopics }: DashboardStatsProps) {
    return (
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
                    <div className="text-2xl font-bold">{correctAnswers}</div>
                    <p className="text-xs text-red-200">Total questions answered correctly</p>
                </CardContent>
            </Card>
            <Dialog>
                <DialogTrigger asChild>
                    <Card className="bg-purple-500 text-purple-50 cursor-pointer hover:bg-purple-600 transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Topics Covered</CardTitle>
                            <BrainCircuit className="h-4 w-4 text-purple-200" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{topicsCovered}</div>
                            <p className="text-xs text-purple-200">Unique subjects explored</p>
                        </CardContent>
                    </Card>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <BrainCircuit className="h-5 w-5" />
                            Topics Covered
                        </DialogTitle>
                    </DialogHeader>
                    <div className="flex flex-wrap gap-2 pt-4">
                        {uniqueTopics.length > 0 ? (
                            uniqueTopics.map((topic, index) => (
                                <Badge key={index} variant="secondary" className="capitalize">{topic}</Badge>
                            ))
                        ) : (
                            <p className="text-sm text-muted-foreground">You haven't taken any quizzes yet!</p>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
