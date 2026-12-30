import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "space-y-2",
        align === "center" ? "mx-auto max-w-2xl text-center" : "text-left",
        className
      )}
    >
      {badge && (
        <Badge variant="outline" className="mb-1">
          {badge}
        </Badge>
      )}
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {description && (
        <p className="text-sm text-muted-foreground sm:text-base">{description}</p>
      )}
    </div>
  );
}
