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
        padding: "80px",
        background:
          "radial-gradient(60rem 40rem at 50% -10%, rgba(37, 99, 235, 0.35), #0a1628 60%), #0a1628",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          color: "#3b82f6",
          fontSize: "28px",
          fontWeight: 600,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
        }}
      >
        Portfolio
      </div>
      <div
        style={{
          marginTop: "24px",
          fontSize: "110px",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          lineHeight: 1.05,
        }}
      >
        {`${SITE.name}.`}
      </div>
      <div
        style={{
          marginTop: "16px",
          fontSize: "44px",
          fontWeight: 600,
          color: "#3b82f6",
        }}
      >
        {SITE.role}
      </div>
      <div
        style={{
          marginTop: "32px",
          fontSize: "26px",
          color: "#94a3b8",
          maxWidth: "820px",
          lineHeight: 1.5,
        }}
      >
        {SITE.tagline}
      </div>
    </div>,
    size,
  );
}
