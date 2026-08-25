import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  categoryColorMap,
  type SimilarOpportunity,
} from "./email-detail-data";

interface SimilarOpportunitiesProps {
  opportunities: SimilarOpportunity[];
}

export function SimilarOpportunities({ opportunities }: SimilarOpportunitiesProps) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-3">
      {opportunities.map((opp) => {
        const catColor = categoryColorMap[opp.category];
        return (
          <Card
            key={opp.id}
            className="group cursor-pointer border-border bg-card hover:border-primary/40 hover:shadow-md transition-all duration-200 rounded-2xl"
            onClick={() => navigate(`/email/${opp.id}`)}
          >
            <CardContent className="flex items-center gap-3 p-3.5">
              <div
                className={cn(
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white",
                  opp.avatarColor
                )}
              >
                {opp.avatarInitial}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-foreground truncate">
                  {opp.company}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {opp.subject}
                </p>
              </div>
              <span
                className={cn(
                  "hidden sm:inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium shrink-0",
                  catColor?.badge
                )}
              >
                <span className={cn("h-1.5 w-1.5 rounded-full", catColor?.dot)} />
                {opp.category}
              </span>
              <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
