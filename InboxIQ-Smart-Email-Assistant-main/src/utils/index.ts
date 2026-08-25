/**
 * Utility: join class names with cn helper from shadcn
 */
export { cn } from "@/lib/utils";

/**
 * Returns priority badge color classes based on priority level
 */
export function getPriorityClasses(priority: "high" | "medium" | "low"): {
  badge: string;
  dot: string;
} {
  switch (priority) {
    case "high":
      return {
        badge: "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400",
        dot: "bg-red-500",
      };
    case "medium":
      return {
        badge:
          "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
        dot: "bg-amber-500",
      };
    case "low":
      return {
        badge:
          "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
        dot: "bg-emerald-500",
      };
  }
}

/**
 * Returns a color class for avatar backgrounds by initial letter
 */
export function getAvatarColor(initial: string): string {
  const colors: Record<string, string> = {
    G: "bg-blue-600",
    H: "bg-violet-600",
    A: "bg-emerald-600",
    L: "bg-sky-600",
    C: "bg-orange-600",
  };
  return colors[initial] ?? "bg-primary";
}
