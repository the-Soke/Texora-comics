import { createContext, useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../services/client';
import type { User } from '../types';

interface AuthContextValue {
  user?: User;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: user, isLoading } = useQuery({ queryKey: ['me'], queryFn: api.getUser });
  return <AuthContext.Provider value={{ user, isLoading }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
