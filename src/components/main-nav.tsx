
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useQuizCreation } from './quiz-creation-provider';
import { Button } from './ui/button';
import { useAuthModal } from './auth/auth-modal-provider';
import { useAuth } from '@/hooks/use-auth';

const loggedOutRoutes = [
  { href: '/', label: 'Home', protected: false },
];

const loggedInRoutes = [
  { href: '/', label: 'Home', protected: false },
  { href: '/quiz/create', label: 'Create Quiz', protected: true, isAction: true },
  { href: '/profile', label: 'Profile', protected: true },
];

export function MainNav({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();
  const { setOpen } = useQuizCreation();
  const { setOpen: openAuthModal } = useAuthModal();
  const { isLoggedIn } = useAuth();
  
  const routes = isLoggedIn ? loggedInRoutes : loggedOutRoutes;

  const handleActionClick = (route: typeof loggedInRoutes[0]) => {
    if (route.protected && !isLoggedIn) {
      openAuthModal(true);
    } else if (route.isAction) {
      setOpen(true);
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
