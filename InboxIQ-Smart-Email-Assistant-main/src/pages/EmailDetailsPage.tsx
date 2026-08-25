import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Inbox,
  ExternalLink,
  Loader2,
  AlertCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";

interface GmailEmail {
  id: string;
  sender: string;
  subject: string;
  date: string;
  body: string;
  snippet?: string;
  gmailUrl?: string;
  category?: string;
  priority?: string;
}

export default function EmailDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [email, setEmail] = useState<GmailEmail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmail = async () => {
      if (!id) {
        setError("Email ID is missing.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          ` https://inboxiq-backend-6ybk.onrender.com/emails/${encodeURIComponent(id)}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data?.error || "Unable to fetch email."
          );
        }

        if (data?.error) {
          throw new Error(data.error);
        }

        setEmail(data);
      } catch (err) {
        console.error("Email fetch error:", err);

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load this email."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmail();
  }, [id]);

  // --------------------------------------------------
  // Loading
  // --------------------------------------------------

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Loader2 className="h-7 w-7 text-primary animate-spin" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Loading email...
            </h2>

            <p className="text-sm text-muted-foreground mt-1">
              Fetching the email from Gmail
            </p>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // Error
  // --------------------------------------------------

  if (error || !email) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-md">

          <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-2xl bg-destructive/10 mb-4">
            <AlertCircle className="h-8 w-8 text-destructive" />
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-foreground mb-2">
            Unable to load email
          </h1>

          <p className="text-sm text-muted-foreground mb-6">
            {error || "The email could not be found."}
          </p>

          <Button
            onClick={() => navigate("/dashboard")}
            className="rounded-xl gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>

        </div>
      </div>
    );
  }

  // --------------------------------------------------
  // Open exact Gmail message
  // --------------------------------------------------

  const openInGmail = () => {
    if (email.gmailUrl) {
      window.open(
        email.gmailUrl,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      window.open(
        `https://mail.google.com/mail/u/0/#inbox/${email.id}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  // --------------------------------------------------
  // Main page
  // --------------------------------------------------

  return (
    <div className="min-h-screen bg-background">

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

          <div className="flex h-16 items-center justify-between">

            {/* Back */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/dashboard")}
              className="rounded-xl gap-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />

              <span className="hidden sm:inline">
                Back to Dashboard
              </span>

              <span className="sm:hidden">
                Back
              </span>
            </Button>

            {/* Logo */}
            <div className="flex items-center gap-2">
              <Inbox className="h-4 w-4 text-muted-foreground" />

              <span className="text-sm font-semibold text-foreground">
                InboxIQ
              </span>
            </div>

          </div>

        </div>

      </header>

      {/* Main */}
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">

        <div className="animate-fade-in-up">

          {/* Email header */}
          <div className="rounded-2xl border border-border bg-card shadow-sm p-5 sm:p-7 mb-5">

            <div className="flex items-start gap-4">

              {/* Icon */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <Mail className="h-6 w-6 text-primary" />
              </div>

              <div className="min-w-0 flex-1">

                {/* Subject */}
                <h1 className="text-xl sm:text-2xl font-bold text-foreground leading-tight">
                  {email.subject || "No subject"}
                </h1>

                {/* Sender */}
                <p className="mt-3 text-sm text-muted-foreground break-all">
                  From:{" "}
                  <span className="font-medium text-foreground">
                    {email.sender || "Unknown sender"}
                  </span>
                </p>

                {/* Date */}
                <p className="mt-1 text-xs text-muted-foreground">
                  {formatFullDate(email.date)}
                </p>

              </div>

            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2 mt-6">

              <Button
                onClick={openInGmail}
                variant="outline"
                className="rounded-xl gap-2"
              >
                <ExternalLink className="h-4 w-4" />
                Open in Gmail
              </Button>

            </div>

          </div>

          {/* Email content */}
          <div className="rounded-2xl border border-border bg-card shadow-sm">

            <div className="border-b border-border px-5 sm:px-7 py-4">

              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />

                <h2 className="text-sm font-semibold text-foreground">
                  Email Content
                </h2>
              </div>

            </div>

            <div className="p-5 sm:p-7">

              {email.body ? (
                <div className="whitespace-pre-wrap break-words text-sm sm:text-base text-foreground/90 leading-7">
                  {email.body}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No email body was available.
                </p>
              )}

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

/**
 * Format Gmail date.
 */
function formatFullDate(dateString: string): string {
  if (!dateString) return "";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}