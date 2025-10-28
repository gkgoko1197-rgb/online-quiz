
'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';

type AuthModalContextType = {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
};

const AuthModalContext = createContext<AuthModalContextType | undefined>(undefined);

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);

  const value = {
    isOpen,
    setOpen,
  };

  return (
    <AuthModalContext.Provider value={value}>
      {children}
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const context = useContext(AuthModalContext);
  if (context === undefined) {
    throw new Error('useAuthModal must be used within an AuthModalProvider');
  }
  return context;
}
