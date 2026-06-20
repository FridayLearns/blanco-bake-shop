import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Blanco",
    description: siteConfig.shortDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#FBF7EF",
    theme_color: "#D4AF37",
    icons: [
      { src: "/logo.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
    categories: ["food", "shopping"],
    lang: "en-PK",
  };
}
