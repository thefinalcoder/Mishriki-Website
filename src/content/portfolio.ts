export type CaseStudy = {
  number: string;
  title: string;
  organization: string;
  period: string;
  summary: string;
  contribution: string;
  outcomes: string[];
  disciplines: string[];
};

export type Experience = {
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
};

export type LeadershipItem = {
  title: string;
  organization: string;
  period: string;
  description: string;
};

export type ExternalLink = {
  label: string;
  href: string;
};

export const externalLinks: ExternalLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/elimishriki" },
  { label: "GitHub", href: "https://github.com/thefinalcoder" },
  { label: "Email", href: "mailto:eli.mishriki@gmail.com" },
];

export const metrics = [
  { value: "80,000+", label: "advisors supported" },
  { value: "200+", label: "VMs designed" },
  { value: "1,000+", label: "network & security configurations" },
  { value: "2–3×", label: "faster infrastructure delivery" },
];

export const caseStudies: CaseStudy[] = [
  {
    number: "01",
    title: "Enterprise application migrations",
    organization: "LPL Financial",
    period: "2026 — Present",
    summary:
      "Infrastructure design and coordination for application migrations spanning on-premises and cloud-integrated data center environments.",
    contribution:
      "I translate application requirements into buildable infrastructure, coordinate dependencies across application, networking, and security teams, and keep complex migrations moving toward delivery.",
    outcomes: [
      "Supporting platforms used by 80,000+ financial advisors",
      "Infrastructure design across 8+ enterprise migrations",
      "200+ virtual machines and 1,000+ related configurations",
    ],
    disciplines: [
      "Infrastructure design",
      "Migration planning",
      "Cross-team coordination",
    ],
  },
  {
    number: "02",
    title: "AI-assisted HLD automation",
    organization: "LPL Financial",
    period: "2026",
    summary:
      "A practical AI platform that makes high-level infrastructure design faster, more consistent, and easier to review.",
    contribution:
      "I built an automation workflow using Anthropic Claude and Microsoft Copilot to reduce repetitive design work and catch inconsistencies before they reach implementation.",
    outcomes: [
      "Reduced infrastructure design errors by 90%",
      "Improved delivery speed by 2–3×",
      "Turned AI into a repeatable engineering workflow",
    ],
    disciplines: ["Applied AI", "Design automation", "Quality improvement"],
  },
  {
    number: "03",
    title: "Critical-energy BMS software",
    organization: "VLI-EV",
    period: "2024 — Present",
    summary:
      "Battery-management software for safety-critical energy systems supporting electric trains, microgrids, and large-scale storage.",
    contribution:
      "I help translate customer safety and functional requirements into deployed firmware and control-system behavior while supporting the engineers contributing to the work.",
    outcomes: [
      "Contributed to multi-million-dollar infrastructure projects",
      "Supported production systems across three energy use cases",
      "Mentored three engineering interns across BMS and AWS initiatives",
    ],
    disciplines: ["Systems engineering", "BMS software", "Customer delivery"],
  },
];

export const experiences: Experience[] = [
  {
    role: "System Engineer",
    organization: "LPL Financial",
    location: "San Diego, CA",
    period: "Jan 2026 — Present",
    summary:
      "Designing infrastructure and coordinating delivery for enterprise application migrations across data center and cloud-integrated environments.",
  },
  {
    role: "System Engineer",
    organization: "VLI-EV",
    location: "San Diego, CA",
    period: "Jan 2024 — Present",
    summary:
      "Developing battery-management software, working directly with customers, and mentoring interns supporting critical-energy projects.",
  },
  {
    role: "Network Engineer Intern",
    organization: "LPL Financial",
    location: "San Diego, CA",
    period: "Jun 2025 — Aug 2025",
    summary:
      "Built Splunk dashboards and automated the migration of 1,000+ Layer 7 firewall rules across multiple security platforms.",
  },
  {
    role: "Instructional Student Assistant",
    organization: "San Diego State University",
    location: "San Diego, CA",
    period: "Sep 2024 — Dec 2025",
    summary:
      "Mentored 50+ students in software systems and wireless security while helping refine hands-on laboratory content.",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Infrastructure",
    description: "Designing the systems applications depend on.",
    skills: [
      "Enterprise migrations",
      "Data center infrastructure",
      "VMware vSphere / ESXi",
      "Proxmox",
      "High-level design",
      "Docker",
    ],
  },
  {
    title: "Automation & AI",
    description: "Removing repetition and making engineering work easier to trust.",
    skills: [
      "Python",
      "Infrastructure automation",
      "Anthropic Claude",
      "Microsoft Copilot",
      "AWS",
      "Microsoft Azure",
    ],
  },
  {
    title: "Networks",
    description: "Understanding how systems communicate and fail.",
    skills: [
      "F5 BIG-IP",
      "IBM DataPower",
      "BGP / OSPF",
      "VLANs / VPNs / DNS",
      "Cisco FTD",
      "Fortinet FortiGate",
    ],
  },
  {
    title: "Security foundation",
    description: "A practical background that informs resilient design.",
    skills: [
      "Palo Alto Networks",
      "Splunk",
      "Wireshark",
      "Firewall migrations",
      "Incident response",
      "Wireless security",
    ],
  },
];

export const leadership: LeadershipItem[] = [
  {
    title: "President",
    organization: "Cyber Defense Team at SDSU",
    period: "2023 — 2025",
    description:
      "Led the campus’s largest cybersecurity organization, serving 100+ active members and delivering more than six hours of technical workshops each week.",
  },
  {
    title: "Team Captain",
    organization: "Collegiate Cyber Defense Competition",
    period: "2023 — 2025",
    description:
      "Guided an enterprise-defense team through live red-team simulations and three consecutive competition qualifications.",
  },
  {
    title: "Mentor & educator",
    organization: "VLI-EV and San Diego State University",
    period: "2024 — Present",
    description:
      "Supported three engineering interns and more than 50 students through hands-on technical work and clear feedback.",
  },
  {
    title: "Community service",
    organization: "San Diego Coptic community and BSides San Diego",
    period: "2024 — Present",
    description:
      "Serving through church music, community leadership, technical outreach, and local security-conference volunteering.",
  },
];

export const labs = [
  {
    title: "Wireless traffic analysis",
    type: "Python lab",
    description:
      "A set of focused packet-capture exercises using Python and dpkt to examine wireless traffic and network behavior.",
    href: "https://github.com/thefinalcoder/Wireless-Trafic-Analysis-Security",
    action: "View on GitHub",
  },
  {
    title: "QuickSort analysis",
    type: "Technical writing",
    description:
      "A concise analysis of QuickSort covering its divide-and-conquer structure, correctness, complexity, and tradeoffs.",
    href: "/quicksort-analysis.pdf",
    action: "Read the paper",
  },
];
