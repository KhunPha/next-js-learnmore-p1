import { jwtDecode } from "jwt-decode";

export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
  authorities: string[];
  iat: number;
  exp: number;
}

const ACCESS_TOKEN_KEY = "access_token";

export function setAccessToken(token: string) {
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
}

export function getAccessToken(): string | null {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function removeAccessToken() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
}

export function getTokenPayload(): JwtPayload | null {

  const token = getAccessToken();

  if (!token) {
    return null;
  }

  try {
    return jwtDecode<JwtPayload>(token);
  } catch {
    return null;
  }
}