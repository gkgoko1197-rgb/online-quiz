
'use client';

import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';

type QuizCreationContextType = {
  isOpen: boolean;
  setOpen: (isOpen: boolean, type?: string, topic?: string) => void;
  defaultTopic?: string;
  defaultType?: string;
};

const QuizCreationContext = createContext<QuizCreationContextType | undefined>(undefined);

export function QuizCreationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultTopic, setDefaultTopic] = useState<string | undefined>();
  const [defaultType, setDefaultType] = useState<string | undefined>();
  
  const setOpen = useCallback((open: boolean, type?: string, topic?: string) => {
    setIsOpen(open);
    if (open) {
        setDefaultType(type);
        setDefaultTopic(topic);
    } else {
        setDefaultType(undefined);
        setDefaultTopic(undefined);
    }
  }, []);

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
