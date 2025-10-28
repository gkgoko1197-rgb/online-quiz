'use client';

import { useState, useEffect, useCallback } from 'react';

const AUTH_KEY = 'quizme_auth_status';

export function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Set initial state based on localStorage on client side only, then clear it.
    if (typeof window !== 'undefined') {
      const storedAuthStatus = localStorage.getItem(AUTH_KEY);
      if (storedAuthStatus === 'true') {
        // This part is for the current session management, but we will ensure it's logged out on refresh.
      }
      // To ensure logout on refresh/re-open, we can clear the auth status.
      // However, the user wants to start logged out. So we just don't set it to logged in from local storage.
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
