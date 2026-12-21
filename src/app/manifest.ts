import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.titleSuffix,
    short_name: siteConfig.name,
    description: siteConfig.description,
    lang: "es-CO",
    start_url: "/",
    display: "browser",
    background_color: "#011c3d",
    theme_color: "#1166b5",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
