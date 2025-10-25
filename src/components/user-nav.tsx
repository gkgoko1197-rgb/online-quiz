'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { LogIn, LogOut, User, UserPlus, Zap } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export function UserNav() {
  const pathname = usePathname();
  // Mock authentication state. In a real app, this would come from a context or session.
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // A simple mock: if user navigates to profile, they are "logged in".
    // In a real app, you'd check a session token.
    if (pathname.startsWith('/profile') || pathname.startsWith('/quiz')) {
        setIsLoggedIn(true);
    }
    if (pathname === '/') {
        setIsLoggedIn(false);
    }
  }, [pathname]);

  if (!isLoggedIn) {
    return (
      <div className="flex items-center gap-2">
        <Button asChild variant="ghost" size="sm">
          <Link href="/login"><LogIn className="mr-2 h-4 w-4"/>Log In</Link>
        </Button>
        <Button asChild size="sm">
          <Link href="/signup"><UserPlus className="mr-2 h-4 w-4"/>Sign Up</Link>
        </Button>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-9 w-9 rounded-full">
          <Avatar className="h-9 w-9">
            <AvatarImage src="https://picsum.photos/seed/avatar/40/40" alt="@quizmaster" data-ai-hint="person face" />
            <AvatarFallback>QM</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">Quiz Master</p>
            <p className="text-xs leading-none text-muted-foreground">
              master@quizme.com
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/profile">
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/quiz/create">
              <Zap className="mr-2 h-4 w-4" />
              <span>New Quiz</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
            <Link href="/">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
            </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
