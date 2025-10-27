
'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const mockData = [
    { name: 'Correct', value: 8 },
    { name: 'Incorrect', value: 2 },
];
const COLORS = ['#009688', '#F44336'];
const total = mockData.reduce((acc, entry) => acc + entry.value, 0);
const score = mockData.find(d => d.name === 'Correct')?.value || 0;
const percentage = total > 0 ? Math.round((score / total) * 100) : 0;


export function ScoreChart() {
  return (
    <Card className="text-center border-none shadow-none">
        <CardHeader>
            <div className="text-4xl font-bold text-primary">{percentage}%</div>
            <CardDescription>You answered {score} out of {total} questions correctly.</CardDescription>
        </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={mockData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {mockData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
