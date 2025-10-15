'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useMemo,
  useState,
} from 'react';
import {
  adminSignin,
  adminSignup,
  adminRefresh,
  adminLogout,
  persistAdminUser,
  clearAdminUser,
  type AdminUser,
  type SigninPayload,
  type SignupPayload,
} from '../services/adminAuth';

type SessionStatus = 'loading' | 'ready';

type AdminSessionContextValue = {
  user: AdminUser | null;
  status: SessionStatus;
  login: (payload: SigninPayload) => Promise<AdminUser>;
  register: (payload: SignupPayload) => Promise<AdminUser>;
  refresh: () => Promise<AdminUser | null>;
  logout: () => Promise<void>;
  setUser: (user: AdminUser | null) => void;
};

const AdminSessionContext = createContext<AdminSessionContextValue | undefined>(undefined);
const REFRESH_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes

export function AdminSessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [status, setStatus] = useState<SessionStatus>('loading');
  const isRefreshingRef = useRef(false);

  useEffect(() => {
    let isMounted = true;
    const bootstrap = async () => {
      try {
        const stored = typeof window !== 'undefined' ? localStorage.getItem('adminUser') : null;
        if (stored) {
          try {
            const parsed: AdminUser = JSON.parse(stored);
            if (isMounted) {
              setUser(parsed);
              setStatus('ready');
            }
            return;
          } catch {
            clearAdminUser();
          }
        }
        const refreshed = await adminRefresh();
        if (isMounted) {
          persistAdminUser(refreshed.user);
          setUser(refreshed.user);
        }
      } catch {
        clearAdminUser();
      } finally {
        if (isMounted) {
          setStatus('ready');
        }
      }
    };

    bootstrap();

    return () => {
      isMounted = false;
    };
  }, []);

  const login = useCallback(async (payload: SigninPayload) => {
    const response = await adminSignin(payload);
    persistAdminUser(response.user);
    setUser(response.user);
    return response.user;
  }, []);

  const register = useCallback(async (payload: SignupPayload) => {
    const response = await adminSignup(payload);
    persistAdminUser(response.user);
    setUser(response.user);
    return response.user;
  }, []);

  const refresh = useCallback(async () => {
    if (isRefreshingRef.current) {
      return user;
    }
    isRefreshingRef.current = true;
    try {
      const response = await adminRefresh();
      persistAdminUser(response.user);
      setUser(response.user);
      return response.user;
    } catch (error) {
      clearAdminUser();
      setUser(null);
      return null;
    } finally {
      isRefreshingRef.current = false;
    }
  }, [user]);

  const logout = useCallback(async () => {
    try {
      await adminLogout();
    } catch {
      // ignore network issues, we'll clear the session locally regardless
    } finally {
      clearAdminUser();
      setUser(null);
    }
  }, []);

  useEffect(() => {
    if (status !== 'ready' || !user) {
      return;
    }
    const handleFocus = () => {
      refresh();
    };
    window.addEventListener('focus', handleFocus);
    const intervalId = window.setInterval(() => {
      refresh();
    }, REFRESH_INTERVAL_MS);
    return () => {
      window.removeEventListener('focus', handleFocus);
      window.clearInterval(intervalId);
    };
  }, [refresh, status, user]);

  const value = useMemo<AdminSessionContextValue>(
    () => ({
      user,
      status,
      login,
      register,
      refresh,
      logout,
      setUser,
    }),
    [login, logout, refresh, register, status, user],
  );

  return <AdminSessionContext.Provider value={value}>{children}</AdminSessionContext.Provider>;
}

export function useAdminSession(): AdminSessionContextValue {
  const context = useContext(AdminSessionContext);
  if (!context) {
    throw new Error('useAdminSession must be used within an AdminSessionProvider');
  }
  return context;
}
