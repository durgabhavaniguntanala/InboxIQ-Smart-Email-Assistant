import { cn } from "@/lib/utils";
import { categoryColorMap, type CategoryFilterItem } from "./dashboard-data";

interface CategoryFilterChipsProps {
  filters: CategoryFilterItem[];
  active: string;
  onChange: (value: string) => void;
  counts: Record<string, number>;
}

export function CategoryFilterChips({
  filters,
  active,
  onChange,
  counts,
}: CategoryFilterChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const isActive = active === filter.value;
        const catColor = categoryColorMap[filter.value];
        const count = counts[filter.value] ?? 0;

        return (
          <button
            key={filter.value}
            onClick={() => onChange(filter.value)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 border",
              "hover:-translate-y-0.5",
              isActive
                ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25"
                : "bg-card/60 backdrop-blur-md text-muted-foreground border-border/60 hover:border-primary/40 hover:text-foreground hover:bg-accent/50 hover:shadow-md"
            )}
          >
            {!isActive && catColor && (
              <span
                className={cn("h-2 w-2 rounded-full", catColor.dot)}
                aria-hidden="true"
              />
            )}
            {filter.label}
            <span
              className={cn(
                "inline-flex items-center justify-center rounded-full text-xs font-semibold min-w-[1.25rem] h-5 px-1.5",
                isActive
                  ? "bg-primary-foreground/20 text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
