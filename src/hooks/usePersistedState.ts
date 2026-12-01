import { useState, useEffect, useCallback } from 'react';

const STORAGE_PREFIX = 'machenta_field_notes_v1:';
const RESET_EVENT = 'machenta:reset_demo_data';

export function resetAllDemoData(): void {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX)) {
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => window.localStorage.removeItem(k));
    window.dispatchEvent(new CustomEvent(RESET_EVENT));
  } catch {
    window.dispatchEvent(new CustomEvent(RESET_EVENT));
  }
}

export function usePersistedState<T>(
  key: string,
  initialValue: T
): [T, React.Dispatch<React.SetStateAction<T>>, () => void] {
  const fullKey = `${STORAGE_PREFIX}${key}`;

  const readValue = useCallback((): T => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const raw = window.localStorage.getItem(fullKey);
      if (raw === null) return initialValue;
      return JSON.parse(raw) as T;
    } catch {
      return initialValue;
    }
  }, [fullKey, initialValue]);

  const [state, setState] = useState<T>(readValue);

  useEffect(() => {
    try {
      window.localStorage.setItem(fullKey, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [fullKey, state]);

  useEffect(() => {
    const handleReset = () => {
      setState(initialValue);
    };
    window.addEventListener(RESET_EVENT, handleReset);
    return () => window.removeEventListener(RESET_EVENT, handleReset);
  }, [initialValue]);

  const resetSingle = useCallback(() => {
    try {
      window.localStorage.removeItem(fullKey);
    } catch {
      // Ignore
    }
    setState(initialValue);
  }, [fullKey, initialValue]);

  return [state, setState, resetSingle];
}
