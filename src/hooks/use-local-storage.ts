
'use client';

import { useState, useEffect, useCallback } from 'react';

// A generic hook to manage state in localStorage.
// It ensures that we only read from localStorage on the client-side
// and only once when the component mounts.
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  // Use a function with useState to ensure initialValue is only read once.
  const [storedValue, setStoredValue] = useState<T>(() => {
     if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key “${key}”:`, error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      // Save state
      setStoredValue(valueToStore);
      // Save to local storage
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error setting localStorage key “${key}”:`, error);
    }
  };
  
  // This useEffect will only run if the key changes, which it shouldn't in normal use.
  // This handles cases where you might dynamically change the storage key.
  useEffect(() => {
    try {
        const item = window.localStorage.getItem(key);
        setStoredValue(item ? JSON.parse(item) : initialValue);
    } catch (error) {
        console.error(`Error reading localStorage key “${key}”:`, error);
        setStoredValue(initialValue);
    }
  }, [key, initialValue]);


  return [storedValue, setValue];
}
