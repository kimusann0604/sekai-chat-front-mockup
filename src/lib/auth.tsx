'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthUser {
  name: string;
  email: string;
  avatarUrl: string;
}

interface AuthContextType {
  isLoggedIn: boolean;
  user: AuthUser | null;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  user: null,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('mockAuth');
    if (stored === 'true') setIsLoggedIn(true);
    setHydrated(true);
  }, []);

  const login = () => {
    setIsLoggedIn(true);
    localStorage.setItem('mockAuth', 'true');
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('mockAuth');
  };

  const user: AuthUser | null = isLoggedIn
    ? {
        name: '田中太郎',
        email: 'tanaka@example.com',
        avatarUrl: '/characters/1-1.蒼井-セイラ-nomal.png',
      }
    : null;

  return (
    <AuthContext.Provider value={{ isLoggedIn: hydrated && isLoggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export function useAuthHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}
