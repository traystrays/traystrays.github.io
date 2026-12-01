import { ImageResponse } from "next/og";
import { profile } from "./data/profile";

// Generated once at build time (required for the static export).
export const dynamic = "force-static";

export const alt = `${profile.name}, Engineering Physics at UBC`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The preview card shown when the site link is shared (LinkedIn, Slack, iMessage...).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 96px",
          background: "#fcfaf5",
          color: "#2b2a33",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 4, color: "#6F4C9B", marginBottom: 24 }}>PORTFOLIO</div>
        <div style={{ fontSize: 96, fontWeight: 600, marginBottom: 24 }}>{profile.name}</div>
        <div style={{ fontSize: 38, color: "#55525e", maxWidth: 900, lineHeight: 1.35 }}>
          Engineering Physics at UBC · Medical robotics, computer vision &amp; mechatronics
        </div>
        <div style={{ display: "flex", marginTop: 56, height: 10, width: 220, background: "#dcc5eb" }} />
      </div>
    ),
    size,
  );
}
