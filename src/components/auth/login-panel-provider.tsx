
'use client';

import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';

type LoginPanelContextType = {
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
};

const LoginPanelContext = createContext<LoginPanelContextType | undefined>(undefined);

export function LoginPanelProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const setOpen = useCallback((open: boolean) => {
    setIsOpen(open);
  }, []);

  const value = {
    isOpen,
    setOpen,
  };

  return (
    <LoginPanelContext.Provider value={value}>
      {children}
    </LoginPanelContext.Provider>
  );
}

export function useLoginPanel() {
  const context = useContext(LoginPanelContext);
  if (context === undefined) {
    throw new Error('useLoginPanel must be used within a LoginPanelProvider');
  }
  return context;
}
