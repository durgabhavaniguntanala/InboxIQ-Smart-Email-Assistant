import { useEffect, useMemo, useState } from "react";
import { Sparkles, Inbox, SearchX, Loader2, AlertCircle } from "lucide-react";

import { DashboardNavbar } from "@/components/DashboardNavbar";
import { StatCard } from "@/components/StatCard";
import { CategoryFilterChips } from "@/components/CategoryFilterChips";
import { EmailCard } from "@/components/EmailCard";

import {
  dashboardStats,
  categoryFilters,
} from "@/data/dashboard";

/* =========================
   Backend Email Type
========================= */

interface BackendEmail {
  id: string;
  gmail_id?: string;
  sender: string;
  subject: string;
  date: string;
  snippet: string;

  category?: string;
  priority?: string;
  score?: number;
}

/* =========================
   Frontend Email Type
========================= */

interface DashboardEmail {
  id: string;
  company: string;
  sender: string;
  subject: string;
  date: string;
  snippet: string;
  category: string;
  priority: string;
  score: number;
}

/* =========================
   Dashboard Page
========================= */

export default function DashboardPage() {
  const [emails, setEmails] = useState<DashboardEmail[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* =========================
     Fetch emails from backend
  ========================= */

  useEffect(() => {
    const fetchEmails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("https://inboxiq-backend-6ybk.onrender.com/emails");

        if (!response.ok) {
          throw new Error(
            `Backend returned ${response.status}: ${response.statusText}`
          );
        }

        const data = await response.json();

        /*
         * Supports both:
         *
         * [
         *   {...}
         * ]
         *
         * and:
         *
         * {
         *   "emails": [...]
         * }
         */

        const backendEmails: BackendEmail[] = Array.isArray(data)
          ? data
          : data.emails ?? [];

        const convertedEmails: DashboardEmail[] = backendEmails.map(
          (email) => ({
            id: email.id || email.gmail_id || crypto.randomUUID(),

            /*
             * Your old EmailCard expects "company".
             * We use the sender name as the company.
             */
            company:
              email.sender?.split("<")[0]?.trim() ||
              email.sender ||
              "Unknown",

            sender: email.sender || "Unknown sender",

            subject: email.subject || "(No subject)",

            date: email.date || "",

            snippet: email.snippet || "",

            /*
             * These values come from your AI classifier.
             */
            category: email.category || "Other",

            priority: email.priority || "Low",

            score:
              typeof email.score === "number"
                ? email.score
                : Number(email.score) || 0,
          })
        );

        setEmails(convertedEmails);
      } catch (err) {
        console.error("Error fetching emails:", err);

        setError(
          err instanceof Error
            ? err.message
            : "Unable to connect to the backend."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmails();
  }, []);

  /* =========================
     Category counts
  ========================= */

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: emails.length,
    };

    emails.forEach((email) => {
      counts[email.category] = (counts[email.category] ?? 0) + 1;
    });

    return counts;
  }, [emails]);

  /* =========================
     Filter emails
  ========================= */

  const filteredEmails = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return emails.filter((email) => {
      const matchesCategory =
        activeCategory === "All" ||
        email.category.toLowerCase() === activeCategory.toLowerCase();

      const matchesSearch =
        q === "" ||
        email.company.toLowerCase().includes(q) ||
        email.sender.toLowerCase().includes(q) ||
        email.subject.toLowerCase().includes(q) ||
        email.snippet.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [emails, searchQuery, activeCategory]);

  /* =========================
     Loading state
  ========================= */

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardNavbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col items-center justify-center text-center">
            <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />

            <h2 className="text-lg font-semibold text-foreground">
              Analyzing your inbox...
            </h2>

            <p className="text-sm text-muted-foreground mt-2">
              InboxIQ is fetching your Gmail emails and running AI
              classification.
            </p>
          </div>
        </main>
      </div>
    );
  }

  /* =========================
     Error state
  ========================= */

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardNavbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-lg mx-auto text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 mb-4">
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>

            <h2 className="text-xl font-semibold text-foreground">
              Unable to load your emails
            </h2>

            <p className="text-sm text-muted-foreground mt-2">
              {error}
            </p>

            <p className="text-xs text-muted-foreground mt-4">
              Make sure your FastAPI backend is running on port 8000.
            </p>

            <button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-xl bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Try again
            </button>
          </div>
        </main>
      </div>
    );
  }

  /* =========================
     Dashboard
  ========================= */

  return (
    <div className="min-h-screen bg-background">
      <DashboardNavbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">

        {/* Welcome */}
        <section className="mb-8 animate-fade-in-up">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Welcome back 👋
            </h1>

            <Sparkles className="h-5 w-5 text-primary" />
          </div>

          <p className="text-sm sm:text-base text-muted-foreground">
            Here are the important opportunities AI found for you today.
          </p>
        </section>

        {/* Statistics */}
        <section className="mb-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {dashboardStats.map((stat, i) => (
              <div
                key={stat.id}
                className="animate-fade-in-up opacity-0"
                style={{
                  animationDelay: `${i * 80}ms`,
                  animationFillMode: "forwards",
                }}
              >
                <StatCard stat={stat} />
              </div>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="mb-6 animate-fade-in-up">
          <CategoryFilterChips
            filters={categoryFilters as any}
            active={activeCategory as any}
            onChange={(category: any) => setActiveCategory(category)}
            counts={categoryCounts}
          />
        </section>

        {/* Email count */}
        <section className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Inbox className="h-4 w-4 text-muted-foreground" />

            <h2 className="text-sm font-semibold text-foreground">
              {filteredEmails.length}{" "}
              {filteredEmails.length === 1 ? "email" : "emails"}
            </h2>

            {activeCategory !== "All" && (
              <span className="text-sm text-muted-foreground">
                in{" "}
                <span className="font-medium text-foreground">
                  {activeCategory}
                </span>
              </span>
            )}
          </div>
        </section>

        {/* Emails */}
        <section>
          {filteredEmails.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredEmails.map((email, i) => (
                <div
                  key={email.id}
                  className="animate-fade-in-up opacity-0"
                  style={{
                    animationDelay: `${Math.min(i, 8) * 60}ms`,
                    animationFillMode: "forwards",
                  }}
                >
                  <EmailCard email={email as any} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              hasQuery={searchQuery !== ""}
              onClear={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
            />
          )}
        </section>
      </main>
    </div>
  );
}

/* =========================
   Empty State
========================= */

interface EmptyStateProps {
  hasQuery: boolean;
  onClear: () => void;
}

function EmptyState({ hasQuery, onClear }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
        <SearchX className="h-8 w-8 text-muted-foreground" />
      </div>

      <h3 className="text-lg font-semibold text-foreground mb-1">
        {hasQuery
          ? "No matching emails found"
          : "No emails in this category"}
      </h3>

      <p className="text-sm text-muted-foreground max-w-sm mb-4">
        {hasQuery
          ? "Try adjusting your search terms or selecting a different category."
          : "InboxIQ hasn't found any emails in this category yet."}
      </p>

      <button
        onClick={onClear}
        className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
      >
        Clear filters
      </button>
    </div>
  );
}