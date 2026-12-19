import { ImageResponse } from "next/og";

export const alt = "AXTREVA TECHNOLOGIES — Website Development, SaaS & AI Automation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          padding: "64px 72px",
          border: "1px solid #E5EAF2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <svg width="52" height="52" viewBox="0 0 64 64" fill="none">
            <path d="M32 6 58 58H44L32 30 20 58H6z" fill="#3B82F6" />
            <rect x="26" y="42" width="12" height="6" rx="3" fill="#36D6E8" />
          </svg>
          <span
            style={{
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: "#0B1020",
            }}
          >
            AXTREVA TECHNOLOGIES
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "940px" }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#0B1020",
            }}
          >
            Website Development, Custom Software &amp; AI Automation
          </div>
          <div style={{ fontSize: 26, color: "#526176", lineHeight: 1.4 }}>
            Scalable websites, SaaS platforms, and intelligent automation for businesses and startups in India and worldwide.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #E5EAF2",
            paddingTop: "24px",
            fontSize: 20,
            color: "#3B82F6",
            fontWeight: 700,
          }}
        >
          <span>BUILD. AUTOMATE. SECURE. EVOLVE.</span>
          <span style={{ color: "#526176" }}>axtreva.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
