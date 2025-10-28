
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
import { LogIn, LogOut, User, UserPlus, Zap, ChevronsRight } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useQuizCreation } from './quiz-creation-provider';
import { LoginForm } from './auth/login-form';
import { FaGithub, FaGoogle } from 'react-icons/fa';

export function UserNav() {
  const { isLoggedIn, logout } = useAuth();
  const router = useRouter();
  const { setOpen } = useQuizCreation();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  if (!isLoggedIn) {
    return (
      <div className="flex items-center gap-2">
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                    <LogIn className="mr-2 h-4 w-4"/>Log In
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-base font-medium leading-none">Welcome back</p>
                        <p className="text-sm leading-none text-muted-foreground">
                            Enter your credentials to sign in.
                        </p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="p-4">
                    <LoginForm />
                </div>
                <DropdownMenuSeparator />
                 <div className="relative my-2">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-background px-2 text-muted-foreground">
                        or continue with
                        </span>
                    </div>
                </div>
                <DropdownMenuGroup>
                    <div className="grid grid-cols-2 gap-2 p-2">
                        <Button variant="outline">
                            <FaGoogle className="mr-2" />
                            Google
                        </Button>
                        <Button variant="outline">
                            <FaGithub className="mr-2" />
                            GitHub
                        </Button>
                    </div>
                </DropdownMenuGroup>
                 <DropdownMenuSeparator />
                 <DropdownMenuItem asChild>
                    <Link href="/signup" className="flex items-center justify-center">
                        Don't have an account? <span className="font-semibold ml-1">Sign Up</span> <ChevronsRight className="ml-1 h-4 w-4" />
                    </Link>
                 </DropdownMenuItem>

            </DropdownMenuContent>
        </DropdownMenu>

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
