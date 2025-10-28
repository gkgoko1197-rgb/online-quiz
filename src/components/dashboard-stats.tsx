
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Check, Percent, Target } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/hooks/use-translation";

type DashboardStatsProps = {
    totalQuestions: number;
    averagePerformance: number;
    correctAnswers: number;
    topicsCovered: number;
    uniqueTopics: string[];
};

export function DashboardStats({ totalQuestions, averagePerformance, correctAnswers, topicsCovered, uniqueTopics }: DashboardStatsProps) {
    const { t } = useTranslation();
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-blue-500 text-blue-50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{t('dashboard.totalQuestions.title')}</CardTitle>
                    <Target className="h-4 w-4 text-blue-200" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{totalQuestions}</div>
                    <p className="text-xs text-blue-200">{t('dashboard.totalQuestions.description')}</p>
                </CardContent>
            </Card>
            <Card className="bg-yellow-500 text-yellow-50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{t('dashboard.averageScore.title')}</CardTitle>
                    <Percent className="h-4 w-4 text-yellow-200" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{averagePerformance.toFixed(0)}%</div>
                    <p className="text-xs text-yellow-200">{t('dashboard.averageScore.description')}</p>
                </CardContent>
            </Card>
            <Card className="bg-red-500 text-red-50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{t('dashboard.correctAnswers.title')}</CardTitle>
                    <Check className="h-4 w-4 text-red-200" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{correctAnswers}</div>
                    <p className="text-xs text-red-200">{t('dashboard.correctAnswers.description')}</p>
                </CardContent>
            </Card>
            <Dialog>
                <DialogTrigger asChild>
                    <Card className="bg-purple-500 text-purple-50 cursor-pointer hover:bg-purple-600 transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{t('dashboard.topicsCovered.title')}</CardTitle>
                            <BrainCircuit className="h-4 w-4 text-purple-200" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{topicsCovered}</div>
                            <p className="text-xs text-purple-200">{t('dashboard.topicsCovered.description')}</p>
                        </CardContent>
                    </Card>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <BrainCircuit className="h-5 w-5" />
                            {t('dashboard.topicsCovered.dialogTitle')}
                        </DialogTitle>
                    </DialogHeader>
                    <div className="flex flex-wrap gap-2 pt-4">
                        {uniqueTopics.length > 0 ? (
                            uniqueTopics.map((topic, index) => (
                                <Badge key={index} variant="secondary" className="capitalize">{topic}</Badge>
                            ))
                        ) : (
                            <p className="text-sm text-muted-foreground">{t('dashboard.topicsCovered.noTopics')}</p>
                        )}
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
