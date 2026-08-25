// Dashboard data — self-contained dummy JSON data for the InboxIQ dashboard.
// No backend connection; purely static.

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
  category: EmailCategory;
  priority: EmailPriority;
  receivedDate: string;
  deadline?: string;
  summary: string;
  avatarInitial: string;
  avatarColor: string;
  unread?: boolean;
  aiConfidence: number;
}

export interface StatItem {
  id: number;
  icon: "mail" | "briefcase" | "graduation" | "star";
  label: string;
  count: number;
  trend: "up" | "down";
  trendValue: string;
  gradient: string;
  iconBg: string;
  iconColor: string;
}

export interface CategoryFilterItem {
  label: string;
  value: EmailCategory | "All";
}

export const dashboardStats: StatItem[] = [
  {
    id: 1,
    icon: "mail",
    label: "Total Emails",
    count: 128,
    trend: "up",
    trendValue: "12%",
    gradient: "from-blue-500/10 via-blue-400/5 to-transparent",
    iconBg: "bg-blue-50 dark:bg-blue-950/50",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    id: 2,
    icon: "briefcase",
    label: "Jobs",
    count: 34,
    trend: "up",
    trendValue: "8%",
    gradient: "from-sky-500/10 via-sky-400/5 to-transparent",
    iconBg: "bg-sky-50 dark:bg-sky-950/50",
    iconColor: "text-sky-600 dark:text-sky-400",
  },
  {
    id: 3,
    icon: "graduation",
    label: "Internships",
    count: 21,
    trend: "up",
    trendValue: "15%",
    gradient: "from-emerald-500/10 via-emerald-400/5 to-transparent",
    iconBg: "bg-emerald-50 dark:bg-emerald-950/50",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    id: 4,
    icon: "star",
    label: "High Priority",
    count: 9,
    trend: "down",
    trendValue: "3%",
    gradient: "from-violet-500/10 via-violet-400/5 to-transparent",
    iconBg: "bg-violet-50 dark:bg-violet-950/50",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
];

export const categoryFilters: CategoryFilterItem[] = [
  { label: "All", value: "All" },
  { label: "Jobs", value: "Jobs" },
  { label: "Internships", value: "Internships" },
  { label: "Scholarships", value: "Scholarships" },
  { label: "Hackathons", value: "Hackathons" },
  { label: "Placements", value: "Placements" },
  { label: "College", value: "College" },
  { label: "Spam", value: "Spam" },
];

export const categoryColorMap: Record<
  string,
  { badge: string; dot: string }
> = {
  Jobs: {
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400",
    dot: "bg-blue-500",
  },
  Internships: {
    badge:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  Scholarships: {
    badge:
      "bg-violet-100 text-violet-700 dark:bg-violet-950/50 dark:text-violet-400",
    dot: "bg-violet-500",
  },
  Hackathons: {
    badge:
      "bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-400",
    dot: "bg-orange-500",
  },
  Placements: {
    badge:
      "bg-slate-100 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300",
    dot: "bg-slate-500",
  },
  College: {
    badge:
      "bg-slate-100 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300",
    dot: "bg-slate-500",
  },
  Spam: {
    badge: "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400",
    dot: "bg-red-500",
  },
};

export const priorityColorMap: Record<
  EmailPriority,
  { badge: string; dot: string }
> = {
  high: {
    badge: "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400",
    dot: "bg-red-500",
  },
  medium: {
    badge:
      "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  low: {
    badge:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
};

const av = {
  blue: "bg-blue-600",
  sky: "bg-sky-600",
  green: "bg-emerald-600",
  purple: "bg-violet-600",
  orange: "bg-orange-600",
  gray: "bg-slate-600",
  red: "bg-red-600",
  indigo: "bg-indigo-600",
  teal: "bg-teal-600",
};

export const dashboardEmails: DashboardEmail[] = [
  {
    id: 1,
    company: "Google Careers",
    sender: "careers@google.com",
    subject: "Summer Internship 2026 – Software Engineering Intern",
    category: "Internships",
    priority: "high",
    receivedDate: "2026-07-15T09:24:00",
    deadline: "2026-07-30",
    summary:
      "You have been shortlisted for the SWE Intern role at Google. Complete the coding assessment within 15 days to proceed to the next round.",
    avatarInitial: "G",
    avatarColor: av.blue,
    unread: true,
    aiConfidence: 96,
  },
  {
    id: 2,
    company: "Microsoft Careers",
    sender: "hiring@microsoft.com",
    subject: "Software Engineer Hiring – Full-Time Opportunity",
    category: "Jobs",
    priority: "high",
    receivedDate: "2026-07-15T07:10:00",
    deadline: "2026-08-05",
    summary:
      "Microsoft is hiring full-time Software Engineers for the India team. Submit your application and updated resume before August 5.",
    avatarInitial: "M",
    avatarColor: av.sky,
    unread: true,
    aiConfidence: 94,
  },
  {
    id: 3,
    company: "Amazon Jobs",
    sender: "recruiting@amazon.com",
    subject: "Graduate Program 2026 – Apply Now",
    category: "Jobs",
    priority: "medium",
    receivedDate: "2026-07-14T16:45:00",
    deadline: "2026-08-12",
    summary:
      "Amazon's Graduate Program for 2026 is now open. The program offers rotational roles across multiple teams. Apply by August 12.",
    avatarInitial: "A",
    avatarColor: av.orange,
    aiConfidence: 89,
  },
  {
    id: 4,
    company: "Infosys Recruitment",
    sender: "talent@infosys.com",
    subject: "Infosys Power Programmer Role – Shortlisted",
    category: "Jobs",
    priority: "medium",
    receivedDate: "2026-07-14T11:30:00",
    summary:
      "You have been shortlisted for the Power Programmer role at Infosys. The HR interview will be scheduled in the coming week.",
    avatarInitial: "I",
    avatarColor: av.indigo,
    aiConfidence: 87,
  },
  {
    id: 5,
    company: "TCS NQT",
    sender: "nqt@tcs.com",
    subject: "TCS National Qualifier Test – Registration Open",
    category: "Jobs",
    priority: "medium",
    receivedDate: "2026-07-13T14:20:00",
    deadline: "2026-07-28",
    summary:
      "TCS NQT registration is now open for the 2026 batch. The online test covers aptitude, coding and verbal ability. Register by July 28.",
    avatarInitial: "T",
    avatarColor: av.gray,
    aiConfidence: 85,
  },
  {
    id: 6,
    company: "AICTE Scholarship",
    sender: "scholarships@aicte.in",
    subject: "AICTE National Scholarship – Apply Before Deadline",
    category: "Scholarships",
    priority: "high",
    receivedDate: "2026-07-13T08:15:00",
    deadline: "2026-02-10",
    summary:
      "The AICTE National Scholarship Programme for engineering students is open. Awards up to ₹50,000 per year. Apply before the deadline.",
    avatarInitial: "A",
    avatarColor: av.purple,
    unread: true,
    aiConfidence: 92,
  },
  {
    id: 7,
    company: "HackIndia",
    sender: "team@hackindia.in",
    subject: "HackIndia 2026 – National AI Hackathon Registration",
    category: "Hackathons",
    priority: "high",
    receivedDate: "2026-07-12T19:00:00",
    deadline: "2026-07-31",
    summary:
      "HackIndia 2026 is a 48-hour national AI hackathon with prizes worth ₹5 lakhs. Form a team of 4 and register before July 31.",
    avatarInitial: "H",
    avatarColor: av.orange,
    unread: true,
    aiConfidence: 91,
  },
  {
    id: 8,
    company: "Smart India Hackathon",
    sender: "sih@aicte.in",
    subject: "Smart India Hackathon 2026 – Problem Statements Released",
    category: "Hackathons",
    priority: "medium",
    receivedDate: "2026-07-12T10:50:00",
    deadline: "2026-08-15",
    summary:
      "SIH 2026 problem statements are now live across 9 themes including AI, FinTech and Agriculture. Register your team by August 15.",
    avatarInitial: "S",
    avatarColor: av.teal,
    aiConfidence: 88,
  },
  {
    id: 9,
    company: "College Placement Cell",
    sender: "placements@college.edu",
    subject: "On-campus Drive: Microsoft – Register Now",
    category: "Placements",
    priority: "high",
    receivedDate: "2026-07-11T15:30:00",
    deadline: "2026-07-20",
    summary:
      "Microsoft is visiting campus on July 25 for full-time hiring. Registrations close on July 20. Eligibility: 7.5+ CGPA, no active backlogs.",
    avatarInitial: "C",
    avatarColor: av.gray,
    unread: true,
    aiConfidence: 95,
  },
  {
    id: 10,
    company: "AWS Workshop",
    sender: "events@aws.amazon.com",
    subject: "Free AWS Cloud Workshop for Students – July 22",
    category: "College",
    priority: "low",
    receivedDate: "2026-07-11T12:00:00",
    deadline: "2026-07-22",
    summary:
      "AWS is conducting a free hands-on cloud workshop for students. Participants receive a certificate of completion and free credits.",
    avatarInitial: "A",
    avatarColor: av.orange,
    aiConfidence: 78,
  },
  {
    id: 11,
    company: "GitHub Student Developer Pack",
    sender: "education@github.com",
    subject: "Your GitHub Student Developer Pack is Ready",
    category: "College",
    priority: "low",
    receivedDate: "2026-07-10T09:00:00",
    summary:
      "Your GitHub Student Developer Pack has been approved. Enjoy free access to premium developer tools, cloud credits and learning resources.",
    avatarInitial: "G",
    avatarColor: av.indigo,
    aiConfidence: 82,
  },
  {
    id: 12,
    company: "Google Cloud Study Jam",
    sender: "cloud-study-jam@google.com",
    subject: "Google Cloud Study Jam – Earn a Free Voucher",
    category: "College",
    priority: "medium",
    receivedDate: "2026-07-10T07:45:00",
    deadline: "2026-08-10",
    summary:
      "Join the Google Cloud Study Jam to earn a free voucher for the Cloud Digital Leader certification. Complete 3 hands-on labs to qualify.",
    avatarInitial: "G",
    avatarColor: av.blue,
    aiConfidence: 84,
  },
];
