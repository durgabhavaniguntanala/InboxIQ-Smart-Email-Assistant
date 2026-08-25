import { Mail, BrainCircuit, Tags, Trophy } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";

interface Step {
  num: number;
  title: string;
  description: string;
  icon: React.ElementType;
  gradient: string;
  iconBg: string;
  iconColor: string;
}

const steps: Step[] = [
  {
    num: 1,
    title: "Connect Gmail",
    description:
      "Securely link your Google account with one click. InboxIQ uses OAuth — we never see or store your password.",
    icon: Mail,
    gradient: "from-blue-500/10 to-transparent",
    iconBg: "bg-blue-50 dark:bg-blue-950/50",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    num: 2,
    title: "AI Reads Emails",
    description:
      "Our AI scans every incoming email, understanding the content and intent — just like a human assistant would.",
    icon: BrainCircuit,
    gradient: "from-purple-500/10 to-transparent",
    iconBg: "bg-purple-50 dark:bg-purple-950/50",
    iconColor: "text-purple-600 dark:text-purple-400",
  },
  {
    num: 3,
    title: "AI Categorizes & Summarizes",
    description:
      "Emails are sorted into internships, jobs, scholarships and hackathons, with a 2-line summary for instant clarity.",
    icon: Tags,
    gradient: "from-cyan-500/10 to-transparent",
    iconBg: "bg-cyan-50 dark:bg-cyan-950/50",
    iconColor: "text-cyan-600 dark:text-cyan-400",
  },
  {
    num: 4,
    title: "Never Miss Important Opportunities",
    description:
      "Get priority-ranked, deadline-tracked opportunities delivered to your dashboard — so nothing slips through.",
    icon: Trophy,
    gradient: "from-emerald-500/10 to-transparent",
    iconBg: "bg-emerald-50 dark:bg-emerald-950/50",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
];

/**
 * "How InboxIQ Works" — 4-step process section with connecting arrows.
 */
export function HowItWorksSection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-primary mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground mb-4 text-balance">
            From inbox chaos to{" "}
            <span className="text-gradient">clarity in 4 steps</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            No setup, no learning curve. Connect your Gmail and let InboxIQ do
            the rest — automatically, in real time.
          </p>
        </div>

        {/* Steps grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4"
        >
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isLast = i === steps.length - 1;
            return (
              <div
                key={step.num}
                className={cn(
                  "relative flex flex-col items-center text-center reveal",
                  visible && "reveal-visible"
                )}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Connector arrow (desktop, horizontal) */}
                {!isLast && (
                  <div className="hidden lg:flex absolute top-8 -right-2 z-10 items-center justify-center w-8 h-8 text-muted-foreground/50">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-5 h-5"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 12h14M13 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}

                {/* Step card */}
                <div className="group relative w-full overflow-hidden rounded-2xl border border-border/60 bg-card/60 backdrop-blur-xl shadow-sm hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1.5 transition-all duration-500 ease-out">
                  {/* Gradient overlay */}
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-br opacity-50 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none",
                      step.gradient
                    )}
                  />
                  {/* Step number badge */}
                  <div className="absolute top-4 right-4 flex h-7 w-7 items-center justify-center rounded-full bg-muted/80 backdrop-blur-md text-xs font-bold text-muted-foreground border border-border/60">
                    {step.num}
                  </div>

                  <div className="relative p-6 flex flex-col items-center gap-4">
                    {/* Icon */}
                    <div
                      className={cn(
                        "flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:shadow-lg",
                        step.iconBg
                      )}
                    >
                      <Icon className={cn("h-7 w-7", step.iconColor)} />
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-semibold text-foreground">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Down arrow (mobile, vertical) */}
                {!isLast && (
                  <div className="flex lg:hidden items-center justify-center py-2 text-muted-foreground/50">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-5 h-5"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 5v14M6 13l6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
