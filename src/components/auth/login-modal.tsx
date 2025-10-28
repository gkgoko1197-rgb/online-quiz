
'use client';

import { useAuthModal } from './auth-modal-provider';
import { LoginForm } from './login-form';
import { Button } from '../ui/button';
import { FaGithub, FaGoogle } from 'react-icons/fa';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LoginModal() {
  const { isOpen, setOpen } = useAuthModal();

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 bg-background/80 backdrop-blur-sm transition-opacity',
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
    >
      <div
        className={cn(
          'fixed left-0 right-0 top-16 bottom-0 z-50 transform-gpu transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-y-0' : '-translate-y-full'
        )}
      >
        <div className="container flex h-full items-center justify-center py-12">
          <Card className="relative w-full max-w-sm">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4"
              onClick={() => setOpen(false)}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </Button>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-headline">Log In</CardTitle>
              <CardDescription>Welcome back! Please enter your details.</CardDescription>
            </CardHeader>
            <CardContent>
              <LoginForm />
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">
                    or continue with
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline">
                      <FaGoogle className="mr-2" />
                      Google
                  </Button>
                  <Button variant="outline">
                      <FaGithub className="mr-2" />
                      GitHub
                  </Button>
              </div>
              <p className="mt-6 text-center text-sm text-muted-foreground">
                Don't have an account yet?{' '}
                <Link href="/signup" onClick={() => setOpen(false)} className="text-primary hover:underline">
                  Register
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
