
'use client';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { QuizHistory } from '@/lib/types';
import { Progress } from '@/components/ui/progress';

type RecentQuizzesProps = {
  data: QuizHistory[];
};

export function RecentQuizzes({ data }: RecentQuizzesProps) {
  const getInitials = (topic: string) => {
    return topic.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Quizzes</CardTitle>
        <CardDescription>Here are the last few quizzes you've taken.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {data.slice(0, 5).map(quiz => (
          <div key={quiz.id} className="flex items-center gap-4">
             <Avatar className="h-9 w-9">
              <AvatarFallback>{getInitials(quiz.topic)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none capitalize">{quiz.topic}</p>
              <p className="text-sm text-muted-foreground">{new Date(quiz.date).toLocaleDateString()}</p>
            </div>
            <div className="w-24 text-right">
                <p className="text-sm font-semibold">{((quiz.score / quiz.totalQuestions) * 100).toFixed(0)}%</p>
                <Progress value={(quiz.score / quiz.totalQuestions) * 100} className="h-2 mt-1" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
