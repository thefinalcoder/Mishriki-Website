export type ExternalLink = {
  label: string;
  href: string;
  external?: boolean;
  download?: boolean;
};

export type ProjectSource =
  | ExternalLink
  | {
      label: "PRIVATE";
      href: null;
    };

export type ProjectRecord = {
  id: string;
  name: string;
  status: "ONLINE" | "COMPLETE";
  technologies: string;
  updated: string;
  description: string;
  primaryLink: ExternalLink;
  source: ProjectSource;
};

export type ExperienceRecord = {
  period: string;
  role: string;
  organization: string;
  summary: string;
};

export type SkillRow = {
  category: string;
  items: string;
};

export type UpdateRecord = {
  date: string;
  message: string;
  isNew?: boolean;
};

export const navigation = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT ME", href: "#about" },
  { label: "WORK EXPERIENCE", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },
  { label: "SKILLS", href: "#skills" },
  { label: "RESUME", href: "#resume" },
  { label: "CONTACT", href: "#contact" },
  { label: "PERSONAL LINKS", href: "#links" },
  { label: "CURRENT STATUS", href: "#status" },
  { label: "RECENT UPDATES", href: "#updates" },
] as const;

export const experiences: ExperienceRecord[] = [
  {
    period: "JAN 2026 - CURRENT",
    role: "System Engineer",
    organization: "LPL Financial",
    summary:
      "Design infrastructure and coordinate enterprise application migrations.",
  },
  {
    period: "JAN 2024 - CURRENT",
    role: "System Engineer",
    organization: "VLI-EV",
    summary:
      "Build BMS software for electric trains, microgrids, and energy storage.",
  },
  {
    period: "JUN 2025 - AUG 2025",
    role: "Network Engineer Intern",
    organization: "LPL Financial",
    summary:
      "Built Splunk dashboards and automated 1,000+ firewall-rule migrations.",
  },
  {
    period: "SEP 2024 - DEC 2025",
    role: "Instructional Student Assistant",
    organization: "San Diego State University",
    summary:
      "Mentored 50+ students in software systems and wireless security.",
  },
];

export const projects: ProjectRecord[] = [
  {
    id: "PRJ-001",
    name: "PERCEPTION",
    status: "ONLINE",
    technologies: "Next.js / TypeScript / Supabase / D3 + TopoJSON",
    updated: "2026-06-08",
    description:
      "Civic web app for searching politicians and comparing candidate profiles through a map-first interface.",
    primaryLink: {
      label: "OPEN LIVE APP",
      href: "https://thefinalcoder.github.io/perception/",
      external: true,
    },
    source: {
      label: "PRIVATE",
      href: null,
    },
  },
  {
    id: "PRJ-002",
    name: "QUICKSORT ANALYSIS",
    status: "COMPLETE",
    technologies: "Algorithms / Technical Writing / PDF",
    updated: "2025-03-02",
    description:
      "A concise analysis of QuickSort, correctness, complexity, and tradeoffs.",
    primaryLink: {
      label: "READ PDF",
      href: "/quicksort-analysis.pdf",
    },
    source: {
      label: "DOCUMENT",
      href: "/quicksort-analysis.pdf",
    },
  },
  {
    id: "PRJ-003",
    name: "MISHRIKI.ORG",
    status: "ONLINE",
    technologies: "Next.js 16 / React 19 / TypeScript / CSS / Vinext",
    updated: "2026-07-27",
    description:
      "This fast, accessible systems-engineering homepage with an early-web interface.",
    primaryLink: {
      label: "YOU ARE HERE",
      href: "#home",
    },
    source: {
      label: "VIEW SOURCE",
      href: "https://github.com/thefinalcoder/Mishriki-Website",
      external: true,
    },
  },
];

export const skills: SkillRow[] = [
  {
    category: "SYSTEMS & INFRASTRUCTURE",
    items:
      "Enterprise migrations, data centers, VM design, HLD, VMware vSphere/ESXi, Proxmox",
  },
  {
    category: "NETWORKING & SECURITY",
    items:
      "F5 BIG-IP, IBM DataPower, Palo Alto, Cisco FTD, Fortinet, BGP, OSPF, VLANs, VPNs, DNS, Splunk",
  },
  {
    category: "CLOUD / AUTOMATION / DEV",
    items:
      "AWS, Azure, Docker, Python, C++, Bash, Java, infrastructure automation, applied AI",
  },
];

export const updates: UpdateRecord[] = [
  {
    date: "2026-07-27",
    message: "This homepage went retro.",
    isNew: true,
  },
  {
    date: "2026-06-08",
    message: "Refined Perception profile metrics and search.",
  },
  {
    date: "2025-03-02",
    message: "Published the QuickSort analysis.",
  },
];

export const personalLinks: ExternalLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/elimishriki",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/thefinalcoder",
    external: true,
  },
  {
    label: "Perception",
    href: "https://thefinalcoder.github.io/perception/",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:eli.mishriki@gmail.com",
  },
];
