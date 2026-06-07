import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { queryClient } from '../../api/queryClient';
import { clearSession, getSession, type AuthSession } from './session';

type AuthContextValue = {
  session: AuthSession | null;
  isAuthenticated: boolean;
  setSession: (session: AuthSession) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSessionState] = useState<AuthSession | null>(() => getSession());
  const navigate = useNavigate();

  const setSession = useCallback((nextSession: AuthSession) => {
    setSessionState(nextSession);
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setSessionState(null);
    queryClient.clear();
    navigate('/login', { replace: true });
  }, [navigate]);

  useEffect(() => {
    const onExpired = () => {
      clearSession();
      setSessionState(null);
      queryClient.clear();
      navigate('/login', { replace: true, state: { message: 'Tu sesion ha expirado.' } });
    };

    window.addEventListener('auth:expired', onExpired);
    return () => window.removeEventListener('auth:expired', onExpired);
  }, [navigate]);

  const value = useMemo(
    () => ({
      session,
      isAuthenticated: Boolean(session?.accessToken),
      setSession,
      logout,
    }),
    [logout, session, setSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider.');
  }
  return context;
}
