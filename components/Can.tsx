"use client";

import { ReactNode } from "react";
import { useAuthStore } from "@/store/auth.store";

interface CanProps {
  permission?: string;
  role?: string;
  children: ReactNode;
  fallback?: ReactNode;
}

export default function Can({
  permission,
  role,
  children,
  fallback = null,
}: CanProps) {

  const user = useAuthStore(
    (state) => state.user
  );

  const hasPermission = useAuthStore(
    (state) => state.hasPermission
  );

  // Check role
  if (role && user?.role !== role) {
    return <>{fallback}</>;
  }

  // Check permission
  if (
    permission &&
    !hasPermission(permission)
  ) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}