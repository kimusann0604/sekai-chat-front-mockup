'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'sekai_search_history';
const MAX_HISTORY = 10;

export function useSearchHistory() {
  const [history, setHistory] = useState<string[]>([]);

  // Load from localStorage on mount (SSR-safe)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setHistory(parsed.slice(0, MAX_HISTORY));
        }
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  const saveToStorage = useCallback((entries: string[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage errors (e.g., quota exceeded)
    }
  }, []);

  const addEntry = useCallback((term: string) => {
    setHistory((prev) => {
      const filtered = prev.filter((item) => item !== term);
      const updated = [term, ...filtered].slice(0, MAX_HISTORY);
      saveToStorage(updated);
      return updated;
    });
  }, [saveToStorage]);

  const removeEntry = useCallback((term: string) => {
    setHistory((prev) => {
      const updated = prev.filter((item) => item !== term);
      saveToStorage(updated);
      return updated;
    });
  }, [saveToStorage]);

  const clearAll = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setHistory([]);
  }, []);

  return { history, addEntry, removeEntry, clearAll };
}
