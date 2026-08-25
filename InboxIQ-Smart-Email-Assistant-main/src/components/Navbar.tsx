import { useState, useEffect } from "react";
import { Mail, Sun, Moon, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { navItems } from "@/data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // ============================================================
  // GOOGLE LOGIN
  // ============================================================

  const handleGoogleLogin = () => {
    // Send user to FastAPI Google OAuth login
    window.location.replace("https://inboxiq-backend-6ybk.onrender.com/auth/login");
  };

  // ============================================================
  // HOME
  // ============================================================

  const handleHomeClick = () => {
    window.location.href = "/";
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-border/60 shadow-lg shadow-black/[0.03]"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* ======================================================
              LOGO
          ====================================================== */}

          <button
            onClick={handleHomeClick}
            className="flex items-center gap-2.5 group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 shadow-lg shadow-purple-500/25 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-purple-500/40">
              <Mail className="h-5 w-5 text-white" />
            </div>

            <span className="text-lg font-bold tracking-tight text-foreground">
              InboxIQ
            </span>
          </button>

          {/* ======================================================
              DESKTOP NAVIGATION
          ====================================================== */}

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={
                  item.external
                    ? "noopener noreferrer"
                    : undefined
                }
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors duration-200"
              >
                {item.label === "GitHub" && (
                  <GithubIcon className="h-4 w-4" />
                )}

                {item.label}
              </a>
            ))}
          </nav>

          {/* ======================================================
              DESKTOP ACTIONS
          ====================================================== */}

          <div className="hidden md:flex items-center gap-2">

            {/* Theme button */}

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-xl hover:bg-accent transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            {/* Google Login */}

            <Button
              type="button"
              size="sm"
              onClick={handleGoogleLogin}
              className="glow-button rounded-xl gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:from-blue-500 hover:via-purple-500 hover:to-cyan-500 text-white border-0 shadow-lg shadow-purple-500/25 transition-all hover:shadow-xl hover:shadow-purple-500/35 hover:-translate-y-0.5"
            >
              <GoogleIcon />
              Login with Google
            </Button>

          </div>

          {/* ======================================================
              MOBILE ACTIONS
          ====================================================== */}

          <div className="flex md:hidden items-center gap-1">

            {/* Mobile theme */}

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-xl"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            {/* Mobile menu */}

            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                setMobileOpen((v) => !v)
              }
              aria-label="Toggle menu"
              className="rounded-xl"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>

          </div>
        </div>
      </div>

      {/* ==========================================================
          MOBILE MENU
      ========================================================== */}

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background/90 backdrop-blur-xl animate-fade-in">

          <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">

            {/* Navigation links */}

            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={
                  item.external
                    ? "_blank"
                    : undefined
                }
                rel={
                  item.external
                    ? "noopener noreferrer"
                    : undefined
                }
                onClick={() =>
                  setMobileOpen(false)
                }
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
              >
                {item.label === "GitHub" && (
                  <GithubIcon className="h-4 w-4" />
                )}

                {item.label}
              </a>
            ))}

            {/* Mobile login */}

            <div className="pt-2 border-t border-border mt-1">

              <Button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full rounded-xl gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 text-white border-0 shadow-lg shadow-purple-500/25"
              >
                <GoogleIcon />
                Login with Google
              </Button>

            </div>

          </div>
        </div>
      )}
    </header>
  );
}

/* ================================================================
   GITHUB ICON
================================================================ */

function GithubIcon({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

/* ================================================================
   GOOGLE ICON
================================================================ */

function GoogleIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />

      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />

      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />

      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}