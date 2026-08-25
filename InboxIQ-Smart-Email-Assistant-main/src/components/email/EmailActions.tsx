import { useState } from "react";
import { ExternalLink, Copy, Check, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface EmailActionsProps {
  summary: string;
}

export function EmailActions({ summary }: EmailActionsProps) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      toast.success("Summary copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy summary");
    }
  };

  const handleSave = () => {
    setSaved((prev) => {
      const next = !prev;
      toast.success(next ? "Email saved to your list" : "Removed from saved");
      return next;
    });
  };

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        size="sm"
        className="rounded-xl gap-2 bg-primary hover:bg-primary/90"
        onClick={() => window.open("https://mail.google.com", "_blank")}
      >
        <ExternalLink className="h-4 w-4" />
        Open in Gmail
      </Button>
      <Button
        size="sm"
        variant="outline"
        className="rounded-xl gap-2 hover:bg-accent hover:text-accent-foreground"
        onClick={handleCopy}
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-emerald-500" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-4 w-4" />
            Copy Summary
          </>
        )}
      </Button>
      <Button
        size="sm"
        variant="outline"
        className={saved ? "rounded-xl gap-2 bg-primary/10 border-primary/30 text-primary hover:bg-primary/15" : "rounded-xl gap-2 hover:bg-accent hover:text-accent-foreground"}
        onClick={handleSave}
      >
        <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
        {saved ? "Saved" : "Save"}
      </Button>
    </div>
  );
}
