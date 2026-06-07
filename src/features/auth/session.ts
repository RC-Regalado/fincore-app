import type { TokenResponse } from '../../api/generated';

const SESSION_KEY = 'fincore.session';

export type AuthSession = {
  accessToken: string;
  tokenType?: string | null;
  expiresAt?: string;
  accountNumber: string;
};

export function getSession(): AuthSession | null {
  const raw = sessionStorage.getItem(SESSION_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AuthSession;
  } catch {
    clearSession();
    return null;
  }
}

export function saveSession(token: TokenResponse, accountNumber: string): AuthSession {
  if (!token.accessToken) {
    throw new Error('Token invalido.');
  }

  const session: AuthSession = {
    accessToken: token.accessToken,
    tokenType: token.tokenType,
    expiresAt: token.expiresAt,
    accountNumber,
  };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

export function clearSession(): void {
  sessionStorage.removeItem(SESSION_KEY);
}

export function getStoredToken(): string | null {
  return getSession()?.accessToken ?? null;
}
