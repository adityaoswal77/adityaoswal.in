export type ChapterKind = "study" | "work" | "win" | "teach" | "side" | "now";

export type ChapterImage = {
  src: string;
  alt: string;
  w: number;
  h: number;
};

export type Chapter = {
  id: string;
  year: string;
  period: string;
  kind: ChapterKind;
  org: string;
  role: string;
  summary: string;
  points: string[];
  images: ChapterImage[];
  href?: string;
  linkLabel?: string;
};

export const KIND_LABEL: Record<ChapterKind, string> = {
  study: "Study",
  work: "Work",
  win: "Win",
  teach: "Teaching",
  side: "Side projects",
  now: "Now",
};

export const CHAPTERS: Chapter[] = [
  {
    id: "btech",
    year: "2018",
    period: "2018 – 2022",
    kind: "study",
    org: "MIT Pune – Avantika University",
    role: "B.Tech, Computer Science & Engineering",
    summary: "Four years of computer science, with internships and a hackathon on the side.",
    points: [
      "Studied computer science and engineering",
      "Picked up design and web work through internships along the way",
    ],
    images: [],
  },
  {
    id: "gyrix",
    year: "2019",
    period: "Dec 2019 – Jan 2020",
    kind: "work",
    org: "Gyrix Technolabs",
    role: "Research & Web Dev Intern",
    summary: "First internship, and my first website out in the world.",
    points: [
      "Shipped a landing page for a co-working space in Webflow",
      "Proposed a roadmap for using Webflow across the company",
    ],
    images: [],
  },
  {
    id: "hackathon",
    year: "2020",
    period: "Dec 2020",
    kind: "win",
    org: "CodeOffDuty Hackathon",
    role: "2nd runner up",
    summary: "Placed at CodeOffDuty, a hackathon run by Google DSC WoW.",
    points: [],
    images: [],
  },
  {
    id: "embed",
    year: "2021",
    period: "Jun – Jul 2021",
    kind: "work",
    org: "Embed Design Studio",
    role: "Frontend Developer Intern",
    summary: "Built and looked after the studio’s website in code.",
    points: [
      "Next.js, React, TypeScript and Tailwind CSS, deployed on Vercel",
      "The same stack this site runs on today",
    ],
    images: [],
  },
  {
    id: "wolffkraft",
    year: "2022",
    period: "Aug – Dec 2022",
    kind: "work",
    org: "Wolffkraft Design Studio",
    role: "UX Designer",
    summary: "Graduated, then joined a design studio to work on client projects.",
    points: [
      "Designed and built veritaslogistics.com in Webflow, animations included",
      "Helped with UX research across client projects",
    ],
    images: [],
  },
  {
    id: "freelance",
    year: "2023",
    period: "Jul – Dec 2023",
    kind: "work",
    org: "Independent",
    role: "Freelance Design Engineer",
    summary: "Went freelance and redesigned sites for four companies, design to build.",
    points: [
      "Shiftlinkapp, Aibiliti.co, Dualite.dev and DNG Technologies",
      "Redesign and Webflow build, end to end",
    ],
    images: [],
  },
  {
    id: "alivecor-associate",
    year: "2023",
    period: "Nov 2023 – Mar 2025",
    kind: "work",
    org: "AliveCor",
    role: "Associate Product Designer",
    summary: "Joined AliveCor and moved into heart health.",
    points: [
      "Designed member experiences for KardiaComplete: onboarding, adherence tracking and care coordination",
      "Worked with product and engineering on KardiaRx’s mobile experience",
      "Ran user research and usability tests, with a focus on accessibility and compliance",
    ],
    images: [
      { src: "/assets/projects/guest-ekg/after.png", alt: "Guest User EKG recording screen", w: 863, h: 1771 },
    ],
    href: "/work/guest-user",
    linkLabel: "Guest User EKG case study",
  },
  {
    id: "faculty",
    year: "2024",
    period: "Jul 2024",
    kind: "teach",
    org: "MIT Pune – Avantika University",
    role: "UX Faculty",
    summary: "Went back to my old university to teach.",
    points: [
      "Designed and taught Introduction to UX for second-year B.Tech students",
      "The course ended with students presenting their app ideas and prototypes",
    ],
    images: [],
  },
  {
    id: "year-in-review",
    year: "2024",
    period: "2024 & 2025",
    kind: "work",
    org: "AliveCor",
    role: "Kardia Year in Review",
    summary: "The app’s first personalized yearly recap. It ran two years in a row.",
    points: ["21.9% click-through rate, with no paid spend"],
    images: [
      { src: "/assets/year-in-review/01-hero.png", alt: "Year in Review opening screen", w: 780, h: 1690 },
      { src: "/assets/year-in-review/05-year-in-kardia.png", alt: "A Year in Kardia screen", w: 780, h: 1690 },
    ],
    href: "/work/year-in-review",
    linkLabel: "Year in Review case study",
  },
  {
    id: "alivecor-pd",
    year: "2025",
    period: "Mar 2025 – Oct 2026",
    kind: "work",
    org: "AliveCor",
    role: "Product Designer",
    summary: "Owned design for KardiaStation Mobile and built the Kardia Mobile Design System.",
    points: [
      "End-to-end design for KardiaStation Mobile, a 12-lead EKG app used by providers in the US, Canada, Europe and India",
      "Mobile design for KardiaRx, a clinical research platform",
      "Built the Kardia Mobile Design System for iOS and Android, used by four product teams",
      "Redesigned EKG report templates, saving $200K+ a year in printing and mailing",
      "Designed and built AI tools used by Product, Design, Marketing, QA, Clinical and Business teams",
    ],
    images: [
      { src: "/assets/kardia-ds/Mockup-DS-crop.png", alt: "Kardia app built with the design system", w: 1668, h: 3372 },
    ],
    href: "/work/kardia-design-system",
    linkLabel: "Design System case study",
  },
  {
    id: "side",
    year: "2026",
    period: "Ongoing",
    kind: "side",
    org: "Side projects",
    role: "Interesting Places, Freshfolios, Puzzle Gallery",
    summary: "Building my own things on the side.",
    points: [
      "Interesting Places: 428 places to eat and visit across India and Singapore",
      "Freshfolios: a design studio for listed Indian companies, live since October 2026",
      "Puzzle Gallery: a searchable list of daily puzzle games",
    ],
    images: [
      { src: "/assets/interestingplaces-preview.webp", alt: "Interesting Places website", w: 1600, h: 936 },
      { src: "/assets/Freshfolios.png", alt: "Freshfolios website", w: 2048, h: 1243 },
    ],
    href: "/projects",
    linkLabel: "See the projects",
  },
  {
    id: "now",
    year: "Now",
    period: "Oct 2026 →",
    kind: "now",
    org: "Open to work",
    role: "Product Designer · Design Engineer",
    summary: "Wrapped up at AliveCor in October 2026. Looking for the next role, full-time or freelance.",
    points: [
      "Since then: two concept case studies, an AI tax workspace and a rental academy website",
      "Based in Bangalore",
    ],
    images: [{ src: "/assets/aditya.jpg", alt: "Aditya Oswal", w: 3024, h: 4032 }],
    href: "/work",
    linkLabel: "See the work",
  },
];

export const CONTACT_EMAIL = "oswaluxd@gmail.com";

export function optimizedSrc(src: string, width = 1080) {
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}
