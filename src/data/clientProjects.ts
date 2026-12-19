export interface ClientColourSwatch {
  name: string;
  hex: string;
  role: string;
}

export interface ClientTypographyToken {
  role: string;
  family: string;
  weight: string;
  sample: string;
}

export interface ClientScreenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ClientTestimonialConfig {
  quote: string;
  clientName: string;
  designation: string;
  company: string;
  image?: string;
  companyLogo?: string;
  approved: boolean;
  visible: boolean;
}

export interface ClientProject {
  id: string;
  slug: string;
  clientName: string;
  clientFounder: string;
  clientInstagram?: string;
  clientLogoText: string;
  projectTitle: string;
  tagline: string;
  industry: string;
  projectType: string;
  year: string;
  platform: string;
  shortDescription: string;
  aboutClient: string;
  clientCreativeWorks: { name: string; category: string; detail: string }[];
  services: string[];
  technologies: string[];
  architectureHighlights: { label: string; detail: string }[];
  heroImage: ClientScreenshot;
  desktopScreenshots: ClientScreenshot[];
  mobileScreenshots: ClientScreenshot[];
  imageGallery: ClientScreenshot[];
  colourPalette: ClientColourSwatch[];
  typography: ClientTypographyToken[];
  challengeHeading: string;
  challengeSummary: string;
  challengeConsiderations: string[];
  approachHeading: string;
  approachSummary: string;
  approachDetails: { title: string; detail: string }[];
  outcomeHeading: string;
  outcomeSummary: string;
  deliverables: string[];
  liveUrl?: string;
  liveStatusNote: string;
  testimonial: ClientTestimonialConfig;
  status: "published" | "draft";
  featured: boolean;
  seoTitle: string;
  metaDescription: string;
  displayOrder: number;
}

