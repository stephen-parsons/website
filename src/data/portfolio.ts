export interface SectionNavItem {
  id: "about" | "experience" | "projects" | "personal";
  index: string;
  label: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  livePath: string;
  liveUrl: string;
  repoUrl: string;
  stack: string[];
  highlights: string[];
}

export const SECTIONS: SectionNavItem[] = [
  { id: "about", index: "01", label: "About" },
  { id: "experience", index: "02", label: "Experience" },
  { id: "projects", index: "03", label: "Projects" },
  { id: "personal", index: "04", label: "Personal" },
];

export const PROFILE = {
  initials: "SP",
  name: "Stephen Parsons",
  greeting: "Hi, I’m Stephen",
  subtitle: "I’m a full stack software engineer based in SF, CA.",
  photo: {
    src: "/stephen.jpg",
    alt: "Stephen Parsons at the Presidio in San Francisco, 2024",
  },
  bio: "Full stack engineer with 7+ years building scalable, customer-facing web apps in high-volume and healthcare contexts. Deep experience with TypeScript, Node.js, React/Next.js, and AWS. Skilled at secure third-party integrations, clinician-facing workflows, and using AI tooling and LLM APIs to ship reliable product faster.",
  skills: [
    "TypeScript & JavaScript",
    "React & Next.js",
    "Node.js",
    "AWS (S3, pre-signed URLs)",
    "HTML/CSS & Accessibility",
    "Unit & E2E testing, Git",
    "LLM APIs & AI-assisted dev",
  ],
  resumeUrl: "/resume.pdf",
  contact: {
    phoneDisplay: "(786) 239-4770",
    phoneHref: "tel:+17862394770",
    email: "stevopar@gmail.com",
    emailHref: "mailto:stevopar@gmail.com",
    linkedin: "https://www.linkedin.com/in/stephen-john-parsons",
    github: "https://github.com/stephen-parsons",
  },
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "rvohealth",
    role: "Senior Software Engineer",
    company: "RVOHealth",
    period: "2025–Present",
    highlights: [
      "Integrated Azure AD B2C OAuth into a greenfield Next.js app, enabling SSO across domains and increasing retention by 7%.",
      "Designed Zoom session recording persistence in S3 and secure health-coach access via time-limited AWS pre-signed URLs, balancing easy playback with least-privilege media access.",
      "Built and maintained GitHub Actions + Netlify CI/CD and git practices that kept the team on production release dates.",
      "Mentored junior engineers on clean code, DRY design, small functions, and avoiding side effects.",
    ],
  },
  {
    id: "asurion",
    role: "Software Engineer",
    company: "Asurion",
    period: "2018–2024",
    highlights: [
      "Developed enterprise customer-facing applications with 99.9% uptime, scaling to 10,000+ claims filed per day.",
      "Improved authentication with third-party integrations, increasing throughput by 10% via A/B testing and metrics monitoring.",
      "Added a Node.js caching layer that reduced API latency from up to ~4s to ~200ms.",
      "Collaborated with product and operations to deliver reliable, high-impact user journeys under real production load.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "setlist",
    index: "01",
    name: "setlist",
    tagline: "Local-first show setlist & song bank manager for musicians",
    description:
      "A local-first web app for musicians to import a song catalog from Apple Music, curate Live/Cover/WIP/Jam extras by hand, and build ordered setlists for upcoming gigs—with zero account friction and full JSON export.",
    livePath: "/setlist",
    liveUrl: "https://stephenparsons.dev/setlist",
    repoUrl: "https://github.com/stephen-parsons/setlist",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Apple Music API",
      "AWS S3 + CloudFront",
    ],
    highlights: [
      "Search Apple Music artists & import album tracks into a local Song Bank",
      "Drag-to-reorder setlists with venue autocomplete and automatic past-show archiving",
      "Browser-persisted state with one-click JSON backup & export",
    ],
  },
  {
    id: "subband",
    index: "02",
    name: "subband",
    tagline: "Live crowd-judged music leaderboard",
    description:
      "Upload your track, face brutal crowd judgment, and watch the live Top 10 song leaderboard update in real time. Full-stack real-time audio platform with low-latency voting and cloud media delivery.",
    livePath: "/subband",
    liveUrl: "https://stephenparsons.dev/subband",
    repoUrl: "https://github.com/stephen-parsons/Your-Band-Sucks",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "WebSockets",
      "Prisma + PostgreSQL",
      "Redis",
      "AWS (S3, Cognito, CDK)",
    ],
    highlights: [
      "Real-time WebSocket leaderboard updates backed by Redis caching & PostgreSQL",
      "Direct-to-S3 audio track uploads with pre-signed URLs and Cognito auth",
      "Infrastructure as Code deployed via AWS CDK",
    ],
  },
];

export const PERSONAL = {
  chess: {
    bio: "I am an avid tournament chess player, playing often at the Mechanics’ Institute on Post Street in downtown San Francisco. Check out my online chess profiles and try your hand at a puzzle from one of my games below!",
    puzzleNote:
      "This puzzle is from Parsons–Bambou, played at the Mechanics’ Institute in downtown San Francisco in 2024. White to play and get a crushing advantage!",
    gameId: "16443556",
    chessComUrl: "https://www.chess.com/member/stevopar",
    chessComIcon:
      "https://images.chesscomfiles.com/uploads/v1/user/33.862d5ff1.40x40o.25d362bef47e@2x.png",
    lichessUrl: "https://lichess.org/@/stevopar",
    lichessIcon: "/Lichess_logo_2019.png",
    uscfUrl: "https://ratings.uschess.org/player/16566932",
  },
  music: {
    bio: "I’m also an avid musician in the Bay Area, having performed at a lot of clubs and venues, mainly in SF. Find me performing at Bottom of the Hill or The Kilowatt regularly!",
    cta: "Listen to some of my original music below.",
    spotifyEmbedUrl:
      "https://open.spotify.com/embed/artist/1yLovucqe0ZkMXhSXx25bF?utm_source=generator&theme=0",
  },
} as const;
