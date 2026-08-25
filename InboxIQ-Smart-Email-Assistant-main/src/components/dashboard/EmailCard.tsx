import { useNavigate } from "react-router-dom";
import { ExternalLink, CalendarClock, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  categoryColorMap,
  priorityColorMap,
  type DashboardEmail,
} from "./dashboard-data";

interface EmailCardProps {
  email: DashboardEmail;
}

export function EmailCard({ email }: EmailCardProps) {
  const navigate = useNavigate();

  const catColor = categoryColorMap[email.category];
  const priColor = priorityColorMap[email.priority];
  const isHigh = email.priority === "high";

  // Gmail URL using the Gmail message ID
  const gmailUrl = `https://mail.google.com/mail/u/0/#inbox/${email.id}`;

  return (
    <Card
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border/60",
        "bg-card/60 backdrop-blur-xl shadow-sm",
        "hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1",
        "transition-all duration-500 ease-out",
        email.unread ? "border-primary/30" : "border-border",
        isHigh && "ring-1 ring-red-500/20"
      )}
    >
      {/* Subtle gradient accent on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      <CardContent className="relative p-4 sm:p-5">
        <div className="flex items-start gap-3 sm:gap-4">

          {/* Company logo avatar */}
          <div
            className={cn(
              "flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white shadow-md transition-transform duration-500 group-hover:scale-105",
              email.avatarColor
            )}
          >
            {email.avatarInitial}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">

            {/* Top row: sender + date */}
            <div className="flex items-center gap-2 mb-1">
              <div className="flex items-center gap-1.5 min-w-0">
                {email.unread && (
                  <span className="h-2 w-2 shrink-0 rounded-full bg-primary animate-pulse" />
                )}

                <span className="text-sm font-semibold text-foreground truncate">
                  {email.company}
                </span>
              </div>

              <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                {formatDate(email.receivedDate)}
              </span>
            </div>

            {/* Subject */}
            <p className="text-sm font-medium text-foreground/90 mb-2 line-clamp-1">
              {email.subject}
            </p>

            {/* AI Summary */}
            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3">
              {email.summary}
            </p>

            {/* Badges + deadline */}
            <div className="flex flex-wrap items-center gap-2 mb-3">

              {/* Category badge */}
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
                  catColor?.badge
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    catColor?.dot
                  )}
                />

                {email.category}
              </span>

              {/* Priority badge */}
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
                  priColor.badge,
                  isHigh && "animate-glow-pulse"
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    priColor.dot
                  )}
                />

                {email.priority.charAt(0).toUpperCase() +
                  email.priority.slice(1)}
              </span>

              {/* Deadline badge */}
              {email.deadline && (
                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                  <CalendarClock className="h-3 w-3" />
                  Due {formatDate(email.deadline)}
                </span>
              )}
            </div>

            {/* AI Confidence indicator */}
            <div className="flex items-center gap-2 mb-3">

              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-purple-500" />

                <span className="text-xs font-medium text-muted-foreground">
                  AI Confidence
                </span>
              </div>

              <div className="flex items-center gap-1.5 flex-1 max-w-[120px]">

                <div className="h-1.5 flex-1 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 transition-all duration-700"
                    style={{
                      width: `${email.aiConfidence}%`,
                    }}
                  />
                </div>

                <span className="text-xs font-bold text-foreground tabular-nums">
                  {email.aiConfidence}%
                </span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-2">

              {/* Open Gmail */}
              <Button
                size="sm"
                variant="outline"
                className="rounded-lg gap-1.5 h-8 text-xs hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                onClick={() => window.open(gmailUrl, "_blank")}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open in Gmail
              </Button>

              {/* View Details */}
              <Button
                size="sm"
                className="rounded-lg gap-1.5 h-8 text-xs bg-primary hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20 transition-all duration-200"
                onClick={() => navigate(`/email/${email.id}`)}
              >
                <Mail className="h-3.5 w-3.5" />
                View Details
              </Button>

            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * Format ISO date string to a readable short format.
 */
function formatDate(iso: string): string {
  const date = new Date(iso);
  const now = new Date();

  const diffMs = now.getTime() - date.getTime();
  const diffHrs = diffMs / (1000 * 60 * 60);
  const diffDays = diffHrs / 24;

  if (diffHrs < 1) {
    return "Just now";
  }

  if (diffHrs < 24) {
    return `${Math.floor(diffHrs)}h ago`;
  }

  if (diffDays < 7) {
    return `${Math.floor(diffDays)}d ago`;
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}