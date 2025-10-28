
'use client';

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

// This is a mock user type. In a real app, this would come from your auth provider.
type User = {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
};

type UserContextType = {
  user: User | null;
  loading: boolean;
  login: () => void;
  logout: () => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

// A mock user object for demonstration purposes
const mockUser: User = {
    uid: '12345',
    displayName: 'Alex Doe',
    email: 'alex.doe@example.com',
    photoURL: 'https://picsum.photos/seed/alex/100/100',
};


export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for an existing session
    const session = localStorage.getItem('user-session');
    if (session) {
      setUser(mockUser);
    }
    setLoading(false);
  }, []);

  const login = () => {
    setLoading(true);
    // Simulate a login process
    setTimeout(() => {
      localStorage.setItem('user-session', 'true');
      setUser(mockUser);
      setLoading(false);
    }, 500);
  };

  const logout = () => {
    setLoading(true);
    // Simulate a logout process
    setTimeout(() => {
      localStorage.removeItem('user-session');
      setUser(null);
      setLoading(false);
    }, 500);
  };

  const value = {
    user,
    loading,
    login,
    logout,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
