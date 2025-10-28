
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useQuizCreation } from './quiz-creation-provider';
import { Button } from './ui/button';

const allRoutes = [
  { href: '/', label: 'Home', protected: false },
  { href: '/quiz/create', label: 'Create Quiz', protected: true, isAction: true },
  { href: '/profile', label: 'Profile', protected: true },
  { href: '/faq', label: 'FAQ', protected: false },
];

export function MainNav({ isMobile = false, isLoggedIn = false }: { isMobile?: boolean, isLoggedIn?: boolean }) {
  const pathname = usePathname();
  const { setOpen } = useQuizCreation();

  const routes = allRoutes.filter(route => {
    if (route.href === '/login') return false;
    if (isLoggedIn) {
      return true; // Show all routes if logged in
    }
    return !route.protected; // Only show non-protected routes if not logged in
  });

  const navClass = cn(
    'flex items-center space-x-4 lg:space-x-6',
    isMobile && 'flex-col space-x-0 space-y-3 items-start'
  );

  return (
    <nav className={navClass}>
      {routes.map((route) => {
        if (route.isAction) {
          return (
            <Button
              key={route.href}
              variant="ghost"
              onClick={() => setOpen(true)}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary justify-start p-0 h-auto',
                pathname === route.href
                  ? 'text-primary'
                  : 'text-muted-foreground',
                isMobile && 'text-lg'
              )}
            >
              {route.label}
            </Button>
          )
        }
        
        return (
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
        )
      })}
    </nav>
  );
}
