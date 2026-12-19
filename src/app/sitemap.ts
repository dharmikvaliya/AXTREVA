import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { projectsData } from "@/data/projects";
import { getPublishedClientProjects } from "@/data/clientProjects";
import { serviceLandingPages } from "@/data/serviceLandingPages";
import { agencyCategories } from "@/data/agencyCatalogue";
import { getPublishedIndustries } from "@/data/industries";
import { insightsData } from "@/data/insights";

const LAST_MODIFIED = new Date("2026-12-19T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/packages",
    "/industries",
    "/creative",
    "/products",
    "/projects",
    "/insights",
    "/founder",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const categoryRoutes = agencyCategories.map((cat) => ({
    url: `${baseUrl}/services/category/${cat.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const serviceRoutes = serviceLandingPages.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  // Only include published industry blueprints (exclude thin/draft sectors)
  const industryRoutes = getPublishedIndustries().map((ind) => ({
    url: `${baseUrl}/industries/${ind.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const clientProjectRoutes = getPublishedClientProjects().map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const projectRoutes = projectsData.map((project) => ({
    url: `${baseUrl}/projects/${project.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Only include genuinely published Insights articles in sitemap.xml
  const publishedInsights = insightsData
    .filter((article) => article.status === "published")
    .map((article) => ({
      url: `${baseUrl}/insights/${article.slug}`,
      lastModified: new Date(article.modifiedAt || article.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...clientProjectRoutes,
    ...projectRoutes,
    ...publishedInsights,
  ];
}
