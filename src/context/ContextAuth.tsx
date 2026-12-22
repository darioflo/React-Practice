import React, { createContext, useContext, useState } from 'react';
import type { AuthContextType } from '../types/AuthContextType';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default function AuthProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [token, setToken] = useState<string | null>(null);
  const login = (email: string, password: string) => {
    if (email && password) {
      setToken(String(Date.now()));
    }
  };
  const logout = () => {
    setToken(null);
  };
  const isAuthenticated = token !== null;
  return (
    <AuthContext.Provider
      value={{ token, setToken, login, logout, isAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de AuthProvider');
  }

  return context;
}
