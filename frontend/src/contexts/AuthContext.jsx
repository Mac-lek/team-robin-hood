import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const TOKEN_STORAGE_KEY = "accessToken";
const USER_STORAGE_KEY = "localUser";
const GUEST_STORAGE_KEY = "guestInfo";

const AuthContext = createContext(null);

const readJson = (key) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn(`Failed to parse ${key} from storage:`, error);
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [guestInfo, setGuestInfoState] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    const storedUser = readJson(USER_STORAGE_KEY);
    const storedGuestInfo = readJson(GUEST_STORAGE_KEY);

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(storedUser);
    }

    if (storedGuestInfo) {
      setGuestInfoState(storedGuestInfo);
    }

    setIsLoading(false);
  }, []);

  const login = useCallback((nextUser, accessToken) => {
    if (!nextUser || !accessToken) {
      throw new Error("login requires both user and accessToken");
    }
    localStorage.setItem(TOKEN_STORAGE_KEY, accessToken);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
    localStorage.removeItem(GUEST_STORAGE_KEY);

    setUser(nextUser);
    setToken(accessToken);
    setGuestInfoState(null);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    localStorage.removeItem(GUEST_STORAGE_KEY);
    setUser(null);
    setToken(null);
    setGuestInfoState(null);
  }, []);

  const updateGuestInfo = useCallback((info) => {
    if (!info) {
      localStorage.removeItem(GUEST_STORAGE_KEY);
      setGuestInfoState(null);
      return;
    }
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(info));
    setGuestInfoState(info);
  }, []);

  const updateUser = useCallback((nextUser) => {
    if (!nextUser) {
      localStorage.removeItem(USER_STORAGE_KEY);
      setUser(null);
      return;
    }
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
  }, []);

  const value = useMemo(
    () => ({
      user,
      token,
      guestInfo,
      isLoading,
      isAuthenticated: Boolean(user && token),
      isGuest: !user || !token,
      login,
      logout,
      updateGuestInfo,
      updateUser,
    }),
    [user, token, guestInfo, isLoading, login, logout, updateGuestInfo, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
