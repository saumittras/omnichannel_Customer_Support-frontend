"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Bell,
  Bot,
  BookOpen,
  CreditCard,
  FileText,
  Inbox,
  Languages,
  LogOut,
  Menu,
  MessageSquareShare,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Shield,
  Sliders,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut, useSession } from "@/core/auth/auth-client";
import { hasRole, USER_ROLES, type UserRole } from "@/core/auth/rbac";
import { useAppDispatch, useAppSelector } from "@/core/store";
import { setLocale, setMobileMenuOpen, toggleSidebar } from "@/core/store/slices/uiSlice";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { notifyInfo, notifySuccess } from "@/core/utils/toast";

interface NavItem {
  label: string;
  href: string;
  icon: typeof Inbox;
  roles: readonly UserRole[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Unified Inbox", href: "/inbox", icon: Inbox, roles: [USER_ROLES.ADMIN, USER_ROLES.AGENT] },
  { label: "Channels", href: "/channels", icon: MessageSquareShare, roles: [USER_ROLES.ADMIN] },
  { label: "Catalog", href: "/catalog", icon: Package, roles: [USER_ROLES.ADMIN] },
  { label: "Knowledge Base", href: "/knowledge-base", icon: BookOpen, roles: [USER_ROLES.ADMIN] },
  { label: "AI Settings", href: "/ai-settings", icon: Bot, roles: [USER_ROLES.ADMIN] },
  { label: "Team", href: "/team", icon: Users, roles: [USER_ROLES.ADMIN] },
  { label: "Billing", href: "/billing", icon: CreditCard, roles: [USER_ROLES.ADMIN] },
  { label: "Tenants", href: "/super-admin/tenants", icon: Shield, roles: [USER_ROLES.SUPER_ADMIN] },
  { label: "Plan Config", href: "/super-admin/plans", icon: Sliders, roles: [USER_ROLES.SUPER_ADMIN] },
  { label: "Platform Health", href: "/super-admin/health", icon: Activity, roles: [USER_ROLES.SUPER_ADMIN] },
  { label: "Audit Logs", href: "/super-admin/audit-logs", icon: FileText, roles: [USER_ROLES.SUPER_ADMIN] },
];

const INITIAL_NOTIFICATIONS = [
  { id: "n-1", title: "Escalation: Sadia Afrin (#4921)", time: "5m ago" },
  { id: "n-2", title: "AI Quota at 75% (Pro Plan)", time: "1h ago" },
];

function SidebarNav({
  items,
  pathname,
  collapsed,
  isMobile = false,
  onNavigate,
}: {
  items: NavItem[];
  pathname: string;
  collapsed: boolean;
  isMobile?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <nav className="flex-1 space-y-1 px-2 py-3" aria-label="Dashboard navigation">
      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
              collapsed && !isMobile && "justify-center px-2"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {(!collapsed || isMobile) && <span>{item.label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const collapsed = useAppSelector((s) => s.ui.sidebarCollapsed);
  const mobileOpen = useAppSelector((s) => s.ui.mobileMenuOpen);
  const locale = useAppSelector((s) => s.ui.locale);
  const socketStatus = useAppSelector((s) => s.realtime.status);
  const [unreadCount, setUnreadCount] = useState(INITIAL_NOTIFICATIONS.length);

  const { data: session } = useSession();
  const demoRole = useSyncExternalStore(
    () => () => undefined,
    () => {
      const match = document.cookie.match(/(?:^|; )omniai_demo_role=([^;]*)/);
      return match ? decodeURIComponent(match[1]) : null;
    },
    () => null
  );

  const user = session?.user as { name?: string; email?: string; role?: string } | undefined;
  const userRole = user?.role ?? demoRole ?? USER_ROLES.ADMIN;

  const visibleNav = NAV_ITEMS.filter((item) => hasRole(userRole, item.roles));

  const handleLogout = async () => {
    document.cookie = "omniai_demo_role=; path=/; max-age=0";
    await signOut().catch(() => undefined);
    notifyInfo("Signed out", "Your session has ended.");
    router.push("/login");
  };

  const toggleLocale = () => {
    const next = locale === "en" ? "bn" : "en";
    dispatch(setLocale(next));
    notifyInfo(`Language: ${next.toUpperCase()}`, next === "bn" ? "বাংলা মোড অ্যাক্টিভ" : "English mode active");
  };

  return (
    <div className="flex min-h-screen bg-muted/20">
      {/* Desktop & Tablet Sidebar */}
      <aside
        className={cn(
          "hidden border-r bg-card transition-[width] duration-200 md:flex md:flex-col",
          collapsed ? "w-16" : "w-60"
        )}
      >
        <div className="flex h-14 items-center justify-between border-b px-3">
          {!collapsed && <span className="text-base font-bold tracking-tight">OmniAI</span>}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => dispatch(toggleSidebar())}
            aria-label="Toggle sidebar"
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </Button>
        </div>
        <SidebarNav items={visibleNav} pathname={pathname} collapsed={collapsed} />
        <div className="border-t p-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className={cn("w-full justify-start gap-2 text-muted-foreground", collapsed && "justify-center px-0")}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Sign out</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b bg-card/90 px-4 backdrop-blur">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open menu"
              onClick={() => dispatch(setMobileMenuOpen(true))}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <Sheet open={mobileOpen} onOpenChange={(open) => dispatch(setMobileMenuOpen(open))}>
              <SheetContent side="left" className="flex w-64 flex-col p-0">
                <div className="flex h-14 items-center border-b px-4 font-bold">OmniAI</div>
                <SidebarNav
                  items={visibleNav}
                  pathname={pathname}
                  collapsed={false}
                  isMobile
                  onNavigate={() => dispatch(setMobileMenuOpen(false))}
                />
                <div className="border-t p-3">
                  <Button variant="ghost" size="sm" className="w-full justify-start gap-2" onClick={handleLogout}>
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
            <Badge variant="secondary" className="hidden text-xs sm:inline-flex">
              {userRole}
            </Badge>
            <Badge
              variant="outline"
              className="hidden items-center gap-1.5 text-[11px] sm:inline-flex"
            >
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  socketStatus === "connected"
                    ? "bg-emerald-500"
                    : socketStatus === "connecting"
                      ? "bg-amber-500"
                      : "bg-muted-foreground/50"
                )}
              />
              {socketStatus === "connected" ? "Realtime Live" : "Local Demo"}
            </Badge>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={toggleLocale}
              className="h-8 gap-1.5 px-2 text-xs font-semibold"
              aria-label="Toggle language EN or BN"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{locale.toUpperCase()}</span>
            </Button>

            <ThemeToggle />

            <DropdownMenu>
              <DropdownMenuTrigger
                className="relative inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-muted"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute right-1 top-1 flex h-2 w-2 rounded-full bg-destructive" />
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="flex items-center justify-between">
                    <span>Notifications</span>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setUnreadCount(0);
                          notifySuccess("All notifications marked as read");
                        }}
                        className="text-xs font-normal text-primary hover:underline"
                      >
                        Mark read
                      </button>
                    )}
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                {INITIAL_NOTIFICATIONS.map((n) => (
                  <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-0.5">
                    <span className="text-xs font-medium">{n.title}</span>
                    <span className="text-[11px] text-muted-foreground">{n.time}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                className="flex items-center gap-2 rounded-full p-0.5 hover:bg-muted"
                aria-label="User menu"
              >
                <Avatar className="h-8 w-8">
                  <AvatarFallback>{(user?.name?.[0] || "O").toUpperCase()}</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    <p className="text-xs font-semibold">{user?.name || "Demo Workspace User"}</p>
                    <p className="text-[11px] font-normal text-muted-foreground">{userRole}</p>
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                {userRole === USER_ROLES.ADMIN && (
                  <DropdownMenuItem onClick={() => router.push("/billing")}>
                    <CreditCard className="mr-2 h-3.5 w-3.5" />
                    Billing &amp; Plan
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-3.5 w-3.5" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
