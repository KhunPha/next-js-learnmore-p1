"use client";

import { useEffect, useRef } from "react";
import axios from "axios";
import { useAuthStore } from "@/store/auth.store";

export default function AuthInitializer() {

  const initialized = useRef(false);

  useEffect(() => {

    if (initialized.current) {
      return;
    }

    initialized.current = true;

    const refresh = async () => {

      try {

        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/api/auth/refresh`,
          {},
          {
            withCredentials: true,
          }
        );

        const token =
          response.data?.data?.access_token;

        if (!token) {
          useAuthStore
            .getState()
            .clearAuth();

          return;
        }

        useAuthStore
          .getState()
          .setAccessToken(token);

      } catch (error) {

        /*
         * 401 means:
         * - user is not logged in
         * - refresh token expired
         * - refresh token invalid
         *
         * This is expected, so DON'T console.error().
         */

        if (
          axios.isAxiosError(error) &&
          error.response?.status === 401
        ) {
          useAuthStore
            .getState()
            .clearAuth();

          return;
        }

        /*
         * Only unexpected errors are logged.
         */
        console.error(
          "Unexpected refresh error:",
          error
        );

      } finally {

        useAuthStore
          .getState()
          .setLoading(false);

      }
    };

    refresh();

  }, []);

  return null;
}