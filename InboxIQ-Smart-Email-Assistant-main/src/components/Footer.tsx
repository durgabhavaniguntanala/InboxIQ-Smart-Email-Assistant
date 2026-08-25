import { Mail, Heart, ArrowUpRight } from "lucide-react";
import { footerLinks } from "@/data";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

const productLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Dashboard", href: "/dashboard" },
];

const companyLinks = [
  { label: "About", href: "#about" },
  { label: "GitHub", href: "https://github.com", external: true },
  { label: "Contact", href: "mailto:hello@inboxiq.ai", external: true },
];

/**
 * Premium footer with brand, link columns, and copyright
 */
export function Footer() {
  return (
    <footer className="relative border-t border-border bg-muted/20 backdrop-blur-sm overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <a href="/" className="flex items-center gap-2.5 group w-fit">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 shadow-lg shadow-purple-500/25 transition-transform duration-300 group-hover:scale-105">
                <Mail className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-foreground">
                InboxIQ
              </span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              AI-powered email intelligence for students and freshers. Stay
              ahead — never miss what matters.
            </p>
          </div>

          {/* Product column */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-foreground mb-1">
              Product
            </h4>
            {productLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 w-fit"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Company column */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-foreground mb-1">
              Company
            </h4>
            {companyLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors duration-200 w-fit"
              >
                {link.label}
                {link.external && (
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                )}
              </a>
            ))}
          </div>

          {/* Resources column */}
          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold text-foreground mb-1">
              Resources
            </h4>
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors duration-200 w-fit"
              >
                {link.label === "GitHub" && <GithubIcon className="h-4 w-4" />}
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 mb-6 h-px bg-border" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            © 2026 InboxIQ. Made with{" "}
            <Heart className="h-3 w-3 text-red-500 fill-red-500" />
            for students everywhere.
          </p>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/40 backdrop-blur-md px-3 py-1 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
