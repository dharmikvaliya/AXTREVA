export interface CreativeAssetItem {
  id: string;
  title: string;
  category: "Brand Identity" | "Social Creatives" | "Product UI" | "Motion Stills";
  label: "AXTREVA Brand Asset" | "Concept Showcase";
  description: string;
  imageSrc: string;
  aspect: "square" | "landscape" | "portrait";
  darkBackdrop?: boolean;
}

export interface VideoShowcaseItem {
  id: string;
  title: string;
  series: string;
  duration: string;
  format: string;
  description: string;
  posterSrc: string;
  videoSrc?: string;
  highlights: string[];
}

export const creativeAssets: CreativeAssetItem[] = [
  {
    id: "asset-primary-mark",
    title: "AXTREVA Faceted A Symbol",
    category: "Brand Identity",
    label: "AXTREVA Brand Asset",
    description:
      "Official faceted geometric A symbol in Electric Blue (#2563EB / #1741B0) and Teal Cyan (#0E9FB5) for web, favicon, and business documents.",
    imageSrc: "/brand/axtreva-mark.svg",
    aspect: "square",
  },
  {
    id: "asset-social-dark",
    title: "Social Media Profile Avatar (Dark)",
    category: "Brand Identity",
    label: "AXTREVA Brand Asset",
    description:
      "High-contrast dark-mode avatar pairing the luminous A symbol (#5B93FF / #36D6E8) on Midnight Navy (#0B1020).",
    imageSrc: "/brand/axtreva-social-avatar-dark.svg",
    aspect: "square",
    darkBackdrop: true,
  },
  {
    id: "asset-horizontal-lockup",
    title: "axtreva.tech Horizontal Lockup",
    category: "Brand Identity",
    label: "AXTREVA Brand Asset",
    description:
      "Official axtreva.tech horizontal vector lockup for light surfaces, pitch decks, and headers.",
    imageSrc: "/brand/axtreva-lockup-horizontal.svg",
    aspect: "landscape",
  },
  {
    id: "asset-day01-hook",
    title: "Day 01 Brand Launch — Kinetic Hook Frame",
    category: "Motion Stills",
    label: "AXTREVA Brand Asset",
    description:
      "Vertical 9:16 editorial light-theme opening frame pairing Space Grotesk display typography with geometric accents.",
    imageSrc: "/media/reels/day-01-poster.png",
    aspect: "portrait",
  },
  {
    id: "asset-day02-automation",
    title: "Day 02 Business Automation — Workflow Visual",
    category: "Social Creatives",
    label: "AXTREVA Brand Asset",
    description:
      "High-contrast Instagram Reel frame contrasting manual task overload with clean automated dashboards.",
    imageSrc: "/media/reels/day-02-poster.png",
    aspect: "portrait",
  },
  {
    id: "asset-day03-saas",
    title: "Day 03 SaaS Revolution — Dashboard Assembly",
    category: "Product UI",
    label: "AXTREVA Brand Asset",
    description:
      "Illustrative SaaS interface composition highlighting user management, analytics, and API modules.",
    imageSrc: "/media/reels/day-03-poster.png",
    aspect: "portrait",
  },
  {
    id: "asset-day04-agents",
    title: "Day 04 AI Agents — Connected Ecosystem",
    category: "Product UI",
    label: "AXTREVA Brand Asset",
    description:
      "Visualizing bounded AI agent workflows: User Request → AI Agent → Decision → Action → Human-Reviewed Result.",
    imageSrc: "/media/reels/day-04-poster.png",
    aspect: "portrait",
  },
];

export const videoShowcaseItems: VideoShowcaseItem[] = [
  {
    id: "vid-day-01",
    title: "Day 01 — Brand Launch Reel",
    series: "AXTREVA Launch Series",
    duration: "0:20",
    format: "1080×1920 · 30 FPS · MP4",
    description:
      "Introduces AXTREVA Technologies with kinetic typography, particle-to-monogram transformation, and an overview of core software & AI capabilities.",
    posterSrc: "/media/reels/day-01-poster.png",
    videoSrc: "/media/reels/axtreva-day-01-brand-launch.mp4",
    highlights: ["5-scene deterministic timeline", "Light-theme Apple-style pacing", "Safe-zone captions"],
  },
  {
    id: "vid-day-02",
    title: "Day 02 — Business Automation Reel",
    series: "Automation Education",
    duration: "0:24",
    format: "1080×1920 · 30 FPS · MP4",
    description:
      "Shows how repetitive manual tasks slow teams down and how connected automation workflows free up operational time.",
    posterSrc: "/media/reels/day-02-poster.png",
    videoSrc: "/media/reels/axtreva-day-02-viral-automation.mp4",
    highlights: ["Voiceover + burned-in captions", "Workflow node transitions", "Direct DM CTA"],
  },
  {
    id: "vid-day-03",
    title: "Day 03 — SaaS Product Revolution Reel",
    series: "SaaS & Product Engineering",
    duration: "0:24",
    format: "1080×1920 · 30 FPS · MP4",
    description:
      "Demonstrates turning a business idea into a unified SaaS platform with dashboards, auth, analytics, and APIs.",
    posterSrc: "/media/reels/day-03-poster.png",
    videoSrc: "/media/reels/axtreva-day-03-saas-revolution.mp4",
    highlights: ["3D floating UI cards", "Animated product assembly", "Founder-focused narrative"],
  },
  {
    id: "vid-day-04",
    title: "Day 04 — AI Agents Explained Reel",
    series: "AI & Intelligent Systems",
    duration: "0:24",
    format: "1080×1920 · 30 FPS · MP4",
    description:
      "Explains practical AI agents operating within configured permissions, tool boundaries, and human oversight.",
    posterSrc: "/media/reels/day-04-poster.png",
    videoSrc: "/media/reels/axtreva-day-04-ai-agents.mp4",
    highlights: ["Permission-aware agent flow", "5 business use cases", "Zero hype or fake stats"],
  },
];
