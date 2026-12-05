import { ImageResponse } from "next/og";

import { SITE } from "@/lib/constants";

export const alt = `${SITE.name} — ${SITE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "88px",
        background: "#070b14",
        backgroundImage:
          "radial-gradient(900px 600px at 80% 10%, rgba(124,58,237,0.35), transparent 70%), radial-gradient(800px 500px at 10% 20%, rgba(37,99,235,0.3), transparent 70%)",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: "34px", fontWeight: 700, color: "#38bdf8" }}>
        {SITE.initials}
      </div>

      <div
        style={{ marginTop: "28px", fontSize: "86px", fontWeight: 700, letterSpacing: "-0.03em" }}
      >
        {SITE.name}
      </div>

      <div style={{ marginTop: "16px", fontSize: "40px", fontWeight: 600, color: "#a78bfa" }}>
        {SITE.role}
      </div>

      <div
        style={{
          marginTop: "24px",
          fontSize: "26px",
          color: "#94a3b8",
          maxWidth: "860px",
          lineHeight: 1.5,
        }}
      >
        {SITE.tagline}
      </div>
    </div>,
    size,
  );
}
