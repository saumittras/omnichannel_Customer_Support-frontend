"use client";

import type { ReactNode } from "react";
import { useSession } from "@/core/auth/auth-client";
import { hasRole, type UserRole } from "@/core/auth/rbac";
import { Skeleton } from "@/components/ui/skeleton";

interface RoleGateProps {
  allowedRoles: readonly UserRole[];
  children: ReactNode;
  fallback?: ReactNode;
  showSkeletonOnLoad?: boolean;
}

export function RoleGate({
  allowedRoles,
  children,
  fallback = null,
  showSkeletonOnLoad = false,
}: RoleGateProps) {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return showSkeletonOnLoad ? <Skeleton className="h-9 w-full" /> : null;
  }

  const userRole = (session?.user as { role?: string } | undefined)?.role;
  if (!hasRole(userRole, allowedRoles)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
