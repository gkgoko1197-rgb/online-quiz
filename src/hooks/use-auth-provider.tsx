'use client';
import { useAuth } from './use-auth';
import { ReactNode } from 'react';

// This is a bit of a workaround to make the useAuth hook available
// in both client and server components that need it (like the header).
// We just re-export the hook from a client component context provider.
export const AuthProvider = ({ children }: { children: ReactNode}) => {
  useAuth();
  return <>{children}</>
}
