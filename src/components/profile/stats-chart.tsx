
'use client';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { QuizHistory } from '@/lib/types';
import { useTheme } from 'next-themes';

type StatsChartProps = {
  data: QuizHistory[];
};

export function StatsChart({ data }: StatsChartProps) {
  const { resolvedTheme } = useTheme();
  
  const chartData = data.map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    score: (item.score / item.totalQuestions) * 100,
    topic: item.topic,
  })).reverse();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Statistics</CardTitle>
        <CardDescription>Your quiz performance over time.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="date" 
                tickLine={false} 
                axisLine={false}
                fontSize={12}
                />
              <YAxis 
                tickLine={false} 
                axisLine={false}
                fontSize={12}
                unit="%"
                domain={[0, 100]}
              />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
              <Tooltip 
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-background/80 backdrop-blur-sm p-2 border rounded-lg shadow-lg">
                        <p className="label font-bold">{label}</p>
                        <p className="text-sm">Score: {`${payload[0].value?.toFixed(0)}%`}</p>
                        <p className="text-sm capitalize">Topic: {payload[0].payload.topic}</p>
                      </div>
                    );
                  }
                  return null;
                }}
                />
              <Area type="monotone" dataKey="score" stroke="hsl(var(--primary))" fill="url(#colorScore)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
