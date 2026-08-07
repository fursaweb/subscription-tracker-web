import type { LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  title: string;
  value: string;
  description?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    sentiment: "positive" | "negative" | "neutral";
  };
  tone?: MetricTone;
  className?: string;
};

type MetricTone = "violet" | "blue" | "orange" | "green";

const toneStyles: Record<
  MetricTone,
  {
    icon: string;
    value: string;
  }
> = {
  violet: {
    icon: "bg-violet-100 text-violet-600",
    value: "text-violet-600",
  },
  blue: {
    icon: "bg-blue-100 text-blue-600",
    value: "text-blue-600",
  },
  orange: {
    icon: "bg-orange-100 text-orange-600",
    value: "text-orange-600",
  },
  green: {
    icon: "bg-emerald-100 text-emerald-600",
    value: "text-emerald-600",
  },
};

const trendStyles = {
  positive: "text-emerald-600 dark:text-emerald-400",
  negative: "text-red-600 dark:text-red-400",
  neutral: "text-muted-foreground",
} as const;

export function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  tone = "violet",
  className,
}: MetricCardProps) {
  const styles = toneStyles[tone];

  return (
    <Card
      className={cn(
        "border-border/70 bg-white/90 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md",
        className,
      )}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>

            <div className="space-y-1">
              <p
                className={cn(
                  "text-2xl font-bold tracking-tight sm:text-3xl",
                  styles.value,
                )}
              >
                {value}
              </p>

              {trend || description ? (
                <div className="flex flex-wrap items-center gap-x-1.5 text-xs">
                  {trend ? (
                    <span className={trendStyles[trend.sentiment]}>
                      {trend.value}
                    </span>
                  ) : null}

                  {description ? (
                    <span className="text-muted-foreground">{description}</span>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>

          <div
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-2xl",
              styles.icon,
            )}
          >
            <Icon className="size-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
