"use client";

import type { ReactNode } from "react";
import { AlertTriangle, Inbox, RefreshCw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-3 rounded-full bg-muted p-3 text-muted-foreground">
          {icon ?? <Inbox className="h-6 w-6" />}
        </div>
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
        {action && <div className="mt-4">{action}</div>}
      </CardContent>
    </Card>
  );
}

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Something went wrong",
  message = "Unable to load data right now. Please try again.",
  onRetry,
}: ErrorStateProps) {
  return (
    <Card className="border-destructive/30 bg-destructive/5">
      <CardContent className="flex flex-col items-center justify-center py-10 text-center">
        <AlertTriangle className="mb-3 h-7 w-7 text-destructive" />
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">{message}</p>
        {onRetry && (
          <Button variant="outline" size="sm" className="mt-4 gap-2" onClick={onRetry}>
            <RefreshCw className="h-4 w-4" />
            Retry
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

interface PlanLimitBannerProps {
  used: number;
  limit: number;
  onUpgrade?: () => void;
}

export function PlanLimitBanner({ used, limit, onUpgrade }: PlanLimitBannerProps) {
  if (limit <= 0 || used < limit * 0.85) return null;
  const isAtLimit = used >= limit;

  return (
    <div
      role="alert"
      className={`flex flex-col gap-2 rounded-lg border px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between ${
        isAtLimit
          ? "border-destructive/40 bg-destructive/10 text-destructive"
          : "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300"
      }`}
    >
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 shrink-0" />
        <span>
          {isAtLimit
            ? `AI monthly quota reached (${used}/${limit}). Automated AI replies are paused until you upgrade.`
            : `You have used ${used} of ${limit} monthly AI replies. Consider upgrading to avoid interruption.`}
        </span>
      </div>
      {onUpgrade && (
        <Button size="sm" variant={isAtLimit ? "destructive" : "outline"} onClick={onUpgrade}>
          Upgrade Plan
        </Button>
      )}
    </div>
  );
}
