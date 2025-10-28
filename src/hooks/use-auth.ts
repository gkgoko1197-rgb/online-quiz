
'use client';

import { useState, useEffect, useCallback } from 'react';

const AUTH_KEY = 'quizme_auth_status';

type AuthStatus = boolean | undefined;

export function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = useState<AuthStatus>(undefined);

  useEffect(() => {
    const storedAuthStatus = sessionStorage.getItem(AUTH_KEY);
    setIsLoggedIn(storedAuthStatus === 'true');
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

