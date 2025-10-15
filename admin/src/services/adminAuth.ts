const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ||
  'http://localhost:3000';

export type AdminUser = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  accountType: string;
  isVerified: boolean;
};

type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

type AuthResponse = {
  user: AdminUser;
  tokens?: AuthTokens;
};

export type SignupPayload = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber: string;
};

export type SigninPayload = {
  email: string;
  password: string;
};

async function handleResponse<T>(response: Response): Promise<T> {
  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    // ignore json parse errors
  }

  if (!response.ok) {
    const message =
      (typeof body === 'object' && body && 'message' in body && (body as any).message) ||
      'Request failed';
    const details =
      typeof body === 'object' && body && 'details' in body && Array.isArray((body as any).details)
        ? (body as any).details.join(', ')
        : undefined;
    const errorMessage = details ? `${message}: ${details}` : message;
    throw new Error(errorMessage);
  }

  return body as T;
}

async function postJson<T>(path: string, payload: unknown): Promise<T> {
  const url = `${API_BASE}${path}`;
  const response = await fetch(url, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  return handleResponse<T>(response);
}

export async function adminSignup(payload: SignupPayload): Promise<AuthResponse> {
  return postJson<AuthResponse>('/api/admin/auth/signup', payload);
}

export async function adminSignin(payload: SigninPayload): Promise<AuthResponse> {
  return postJson<AuthResponse>('/api/admin/auth/login', payload);
}

export async function adminRefresh(): Promise<AuthResponse> {
  return postJson<AuthResponse>('/api/admin/auth/refresh', {});
}

export async function adminLogout(): Promise<{ message: string }> {
  return postJson<{ message: string }>('/api/admin/auth/logout', {});
}

export function persistAdminUser(user: AdminUser) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('adminUser', JSON.stringify(user));
  }
}

export function clearAdminUser() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('adminUser');
  }
}
