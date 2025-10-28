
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
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useQuizCreation } from './quiz-creation-provider';
import { useAuthModal } from './auth/auth-modal-provider';
import { Skeleton } from './ui/skeleton';

export function UserNav() {
  const { isLoggedIn, logout } = useAuth();
  const { setOpen: openAuthModal } = useAuthModal();
  const router = useRouter();
  const { setOpen } = useQuizCreation();

  const handleLogout = () => {
    logout();
    router.push('/');
  };
  
  if (isLoggedIn === undefined) {
    return (
        <div className="flex items-center gap-2">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-8 w-24" />
        </div>
    )
  }

  if (!isLoggedIn) {
    return (
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => openAuthModal(true)}>
          <LogIn className="mr-2 h-4 w-4"/>Log In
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
            <AvatarFallback>GK</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">Goko</p>
            <p className="text-xs leading-none text-muted-foreground">
              goko@quizme.com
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
          <DropdownMenuItem onClick={() => setOpen(true)}>
            <Zap className="mr-2 h-4 w-4" />
            <span>New Quiz</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
