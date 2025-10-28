
'use client';

import { useLoginPanel } from './login-panel-provider';
import { LoginForm } from './login-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

export function SlideDownLogin() {
  const { isOpen, setOpen } = useLoginPanel();

  return (
    <div
      className={cn(
        'fixed top-16 left-0 right-0 z-40 transition-transform duration-300 ease-in-out',
        'bg-background border-b shadow-lg',
        isOpen ? 'translate-y-0' : '-translate-y-full'
      )}
    >
      <div className="container max-w-md mx-auto py-8">
          <Card className="border-none shadow-none">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-headline">Welcome Back</CardTitle>
              <CardDescription>Please enter your details to sign in.</CardDescription>
            </CardHeader>
            <CardContent>
              <LoginForm />
            </CardContent>
          </Card>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4"
        onClick={() => setOpen(false)}
      >
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </Button>
    </div>
  );
}
