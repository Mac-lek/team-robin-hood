import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { httpClient, setHttpClientAuthToken } from '../lib/httpClient';

const TOKEN_STORAGE_KEY = 'car-connect-admin-token';
const USER_STORAGE_KEY = 'car-connect-admin-user';

const AuthContext = createContext(null);

const safeJsonParse = (value) => {
  if (!value) return null;
  try {
    return JSON.parse(value);
  } catch (error) {
    console.warn('Unable to parse stored value', error);
    return null;
  }
};

const persistSession = ({ token, user }) => {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }

    if (user) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_STORAGE_KEY);
    }
  } catch (error) {
    console.warn('Unable to persist session info', error);
  }
};

const restoreSession = () => {
  try {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    const user = safeJsonParse(localStorage.getItem(USER_STORAGE_KEY));
    return { token, user };
  } catch (error) {
    console.warn('Unable to restore session', error);
    return { token: null, user: null };
  }
};

export const AuthProvider = ({ children }) => {
  const [{ user, isLoading }, setAuthState] = useState({ user: null, isLoading: true });

  useEffect(() => {
    const { token, user: savedUser } = restoreSession();

    if (token && savedUser?.accountType === 'admin') {
      setHttpClientAuthToken(token);
      setAuthState({ user: savedUser, isLoading: false });
    } else {
      setAuthState({ user: null, isLoading: false });
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await httpClient.post('/auth/logout');
    } catch (error) {
      console.error('Failed to log out:', error);
    } finally {
      persistSession({ token: null, user: null });
      setHttpClientAuthToken(null);
      setAuthState({ user: null, isLoading: false });
    }
  }, []);

  const login = useCallback(
    async (email, password) => {
      try {
        const { data } = await httpClient.post('/auth/login', { email, password });
        const localUser = data?.localUser;
        const accessToken = data?.accessToken;

        if (!localUser || localUser.accountType !== 'admin') {
          await logout();
          throw new Error('You do not have admin access.');
        }

        if (accessToken) {
          setHttpClientAuthToken(accessToken);
          persistSession({ token: accessToken, user: localUser });
        }

        setAuthState({ user: localUser, isLoading: false });
        return localUser;
      } catch (error) {
        const message =
          error?.response?.data?.error ||
          error?.message ||
          'Unable to log in. Please try again.';
        console.error('Login error:', error);
        throw new Error(message);
      }
    },
    [logout]
  );

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, isLoading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
