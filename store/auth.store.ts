import { create } from "zustand";
import { jwtDecode } from "jwt-decode";

export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
  authorities: string[];
  iat: number;
  exp: number;
}

interface AuthState {
  accessToken: string | null;
  user: JwtPayload | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  setAccessToken: (token: string) => void;
  clearAuth: () => void;
  setLoading: (loading: boolean) => void;

  hasRole: (role: string) => boolean;
  hasPermission: (permission: string) => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: null,
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setAccessToken: (token: string) => {
    try {
      const payload = jwtDecode<JwtPayload>(token);

      // Check JWT expiration
      if (payload.exp * 1000 <= Date.now()) {
        set({
          accessToken: null,
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });

        return;
      }

      set({
        accessToken: token,
        user: payload,
        isAuthenticated: true,
        isLoading: false,
      });

    } catch {
      set({
        accessToken: null,
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },

  clearAuth: () => {
    set({
      accessToken: null,
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },

  setLoading: (loading: boolean) => {
    set({
      isLoading: loading,
    });
  },

  hasRole: (role: string) => {
    return get().user?.role === role;
  },

  hasPermission: (permission: string) => {
    return (
      get().user?.authorities?.includes(permission) ?? false
    );
  },
}));