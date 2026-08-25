import {
  Mail,
  Briefcase,
  GraduationCap,
  Star,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { StatItem } from "./dashboard-data";

const iconMap = {
  mail: Mail,
  briefcase: Briefcase,
  graduation: GraduationCap,
  star: Star,
} as const;

interface StatCardProps {
  stat: StatItem;
}

export function StatCard({ stat }: StatCardProps) {
  const Icon = iconMap[stat.icon];
  const TrendIcon = stat.trend === "up" ? TrendingUp : TrendingDown;
  const isUp = stat.trend === "up";

  return (
    <Card
      className={cn(
        "group relative overflow-hidden border border-border/60 rounded-2xl",
        "bg-card/60 backdrop-blur-xl shadow-sm",
        "hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1",
        "transition-all duration-500 ease-out"
      )}
    >
      {/* Gradient overlay */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-50 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none",
          stat.gradient
        )}
      />
      {/* Shine effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent dark:via-white/20" />
      </div>

      <CardContent className="relative p-5 flex flex-col gap-3">
        {/* Top row: icon + trend */}
        <div className="flex items-start justify-between">
          <div
            className={cn(
              "flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg",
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
