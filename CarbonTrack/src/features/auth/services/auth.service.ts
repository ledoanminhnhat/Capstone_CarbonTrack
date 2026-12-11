import type { AuthResponse, AuthUser } from "@/types";
import { request } from "@/services/http";
import { tStatic } from "@/i18n/I18nProvider";
import { clearSession, getStoredUser, saveSession } from "@/services/session";

export async function login(email: string, password: string, remember = true): Promise<AuthUser> {
  const data = await request<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: { email, password },
    auth: false,
    errors: { 401: tStatic("ui.wrongCredentials") },
  });
  saveSession(data, remember);
  return getStoredUser()!;
}

export async function register(name: string, email: string, password: string): Promise<AuthUser> {
  const data = await request<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: { name, email, password },
    auth: false,
    errors: { 409: tStatic("ui.emailTaken") },
  });
  saveSession(data);
  return getStoredUser()!;
}

export const logout = () => clearSession();

export async function loginWithGoogle(accessToken: string): Promise<AuthUser> {
  const data = await request<AuthResponse>("/api/auth/google", {
    method: "POST",
    body: { accessToken },
    auth: false,
    errors: { 401: tStatic("google.failed"), 503: tStatic("google.notConfigured") },
  });
  saveSession(data);
  return getStoredUser()!;
}

export const forgotPassword = (email: string) =>
  request<{ message: string }>("/api/auth/forgot-password", { method: "POST", body: { email }, auth: false });

export const validateResetToken = (token: string) =>
  request(`/api/auth/reset-password/validate?token=${encodeURIComponent(token)}`, { auth: false });

export const resetPassword = (token: string, password: string) =>
  request("/api/auth/reset-password", { method: "POST", body: { token, password }, auth: false });
