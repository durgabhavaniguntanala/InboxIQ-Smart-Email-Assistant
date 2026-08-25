import {
  Brain,
  FileText,
  Flame,
  ExternalLink,
} from "lucide-react";
import { featureCards } from "@/data";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const iconMap: Record<string, React.ElementType> = {
  Brain,
  FileText,
  Flame,
  ExternalLink,
};

/**
 * Four feature cards shown below the Hero section
 */
export function FeaturesSection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-primary mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground mb-4 text-balance">
            Everything you need to{" "}
            <span className="text-gradient">stay ahead</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            InboxIQ brings the power of AI to your inbox — automatically
            sorting, summarizing, and prioritizing so you never miss a
            life-changing opportunity.
          </p>
        </div>

        {/* Cards grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {featureCards.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <div
                key={feature.id}
                className={cn("reveal", visible && "reveal-visible")}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <FeatureCard
                  Icon={Icon}
                  title={feature.title}
                  description={feature.description}
                  color={feature.color}
                  bgColor={feature.bgColor}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  Icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  bgColor: string;
}

function FeatureCard({ Icon, title, description, color, bgColor }: FeatureCardProps) {
  return (
    <Card className="group relative h-full border border-border/60 bg-card/60 backdrop-blur-xl shadow-sm hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1.5 transition-all duration-500 ease-out rounded-2xl overflow-hidden">
      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/[0.04] group-hover:to-transparent transition-all duration-500 pointer-events-none rounded-2xl" />
      {/* Top shine line on hover */}
      <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <CardContent className="relative p-6 flex flex-col gap-4">
        {/* Icon */}
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-110 group-hover:shadow-lg",
            bgColor
          )}
        >
          <Icon className={cn("h-6 w-6", color)} />
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-foreground leading-snug">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
