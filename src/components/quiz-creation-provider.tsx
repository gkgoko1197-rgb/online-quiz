
'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';

type QuizCreationContextType = {
  isOpen: boolean;
  setOpen: (isOpen: boolean, type?: string) => void;
  defaultTopic?: string;
  defaultType?: string;
};

const QuizCreationContext = createContext<QuizCreationContextType | undefined>(undefined);

export function QuizCreationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultTopic, setDefaultTopic] = useState<string | undefined>();
  const [defaultType, setDefaultType] = useState<string | undefined>();
  const { isLoggedIn } = useAuth();
  const router = useRouter();
  
  const setOpen = useCallback((open: boolean, type?: string) => {
    if (open && !isLoggedIn) {
      router.push('/login');
      return;
    }
    setIsOpen(open);
    if (type) {
        setDefaultType(type);
    }
  }, [isLoggedIn, router]);

  const value = {
    isOpen,
    setOpen,
    defaultTopic,
    defaultType
  };

  return (
    <QuizCreationContext.Provider value={value}>
      {children}
    </QuizCreationContext.Provider>
  );
}

export function useQuizCreation() {
  const context = useContext(QuizCreationContext);
  if (context === undefined) {
    throw new Error('useQuizCreation must be used within a QuizCreationProvider');
  }
  return context;
}
