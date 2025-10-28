
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useQuizCreation } from './quiz-creation-provider';
import { Button } from './ui/button';
import { useTranslation } from '@/hooks/use-translation';

export function MainNav({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();
  const { setOpen: openQuizCreation } = useQuizCreation();
  const { t } = useTranslation();
  
  const routes = [
    { href: '/home', label: t('mainNav.home') },
    { href: '/quiz/create', label: t('mainNav.createQuiz'), isAction: true },
    { href: '/profile', label: t('mainNav.profile') },
  ];

  const handleActionClick = (route: typeof routes[number]) => {
    if (route.href === '/quiz/create') {
      openQuizCreation(true);
    }
  }

  const navClass = cn(
    'flex items-center space-x-2 lg:space-x-4',
    isMobile && 'flex-col space-x-0 space-y-3 items-start'
  );

  const linkClass = (href: string) => cn(
    'px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground',
    pathname === href
      ? 'bg-accent text-accent-foreground'
      : 'text-muted-foreground',
    isMobile && 'text-lg px-4 py-3'
  );

  const buttonClass = cn(
      'px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground text-muted-foreground justify-start',
      isMobile && 'text-lg px-4 py-3'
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
              className={buttonClass}
            >
              {route.label}
            </Button>
          )
        }
        
        return (
          <Link
            key={route.href}
            href={route.href}
            className={linkClass(route.href)}
          >
            {route.label}
          </Link>
        )
      })}
    </nav>
  );
}
