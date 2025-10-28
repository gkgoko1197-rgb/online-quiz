
'use client';

import { useAuth } from '@/hooks/use-auth';
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { useLoginPanel } from './auth/login-panel-provider';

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
  const { setOpen: openLoginPanel } = useLoginPanel();
  
  const setOpen = useCallback((open: boolean, type?: string) => {
    if (open && !isLoggedIn) {
      openLoginPanel(true);
      return;
    }
    setIsOpen(open);
    if (open && type) {
        setDefaultType(type);
    } else {
        setDefaultType(undefined);
    }
  }, [isLoggedIn, openLoginPanel]);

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
