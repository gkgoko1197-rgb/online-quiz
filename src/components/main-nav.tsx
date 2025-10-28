
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useQuizCreation } from './quiz-creation-provider';
import { Button } from './ui/button';
import { useAuth } from '@/hooks/use-auth';

export function MainNav({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();
  const { setOpen: openQuizCreation } = useQuizCreation();
  const { isLoggedIn } = useAuth();
  
  const routes = [
    { href: '/', label: 'Home', loggedIn: true, loggedOut: true },
    { href: '/quiz/create', label: 'Create Quiz', isAction: true, loggedIn: true, loggedOut: false },
    { href: '/profile', label: 'Profile', loggedIn: true, loggedOut: false },
  ];

  const handleActionClick = (route: typeof routes[number]) => {
    if (route.href === '/quiz/create') {
      openQuizCreation(true);
    }
  }

  const navClass = cn(
    'flex items-center space-x-4 lg:space-x-6',
    isMobile && 'flex-col space-x-0 space-y-3 items-start'
  );

  const filteredRoutes = routes.filter(route => {
    if (isLoggedIn === true) return route.loggedIn;
    if (isLoggedIn === false) return route.loggedOut;
    // On initial load (isLoggedIn is undefined), show logged out state
    return route.loggedOut;
  });

  return (
    <nav className={navClass}>
      {filteredRoutes.map((route) => {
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
