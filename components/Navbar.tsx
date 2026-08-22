"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";

export default function Navbar() {

  const router = useRouter();

  const user = useAuthStore(
    (state) => state.user
  );

  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const isLoading = useAuthStore(
    (state) => state.isLoading
  );

  useEffect(() => {

    if (!isLoading && !isAuthenticated) {
      router.replace("/login");
    }

  }, [
    isLoading,
    isAuthenticated,
    router,
  ]);

  if (isLoading) {
    return null;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <nav className="flex items-center gap-4 p-4">

      <span>
        {user?.sub}
      </span>

      <span>
        {user?.email}
      </span>

      <span>
        {user?.role}
      </span>

    </nav>
  );
}