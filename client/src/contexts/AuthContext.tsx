import { createContext, useContext, useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api, authStorage } from '../services/client';
import type { User } from '../types';

interface AuthContextValue {
  user?: User;
  isLoading: boolean;
  login: (payload: { email: string; password: string }) => Promise<void>;
  register: (payload: { name: string; email: string; password: string; role: 'reader' | 'creator' }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const { data: user, error, isLoading } = useQuery({
    queryKey: ['me'],
    queryFn: api.getUser,
    enabled: Boolean(authStorage.getToken()) || import.meta.env.VITE_API_MODE !== 'api',
    retry: false
  });

  useEffect(() => {
    if (!error || import.meta.env.VITE_API_MODE !== 'api') return;
    authStorage.clearToken();
    queryClient.removeQueries({ queryKey: ['me'] });
  }, [error, queryClient]);

  const loginMutation = useMutation({
    mutationFn: api.login,
    onSuccess: ({ token, user }) => {
      authStorage.setToken(token);
      queryClient.setQueryData(['me'], user);
    }
  });

  const registerMutation = useMutation({
    mutationFn: api.register,
    onSuccess: ({ token, user }) => {
      authStorage.setToken(token);
      queryClient.setQueryData(['me'], user);
    }
  });

  const logout = () => {
    authStorage.clearToken();
    queryClient.removeQueries({ queryKey: ['me'] });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login: async (payload) => { await loginMutation.mutateAsync(payload); },
        register: async (payload) => { await registerMutation.mutateAsync(payload); },
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
