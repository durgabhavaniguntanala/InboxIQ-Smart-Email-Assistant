import type { NavItem, FeatureCard, WhyCard, EmailCard, FooterLink } from "@/types";

export const navItems: NavItem[] = [
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "GitHub", href: "https://github.com", external: true },
];

export const featureCards: FeatureCard[] = [
  {
    id: 1,
    icon: "Brain",
    title: "AI Email Classification",
    description:
      "Automatically categorize important emails like internships, jobs, scholarships, and hackathons with state-of-the-art AI.",
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-950/40",
  },
  {
    id: 2,
    icon: "FileText",
    title: "AI Email Summaries",
    description:
      "Read 2 clear lines instead of lengthy emails. Our AI distills every message to its essential points instantly.",
    color: "text-violet-600 dark:text-violet-400",
    bgColor: "bg-violet-50 dark:bg-violet-950/40",
  },
  {
    id: 3,
    icon: "Flame",
    title: "Priority Detection",
    description:
      "High, Medium and Low importance scoring powered by AI, so you always know what demands your attention first.",
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-50 dark:bg-orange-950/40",
  },
  {
    id: 4,
    icon: "ExternalLink",
    title: "Open in Gmail",
    description:
      "One-click access to the original email in Gmail. Bridge the gap between AI analysis and direct action.",
    color: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/40",
  },
];

export const whyCards: WhyCard[] = [
  {
    id: 1,
    icon: "Clock",
    title: "Save Time",
    description:
      "Stop spending hours sorting through cluttered inboxes. InboxIQ surfaces what matters in seconds, giving you back hours every week.",
    stat: "3x",
    statLabel: "Faster Inbox Management",
  },
  {
    id: 2,
    icon: "Target",
    title: "Never Miss Deadlines",
    description:
      "Application deadlines, hackathon registrations, scholarship cutoffs — InboxIQ flags every time-sensitive opportunity so nothing slips through.",
    stat: "0",
    statLabel: "Missed Opportunities",
  },
  {
    id: 3,
    icon: "Sparkles",
    title: "AI Powered Productivity",
    description:
      "Leverage the latest in natural language processing to classify, summarize, and rank your emails with human-like understanding.",
    stat: "98%",
    statLabel: "Classification Accuracy",
  },
];

export const mockEmailCards: EmailCard[] = [
  {
    id: 1,
    from: "Google Careers",
    subject: "Summer Internship 2026 – SWE Intern",
    preview: "Congratulations! You have been shortlisted for the next round...",
    priority: "high",
    category: "Internship",
    time: "2m ago",
    avatar: "G",
  },
  {
    id: 2,
    from: "HackerEarth",
    subject: "Hackathon Registration Open – Win ₹5L",
    preview: "Register before Jan 31 for the National AI Hackathon 2026...",
    priority: "high",
    category: "Hackathon",
    time: "15m ago",
    avatar: "H",
  },
  {
    id: 3,
    from: "AICTE Scholarships",
    subject: "Scholarship Application – Last Date Feb 10",
    preview: "Apply now for the AICTE National Scholarship Programme...",
    priority: "medium",
    category: "Scholarship",
    time: "1h ago",
    avatar: "A",
  },
  {
    id: 4,
    from: "LinkedIn Jobs",
    subject: "New Job Matches for You – 12 openings",
    preview: "Based on your profile, these companies are actively hiring...",
    priority: "medium",
    category: "Job",
    time: "3h ago",
    avatar: "L",
  },
  {
    id: 5,
    from: "Campus Placement Cell",
    subject: "On-campus Drive: Microsoft – Register Now",
    preview: "Microsoft is visiting campus on Feb 15. Registrations close...",
    priority: "high",
    category: "Placement",
    time: "5h ago",
    avatar: "C",
  },
];

export const footerLinks: FooterLink[] = [
  { label: "GitHub", href: "https://github.com", external: true },
  { label: "Contact", href: "mailto:hello@inboxiq.ai", external: true },
  { label: "Privacy Policy", href: "#privacy" },
];
