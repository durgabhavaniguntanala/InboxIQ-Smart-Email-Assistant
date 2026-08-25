import { mockEmailCards } from "@/data";
import { getPriorityClasses, getAvatarColor } from "@/utils";
import { cn } from "@/lib/utils";
import { Brain, Sparkles } from "lucide-react";

/**
 * Animated AI email analysis illustration for the Hero section.
 * Glassmorphism panel with floating email cards and AI indicators.
 */
export function EmailIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto h-[580px] lg:h-[620px] select-none">
      {/* Ambient glow backdrop */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/10 via-purple-500/15 to-cyan-500/10 blur-3xl" />

      {/* Main panel — glassmorphism */}
      <div className="relative h-full flex flex-col rounded-2xl border border-border/60 bg-card/60 backdrop-blur-xl shadow-2xl overflow-hidden">
        {/* Panel header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border/60 bg-muted/30 backdrop-blur-md">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
          </div>
          <div className="flex-1 flex items-center gap-2 ml-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 shadow-md shadow-purple-500/25">
              <Brain className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-foreground">
              InboxIQ AI
            </span>
            <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Analyzing
            </span>
          </div>
        </div>

        {/* Email cards list */}
        <div className="flex-1 overflow-auto py-3 px-3 flex flex-col gap-2 scrollbar-hide">
          {mockEmailCards.map((email, i) => {
            const { badge, dot } = getPriorityClasses(email.priority);
            const delay = `${i * 120}ms`;
            return (
              <div
                key={email.id}
                className="animate-fade-in-up opacity-0"
                style={{ animationDelay: delay, animationFillMode: "forwards" }}
              >
                <EmailCardRow
                  avatar={email.avatar}
                  from={email.from}
                  subject={email.subject}
                  preview={email.preview}
                  priority={email.priority}
                  category={email.category}
                  time={email.time}
                  badgeClass={badge}
                  dotClass={dot}
                  avatarBg={getAvatarColor(email.avatar)}
                />
              </div>
            );
          })}
        </div>

        {/* AI badge footer */}
        <div className="flex items-center gap-2 px-5 py-3 border-t border-border/60 bg-muted/20 backdrop-blur-md">
          <Sparkles className="h-4 w-4 text-purple-500" />
          <span className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">5 emails</span>{" "}
            classified by AI in{" "}
            <span className="text-primary font-semibold">0.3s</span>
          </span>
        </div>
      </div>

      {/* Floating "AI" badge top-right */}
      <div className="absolute -top-3 -right-3 z-10 animate-float">
        <div className="flex items-center gap-1.5 rounded-full border border-border/60 bg-card/80 backdrop-blur-md px-3 py-1.5 shadow-lg text-xs font-semibold text-foreground">
          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse" />
          AI Active
        </div>
      </div>

      {/* Floating stat badge bottom-left */}
      <div
        className="absolute -bottom-3 -left-3 z-10 animate-float"
        style={{ animationDelay: "1.5s" }}
      >
        <div className="flex items-center gap-1.5 rounded-full border border-border/60 bg-card/80 backdrop-blur-md px-3 py-1.5 shadow-lg text-xs font-semibold text-foreground">
          <span className="text-gradient font-bold">98%</span>
          <span className="text-muted-foreground">Accuracy</span>
        </div>
      </div>
    </div>
  );
}

interface EmailCardRowProps {
  avatar: string;
  from: string;
  subject: string;
  preview: string;
  priority: "high" | "medium" | "low";
  category: string;
  time: string;
  badgeClass: string;
  dotClass: string;
  avatarBg: string;
}

function EmailCardRow({
  avatar,
  from,
  subject,
  preview,
  priority,
  category,
  time,
  badgeClass,
  dotClass,
  avatarBg,
}: EmailCardRowProps) {
  return (
    <div className="group flex items-start gap-3 rounded-xl border border-border/60 bg-background/60 backdrop-blur-md p-3 hover:border-primary/40 hover:shadow-md hover:shadow-primary/5 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer">
      {/* Avatar */}
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold text-white shadow-sm",
          avatarBg
        )}
      >
        {avatar}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-xs font-semibold text-foreground truncate">
            {from}
          </span>
          <span className="ml-auto shrink-0 text-xs text-muted-foreground">
            {time}
          </span>
        </div>
        <p className="text-xs font-medium text-foreground/90 truncate mb-1">
          {subject}
        </p>
        <p className="text-xs text-muted-foreground truncate leading-relaxed">
          {preview}
        </p>
        <div className="flex items-center gap-2 mt-1.5">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
              badgeClass
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", dotClass)} />
            {priority.charAt(0).toUpperCase() + priority.slice(1)}
          </span>
          <span className="rounded-full bg-accent text-accent-foreground px-2 py-0.5 text-xs font-medium">
            {category}
          </span>
        </div>
      </div>
    </div>
  );
}
