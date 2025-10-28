
'use client';

import { useState, useEffect, useCallback } from 'react';

const AUTH_KEY = 'quizme_auth_status';

export function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const storedAuthStatus = sessionStorage.getItem(AUTH_KEY);
    if (storedAuthStatus === 'true') {
        setIsLoggedIn(true);
    }
  }, []);

  const login = useCallback(() => {
    sessionStorage.setItem(AUTH_KEY, 'true');
    setIsLoggedIn(true);
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(AUTH_KEY);
    setIsLoggedIn(false);
  }, []);

  return { isLoggedIn, login, logout };
}
