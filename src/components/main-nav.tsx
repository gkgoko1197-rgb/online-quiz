
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useQuizCreation } from './quiz-creation-provider';
import { Button } from './ui/button';
import { useLoginPanel } from './auth/login-panel-provider';
import { useAuth } from '@/hooks/use-auth';

export function MainNav({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();
  const { setOpen: openQuizCreation } = useQuizCreation();
  const { setOpen: openLoginPanel } = useLoginPanel();
  const { isLoggedIn } = useAuth();
  
  const loggedOutRoutes = [
    { href: '/', label: 'Home' },
  ];
  
  const loggedInRoutes = [
    { href: '/', label: 'Home' },
    { href: '/quiz/create', label: 'Create Quiz', isAction: true },
    { href: '/profile', label: 'Profile' },
  ];

  const routes = isLoggedIn === true ? loggedInRoutes : loggedOutRoutes;

  const handleActionClick = (route: typeof loggedInRoutes[number]) => {
    if (route.href === '/quiz/create') {
      openQuizCreation(true);
    }
  }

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
              onClick={() => handleActionClick(route)}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary justify-start p-0 h-auto',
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
