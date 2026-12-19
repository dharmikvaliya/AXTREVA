import { spawn } from "node:child_process";

const BASE_URL = "http://127.0.0.1:3010";

const INDEXABLE_ROUTES = [
  "/",
  "/about",
  "/services",
  "/services/website-development",
  "/services/ecommerce-development",
  "/services/ai-automation",
  "/services/ai-agent-development",
  "/services/ai-chatbot-development",
  "/services/custom-software-development",
  "/services/saas-development",
  "/services/mvp-development",
  "/services/mern-stack-development",
  "/services/category/web-software-development",
  "/services/category/ai-automation",
  "/services/category/digital-marketing",
  "/services/category/performance-marketing",
  "/services/category/social-media-management",
  "/services/category/branding-graphic-design",
  "/services/category/video-creative-production",
  "/services/category/seo-ai-search",
  "/packages",
  "/industries",
  "/industries/perfume-brands",
  "/industries/local-retailers",
  "/industries/startups",
  "/industries/ecommerce-brands",
  "/creative",
  "/products",
  "/projects",
  "/projects/avenro-studio",
  "/projects/ai-document-intelligence-platform",
  "/projects/talentflow-ai",
  "/projects/zerodha-clone",
  "/projects/sigmagpt",
  "/projects/paymesh",
  "/projects/simon-says-game",
  "/insights",
  "/insights/what-is-rag-in-artificial-intelligence",
  "/insights/how-small-businesses-can-use-ai-automation",
  "/founder",
  "/contact",
];

const DRAFT_ROUTES = [
  "/insights/how-much-does-a-business-website-cost-in-india",
  "/insights/how-to-create-a-whatsapp-ordering-website",
];

async function waitForServer(timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(BASE_URL);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error("Timed out waiting for Next.js server on " + BASE_URL);
}

async function runAudit() {
  const server = spawn(
    process.platform === "win32" ? "cmd.exe" : "npm",
    process.platform === "win32"
      ? ["/c", "npx", "next", "start", "-p", "3010", "-H", "127.0.0.1"]
      : ["run", "start", "--", "-p", "3010", "-H", "127.0.0.1"],
    { stdio: "ignore" }
  );

  const failures = [];
  const titles = new Map();

  try {
    await waitForServer();

    // 1. Validate robots.txt & sitemap.xml
    const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
    if (robotsRes.status !== 200) failures.push(`robots.txt returned ${robotsRes.status}`);
    const robotsText = await robotsRes.text();
    if (!robotsText.includes("Sitemap:")) failures.push("robots.txt missing Sitemap directive");

    const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
    if (sitemapRes.status !== 200) failures.push(`sitemap.xml returned ${sitemapRes.status}`);
    const sitemapText = await sitemapRes.text();

    for (const route of INDEXABLE_ROUTES) {
      const expectedPath = route === "/" ? "" : route;
      if (!sitemapText.includes(`${expectedPath}</loc>`)) {
        failures.push(`sitemap.xml missing indexable route: ${route}`);
      }
    }
    for (const draft of DRAFT_ROUTES) {
      if (sitemapText.includes(draft)) {
        failures.push(`sitemap.xml should NOT include draft route: ${draft}`);
      }
    }

    // 2. Validate 404 on unknown route
    const notFoundRes = await fetch(`${BASE_URL}/non-existent-seo-audit-route`);
    if (notFoundRes.status !== 404) {
      failures.push(`Expected 404 for unknown route, got ${notFoundRes.status}`);
    }

    // 3. Validate all indexable routes
    for (const route of INDEXABLE_ROUTES) {
      const res = await fetch(`${BASE_URL}${route}`, { redirect: "manual" });
      if (res.status !== 200) {
        failures.push(`${route} returned HTTP ${res.status} (expected 200)`);
        continue;
      }

      const html = await res.text();

      const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
      const title = titleMatch ? titleMatch[1].trim() : "";
      if (!title) {
        failures.push(`${route} missing <title>`);
      } else if (titles.has(title)) {
        failures.push(`${route} duplicates title "${title}" (also on ${titles.get(title)})`);
      } else {
        titles.set(title, route);
      }

      const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
      if (!descMatch || descMatch[1].trim().length < 30) {
        failures.push(`${route} missing or too short meta description`);
      }

      const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
      if (!canonicalMatch) {
        failures.push(`${route} missing canonical link`);
      }

      const robotsMeta = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i);
      if (robotsMeta && robotsMeta[1].includes("noindex")) {
        failures.push(`${route} has accidental noindex`);
      }

      const h1Matches = html.match(/<h1[\s>]/gi) || [];
      if (h1Matches.length === 0) {
        failures.push(`${route} missing <h1>`);
      }

      // Validate JSON-LD blocks parse cleanly
      const jsonLdBlocks = [
        ...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi),
      ];
      if (jsonLdBlocks.length === 0) {
        failures.push(`${route} missing JSON-LD structured data`);
      } else {
        for (const block of jsonLdBlocks) {
          try {
            JSON.parse(block[1]);
          } catch {
            failures.push(`${route} contains invalid JSON-LD`);
          }
        }
      }

      // Check <img> tags have alt attributes
      const imgs = [...html.matchAll(/<img\b[^>]*>/gi)];
      for (const img of imgs) {
        if (!/\balt="/i.test(img[0])) {
          failures.push(`${route} has <img> missing alt attribute`);
        }
      }
    }

    // 4. Validate draft routes have noindex
    for (const draft of DRAFT_ROUTES) {
      const res = await fetch(`${BASE_URL}${draft}`);
      const html = await res.text();
      if (!/content="[^"]*noindex/i.test(html)) {
        failures.push(`Draft route ${draft} missing noindex`);
      }
    }

    if (failures.length > 0) {
      console.error("\nSEO AUDIT FAILED:\n" + failures.map((f) => `  - ${f}`).join("\n"));
      process.exitCode = 1;
    } else {
      console.log(
        `\nSEO AUDIT PASSED: Verified ${INDEXABLE_ROUTES.length} indexable routes, ${DRAFT_ROUTES.length} draft routes, robots.txt, sitemap.xml, JSON-LD, canonicals, and HTTP status codes.`
      );
    }
  } finally {
    if (process.platform === "win32") {
      spawn("taskkill", ["/pid", String(server.pid), "/f", "/t"], { stdio: "ignore" });
    } else {
      server.kill("SIGTERM");
    }
  }
}

runAudit().catch((err) => {
  console.error(err);
  process.exit(1);
});
