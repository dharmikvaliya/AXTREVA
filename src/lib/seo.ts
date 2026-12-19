import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const ORG_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;
export const FOUNDER_ID = `${siteConfig.url}/founder#person`;

export function canonicalUrl(path: string): string {
  const cleanPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${cleanPath}`;
}

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  absoluteTitle?: boolean;
  image?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  noIndex = false,
  publishedTime,
  modifiedTime,
  absoluteTitle = false,
  image,
}: BuildMetadataOptions): Metadata {
  const url = canonicalUrl(path);
  const shouldBlockIndex = noIndex || siteConfig.isPreview;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    robots: shouldBlockIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type,
      locale: "en_US",
      url,
      siteName: siteConfig.name,
      title: absoluteTitle ? title : `${title} | ${siteConfig.name}`,
      description,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(image
        ? {
            images: [
              {
                url: image.startsWith("http") ? image : `${siteConfig.url}${image}`,
                alt: absoluteTitle ? title : `${title} | ${siteConfig.name}`,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | ${siteConfig.name}`,
      description,
      ...(image
        ? {
            images: [image.startsWith("http") ? image : `${siteConfig.url}${image}`],
          }
        : {}),
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    description: siteConfig.description,
    logo: `${siteConfig.url}/brand/axtreva-mark.svg`,
    email: siteConfig.founder.email,
    founder: { "@id": FOUNDER_ID },
    areaServed: ["Gujarat", "India", "Worldwide"],
    sameAs: [
      siteConfig.social.instagram,
      siteConfig.founder.github,
      siteConfig.founder.linkedin,
    ],
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

export function getFounderPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: siteConfig.founder.name,
    jobTitle: "Founder & Technology Developer",
    url: canonicalUrl("/founder"),
    email: siteConfig.founder.email,
    image: `${siteConfig.url}/images/dharmik-valiya.jpg`,
    affiliation: {
      "@type": "EducationalOrganization",
      name: "Government Engineering College, Modasa",
    },
    worksFor: { "@id": ORG_ID },
    knowsAbout: [
      "Full-Stack Web Development",
      "MERN Stack",
      "SaaS Architecture",
      "AI Agents",
      "Retrieval-Augmented Generation",
      "Business Workflow Automation",
    ],
    sameAs: [
      siteConfig.founder.portfolio,
      siteConfig.founder.github,
      siteConfig.founder.linkedin,
    ],
  };
}

export function getWebPageSchema({
  title,
  description,
  path,
  type = "WebPage",
}: {
  title: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "CollectionPage" | "ContactPage" | "ProfilePage";
}) {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function getServiceSchema({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: { "@id": ORG_ID },
    areaServed: ["Gujarat", "India", "Worldwide"],
  };
}
