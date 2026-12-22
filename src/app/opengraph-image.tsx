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
        backgroundColor: "#0b0d12",
        color: "#f3f5f8",
      }}
    >
      <div style={{ display: "flex", fontSize: 40 }}>{hero.name}</div>
      <div
        style={{
          display: "flex",
          fontSize: 84,
          lineHeight: 1.1,
          letterSpacing: -2,
        }}
      >
        {hero.headline}
      </div>
      <div style={{ display: "flex", fontSize: 28, color: "#4cd7f6" }}>
        {siteUrl.host}
      </div>
    </div>,
    size
  );
}
