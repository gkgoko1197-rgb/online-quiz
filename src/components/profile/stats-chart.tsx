
'use client';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { QuizHistory } from '@/lib/types';
import { useMemo } from 'react';

type StatsChartProps = {
  data: QuizHistory[];
};

export function StatsChart({ data }: StatsChartProps) {
  const { chartData, topicMap } = useMemo(() => {
    const uniqueTopics = [...new Set(data.map(item => item.topic))];
    const topicMap = new Map(uniqueTopics.map((topic, index) => [topic, (index / (uniqueTopics.length -1 || 1)) * 25 ]));
    
    const chartData = data.map(item => ({
      date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      yourScore: (item.score / item.totalQuestions) * 100,
      averageScore: (item.averageScore / item.totalQuestions) * 100,
      topicValue: topicMap.get(item.topic) ?? 0,
      topic: item.topic,
    })).reverse();
    
    return { chartData, topicMap };
  }, [data]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background/80 backdrop-blur-sm p-3 border rounded-lg shadow-lg">
          <p className="label font-bold text-base mb-2">{label}</p>
          <p className="text-sm" style={{ color: 'hsl(var(--chart-1))' }}>
            Your Score: {payload[0].value.toFixed(0)}%
          </p>
          <p className="text-sm" style={{ color: 'hsl(var(--chart-2))' }}>
            Average Score: {payload[1].value.toFixed(0)}%
          </p>
          <p className="text-sm text-muted-foreground mt-1">Topic: {payload[0].payload.topic}</p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = () => (
    <div className="flex justify-center items-center gap-4 text-sm text-muted-foreground">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-1))' }} />
        <span>Your Score</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-2))' }} />
        <span>Average Score</span>
      </div>
       <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-3))' }} />
        <span>Topic</span>
      </div>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Statistics</CardTitle>
        <CardDescription>Your quiz performance compared to the average.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id="colorYourScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorAverageScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorTopic" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-3))" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="hsl(var(--chart-3))" stopOpacity={0}/>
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
              <Tooltip content={<CustomTooltip />} />
              <Legend content={<CustomLegend />} verticalAlign="top" wrapperStyle={{ paddingBottom: '1rem' }} />
              <Area 
                type="monotone" 
                dataKey="yourScore" 
                stroke="hsl(var(--chart-1))" 
                fill="url(#colorYourScore)" 
                strokeWidth={2.5} 
                dot={false}
              />
              <Area 
                type="monotone" 
                dataKey="averageScore" 
                stroke="hsl(var(--chart-2))" 
                fill="url(#colorAverageScore)" 
                strokeWidth={2.5}
                dot={false}
              />
               <Area 
                type="step" 
                dataKey="topicValue"
                name="Topic"
                stroke="hsl(var(--chart-3))" 
                fill="url(#colorTopic)" 
                strokeWidth={1.5}
                dot={false}
                yAxisId={0}
                hide={true}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
