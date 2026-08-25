import { Mail, Briefcase, GraduationCap, Star, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { StatCard as StatCardType } from "@/types";

const iconMap: Record<string, React.ElementType> = {
  Mail,
  Briefcase,
  GraduationCap,
  Star,
};

interface StatCardProps {
  stat: StatCardType;
}

/**
 * Reusable statistics card with icon, count, and trend indicator.
 */
export function StatCard({ stat }: StatCardProps) {
  const Icon = iconMap[stat.icon];
  const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown;
  const isUp = stat.trend === "up";

  return (
    <Card className="group relative overflow-hidden border border-border bg-card shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 rounded-2xl">
      {/* Gradient background */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none",
          stat.gradient
        )}
      />

      <CardContent className="relative p-5 flex flex-col gap-3">
        {/* Top row: icon + trend */}
        <div className="flex items-start justify-between">
          <div
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
              stat.iconBg
            )}
          >
            <Icon className={cn("h-5 w-5", stat.iconColor)} />
          </div>

          {/* Trend indicator */}
          <div
            className={cn(
              "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
              isUp
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                : "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400"
            )}
          >
            <TrendIcon className="h-3 w-3" />
            {stat.trendValue}
          </div>
        </div>

        {/* Count + label */}
        <div>
          <p className="text-3xl font-extrabold tracking-tight text-foreground">
            {stat.count}
          </p>
          <p className="text-sm text-muted-foreground font-medium mt-0.5">
            {stat.label}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