export const clientProjectsData: ClientProject[] = [
  {
    id: "client-avenro-studio",
    slug: "avenro-studio",
    clientName: "Avenro Studio",
    clientFounder: "Jenu Patel",
    clientInstagram: "https://www.instagram.com/jenu_patel786/",
    clientLogoText: "avenro.",
    projectTitle: "Avenro Studio",
    tagline: "A digital home for a creative identity.",
    industry: "Graphic Design & Branding",
    projectType: "Creative Portfolio Website",
    year: "2026",
    platform: "Responsive Web",
    shortDescription:
      "A refined portfolio website created for an independent design studio to showcase its work, communicate its creative identity and connect with potential clients.",
    aboutClient:
      "Avenro Studio is an independent creative studio led by founder and graphic designer Jenu Patel, specializing in logo design, monograms, brand identity, and social graphics. AXTREVA Technologies designed and engineered the studio's web platform—distinguishing our UI/UX and frontend engineering from Avenro Studio's original graphic design portfolio.",
    clientCreativeWorks: [
      {
        name: "Brahmani Electric",
        category: "Logo Design",
        detail:
          "Bold B + lightning bolt central mark paired with a circular frame exploration highlighting the yellow accent.",
      },
      {
        name: "Shubh",
        category: "Monogram Design",
        detail:
          "Interlocking S and B letterforms presented in a dimensional treatment against a muted brown backdrop.",
      },
    ],
    services: [
      "Website Design",
      "UI/UX Design",
      "Frontend Development",
      "Responsive Web Development",
      "Portfolio Experience Development",
    ],
    technologies: [
      "React 19",
      "Vite 7",
      "Express 5",
      "MongoDB & Mongoose",
      "Custom CSS Architecture",
    ],
    architectureHighlights: [
      {
        label: "Frontend Framework",
        detail: "React 19 + Vite 7 single-page portfolio with semantic HTML landmarks and accessible <dialog> project modals.",
      },
      {
        label: "Backend & API",
        detail: "Express 5 server serving static production assets and a rate-safe /api/inquiries endpoint with honeypot spam filtering.",
      },
      {
        label: "Database Readiness",
        detail: "Mongoose schema storing enquiry submissions in MongoDB, with graceful fallback to WhatsApp and direct email when offline.",
      },
      {
        label: "Performance & Motion",
        detail: "Custom lightweight CSS without heavy external UI frameworks, WebP imagery, and prefers-reduced-motion support.",
      },
    ],
    heroImage: {
      src: "/images/projects/avenro-studio/desktop-hero.png",
      alt: "Avenro Studio desktop homepage featuring editorial Georgia serif headline and founder portrait",
      caption: "Desktop Homepage — Hero Composition & Editorial Hierarchy",
      width: 1440,
      height: 900,
    },
    desktopScreenshots: [
      {
        src: "/images/projects/avenro-studio/desktop-work.png",
        alt: "Avenro Studio Selected Work two-column portfolio grid showcasing Brahmani Electric and Shubh",
        caption: "Selected Work — Clean Two-Column Identity Showcase",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/avenro-studio/desktop-brahmani-modal.png",
        alt: "Brahmani Electric interactive project detail modal displaying logo variations",
        caption: "Interactive Project Modal — Brahmani Electric Case View",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/avenro-studio/desktop-shubh-modal.png",
        alt: "Shubh monogram interactive project modal showing artwork and description",
        caption: "Interactive Project Modal — Shubh Monogram Presentation",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/avenro-studio/desktop-about.png",
        alt: "Avenro Studio About section introducing founder Jenu Patel and core services",
        caption: "Founder & Services — Editorial Split Layout",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/avenro-studio/desktop-contact-footer.png",
        alt: "Avenro Studio Contact section with WhatsApp, email, and AXTREVA footer attribution",
        caption: "Enquiry Experience — Direct WhatsApp, Email & Footer",
        width: 1440,
        height: 900,
      },
    ],
    mobileScreenshots: [
      {
        src: "/images/projects/avenro-studio/mobile-hero.png",
        alt: "Avenro Studio mobile hero layout at 390px width",
        caption: "Mobile Hero (390px)",
        width: 390,
        height: 844,
      },
      {
        src: "/images/projects/avenro-studio/mobile-work.png",
        alt: "Avenro Studio mobile portfolio cards stacked vertically",
        caption: "Mobile Work Grid (390px)",
        width: 390,
        height: 844,
      },
      {
        src: "/images/projects/avenro-studio/mobile-contact-footer.png",
        alt: "Avenro Studio mobile contact section and full-width CTA button",
        caption: "Mobile Contact & Footer (390px)",
        width: 390,
        height: 844,
      },
    ],
    imageGallery: [
      {
        src: "/images/projects/avenro-studio/desktop-hero.png",
        alt: "Avenro Studio desktop homepage hero",
        caption: "Homepage Hero & Founder Studio Portrait",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/avenro-studio/desktop-work.png",
        alt: "Avenro Studio selected work gallery",
        caption: "Portfolio Grid — Brahmani Electric & Shubh",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/avenro-studio/desktop-brahmani-modal.png",
        alt: "Brahmani Electric modal gallery",
        caption: "Brahmani Electric — Modal Gallery Exploration",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/avenro-studio/desktop-shubh-modal.png",
        alt: "Shubh monogram modal gallery",
        caption: "Shubh — Dimensional Monogram Presentation",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/avenro-studio/desktop-about.png",
        alt: "Meet Jenu founder section",
        caption: "About Section — Meet Jenu Patel",
        width: 1440,
        height: 900,
      },
      {
        src: "/images/projects/avenro-studio/desktop-contact-footer.png",
        alt: "Contact section and footer",
        caption: "Direct WhatsApp, Email & Enquiry Section",
        width: 1440,
        height: 900,
      },
    ],
    colourPalette: [
      { name: "Warm Ivory", hex: "#F7F6F2", role: "Primary Canvas" },
      { name: "Forest Moss", hex: "#364834", role: "Primary Accent & CTAs" },
      { name: "Sage Highlight", hex: "#627E5C", role: "Brand Mark Period" },
      { name: "Deep Charcoal", hex: "#20221E", role: "Primary Typography" },
      { name: "Muted Olive", hex: "#565B51", role: "Secondary Copy" },
      { name: "Hairline Stone", hex: "#D9DBD2", role: "Editorial Dividers" },
    ],
    typography: [
      {
        role: "Display Headings (h1, h2)",
        family: "Georgia, serif",
        weight: "400 (Regular) · -0.05em tracking",
        sample: "Brand identity with character.",
      },
      {
        role: "Body & Navigation UI",
        family: "Arial, sans-serif",
        weight: "400 / 700",
        sample: "Logos, monograms, and visuals for businesses building their identity.",
      },
    ],
    challengeHeading: "Letting the work speak for itself.",
    challengeSummary:
      "When designing a portfolio for a graphic and brand identity designer, the interface must step back so logos, monograms, and visual marks remain the focal point.",
    challengeConsiderations: [
      "Presenting high-contrast brand marks cleanly without competing UI chrome or heavy gradients.",
      "Maintaining an organic, tactile editorial identity aligned with Avenro Studio's warm palette.",
      "Keeping navigation intuitive across Work, About, and Contact on both desktop and mobile screens.",
      "Providing frictionless client enquiry paths via pre-filled WhatsApp messages, email, and an optional form.",
    ],
    approachHeading: "Designed around the details.",
    approachSummary:
      "AXTREVA crafted a restrained editorial single-page architecture paired with native HTML <dialog> project modals and a lightweight Express + MongoDB backend.",
    approachDetails: [
      {
        title: "Editorial Typography & Grid",
        detail:
          "Paired expressive Georgia serif display headings with clean sans-serif body text, generous clamp()-based spacing, and subtle hairline dividers.",
      },
      {
        title: "Accessible Modal Lightbox",
        detail:
          "Built project previews on native <dialog> elements supporting backdrop dismissal, Escape key closing, and crisp multi-image galleries.",
      },
      {
        title: "Resilient Contact Architecture",
        detail:
          "Combined instant WhatsApp pre-filled templates and mailto links with an Express 5 / Mongoose enquiry API featuring honeypot validation.",
      },
    ],
    outcomeHeading: "A portfolio that reflects the studio.",
    outcomeSummary:
      "Avenro Studio now has a fast, cohesive digital home ready to present its logo and identity work professionally to prospective clients.",
    deliverables: [
      "Editorial responsive portfolio built with React 19 & Vite 7",
      "Interactive project showcase modals for logo & monogram galleries",
      "Mobile-first layouts verified across 390px and 1440px viewports",
      "Direct WhatsApp pre-filled brief, email, and Express/MongoDB enquiry API",
    ],
    liveUrl: undefined,
    liveStatusNote:
      "Production build delivered; custom domain deployment pending client launch.",
    testimonial: {
      quote: "",
      clientName: "Jenu Patel",
      designation: "Founder & Graphic Designer",
      company: "Avenro Studio",
      approved: false,
      visible: false,
    },
    status: "published",
    featured: true,
    seoTitle: "Avenro Studio — Creative Portfolio Website | AXTREVA",
    metaDescription:
      "Explore how AXTREVA designed and developed a minimalist creative portfolio website for Avenro Studio, showcasing branding and graphic design work.",
    displayOrder: 1,
  },
];

export function getPublishedClientProjects(): ClientProject[] {
  return clientProjectsData
    .filter((p) => p.status === "published")
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getFeaturedClientProject(): ClientProject | undefined {
  return getPublishedClientProjects().find((p) => p.featured);
}

export function getClientProjectBySlug(slug: string): ClientProject | undefined {
  return clientProjectsData.find((p) => p.slug === slug);
}
