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
  className?: string;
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
  className,
}: MetricCardProps) {
  return (
    <Card className={cn("transition-shadow hover:shadow-sm", className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>

            <div className="space-y-1">
              <p className="text-2xl font-semibold tracking-tight sm:text-3xl">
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

          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
            <Icon className="size-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
