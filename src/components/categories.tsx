
'use client';

import {
    Activity,
    Banknote,
    Briefcase,
    Building2,
    ChevronRight,
    Cog,
    LineChart,
    TrendingUp,
} from 'lucide-react';
import Link from 'next/link';
  
const categories = [
    { icon: <Building2 />, label: 'MNC', topic: 'mnc' },
    { icon: <Activity />, label: 'Analytics', topic: 'analytics' },
    { icon: <Briefcase />, label: 'Project Mgmt', topic: 'project management' },
    { icon: <TrendingUp />, label: 'Sales', topic: 'sales' },
    { icon: <Banknote />, label: 'Banking & Finance', topic: 'banking and finance' },
    { icon: <LineChart />, label: 'Marketing', topic: 'marketing' },
    { icon: <Cog />, label: 'Engineering', topic: 'engineering' },
];
  
export function Categories() {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category, index) => (
          <Link
            key={index}
            href={`/quiz/create?topic=${encodeURIComponent(category.topic)}`}
            className="flex items-center justify-between p-4 rounded-lg bg-card shadow-sm hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="bg-muted p-2 rounded-full">
                {category.icon}
              </div>
              <span className="font-medium">{category.label}</span>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </Link>
        ))}
      </div>
    );
}
