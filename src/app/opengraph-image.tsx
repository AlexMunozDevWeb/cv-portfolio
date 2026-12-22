import { ImageResponse } from "next/og";

import { siteUrl } from "@/config/site";
import { hero } from "@/data";

export const alt = `${hero.name} | ${hero.job}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        backgroundColor: "#0c1324",
        backgroundImage:
          "radial-gradient(circle at 100% 0%, rgba(6, 182, 212, 0.35), transparent 60%)",
        color: "#f8fafc",
      }}
    >
      <div style={{ display: "flex", fontSize: 32, color: "#4cd7f6" }}>
        {hero.title}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 120, letterSpacing: -4 }}>
          {hero.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 16,
            fontSize: 44,
            lineHeight: 1.3,
            color: "#bcc9cd",
          }}
        >
          {hero.job}
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 28, color: "#4cd7f6" }}>
        {siteUrl.host}
      </div>
    </div>,
    size
  );
}
