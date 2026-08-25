import { cn } from "@/lib/utils";

/**
 * Full-screen animated gradient background with floating blurred circles
 * and a subtle grid overlay. Fixed behind all content.
 */
export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
        className
      )}
      aria-hidden="true"
    >
      {/* Animated gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-cyan-500/5 animate-gradient dark:from-blue-500/10 dark:via-purple-500/10 dark:to-cyan-500/10" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "var(--foreground)",
        }}
      />

      {/* Floating blurred gradient circles */}
      <div className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-blue-500/15 dark:bg-blue-500/10 blur-3xl animate-blob" />
      <div
        className="absolute top-1/4 -right-32 h-[24rem] w-[24rem] rounded-full bg-purple-500/15 dark:bg-purple-500/10 blur-3xl animate-blob"
        style={{ animationDelay: "5s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[22rem] w-[22rem] rounded-full bg-cyan-500/15 dark:bg-cyan-500/10 blur-3xl animate-blob"
        style={{ animationDelay: "10s" }}
      />
    </div>
  );
}
