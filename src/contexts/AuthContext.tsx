import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User } from '../types';
import { getItem, setItem, removeItem } from '../utils/storage';
import { defaultUsers } from '../data/seedData';

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = getItem<User>('currentUser');
    if (saved) setUser(saved);
  }, []);

  const login = (username: string, password: string): boolean => {
    const found = defaultUsers.find(u => u.username === username && u.password === password);
    if (found) {
      setUser(found);
      setItem('currentUser', found);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    removeItem('currentUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
