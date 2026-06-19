import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/constants";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.role}`;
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
          justifyContent: "center",
          padding: "72px",
          background: "linear-gradient(135deg, #0a1628 0%, #1a3a5c 45%, #2d6a5a 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#8ec5ff",
            marginBottom: 24,
          }}
        >
          Portfolio
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, marginBottom: 24 }}>
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 40, color: "#b8d4f0", marginBottom: 40 }}>{siteConfig.role}</div>
        <div style={{ fontSize: 26, color: "#d7e8f8", maxWidth: 900, lineHeight: 1.4 }}>
          Java, Spring Boot, Microservices, PostgreSQL, Docker, and Distributed Systems
        </div>
      </div>
    ),
    size
  );
}
