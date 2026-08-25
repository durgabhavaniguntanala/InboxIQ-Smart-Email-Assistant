// TypeScript types for InboxIQ landing page

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FeatureCard {
  id: number;
  icon: string;
  title: string;
  description: string;
  color: string;
  bgColor: string;
}

export interface WhyCard {
  id: number;
  icon: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
}

export interface EmailCard {
  id: number;
  from: string;
  subject: string;
  preview: string;
  priority: "high" | "medium" | "low";
  category: string;
  time: string;
  avatar: string;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export type Theme = "light" | "dark" | "system";

// ---------- Dashboard types ----------

export type EmailCategory =
  | "Jobs"
  | "Internships"
  | "Scholarships"
  | "Hackathons"
  | "Placements"
  | "College"
  | "Spam";

export type EmailPriority = "high" | "medium" | "low";


export interface DashboardEmail {
  id: number;
  company: string;
  sender: string;
  subject: string;
  category: "Jobs" | "Internships" | "Scholarships" | "Hackathons" | "Placements" | "College";
  priority: "high" | "medium" | "low";
  receivedDate: string;
  deadline?: string;
  summary: string;
  avatarInitial: string;
  avatarColor: string;
  unread?: boolean;
  gmailUrl?: string;
}

export interface StatCard {
  id: number;
  icon: string;
  label: string;
  count: number;
  trend: "up" | "down";
  trendValue: string;
  gradient: string;
  iconBg: string;
  iconColor: string;
}

export interface CategoryFilter {
  label: string;
  value: EmailCategory | "All";
  count?: number;
}
