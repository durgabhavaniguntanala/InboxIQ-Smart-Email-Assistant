import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Sparkles,
  Inbox,
  SearchX,
  Bot,
  Loader2,
  Mail,
  ExternalLink,
  LogOut,
} from "lucide-react";

interface GmailEmail {
  id: string;
  threadId?: string;
  company?: string;
  sender?: string;
  subject?: string;
  category?: string;
  snippet?: string;
  date?: string;
  priority?: string;
  gmailUrl?: string;
}

const BACKEND_URL =
  "https://inboxiq-backend-6ybk.onrender.com";

export default function Dashboard() {
  const [searchQuery, setSearchQuery] =
    useState("");

  const [activeCategory, setActiveCategory] =
    useState("All");

  const [emails, setEmails] =
    useState<GmailEmail[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  // ============================================================
  // BROWSER BACK BUTTON
  // ============================================================

  useEffect(() => {
    window.history.pushState(
      { inboxiqDashboard: true },
      "",
      window.location.href
    );

    const handlePopState = () => {
      const shouldLogout = window.confirm(
        "Do you want to logout from InboxIQ and return to the home page?"
      );

      if (shouldLogout) {
        window.location.replace(
          `${BACKEND_URL}/auth/logout`
        );
      } else {
        window.history.pushState(
          { inboxiqDashboard: true },
          "",
          window.location.href
        );
      }
    };

    window.addEventListener(
      "popstate",
      handlePopState
    );

    return () => {
      window.removeEventListener(
        "popstate",
        handlePopState
      );
    };
  }, []);

  // ============================================================
  // LOGOUT
  // ============================================================

  const handleLogout = () => {
    const shouldLogout = window.confirm(
      "Are you sure you want to logout from InboxIQ?"
    );

    if (!shouldLogout) {
      return;
    }

    window.location.replace(
      `${BACKEND_URL}/auth/logout`
    );
  };

  // ============================================================
  // GET REAL GMAIL EMAILS
  // ============================================================

  useEffect(() => {
    const fetchEmails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${BACKEND_URL}/emails`,
          {
            credentials: "include",
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error(
            `Backend returned ${response.status}`
          );
        }

        const data = await response.json();

        console.log(
          "BACKEND RESPONSE:",
          data
        );

        // ------------------------------------------------------
        // USER NOT AUTHENTICATED
        // ------------------------------------------------------

        if (
          data.error ===
          "NOT_AUTHENTICATED"
        ) {
          window.location.replace("/");
          return;
        }

        // ------------------------------------------------------
        // BACKEND ERROR
        // ------------------------------------------------------

        if (data.error) {
          setError(
            data.error
          );
          return;
        }

        // ------------------------------------------------------
        // SAVE EMAILS
        // ------------------------------------------------------

        setEmails(
          data.emails || []
        );

      } catch (err) {
        console.error(
          "EMAIL FETCH ERROR:",
          err
        );

        setError(
          "Unable to load your Gmail emails."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmails();
  }, []);

  // ============================================================
  // CATEGORY COUNTS
  // ============================================================

  const categoryCounts =
    useMemo(() => {
      const counts: Record<
        string,
        number
      > = {
        All: emails.length,
      };

      emails.forEach((email) => {
        const category =
          email.category ||
          "Other";

        counts[category] =
          (counts[category] || 0) + 1;
      });

      return counts;
    }, [emails]);

  // ============================================================
  // FILTER EMAILS
  // ============================================================

  const filteredEmails =
    useMemo(() => {
      const query =
        searchQuery
          .toLowerCase()
          .trim();

      return emails.filter(
        (email) => {
          const category =
            email.category ||
            "Other";

          const matchesCategory =
            activeCategory === "All" ||
            category === activeCategory;

          const matchesSearch =
            query === "" ||
            (email.company || "")
              .toLowerCase()
              .includes(query) ||
            (email.sender || "")
              .toLowerCase()
              .includes(query) ||
            (email.subject || "")
              .toLowerCase()
              .includes(query) ||
            (email.snippet || "")
              .toLowerCase()
              .includes(query);

          return (
            matchesCategory &&
            matchesSearch
          );
        }
      );
    }, [
      emails,
      searchQuery,
      activeCategory,
    ]);

  // ============================================================
  // LOADING
  // ============================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 text-primary animate-spin" />

          <p className="text-sm text-muted-foreground">
            Loading your Gmail emails...
          </p>
        </div>
      </div>
    );
  }

  // ============================================================
  // DASHBOARD
  // ============================================================

  return (
    <div className="min-h-screen bg-background">

      {/* ======================================================
          NAVBAR
      ====================================================== */}

      <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="h-16 flex items-center gap-4">

            {/* LOGO */}

            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 flex items-center justify-center">
                <Mail className="h-5 w-5 text-white" />
              </div>

              <span className="font-bold text-lg">
                InboxIQ
              </span>
            </div>

            {/* SEARCH */}

            <div className="flex-1 max-w-md ml-4">
              <input
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(
                    e.target.value
                  )
                }
                placeholder="Search emails..."
                className="w-full h-10 rounded-xl border bg-muted/40 px-4 text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            {/* LOGOUT */}

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
            >
              <LogOut className="h-4 w-4" />

              Logout
            </button>

          </div>
        </div>
      </header>

      {/* ======================================================
          MAIN
      ====================================================== */}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* WELCOME */}

        <section className="mb-8">
          <div className="flex items-center gap-3 mb-2">

            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 flex items-center justify-center">
              <Bot className="h-5 w-5 text-white" />
            </div>

            <h1 className="text-3xl font-bold">
              Welcome back
            </h1>

            <Sparkles className="h-5 w-5 text-purple-500" />
          </div>

          <p className="text-muted-foreground">
            AI analyzed your inbox and found
            your most important opportunities.
          </p>
        </section>

        {/* ====================================================
            STATISTICS
        ==================================================== */}

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

          <StatBox
            title="Total Emails"
            value={emails.length}
          />

          <StatBox
            title="Jobs"
            value={
              getCategoryCount(
                emails,
                "Jobs"
              )
            }
          />

          <StatBox
            title="Internships"
            value={
              getCategoryCount(
                emails,
                "Internships"
              )
            }
          />

          <StatBox
            title="High Priority"
            value={
              emails.filter(
                (email) =>
                  email.priority?.toLowerCase() ===
                  "high"
              ).length
            }
          />

        </section>

        {/* ====================================================
            CATEGORY FILTERS
        ==================================================== */}

        <section className="mb-6">
          <div className="flex flex-wrap gap-2">

            <CategoryButton
              label="All"
              count={
                categoryCounts.All || 0
              }
              active={
                activeCategory ===
                "All"
              }
              onClick={() =>
                setActiveCategory(
                  "All"
                )
              }
            />

            {Object.keys(
              categoryCounts
            )
              .filter(
                (category) =>
                  category !== "All"
              )
              .map(
                (category) => (
                  <CategoryButton
                    key={category}
                    label={category}
                    count={
                      categoryCounts[
                        category
                      ]
                    }
                    active={
                      activeCategory ===
                      category
                    }
                    onClick={() =>
                      setActiveCategory(
                        category
                      )
                    }
                  />
                )
              )}

          </div>
        </section>

        {/* EMAIL COUNT */}

        <section className="mb-5 flex items-center gap-2">
          <Inbox className="h-4 w-4 text-muted-foreground" />

          <h2 className="font-semibold">
            {filteredEmails.length}{" "}
            {filteredEmails.length === 1
              ? "email"
              : "emails"}
          </h2>
        </section>

        {/* ERROR */}

        {error && (
          <div className="mb-6 p-4 rounded-xl border border-red-300 bg-red-50 text-red-700">
            {error}
          </div>
        )}

        {/* EMAILS */}

        {filteredEmails.length > 0 ? (

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

            {filteredEmails.map(
              (email) => (
                <EmailCard
                  key={email.id}
                  email={email}
                />
              )
            )}

          </div>

        ) : (

          <div className="flex flex-col items-center justify-center py-20 text-center">

            <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <SearchX className="h-8 w-8 text-muted-foreground" />
            </div>

            <h3 className="text-lg font-semibold mb-2">
              No emails found
            </h3>

            <p className="text-sm text-muted-foreground">
              Try changing your search or category.
            </p>

          </div>

        )}

      </main>
    </div>
  );
}

// ============================================================
// CATEGORY COUNT
// ============================================================

function getCategoryCount(
  emails: GmailEmail[],
  categoryName: string
): number {
  return emails.filter(
    (email) =>
      email.category?.toLowerCase() ===
      categoryName.toLowerCase()
  ).length;
}

// ============================================================
// STAT BOX
// ============================================================

function StatBox({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">

      <p className="text-sm text-muted-foreground">
        {title}
      </p>

      <p className="text-3xl font-bold mt-2">
        {value}
      </p>

    </div>
  );
}

// ============================================================
// CATEGORY BUTTON
// ============================================================

function CategoryButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
        active
          ? "bg-primary text-primary-foreground"
          : "bg-muted hover:bg-muted/70"
      }`}
    >
      {label} ({count})
    </button>
  );
}

// ============================================================
// EMAIL CARD
// ============================================================

function EmailCard({
  email,
}: {
  email: GmailEmail;
}) {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm hover:shadow-md transition">

      <div className="flex items-start justify-between gap-4">

        <div className="flex-1 min-w-0">

          <p className="text-sm font-semibold truncate">
            {email.company ||
              email.sender ||
              "Unknown sender"}
          </p>

          <h3 className="font-semibold mt-1">
            {email.subject ||
              "No subject"}
          </h3>

          <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
            {email.snippet ||
              "No preview available."}
          </p>

        </div>

        {email.priority && (
          <span
            className={`text-xs px-2.5 py-1 rounded-full font-medium ${
              email.priority.toLowerCase() ===
              "high"
                ? "bg-red-100 text-red-600"
                : email.priority.toLowerCase() ===
                  "medium"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {email.priority}
          </span>
        )}

      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t">

        <div className="flex gap-2">

          {email.category && (
            <span className="text-xs px-2.5 py-1 rounded-full bg-blue-100 text-blue-600">
              {email.category}
            </span>
          )}

        </div>

        {email.gmailUrl && (
          <button
            onClick={() =>
              window.open(
                email.gmailUrl,
                "_blank"
              )
            }
            className="flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
          >
            Open in Gmail

            <ExternalLink className="h-3.5 w-3.5" />
          </button>
        )}

      </div>
    </div>
  );
}