import {
  ArrowRight,
  ChevronDown,
  Sparkles,
  Mail,
  Inbox,
  Bot,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmailIllustration } from "./EmailIllustration";

/**
 * Hero section — large heading, subtitle, CTA buttons, email illustration
 */
export function HeroSection() {

  // ============================================================
  // GOOGLE LOGIN
  // ============================================================

  const handleGoogleLogin = () => {
    window.location.href =
      " https://inboxiq-backend-6ybk.onrender.com/auth/login";
  };


  // ============================================================
  // SCROLL TO FEATURES
  // ============================================================

  const handleLearnMore = () => {
    document
      .getElementById("features")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };


  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 w-full">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-center">


          {/* ==================================================
              LEFT: TEXT CONTENT
          ================================================== */}

          <div className="flex flex-col gap-6 animate-slide-in-left">


            {/* ==================================================
                BADGE
            ================================================== */}

            <div className="flex">

              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-primary">

                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />

                AI-Powered Email Intelligence

              </span>

            </div>


            {/* ==================================================
                HEADING
            ================================================== */}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1] text-balance">

              Never Miss an{" "}

              <span className="relative inline-block">

                <span className="text-gradient">
                  Important
                </span>

                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                  aria-hidden="true"
                >

                  <path
                    d="M2 10 Q75 2 150 8 Q225 14 298 4"
                    stroke="oklch(0.6 0.25 296)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                </svg>

              </span>{" "}

              Opportunity Again

            </h1>


            {/* ==================================================
                SUBTITLE
            ================================================== */}

            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">

              InboxIQ is an AI-powered email assistant that
              automatically identifies important emails like{" "}

              <span className="text-foreground font-medium">

                internships, jobs, scholarships, hackathons

              </span>{" "}

              and placement opportunities, summarizes them
              and helps students focus on what matters most.

            </p>


            {/* ==================================================
                CTA BUTTONS
            ================================================== */}

            <div className="flex flex-wrap gap-3 pt-2">


              {/* ==================================================
                  GOOGLE LOGIN BUTTON
              ================================================== */}

              <Button
                size="lg"
                onClick={handleGoogleLogin}
                className="glow-button rounded-xl gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:from-blue-500 hover:via-purple-500 hover:to-cyan-500 text-white border-0 shadow-lg shadow-purple-500/25 transition-all hover:shadow-xl hover:shadow-purple-500/35 hover:-translate-y-0.5 px-6"
              >

                <GoogleIcon />

                Login with Google

              </Button>


              {/* ==================================================
                  LEARN MORE
              ================================================== */}

              <Button
                size="lg"
                variant="outline"
                onClick={handleLearnMore}
                className="rounded-xl gap-2 border-border bg-background/40 backdrop-blur-md hover:border-primary/50 hover:bg-accent hover:text-accent-foreground transition-all hover:-translate-y-0.5 px-6"
              >

                Learn More

                <ArrowRight className="h-4 w-4" />

              </Button>

            </div>


            {/* ==================================================
                PURPOSE BANNER
            ================================================== */}

            <div className="flex flex-col gap-2 pt-3">


              {/* Built for Students */}

              <div className="flex items-center gap-2">

                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 shadow-md shadow-purple-500/20">

                  <Bot className="h-4 w-4 text-white" />

                </div>

                <p className="text-sm font-semibold text-foreground">

                  Built for Students &amp; Freshers

                </p>

              </div>


              {/* Feature badges */}

              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">


                {/* AI Powered */}

                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 backdrop-blur-md px-3 py-1">

                  <Sparkles className="h-3.5 w-3.5 text-purple-500" />

                  AI-Powered

                </span>


                <span className="text-muted-foreground/50">
                  •
                </span>


                {/* Gmail Integration */}

                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 backdrop-blur-md px-3 py-1">

                  <Mail className="h-3.5 w-3.5 text-blue-500" />

                  Gmail Integration

                </span>


                <span className="text-muted-foreground/50">
                  •
                </span>


                {/* Smart Email Prioritization */}

                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 backdrop-blur-md px-3 py-1">

                  <Inbox className="h-3.5 w-3.5 text-cyan-500" />

                  Smart Email Prioritization

                </span>

              </div>

            </div>

          </div>


          {/* ==================================================
              RIGHT: EMAIL ILLUSTRATION
          ================================================== */}

          <div className="animate-slide-in-right">

            <EmailIllustration />

          </div>

        </div>


        {/* ====================================================
            SCROLL CUE
        ==================================================== */}

        <div className="mt-16 flex justify-center animate-fade-in delay-700">

          <button
            onClick={handleLearnMore}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
            aria-label="Scroll to features"
          >

            <span className="text-xs font-medium uppercase tracking-widest">

              Explore Features

            </span>

            <ChevronDown className="h-5 w-5 animate-bounce" />

          </button>

        </div>

      </div>

    </section>
  );
}


/* ============================================================
   GOOGLE ICON
   ============================================================ */

function GoogleIcon() {

  return (

    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >

      {/* Blue */}

      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />


      {/* Green */}

      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />


      {/* Yellow */}

      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />


      {/* Red */}

      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />

    </svg>
  );
}