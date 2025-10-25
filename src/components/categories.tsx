
'use client';

import {
    Activity,
    Banknote,
    Briefcase,
    Building2,
    ChevronRight,
    Cog,
    GraduationCap,
    Home,
    LineChart,
    Package,
    TrendingUp,
} from 'lucide-react';
import Link from 'next/link';
  
const categories = [
    { icon: <Home />, label: 'Remote', href: '#' },
    { icon: <Building2 />, label: 'MNC', href: '#' },
    { icon: <Activity />, label: 'Analytics', href: '#' },
    { icon: <GraduationCap />, label: 'Fresher', href: '#' },
    { icon: <Briefcase />, label: 'Project Mgmt', href: '#' },
    { icon: <TrendingUp />, label: 'Sales', href: '#' },
    { icon: <Package />, label: 'Internship', href: '#' },
    { icon: <Banknote />, label: 'Banking & Finance', href: '#' },
    { icon: <LineChart />, label: 'Marketing', href: '#' },
    { icon: <Cog />, label: 'Engineering', href: '#' },
    { icon: <Package />, label: 'Supply Chain', href: '#' },
];
  
export function Categories() {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category, index) => (
          <Link
            key={index}
            href={category.href}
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
