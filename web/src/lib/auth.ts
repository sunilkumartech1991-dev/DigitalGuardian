import { API_BASE_URL } from "@/lib/api";

const ACCESS_KEY = "dg_access_token";
const REFRESH_KEY = "dg_refresh_token";

export type AuthUser = {
  id: string;
  phone: string;
  tier: string;
  locale?: string;
};

export type QuotaInfo = {
  used: number;
  limit: number;
  remaining: number;
  period: string;
};

export type AuthSession = {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
};

function readStorage(key: string): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(key);
}

export function getAccessToken(): string | null {
  return readStorage(ACCESS_KEY);
}

export function getRefreshToken(): string | null {
  return readStorage(REFRESH_KEY);
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem("dg_user");
}

export function saveSession(session: AuthSession): void {
  localStorage.setItem(ACCESS_KEY, session.accessToken);
  localStorage.setItem(REFRESH_KEY, session.refreshToken);
  localStorage.setItem("dg_user", JSON.stringify(session.user));
}

export function getStoredUser(): AuthUser | null {
  const raw = readStorage("dg_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export async function sendOtp(phone: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/auth/otp/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message ?? "Could not send OTP");
  }
}

export async function verifyOtp(phone: string, otp: string): Promise<AuthSession> {
  const res = await fetch(`${API_BASE_URL}/auth/otp/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone, otp }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message ?? "Invalid OTP");
  }
  const json = await res.json();
  const session: AuthSession = {
    accessToken: json.access_token ?? json.accessToken,
    refreshToken: json.refresh_token ?? json.refreshToken,
    user: json.user,
  };
  saveSession(session);
  return session;
}

export async function refreshSession(): Promise<AuthSession | null> {
  const refresh = getRefreshToken();
  if (!refresh) return null;

  const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken: refresh }),
  });

  if (!res.ok) {
    clearSession();
    return null;
  }

  const json = await res.json();
  const session: AuthSession = {
    accessToken: json.access_token ?? json.accessToken,
    refreshToken: json.refresh_token ?? json.refreshToken,
    user: json.user,
  };
  saveSession(session);
  return session;
}

export async function fetchQuota(token?: string): Promise<QuotaInfo> {
  const access = token ?? getAccessToken();
  if (!access) throw new Error("Not logged in");

  let res = await fetch(`${API_BASE_URL}/users/me/quota`, {
    headers: { Authorization: `Bearer ${access}` },
    cache: "no-store",
  });

  if (res.status === 401) {
    const refreshed = await refreshSession();
    if (!refreshed) throw new Error("Session expired");
    res = await fetch(`${API_BASE_URL}/users/me/quota`, {
      headers: { Authorization: `Bearer ${refreshed.accessToken}` },
      cache: "no-store",
    });
  }

  if (!res.ok) throw new Error("Could not load quota");
  return res.json();
}

export async function deleteAccount(): Promise<void> {
  const access = getAccessToken();
  if (!access) throw new Error("Not logged in");

  const res = await fetch(`${API_BASE_URL}/users/me`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${access}` },
  });

  if (!res.ok && res.status !== 204) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message ?? "Could not delete account");
  }
  clearSession();
}

export function authHeaders(): Record<string, string> {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}
