import axios, {
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";

import { useAuthStore } from "@/store/auth.store";

interface RetryRequestConfig
  extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

/*
|--------------------------------------------------------------------------
| Request Interceptor
|--------------------------------------------------------------------------
*/

api.interceptors.request.use(
  (config) => {

    const token =
      useAuthStore.getState().accessToken;

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

/*
|--------------------------------------------------------------------------
| Response Interceptor
|--------------------------------------------------------------------------
*/

api.interceptors.response.use(

  (response) => response,

  async (error: AxiosError) => {

    const originalRequest =
      error.config as RetryRequestConfig | undefined;

    const status =
      error.response?.status;

    /*
    |--------------------------------------------------------------------------
    | No request config
    |--------------------------------------------------------------------------
    */

    if (!originalRequest) {
      return Promise.reject(error);
    }

    /*
    |--------------------------------------------------------------------------
    | Don't refresh the refresh request
    |--------------------------------------------------------------------------
    */

    const isRefreshRequest =
      originalRequest.url?.includes(
        "/api/auth/refresh"
      );

    if (isRefreshRequest) {

      // User is simply not logged in
      if (status === 401) {
        useAuthStore
          .getState()
          .clearAuth();
      }

      return Promise.reject(error);
    }

    /*
    |--------------------------------------------------------------------------
    | Access token expired
    |--------------------------------------------------------------------------
    */

    if (
      status === 401 &&
      !originalRequest._retry
    ) {

      originalRequest._retry = true;

      try {

        /*
        |--------------------------------------------------------------------------
        | Refresh token is HttpOnly
        |--------------------------------------------------------------------------
        */

        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/auth/refresh`,
          {},
          {
            withCredentials: true,
          }
        );

        const newAccessToken =
          response.data.data.access_token;

        /*
        |--------------------------------------------------------------------------
        | Save new access token in Zustand
        |--------------------------------------------------------------------------
        */

        useAuthStore
          .getState()
          .setAccessToken(
            newAccessToken
          );

        /*
        |--------------------------------------------------------------------------
        | Retry original request
        |--------------------------------------------------------------------------
        */

        originalRequest.headers.Authorization =
          `Bearer ${newAccessToken}`;

        return api(originalRequest);

      } catch (refreshError) {

        /*
        |--------------------------------------------------------------------------
        | Refresh token is invalid/expired
        |--------------------------------------------------------------------------
        */

        useAuthStore
          .getState()
          .clearAuth();

        if (
          typeof window !== "undefined" &&
          window.location.pathname !== "/login"
        ) {
          window.location.href = "/login";
        }

        return Promise.reject(refreshError);
      }
    }

    /*
    |--------------------------------------------------------------------------
    | Forbidden
    |--------------------------------------------------------------------------
    */

    if (status === 403) {

      // Don't console.log if you don't want browser console messages
      return Promise.reject(error);
    }

    return Promise.reject(error);
  }
);

export default api;