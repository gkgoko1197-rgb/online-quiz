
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

const data = [
  { date: 'Week 1', Python: 42, IoT: 40, DataScientist: 28, SoftwareEngineer: 50 },
  { date: 'Week 2', Python: 68, IoT: 55, DataScientist: 45, SoftwareEngineer: 38 },
  { date: 'Week 3', Python: 35, IoT: 45, DataScientist: 95, SoftwareEngineer: 82 },
  { date: 'Week 4', Python: 55, IoT: 68, DataScientist: 45, SoftwareEngineer: 65 },
  { date: 'Week 5', Python: 85, IoT: 88, DataScientist: 40, SoftwareEngineer: 52 },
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
            <Area type="monotone" dataKey="SoftwareEngineer" name="Software Engineer" stroke={false} fill="url(#colorArea)" />
            <Line type="monotone" dataKey="Python" stroke="#8884d8" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="IoT" stroke="#FFC107" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="DataScientist" name="Data Scientist" stroke="#FF4081" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="SoftwareEngineer" name="Software Engineer" stroke="#4CAF50" strokeWidth={2} dot={false} />
            </LineChart>
        </ResponsiveContainer>
    </div>
  );
}
