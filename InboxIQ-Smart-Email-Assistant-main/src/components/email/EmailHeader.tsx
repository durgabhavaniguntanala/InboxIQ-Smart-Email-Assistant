import { CalendarClock, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  categoryColorMap,
  priorityColorMap,
  type EmailDetail,
} from "./email-detail-data";

interface EmailHeaderProps {
  email: EmailDetail;
}

function formatDateTime(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function EmailHeader({ email }: EmailHeaderProps) {
  const catColor = categoryColorMap[email.category];
  const priColor = priorityColorMap[email.priority];

  return (
    <div className="flex flex-col gap-4">
      {/* Sender row */}
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg font-bold text-white shadow-md",
            email.avatarColor
          )}
        >
          {email.avatarInitial}
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-semibold text-foreground truncate">
            {email.senderName}
          </h1>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Mail className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{email.senderEmail}</span>
          </div>
        </div>
      </div>

      {/* Subject */}
      <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground leading-snug">
        {email.subject}
      </h2>

      {/* Badges + dates */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Category badge */}
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium",
            catColor?.badge
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", catColor?.dot)} />
          {email.category}
        </span>

        {/* Priority badge */}
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium",
            priColor.badge
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", priColor.dot)} />
          {email.priority.charAt(0).toUpperCase() + email.priority.slice(1)} Priority
        </span>

        {/* Received date */}
        <span className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
          <CalendarClock className="h-3 w-3" />
          {formatDateTime(email.receivedDate)}
        </span>

        {/* Deadline */}
        {email.deadline && (
          <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-3 py-1 text-xs font-medium text-destructive">
            <CalendarClock className="h-3 w-3" />
            Due {new Date(email.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </span>
        )}
      </div>
    </div>
  );
}
