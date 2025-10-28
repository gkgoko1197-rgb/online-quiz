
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
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
