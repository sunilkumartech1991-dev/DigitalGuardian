"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  type AuthUser,
  type QuotaInfo,
  clearSession,
  fetchQuota,
  getAccessToken,
  getStoredUser,
  refreshSession,
} from "@/lib/auth";

type AuthContextValue = {
  user: AuthUser | null;
  quota: QuotaInfo | null;
  loading: boolean;
  refreshAuth: () => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [quota, setQuota] = useState<QuotaInfo | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshAuth = useCallback(async () => {
    const token = getAccessToken();
    if (!token) {
      setUser(null);
      setQuota(null);
      return;
    }

    setUser(getStoredUser());
    try {
      setQuota(await fetchQuota(token));
    } catch {
      const session = await refreshSession();
      if (session) {
        setUser(session.user);
        setQuota(await fetchQuota(session.accessToken));
      } else {
        setUser(null);
        setQuota(null);
      }
    }
  }, []);

  useEffect(() => {
    refreshAuth().finally(() => setLoading(false));
  }, [refreshAuth]);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
    setQuota(null);
  }, []);

  const value = useMemo(
    () => ({ user, quota, loading, refreshAuth, logout }),
    [user, quota, loading, refreshAuth, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
