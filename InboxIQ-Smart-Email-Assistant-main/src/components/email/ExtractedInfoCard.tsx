import {
  Building2,
  CalendarClock,
  MapPin,
  Briefcase,
  IndianRupee,
  GraduationCap,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ExtractedInfo } from "./email-detail-data";

interface ExtractedInfoCardProps {
  info: ExtractedInfo;
}

interface InfoRow {
  icon: React.ElementType;
  label: string;
  value: string;
  iconBg: string;
  iconColor: string;
}

export function ExtractedInfoCard({ info }: ExtractedInfoCardProps) {
  const rows: InfoRow[] = [
    {
      icon: Building2,
      label: "Company",
      value: info.company,
      iconBg: "bg-blue-50 dark:bg-blue-950/50",
      iconColor: "text-blue-600 dark:text-blue-400",
    },
    {
      icon: CalendarClock,
      label: "Deadline",
      value: info.deadline ?? "Not specified",
      iconBg: "bg-red-50 dark:bg-red-950/50",
      iconColor: "text-red-600 dark:text-red-400",
    },
    {
      icon: MapPin,
      label: "Location",
      value: info.location,
      iconBg: "bg-emerald-50 dark:bg-emerald-950/50",
      iconColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
      icon: Briefcase,
      label: "Role",
      value: info.role,
      iconBg: "bg-violet-50 dark:bg-violet-950/50",
      iconColor: "text-violet-600 dark:text-violet-400",
    },
    ...(info.stipend
      ? [
          {
            icon: IndianRupee,
            label: "Stipend / CTC",
            value: info.stipend,
            iconBg: "bg-amber-50 dark:bg-amber-950/50",
            iconColor: "text-amber-600 dark:text-amber-400",
          },
        ]
      : []),
    ...(info.eligibility
      ? [
          {
            icon: GraduationCap,
            label: "Eligibility",
            value: info.eligibility,
            iconBg: "bg-sky-50 dark:bg-sky-950/50",
            iconColor: "text-sky-600 dark:text-sky-400",
          },
        ]
      : []),
  ];

  return (
    <Card className="border-border bg-card rounded-2xl">
      <CardContent className="p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">
          Extracted Information
        </h3>
        <div className="flex flex-col gap-3">
          {rows.map((row) => {
            const Icon = row.icon;
            return (
              <div
                key={row.label}
                className="flex items-start gap-3 rounded-xl bg-muted/40 p-3"
              >
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                    row.iconBg
                  )}
                >
                  <Icon className={cn("h-4 w-4", row.iconColor)} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground font-medium">
                    {row.label}
                  </p>
                  <p className="text-sm font-semibold text-foreground break-words">
                    {row.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
