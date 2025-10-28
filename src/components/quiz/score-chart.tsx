
'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Label } from "recharts";
import { Card, CardContent, CardDescription } from "@/components/ui/card";

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--muted))'];

type ScoreChartProps = {
  score: number;
  total: number;
};

export function ScoreChart({ score, total }: ScoreChartProps) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const data = [
      { name: 'Correct', value: percentage },
      { name: 'Incorrect', value: 100 - percentage },
  ];

  return (
    <Card className="text-center border-none shadow-none">
      <CardContent className="p-0">
        <div className="h-64 w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <defs>
                <linearGradient id="fill-correct" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <Tooltip 
                cursor={{ fill: 'hsl(var(--accent) / 0.5)'}}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-background/80 backdrop-blur-sm p-2 border rounded-lg shadow-lg">
                        <p className="label">{`${payload[0].name} : ${payload[0].value}%`}</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                startAngle={90}
                endAngle={450}
                paddingAngle={2}
                strokeWidth={0}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
                 <Label
                    content={({ viewBox }) => {
                        if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                            return (
                                <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                                    <tspan x={viewBox.cx} y={viewBox.cy} className="text-3xl font-bold fill-primary">
                                        {`${percentage}%`}
                                    </tspan>
                                </text>
                            );
                        }
                    }}
                />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
