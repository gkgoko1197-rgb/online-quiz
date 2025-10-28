
'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
} from 'recharts';

const data = [
  { date: 'May 1-7', Space: 42, History: 40, Science: 28, Geography: 50 },
  { date: 'May 8-14', Space: 68, History: 55, Science: 45, Geography: 38 },
  { date: 'May 15-21', Space: 35, History: 45, Science: 95, Geography: 82 },
  { date: 'May 22-28', Space: 55, History: 68, Science: 45, Geography: 65 },
  { date: 'May 29-Jun 4', Space: 85, History: 88, Science: 40, Geography: 52 },
];


export function PerformanceChart() {
  return (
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
                <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8884d8" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
            <XAxis dataKey="date" stroke="rgba(255, 255, 255, 0.5)" />
            <YAxis 
                tickFormatter={(value) => `$${value}.000`} 
                stroke="rgba(255, 255, 255, 0.5)"
                domain={[20, 100]}
            />
            <Tooltip
                contentStyle={{
                    backgroundColor: 'rgba(28, 22, 44, 0.9)',
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    color: '#fff',
                }}
                labelStyle={{ fontWeight: 'bold' }}
            />
            <Legend wrapperStyle={{ color: '#fff' }} />
            <Area type="monotone" dataKey="Geography" stroke={false} fill="url(#colorArea)" />
            <Line type="monotone" dataKey="Space" stroke="#8884d8" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="History" stroke="#FFC107" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="Science" stroke="#FF4081" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="Geography" stroke="#4CAF50" strokeWidth={2} dot={false} />
            </LineChart>
        </ResponsiveContainer>
    </div>
  );
}
