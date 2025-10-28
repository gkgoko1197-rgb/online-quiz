
'use client';

import { useAuthModal } from './auth-modal-provider';
import { LoginForm } from './login-form';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '../ui/button';

export function LoginModal() {
  const { isOpen, setOpen } = useAuthModal();
  const superheroImage = placeholderImages.superhero;

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 bg-background/80 backdrop-blur-sm transition-opacity',
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
      onClick={() => setOpen(false)}
    >
      <div
        className={cn(
          'fixed inset-0 z-50 transform-gpu transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-y-0' : '-translate-y-full'
        )}
        onClick={(e) => e.stopPropagation()} 
      >
        <div className="container flex h-full items-center justify-center py-12">
          <Card className="relative w-full max-w-4xl grid md:grid-cols-2 overflow-hidden rounded-2xl shadow-2xl">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10"
              onClick={() => setOpen(false)}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </Button>

            <div className="hidden md:flex justify-center items-center bg-gray-100 dark:bg-gray-900 p-8">
                <Image 
                    src={superheroImage.imageUrl}
                    alt={superheroImage.description}
                    width={400}
                    height={400}
                    className="object-contain"
                    data-ai-hint={superheroImage.imageHint}
                />
            </div>
            
            <div className="flex flex-col justify-center">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-headline">Log In</CardTitle>
              </CardHeader>
              <CardContent>
                <LoginForm />
              </CardContent>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
