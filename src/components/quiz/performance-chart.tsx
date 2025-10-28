
'use client';

import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  CartesianGrid,
  YAxis,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type PerformanceChartProps = {
    data: {
        date: string;
        Passed: number;
        Wrong: number;
        Missed: number;
        Time: number;
    }[];
};

export function PerformanceChart({ data }: PerformanceChartProps) {
  return (
    <Card className="lg:col-span-2 bg-[#1C162C] text-white">
        <CardHeader>
            <CardTitle className="font-headline">Performance Over Time</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={data}
                        margin={{
                            top: 5,
                            right: 30,
                            left: 20,
                            bottom: 5,
                        }}
                    >
                    <defs>
                        <linearGradient id="colorPassed" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#4CAF50" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                    <XAxis dataKey="date" stroke="rgba(255, 255, 255, 0.5)" />
                    <YAxis stroke="rgba(255, 255, 255, 0.5)" axisLine={false} tickLine={false} tick={false} />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'rgba(28, 22, 44, 0.9)',
                            borderColor: 'rgba(255, 255, 255, 0.2)',
                            color: '#fff',
                        }}
                        labelStyle={{ fontWeight: 'bold' }}
                    />
                    <Legend wrapperStyle={{ color: '#fff' }} />
                    <Area type="monotone" dataKey="Passed" stroke={false} fill="url(#colorPassed)" />
                    <Line type="monotone" dataKey="Passed" stroke="#4CAF50" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="Wrong" stroke="#FF4081" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="Missed" stroke="#FFC107" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="Time" stroke="#2196F3" strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </CardContent>
    </Card>
  );
}
