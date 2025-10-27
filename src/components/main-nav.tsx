
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const routes = [
  { href: '/', label: 'Home' },
  { href: '/features', label: 'Features' },
  { href: '/quiz/create', label: 'Create Quiz' },
  { href: '/profile', label: 'Profile' },
];

export function MainNav({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();

  const navClass = cn(
    'flex items-center space-x-4 lg:space-x-6',
    isMobile && 'flex-col space-x-0 space-y-3 items-start'
  );

  return (
    <nav className={navClass}>
      {routes.map((route) => (
        <Link
          key={route.href}
          href={route.href}
          className={cn(
            'text-sm font-medium transition-colors hover:text-primary',
            pathname === route.href
              ? 'text-primary'
              : 'text-muted-foreground',
            isMobile && 'text-lg'
          )}
        >
          {route.label}
        </Link>
      ))}
    </nav>
  );
}
