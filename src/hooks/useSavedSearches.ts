'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'sekai_saved_searches';
const MAX_SAVED = 20;

export interface SavedSearch {
  id: string;
  name: string;
  url: string;
  createdAt: string;
}

export function useSavedSearches() {
  const [searches, setSearches] = useState<SavedSearch[]>([]);

  // Load from localStorage on mount (SSR-safe)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setSearches(parsed.slice(0, MAX_SAVED));
        }
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  const saveToStorage = useCallback((entries: SavedSearch[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage errors (e.g., quota exceeded)
    }
  }, []);

  const save = useCallback((name: string, url: string) => {
    setSearches((prev) => {
      const entry: SavedSearch = {
        id: Date.now().toString(),
        name,
        url,
        createdAt: new Date().toISOString(),
      };
      const updated = [entry, ...prev].slice(0, MAX_SAVED);
      saveToStorage(updated);
      return updated;
    });
  }, [saveToStorage]);

  const remove = useCallback((id: string) => {
    setSearches((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      saveToStorage(updated);
      return updated;
    });
  }, [saveToStorage]);

  return { searches, save, remove };
}
