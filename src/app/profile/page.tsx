import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { QuizHistory } from "@/lib/types";

// Mock data for quiz history
const quizHistory: QuizHistory[] = [
  { id: '1', topic: 'Space', score: 8, totalQuestions: 10, date: '2024-05-20' },
  { id: '2', topic: 'History', score: 6, totalQuestions: 10, date: '2024-05-18' },
  { id: '3', topic: 'Science', score: 9, totalQuestions: 10, date: '2024-05-15' },
  { id: '4', topic: 'Geography', score: 7, totalQuestions: 10, date: '2024-05-12' },
];

export default function ProfilePage() {
  const overallScore = quizHistory.reduce((acc, q) => acc + q.score, 0);
  const totalQuestions = quizHistory.reduce((acc, q) => acc + q.totalQuestions, 0);
  const averagePerformance = totalQuestions > 0 ? (overallScore / totalQuestions) * 100 : 0;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
        <Avatar className="h-24 w-24">
          <AvatarImage src="https://picsum.photos/seed/avatar/100/100" alt="@quizmaster" data-ai-hint="person face" />
          <AvatarFallback>QM</AvatarFallback>
        </Avatar>
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold font-headline">Quiz Master</h1>
          <p className="text-muted-foreground">master@quizme.com</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
          <Card>
              <CardHeader>
                  <CardTitle>Quizzes Taken</CardTitle>
                  <CardDescription>Total quizzes you've completed.</CardDescription>
              </CardHeader>
              <CardContent>
                  <div className="text-4xl font-bold">{quizHistory.length}</div>
              </CardContent>
          </Card>
          <Card>
              <CardHeader>
                  <CardTitle>Average Performance</CardTitle>
                  <CardDescription>Your average score across all quizzes.</CardDescription>
              </CardHeader>
              <CardContent>
                  <div className="text-4xl font-bold">{averagePerformance.toFixed(0)}%</div>
              </CardContent>
          </Card>
          <Card>
              <CardHeader>
                  <CardTitle>Correct Answers</CardTitle>
                  <CardDescription>Total questions answered correctly.</CardDescription>
              </CardHeader>
              <CardContent>
                  <div className="text-4xl font-bold">{overallScore}</div>
              </CardContent>
          </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quiz History</CardTitle>
          <CardDescription>A record of your past quiz performance.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Topic</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {quizHistory.map((quiz) => (
                <TableRow key={quiz.id}>
                  <TableCell className="font-medium capitalize">{quiz.topic}</TableCell>
                  <TableCell>{quiz.score} / {quiz.totalQuestions}</TableCell>
                  <TableCell>{new Date(quiz.date).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
