"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import { authService } from "@/services/auth.service";
import GuestGuard from "@/components/GuestGuard";

export default function LoginPage() {
  const router = useRouter();

  const setAccessToken = useAuthStore(
    (state) => state.setAccessToken
  );

  async function handleLogin() {
    try {
      const response = await authService.login({
        usernameOrEmail: "SophaEderson",
        password: "Sopha3305",
      });

      const token = response.data.access_token;

      setAccessToken(token);

      router.replace("/");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <GuestGuard>
      <main>
        <h1>Login</h1>

        <button onClick={handleLogin}>
          Login
        </button>
      </main>
    </GuestGuard>
  );
}