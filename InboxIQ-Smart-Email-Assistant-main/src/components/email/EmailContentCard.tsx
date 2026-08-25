import { FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface EmailContentCardProps {
  content: string;
}

export function EmailContentCard({ content }: EmailContentCardProps) {
  return (
    <Card className="border-border bg-card rounded-2xl">
      <CardContent className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
            <FileText className="h-4 w-4 text-muted-foreground" />
          </div>
          <h3 className="text-sm font-semibold text-foreground">
            Original Email
          </h3>
        </div>
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-muted-foreground bg-transparent border-0 p-0 m-0">
            {content}
          </pre>
        </div>
      </CardContent>
    </Card>
  );
}
