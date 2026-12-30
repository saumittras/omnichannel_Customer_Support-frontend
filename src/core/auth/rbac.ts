export const USER_ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  ADMIN: "ADMIN",
  AGENT: "AGENT",
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

const ROUTE_ROLE_MAP: Array<{ prefix: string; allowed: UserRole[] }> = [
  { prefix: "/super-admin", allowed: [USER_ROLES.SUPER_ADMIN] },
  { prefix: "/channels", allowed: [USER_ROLES.ADMIN] },
  { prefix: "/catalog", allowed: [USER_ROLES.ADMIN] },
  { prefix: "/knowledge-base", allowed: [USER_ROLES.ADMIN] },
  { prefix: "/ai-settings", allowed: [USER_ROLES.ADMIN] },
  { prefix: "/team", allowed: [USER_ROLES.ADMIN] },
  { prefix: "/billing", allowed: [USER_ROLES.ADMIN] },
  { prefix: "/inbox", allowed: [USER_ROLES.ADMIN, USER_ROLES.AGENT] },
];

export function isValidRole(role: unknown): role is UserRole {
  return (
    role === USER_ROLES.SUPER_ADMIN ||
    role === USER_ROLES.ADMIN ||
    role === USER_ROLES.AGENT
  );
}

export function hasRole(userRole: unknown, allowedRoles: readonly UserRole[]): boolean {
  if (!isValidRole(userRole)) return false;
  return allowedRoles.includes(userRole);
}

export function getDefaultRouteForRole(role: unknown): string {
  if (role === USER_ROLES.SUPER_ADMIN) return "/super-admin/tenants";
  return "/inbox";
}

export function canAccessRoute(pathname: string, role: unknown): boolean {
  const matched = ROUTE_ROLE_MAP.find((entry) => pathname.startsWith(entry.prefix));
  if (!matched) return true;
  return hasRole(role, matched.allowed);
}
