import { createContext, useContext, useState, ReactNode } from 'react';

interface AuthState {
  token: string | null;
  username: string | null;
  isGuest: boolean;
}

interface AuthContextValue extends AuthState {
  login: (token: string, username: string) => void;
  logout: () => void;
  playAsGuest: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(() => ({
    token: localStorage.getItem('auth_token'),
    username: localStorage.getItem('auth_username'),
    isGuest: false,
  }));

  function login(token: string, username: string) {
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_username', username);
    setState({ token, username, isGuest: false });
  }

  function logout() {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_username');
    setState({ token: null, username: null, isGuest: false });
  }

  function playAsGuest() {
    setState({ token: null, username: null, isGuest: true });
  }

  return (
    <AuthContext.Provider value={{ ...state, login, logout, playAsGuest }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
