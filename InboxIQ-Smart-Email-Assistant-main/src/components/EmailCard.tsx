import { ExternalLink, CalendarClock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { categoryColorMap, priorityColorMap } from "@/data/dashboard";
import type { DashboardEmail } from "@/types";

interface EmailCardProps {
  email: DashboardEmail;
}

export function EmailCard({ email }: EmailCardProps) {
  const catColor = categoryColorMap[email.category];
  const priColor = priorityColorMap[email.priority];

  // Open the exact Gmail message
  const openInGmail = () => {
    if (email.gmailUrl) {
      window.open(email.gmailUrl, "_blank", "noopener,noreferrer");
    } else {
      window.open("https://mail.google.com", "_blank");
    }
  };

  // Open InboxIQ email details page
  const viewDetails = () => {
    window.location.href = `/email/${encodeURIComponent(email.id)}`;
  };

  return (
    <Card
      className={cn(
        "group relative overflow-hidden border bg-card shadow-sm hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5 transition-all duration-300 rounded-2xl",
        email.unread ? "border-primary/30" : "border-border"
      )}
    >
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-start gap-3 sm:gap-4">

          {/* Avatar */}
          <div
            className={cn(
              "flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white shadow-sm",
              email.avatarColor
            )}
          >
            {email.avatarInitial}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">

            {/* Sender + Date */}
            <div className="flex items-center gap-2 mb-1">
              <div className="flex items-center gap-1.5 min-w-0">
                {email.unread && (
                  <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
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

            {/* Summary */}
            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3">
              {email.summary}
            </p>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-3">

              {/* Category */}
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

              {/* Priority */}
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
                  priColor?.badge
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    priColor?.dot
                  )}
                />

                {email.priority.charAt(0).toUpperCase() +
                  email.priority.slice(1)}
              </span>

              {/* Deadline */}
              {email.deadline && (
                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                  <CalendarClock className="h-3 w-3" />
                  Due {formatDate(email.deadline)}
                </span>
              )}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-2">

              {/* EXACT Gmail message */}
              <Button
                size="sm"
                variant="outline"
                className="rounded-lg gap-1.5 h-8 text-xs hover:bg-accent hover:text-accent-foreground"
                onClick={openInGmail}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open in Gmail
              </Button>

              {/* InboxIQ details */}
              <Button
                size="sm"
                className="rounded-lg gap-1.5 h-8 text-xs bg-primary hover:bg-primary/90"
                onClick={viewDetails}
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
 * Format date into a readable format.
 */
function formatDate(dateString: string): string {
  if (!dateString) return "";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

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