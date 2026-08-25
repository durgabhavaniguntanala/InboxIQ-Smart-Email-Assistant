// Email detail data — self-contained dummy JSON for the Email Details page.
// Reuses the dashboard email shape and color maps, adds detail-only fields.

export type EmailCategory =
  | "Jobs"
  | "Internships"
  | "Scholarships"
  | "Hackathons"
  | "Placements"
  | "College"
  | "Spam";

export type EmailPriority = "high" | "medium" | "low";

export interface ExtractedInfo {
  company: string;
  deadline?: string;
  location: string;
  role: string;
  stipend?: string;
  eligibility?: string;
}

export interface SimilarOpportunity {
  id: number;
  company: string;
  subject: string;
  category: EmailCategory;
  avatarInitial: string;
  avatarColor: string;
}

export interface EmailDetail {
  id: number;
  company: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  category: EmailCategory;
  priority: EmailPriority;
  receivedDate: string;
  deadline?: string;
  summary: string;
  content: string;
  avatarInitial: string;
  avatarColor: string;
  extracted: ExtractedInfo;
  similar: SimilarOpportunity[];
}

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

export const emailDetails: EmailDetail[] = [
  {
    id: 1,
    company: "Google Careers",
    senderName: "Google Recruiting Team",
    senderEmail: "careers@google.com",
    subject: "Summer Internship 2026 – Software Engineering Intern",
    category: "Internships",
    priority: "high",
    receivedDate: "2026-07-15T09:24:00",
    deadline: "2026-07-30",
    summary:
      "You have been shortlisted for the SWE Intern role at Google. Complete the coding assessment within 15 days to proceed to the next round.",
    content: `Hi Candidate,

Congratulations! Based on your application and profile, we are excited to inform you that you have been shortlisted for the Google Summer Internship 2026 program in the Software Engineering track.

The next step is a 120-minute online coding assessment consisting of two algorithmic problems. You may attempt it any time before July 30, 2026. A practice round is available on the Google Careers portal to help you familiarize yourself with the environment.

What to expect:
- Two coding questions (Data Structures & Algorithms)
- One behavioural short-answer section
- No system design for intern candidates

If you pass the assessment, you will be invited to two virtual onsite interviews scheduled within 10 days of the result. Internship duration is 12 weeks, starting May 2026, at our Bengaluru or Hyderabad campus.

Please confirm your interest by logging into the portal and clicking "Accept Invitation". If you have questions, reply to this email or reach out to your assigned recruiter.

We look forward to your participation.

Best regards,
Google Recruiting Team`,
    avatarInitial: "G",
    avatarColor: av.blue,
    extracted: {
      company: "Google",
      deadline: "July 30, 2026",
      location: "Bengaluru / Hyderabad, India",
      role: "Software Engineering Intern",
      stipend: "₹80,000 / month + housing",
      eligibility: "Final-year B.Tech, CGPA 7.5+",
    },
    similar: [
      {
        id: 2,
        company: "Microsoft Careers",
        subject: "Software Engineer Hiring – Full-Time Opportunity",
        category: "Jobs",
        avatarInitial: "M",
        avatarColor: av.sky,
      },
      {
        id: 3,
        company: "Amazon Jobs",
        subject: "Graduate Program 2026 – Apply Now",
        category: "Jobs",
        avatarInitial: "A",
        avatarColor: av.orange,
      },
      {
        id: 12,
        company: "Google Cloud Study Jam",
        subject: "Google Cloud Study Jam – Earn a Free Voucher",
        category: "College",
        avatarInitial: "G",
        avatarColor: av.blue,
      },
    ],
  },
  {
    id: 2,
    company: "Microsoft Careers",
    senderName: "Microsoft India Hiring",
    senderEmail: "hiring@microsoft.com",
    subject: "Software Engineer Hiring – Full-Time Opportunity",
    category: "Jobs",
    priority: "high",
    receivedDate: "2026-07-15T07:10:00",
    deadline: "2026-08-05",
    summary:
      "Microsoft is hiring full-time Software Engineers for the India team. Submit your application and updated resume before August 5.",
    content: `Dear Candidate,

Microsoft India is currently accepting applications for the Software Engineer (Full-Time) role across our Hyderabad and Bengaluru engineering centres.

We are looking for graduates with strong fundamentals in computer science, problem-solving ability, and a passion for building products used by billions. The role involves working on cloud, productivity, and AI platforms.

Selection process:
1. Online coding + aptitude assessment (90 minutes)
2. Technical interview panel (3 rounds)
3. Hiring manager discussion

Compensation: Competitive CTC with joining bonus, stock options, and health benefits. Detailed breakup will be shared with shortlisted candidates.

To apply, visit the Microsoft Careers portal, search requisition ID SE-IND-2026, and submit your latest resume along with a short cover letter. Applications close on August 5, 2026.

We encourage early submissions as we review on a rolling basis.

Warm regards,
Microsoft India Recruiting`,
    avatarInitial: "M",
    avatarColor: av.sky,
    extracted: {
      company: "Microsoft",
      deadline: "August 5, 2026",
      location: "Hyderabad / Bengaluru, India",
      role: "Software Engineer (Full-Time)",
      stipend: "₹16 LPA + stock + joining bonus",
      eligibility: "B.Tech / M.Tech, 2025-26 batch",
    },
    similar: [
      {
        id: 1,
        company: "Google Careers",
        subject: "Summer Internship 2026 – Software Engineering Intern",
        category: "Internships",
        avatarInitial: "G",
        avatarColor: av.blue,
      },
      {
        id: 3,
        company: "Amazon Jobs",
        subject: "Graduate Program 2026 – Apply Now",
        category: "Jobs",
        avatarInitial: "A",
        avatarColor: av.orange,
      },
      {
        id: 4,
        company: "Infosys Recruitment",
        subject: "Infosys Power Programmer Role – Shortlisted",
        category: "Jobs",
        avatarInitial: "I",
        avatarColor: av.indigo,
      },
    ],
  },
  {
    id: 3,
    company: "Amazon Jobs",
    senderName: "Amazon Graduate Recruitment",
    senderEmail: "recruiting@amazon.com",
    subject: "Graduate Program 2026 – Apply Now",
    category: "Jobs",
    priority: "medium",
    receivedDate: "2026-07-14T16:45:00",
    deadline: "2026-08-12",
    summary:
      "Amazon's Graduate Program for 2026 is now open. The program offers rotational roles across multiple teams. Apply by August 12.",
    content: `Hello,

Amazon's Graduate Program for the 2026 cohort is now open for applications. This is a structured rotational program designed for fresh graduates across engineering, operations, and retail technology teams.

Program highlights:
- Three 8-month rotations across different teams
- Mentorship from senior engineers and product leaders
- Leadership training and certification budget
- Conversion to full-time SDE-I after successful completion

Eligibility: B.E./B.Tech/M.E./M.Tech graduating in 2026, all branches eligible. No active backlogs at the time of joining.

Application process:
- Submit resume + transcript on the Amazon jobs portal
- Online assessment (coding + logical reasoning)
- Two virtual interviews

Applications close August 12, 2026. We accept applications on a rolling basis and recommend applying early.

Regards,
Amazon Graduate Recruitment Team`,
    avatarInitial: "A",
    avatarColor: av.orange,
    extracted: {
      company: "Amazon",
      deadline: "August 12, 2026",
      location: "Bengaluru, India (hybrid)",
      role: "Graduate Engineer (Rotational)",
      stipend: "₹14 LPA + relocation",
      eligibility: "2026 graduating batch, no backlogs",
    },
    similar: [
      {
        id: 2,
        company: "Microsoft Careers",
        subject: "Software Engineer Hiring – Full-Time Opportunity",
        category: "Jobs",
        avatarInitial: "M",
        avatarColor: av.sky,
      },
      {
        id: 4,
        company: "Infosys Recruitment",
        subject: "Infosys Power Programmer Role – Shortlisted",
        category: "Jobs",
        avatarInitial: "I",
        avatarColor: av.indigo,
      },
      {
        id: 5,
        company: "TCS NQT",
        subject: "TCS National Qualifier Test – Registration Open",
        category: "Jobs",
        avatarInitial: "T",
        avatarColor: av.gray,
      },
    ],
  },
  {
    id: 4,
    company: "Infosys Recruitment",
    senderName: "Infosys Talent Acquisition",
    senderEmail: "talent@infosys.com",
    subject: "Infosys Power Programmer Role – Shortlisted",
    category: "Jobs",
    priority: "medium",
    receivedDate: "2026-07-14T11:30:00",
    summary:
      "You have been shortlisted for the Power Programmer role at Infosys. The HR interview will be scheduled in the coming week.",
    content: `Dear Candidate,

We are pleased to inform you that you have been shortlisted for the Power Programmer role at Infosys Limited. Your profile stood out during our campus screening process.

Role: Power Programmer (InfyTQ track)
Compensation: ₹6.5 LPA + performance bonus
Location: Pune / Mysuru (allocated after training)

Next steps:
1. HR interview will be scheduled within the next 7-10 days via email.
2. Please keep your documents ready: ID proof, latest resume, and academic transcripts.
3. The interview will cover technical fundamentals and behavioural questions.

Training: Selected candidates undergo a 12-week residential training program at our Global Education Centre, Mysuru.

If you wish to accept this opportunity, please confirm by replying to this email with "Accept" in the subject line.

Best wishes,
Infosys Talent Acquisition`,
    avatarInitial: "I",
    avatarColor: av.indigo,
    extracted: {
      company: "Infosys",
      deadline: "Within 7-10 days (HR interview)",
      location: "Pune / Mysuru, India",
      role: "Power Programmer",
      stipend: "₹6.5 LPA + bonus",
      eligibility: "B.E./B.Tech, 2026 batch",
    },
    similar: [
      {
        id: 2,
        company: "Microsoft Careers",
        subject: "Software Engineer Hiring – Full-Time Opportunity",
        category: "Jobs",
        avatarInitial: "M",
        avatarColor: av.sky,
      },
      {
        id: 5,
        company: "TCS NQT",
        subject: "TCS National Qualifier Test – Registration Open",
        category: "Jobs",
        avatarInitial: "T",
        avatarColor: av.gray,
      },
      {
        id: 3,
        company: "Amazon Jobs",
        subject: "Graduate Program 2026 – Apply Now",
        category: "Jobs",
        avatarInitial: "A",
        avatarColor: av.orange,
      },
    ],
  },
  {
    id: 5,
    company: "TCS NQT",
    senderName: "TCS NQT Team",
    senderEmail: "nqt@tcs.com",
    subject: "TCS National Qualifier Test – Registration Open",
    category: "Jobs",
    priority: "medium",
    receivedDate: "2026-07-13T14:20:00",
    deadline: "2026-07-28",
    summary:
      "TCS NQT registration is now open for the 2026 batch. The online test covers aptitude, coding and verbal ability. Register by July 28.",
    content: `Dear Aspirant,

Tata Consultancy Services is delighted to announce that registrations for the TCS National Qualifier Test (NQT) for the 2026 batch are now open.

The NQT is a common eligibility test used by TCS and 50+ partner companies for their hiring. A single scorecard is valid for multiple company applications.

Test pattern (180 minutes):
- Quantitative aptitude (40 min)
- Verbal ability (30 min)
- Coding (2 problems, 50 min)
- Advanced reasoning (60 min)

Test mode: Online, proctored, from home or at designated centres.

Registration deadline: July 28, 2026. Test slots begin August 5, 2026.

To register, visit the TCS iON portal, create a profile, and select your preferred test slot. There is no registration fee for TCS NQT.

We wish you the best for your preparation.

Regards,
TCS NQT Team`,
    avatarInitial: "T",
    avatarColor: av.gray,
    extracted: {
      company: "Tata Consultancy Services",
      deadline: "July 28, 2026",
      location: "Online (remote proctored)",
      role: "NQT — Multiple Roles",
      eligibility: "2026 batch, all streams, 60% throughout",
    },
    similar: [
      {
        id: 4,
        company: "Infosys Recruitment",
        subject: "Infosys Power Programmer Role – Shortlisted",
        category: "Jobs",
        avatarInitial: "I",
        avatarColor: av.indigo,
      },
      {
        id: 2,
        company: "Microsoft Careers",
        subject: "Software Engineer Hiring – Full-Time Opportunity",
        category: "Jobs",
        avatarInitial: "M",
        avatarColor: av.sky,
      },
      {
        id: 3,
        company: "Amazon Jobs",
        subject: "Graduate Program 2026 – Apply Now",
        category: "Jobs",
        avatarInitial: "A",
        avatarColor: av.orange,
      },
    ],
  },
  {
    id: 6,
    company: "AICTE Scholarship",
    senderName: "AICTE Scholarships Portal",
    senderEmail: "scholarships@aicte.in",
    subject: "AICTE National Scholarship – Apply Before Deadline",
    category: "Scholarships",
    priority: "high",
    receivedDate: "2026-07-13T08:15:00",
    deadline: "2026-02-10",
    summary:
      "The AICTE National Scholarship Programme for engineering students is open. Awards up to ₹50,000 per year. Apply before the deadline.",
    content: `Dear Student,

The All India Council for Technical Education (AICTE) invites applications for the National Scholarship Programme for the academic year 2026-27.

Schemes available:
- Pragati Scholarship (for girls): ₹50,000 per year + tuition fee
- Saksham Scholarship (for differently-abled): ₹50,000 per year
- PG Scholarship: ₹18,750 per month for M.E./M.Tech students

Eligibility:
- Current student of an AICTE-approved institution
- Family annual income below ₹8 lakhs
- Minimum 60% in the previous academic year

Application process:
1. Register on the National Scholarship Portal (NSP)
2. Fill the AICTE scheme form
3. Upload: income certificate, mark sheet, bonafide letter, Aadhaar
4. Submit before the deadline

The scholarship is credited directly to the student's bank account via DBT.

Apply early to avoid last-minute server issues.

Regards,
AICTE Scholarships Portal`,
    avatarInitial: "A",
    avatarColor: av.purple,
    extracted: {
      company: "AICTE",
      deadline: "February 10, 2026",
      location: "Pan-India (online application)",
      role: "Scholarship Recipient",
      stipend: "Up to ₹50,000 / year",
      eligibility: "AICTE institution student, income < ₹8L",
    },
    similar: [
      {
        id: 7,
        company: "HackIndia",
        subject: "HackIndia 2026 – National AI Hackathon Registration",
        category: "Hackathons",
        avatarInitial: "H",
        avatarColor: av.orange,
      },
      {
        id: 8,
        company: "Smart India Hackathon",
        subject: "Smart India Hackathon 2026 – Problem Statements Released",
        category: "Hackathons",
        avatarInitial: "S",
        avatarColor: av.teal,
      },
      {
        id: 11,
        company: "GitHub Student Developer Pack",
        subject: "Your GitHub Student Developer Pack is Ready",
        category: "College",
        avatarInitial: "G",
        avatarColor: av.indigo,
      },
    ],
  },
  {
    id: 7,
    company: "HackIndia",
    senderName: "HackIndia Organising Committee",
    senderEmail: "team@hackindia.in",
    subject: "HackIndia 2026 – National AI Hackathon Registration",
    category: "Hackathons",
    priority: "high",
    receivedDate: "2026-07-12T19:00:00",
    deadline: "2026-07-31",
    summary:
      "HackIndia 2026 is a 48-hour national AI hackathon with prizes worth ₹5 lakhs. Form a team of 4 and register before July 31.",
    content: `Hey Hackers!

HackIndia 2026 is here — India's biggest student AI hackathon. Build, break, and ship AI-powered products over an intense 48-hour sprint.

What's at stake:
- Prize pool: ₹5,00,000 (cash + gadgets)
- Top 10 teams get incubation support and AWS credits
- Every participant gets a certificate and swag kit

Tracks:
1. Generative AI & LLM apps
2. Computer Vision for social impact
3. AI for climate & agriculture
4. Open innovation

Rules:
- Teams of 2-4 members
- All members must be current students
- ₹0 registration fee

Schedule:
- Registration closes: July 31, 2026
- Hackathon: August 20-22, 2026 (virtual + regional finals in Bengaluru)
- Results: August 22, evening

Register on our portal, form a team, and submit your project idea. Mentors from Google, Microsoft, and AWS will be available throughout the event.

See you at the finish line!

HackIndia Team`,
    avatarInitial: "H",
    avatarColor: av.orange,
    extracted: {
      company: "HackIndia",
      deadline: "July 31, 2026",
      location: "Virtual + Bengaluru finals",
      role: "Hackathon Participant (team)",
      stipend: "₹5L prize pool + credits",
      eligibility: "Current students, teams of 2-4",
    },
    similar: [
      {
        id: 8,
        company: "Smart India Hackathon",
        subject: "Smart India Hackathon 2026 – Problem Statements Released",
        category: "Hackathons",
        avatarInitial: "S",
        avatarColor: av.teal,
      },
      {
        id: 6,
        company: "AICTE Scholarship",
        subject: "AICTE National Scholarship – Apply Before Deadline",
        category: "Scholarships",
        avatarInitial: "A",
        avatarColor: av.purple,
      },
      {
        id: 10,
        company: "AWS Workshop",
        subject: "Free AWS Cloud Workshop for Students – July 22",
        category: "College",
        avatarInitial: "A",
        avatarColor: av.orange,
      },
    ],
  },
  {
    id: 8,
    company: "Smart India Hackathon",
    senderName: "SIH 2026 Team",
    senderEmail: "sih@aicte.in",
    subject: "Smart India Hackathon 2026 – Problem Statements Released",
    category: "Hackathons",
    priority: "medium",
    receivedDate: "2026-07-12T10:50:00",
    deadline: "2026-08-15",
    summary:
      "SIH 2026 problem statements are now live across 9 themes including AI, FinTech and Agriculture. Register your team by August 15.",
    content: `Dear Innovator,

The problem statements for Smart India Hackathon 2026 have been released. SIH is a nationwide initiative by the Government of India to provide students with a platform to solve pressing problems of government departments and industries.

This year features 9 themes:
1. Agriculture, FoodTech & Rural Development
2. Blockchain & Cybersecurity
3. Clean & Green Tech
4. Fitness & Sports
5. Heritage & Culture
6. MedTech / BioTech / HealthTech
7. Miscellaneous
8. Robotics & Drones
9. Smart Automation

Format:
- Grand finale: 36-hour continuous hackathon
- Each team: 6 members + 1 mentor
- Two levels: Software edition and Hardware edition
- Winning teams get ₹1,00,000 per problem statement + incubation

Registration closes August 15, 2026. Register your team on the SIH portal and select your preferred problem statements.

Best of luck!

SIH 2026 Team`,
    avatarInitial: "S",
    avatarColor: av.teal,
    extracted: {
      company: "Smart India Hackathon (Govt. of India)",
      deadline: "August 15, 2026",
      location: "Pan-India (nodal centre finals)",
      role: "Hackathon Participant (team of 6)",
      stipend: "₹1L per winning problem",
      eligibility: "Any UG/PG student, team of 6 + mentor",
    },
    similar: [
      {
        id: 7,
        company: "HackIndia",
        subject: "HackIndia 2026 – National AI Hackathon Registration",
        category: "Hackathons",
        avatarInitial: "H",
        avatarColor: av.orange,
      },
      {
        id: 6,
        company: "AICTE Scholarship",
        subject: "AICTE National Scholarship – Apply Before Deadline",
        category: "Scholarships",
        avatarInitial: "A",
        avatarColor: av.purple,
      },
      {
        id: 10,
        company: "AWS Workshop",
        subject: "Free AWS Cloud Workshop for Students – July 22",
        category: "College",
        avatarInitial: "A",
        avatarColor: av.orange,
      },
    ],
  },
  {
    id: 9,
    company: "College Placement Cell",
    senderName: "Training & Placement Office",
    senderEmail: "placements@college.edu",
    subject: "On-campus Drive: Microsoft – Register Now",
    category: "Placements",
    priority: "high",
    receivedDate: "2026-07-11T15:30:00",
    deadline: "2026-07-20",
    summary:
      "Microsoft is visiting campus on July 25 for full-time hiring. Registrations close on July 20. Eligibility: 7.5+ CGPA, no active backlogs.",
    content: `Dear Final-Year Students,

We are excited to announce that Microsoft will be conducting an on-campus placement drive on July 25, 2026 for the Software Engineer (Full-Time) role.

Eligibility criteria:
- B.E./B.Tech final-year students, all branches
- CGPA ≥ 7.5 (current)
- No active backlogs
- Max 1 year education gap (with valid reason)

Selection process:
1. Pre-placement talk (9:00 AM, Auditorium)
2. Online coding + aptitude test (90 min)
3. 2-3 technical interviews
4. HR interview

Package: ₹16 LPA CTC + joining bonus + stock options

Registration:
- Register on the TPO portal before July 20, 2026, 11:59 PM
- Upload: latest resume, 7th semester mark sheet, ID proof
- Only registered students will be allowed to attend

Mandatory documents on the drive day: resume (5 copies), all mark sheets, ID proof, and 2 passport photos.

All the best!

Training & Placement Office`,
    avatarInitial: "C",
    avatarColor: av.gray,
    extracted: {
      company: "Microsoft (via College Placement)",
      deadline: "July 20, 2026",
      location: "On-campus (Auditorium)",
      role: "Software Engineer (Full-Time)",
      stipend: "₹16 LPA + stock + bonus",
      eligibility: "Final-year, 7.5+ CGPA, no backlogs",
    },
    similar: [
      {
        id: 2,
        company: "Microsoft Careers",
        subject: "Software Engineer Hiring – Full-Time Opportunity",
        category: "Jobs",
        avatarInitial: "M",
        avatarColor: av.sky,
      },
      {
        id: 4,
        company: "Infosys Recruitment",
        subject: "Infosys Power Programmer Role – Shortlisted",
        category: "Jobs",
        avatarInitial: "I",
        avatarColor: av.indigo,
      },
      {
        id: 5,
        company: "TCS NQT",
        subject: "TCS National Qualifier Test – Registration Open",
        category: "Jobs",
        avatarInitial: "T",
        avatarColor: av.gray,
      },
    ],
  },
  {
    id: 10,
    company: "AWS Workshop",
    senderName: "AWS Events India",
    senderEmail: "events@aws.amazon.com",
    subject: "Free AWS Cloud Workshop for Students – July 22",
    category: "College",
    priority: "low",
    receivedDate: "2026-07-11T12:00:00",
    deadline: "2026-07-22",
    summary:
      "AWS is conducting a free hands-on cloud workshop for students. Participants receive a certificate of completion and free credits.",
    content: `Hi Student,

Amazon Web Services (AWS) is conducting a free, hands-on cloud workshop exclusively for students on July 22, 2026.

Workshop details:
- Title: Cloud Foundations for Students
- Format: Virtual (Zoom), 3 hours
- Topics: Compute, Storage, Networking, Security basics
- Hands-on: Launch an EC2 instance, configure S3, set up IAM

What you get:
- Certificate of completion (digital, verifiable)
- $25 AWS free credits
- Access to the AWS Educate student portal
- Q&A with AWS solutions architects

Prerequisites:
- Basic programming knowledge
- A laptop with internet access
- A free AWS account (we'll help you set it up)

Registration is free but seats are limited to 500. Register on the AWS Events portal to reserve your spot.

See you in the cloud!

AWS Events India`,
    avatarInitial: "A",
    avatarColor: av.orange,
    extracted: {
      company: "Amazon Web Services",
      deadline: "July 22, 2026",
      location: "Virtual (Zoom)",
      role: "Workshop Participant",
      stipend: "$25 AWS credits + certificate",
      eligibility: "Any student with basic programming",
    },
    similar: [
      {
        id: 12,
        company: "Google Cloud Study Jam",
        subject: "Google Cloud Study Jam – Earn a Free Voucher",
        category: "College",
        avatarInitial: "G",
        avatarColor: av.blue,
      },
      {
        id: 11,
        company: "GitHub Student Developer Pack",
        subject: "Your GitHub Student Developer Pack is Ready",
        category: "College",
        avatarInitial: "G",
        avatarColor: av.indigo,
      },
      {
        id: 7,
        company: "HackIndia",
        subject: "HackIndia 2026 – National AI Hackathon Registration",
        category: "Hackathons",
        avatarInitial: "H",
        avatarColor: av.orange,
      },
    ],
  },
  {
    id: 11,
    company: "GitHub Student Developer Pack",
    senderName: "GitHub Education",
    senderEmail: "education@github.com",
    subject: "Your GitHub Student Developer Pack is Ready",
    category: "College",
    priority: "low",
    receivedDate: "2026-07-10T09:00:00",
    summary:
      "Your GitHub Student Developer Pack has been approved. Enjoy free access to premium developer tools, cloud credits and learning resources.",
    content: `Hi there,

Great news — your GitHub Student Developer Pack has been approved! You now have free access to a suite of premium developer tools used by professional engineers worldwide.

What's included:
- GitHub Pro: unlimited private repositories
- JetBrains: free All Products Pack (1 year)
- Namecheap: free .me domain + SSL for 1 year
- DigitalOcean: $200 cloud credits
- Heroku: free Hobby Dyno for 2 years
- Canva Pro: 1 year free
- Plus 80+ more partner offers

How to access:
1. Visit education.github.com/pack
2. Sign in with your verified student account
3. Click "Get Student Benefits" on any partner offer

Your student status is valid for 2 years and can be renewed as long as you remain enrolled.

Happy building!

GitHub Education Team`,
    avatarInitial: "G",
    avatarColor: av.indigo,
    extracted: {
      company: "GitHub",
      deadline: "Valid for 2 years (renewable)",
      location: "Online (global)",
      role: "Student Developer Pack",
      stipend: "$200+ in credits + free tools",
      eligibility: "Verified student (any year)",
    },
    similar: [
      {
        id: 10,
        company: "AWS Workshop",
        subject: "Free AWS Cloud Workshop for Students – July 22",
        category: "College",
        avatarInitial: "A",
        avatarColor: av.orange,
      },
      {
        id: 12,
        company: "Google Cloud Study Jam",
        subject: "Google Cloud Study Jam – Earn a Free Voucher",
        category: "College",
        avatarInitial: "G",
        avatarColor: av.blue,
      },
      {
        id: 6,
        company: "AICTE Scholarship",
        subject: "AICTE National Scholarship – Apply Before Deadline",
        category: "Scholarships",
        avatarInitial: "A",
        avatarColor: av.purple,
      },
    ],
  },
  {
    id: 12,
    company: "Google Cloud Study Jam",
    senderName: "Google Cloud for Education",
    senderEmail: "cloud-study-jam@google.com",
    subject: "Google Cloud Study Jam – Earn a Free Voucher",
    category: "College",
    priority: "medium",
    receivedDate: "2026-07-10T07:45:00",
    deadline: "2026-08-10",
    summary:
      "Join the Google Cloud Study Jam to earn a free voucher for the Cloud Digital Leader certification. Complete 3 hands-on labs to qualify.",
    content: `Hello Student,

Welcome to the Google Cloud Study Jam — a self-paced, hands-on learning program designed to help students get cloud-ready with Google Cloud Platform (GCP).

Program structure (3 labs):
1. Introduction to Google Cloud (30 min)
2. Compute Engine: launching a VM (45 min)
3. Cloud Storage: hosting a static website (45 min)

What you earn:
- Free voucher for the Cloud Digital Leader certification (worth $99)
- Digital badge from Google Cloud
- Access to the Google Cloud Skills Boost platform for 6 months

How it works:
1. Register on the Google Cloud Study Jam portal
2. Complete all 3 labs before August 10, 2026
3. Your voucher and badge will be emailed within 7 days of completion

No prior cloud experience required. Labs run in your browser — no installation needed.

Register now and start your cloud journey!

Google Cloud for Education`,
    avatarInitial: "G",
    avatarColor: av.blue,
    extracted: {
      company: "Google Cloud",
      deadline: "August 10, 2026",
      location: "Online (self-paced)",
      role: "Study Jam Participant",
      stipend: "$99 certification voucher",
      eligibility: "Any student, no prior cloud exp.",
    },
    similar: [
      {
        id: 10,
        company: "AWS Workshop",
        subject: "Free AWS Cloud Workshop for Students – July 22",
        category: "College",
        avatarInitial: "A",
        avatarColor: av.orange,
      },
      {
        id: 11,
        company: "GitHub Student Developer Pack",
        subject: "Your GitHub Student Developer Pack is Ready",
        category: "College",
        avatarInitial: "G",
        avatarColor: av.indigo,
      },
      {
        id: 1,
        company: "Google Careers",
        subject: "Summer Internship 2026 – Software Engineering Intern",
        category: "Internships",
        avatarInitial: "G",
        avatarColor: av.blue,
      },
    ],
  },
];

/** Look up an email detail by id. Returns undefined if not found. */
export function getEmailById(id: number): EmailDetail | undefined {
  return emailDetails.find((e) => e.id === id);
}
