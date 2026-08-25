import { Clock, Target, Sparkles } from "lucide-react";
import { whyCards } from "@/data";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const iconMap: Record<string, React.ElementType> = {
  Clock,
  Target,
  Sparkles,
};

const cardAccents = [
  {
    gradient: "from-blue-500/10 via-blue-400/5 to-transparent",
    iconBg: "bg-blue-50 dark:bg-blue-950/50",
    iconColor: "text-blue-600 dark:text-blue-400",
    statColor: "text-gradient",
    border: "hover:border-blue-200 dark:hover:border-blue-800",
    glow: "group-hover:shadow-blue-500/10",
  },
  {
    gradient: "from-violet-500/10 via-violet-400/5 to-transparent",
    iconBg: "bg-violet-50 dark:bg-violet-950/50",
    iconColor: "text-violet-600 dark:text-violet-400",
    statColor: "text-gradient",
    border: "hover:border-violet-200 dark:hover:border-violet-800",
    glow: "group-hover:shadow-violet-500/10",
  },
  {
    gradient: "from-emerald-500/10 via-emerald-400/5 to-transparent",
    iconBg: "bg-emerald-50 dark:bg-emerald-950/50",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    statColor: "text-gradient",
    border: "hover:border-emerald-200 dark:hover:border-emerald-800",
    glow: "group-hover:shadow-emerald-500/10",
  },
];

/**
 * "Why InboxIQ?" section with three benefit cards
 */
export function WhySection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-primary mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Why InboxIQ?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground mb-4 text-balance">
            Built for students who{" "}
            <span className="text-gradient">aim for more</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Whether you are a fresher or a final-year student, InboxIQ makes
            sure every opportunity in your inbox reaches you — clearly, quickly
            and without clutter.
          </p>
        </div>

        {/* Why cards */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {whyCards.map((card, i) => {
            const Icon = iconMap[card.icon];
            const accent = cardAccents[i];
            return (
              <div
                key={card.id}
                className={cn("reveal", visible && "reveal-visible")}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <WhyCard
                  Icon={Icon}
                  title={card.title}
                  description={card.description}
                  stat={card.stat}
                  statLabel={card.statLabel}
                  accent={accent}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <div
          className={cn(
            "mt-16 reveal",
            visible && "reveal-visible"
          )}
          style={{ transitionDelay: "400ms" }}
        >
          <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-r from-primary/5 via-accent/20 to-violet-500/5 backdrop-blur-xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Decorative glow */}
            <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />
            <div className="relative">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-1">
                Ready to take control of your inbox?
              </h3>
              <p className="text-muted-foreground">
                Join hundreds of students already using InboxIQ to find their
                dream opportunities.
              </p>
            </div>
            <button className="glow-button shrink-0 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/35 hover:-translate-y-0.5 transition-all duration-300">
              <GoogleIcon />
              Get Started Free
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

interface WhyCardProps {
  Icon: React.ElementType;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
  accent: (typeof cardAccents)[number];
}

function WhyCard({ Icon, title, description, stat, statLabel, accent }: WhyCardProps) {
  return (
    <Card
      className={cn(
        "group relative h-full overflow-hidden border border-border/60 bg-card/60 backdrop-blur-xl shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500 ease-out rounded-2xl",
        accent.border,
        accent.glow
      )}
    >
      {/* Top gradient accent */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-50 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none",
          accent.gradient
        )}
      />
      {/* Top shine line */}
      <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <CardContent className="relative p-6 flex flex-col gap-5">
        {/* Icon */}
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-110 group-hover:shadow-lg",
            accent.iconBg
          )}
        >
          <Icon className={cn("h-6 w-6", accent.iconColor)} />
        </div>

        {/* Stat */}
        <div>
          <span className={cn("text-5xl font-black", accent.statColor)}>
            {stat}
          </span>
          <p className="text-xs text-muted-foreground font-medium mt-1 uppercase tracking-wide">
            {statLabel}
          </p>
        </div>

        {/* Title */}
        <div>
          <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}
