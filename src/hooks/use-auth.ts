'use client';

import { useState, useEffect, useCallback } from 'react';

const AUTH_KEY = 'quizme_auth_status';

export function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check localStorage only on the client side
    if (typeof window !== 'undefined') {
      const storedAuthStatus = localStorage.getItem(AUTH_KEY);
      setIsLoggedIn(storedAuthStatus === 'true');
    }
  }, []);

  const login = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(AUTH_KEY, 'true');
    }
    setIsLoggedIn(true);
  }, []);

  const logout = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(AUTH_KEY);
    }
    setIsLoggedIn(false);
  }, []);

  return { isLoggedIn, login, logout };
}
