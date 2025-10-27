
'use client';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, DotProps } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { QuizHistory } from '@/lib/types';
import { useTheme } from 'next-themes';
import { useMemo } from 'react';

type StatsChartProps = {
  data: QuizHistory[];
};

// Helper to generate consistent colors for topics
const topicColors: { [key: string]: string } = {};
const availableColors = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
];
let colorIndex = 0;

const getTopicColor = (topic: string) => {
  if (!topicColors[topic]) {
    topicColors[topic] = availableColors[colorIndex % availableColors.length];
    colorIndex++;
  }
  return topicColors[topic];
};

const CustomizedDot = (props: DotProps & { payload?: any }) => {
    const { cx, cy, stroke, payload } = props;

    if (payload && payload.topic) {
        return <circle cx={cx} cy={cy} r={4} stroke={stroke} strokeWidth={2} fill={getTopicColor(payload.topic)} />;
    }

    return null;
};


export function StatsChart({ data }: StatsChartProps) {
  const { resolvedTheme } = useTheme();
  
  const chartData = useMemo(() => data.map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    score: (item.score / item.totalQuestions) * 100,
    topic: item.topic,
  })).reverse(), [data]);

  const topics = useMemo(() => Array.from(new Set(data.map(item => item.topic))), [data]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Statistics</CardTitle>
        <CardDescription>Your quiz performance over time. Each dot color represents a different topic.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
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
                        <p className="text-sm capitalize flex items-center">
                            Topic: 
                            <span className="w-2 h-2 rounded-full inline-block mx-1.5" style={{ backgroundColor: getTopicColor(payload[0].payload.topic) }}></span>
                            {payload[0].payload.topic}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
                />
              <Area type="monotone" dataKey="score" stroke="hsl(var(--primary))" fill="url(#colorScore)" strokeWidth={2}>
                 {/* @ts-ignore */}
                <CustomizedDot />
              </Area>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4">
            {topics.map(topic => (
                <div key={topic} className="flex items-center gap-2 text-xs">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: getTopicColor(topic) }}></span>
                    <span className="capitalize">{topic}</span>
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
