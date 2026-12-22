import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Alex Muñoz | Portfolio",
    short_name: "Alex Muñoz",
    lang: "es",
    start_url: "/",
    display: "browser",
    background_color: "#0c1324",
    theme_color: "#0c1324",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
