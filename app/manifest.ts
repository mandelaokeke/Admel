import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Admel",
    short_name: "Admel",
    description:
      "Driving Innovation, Delivering IT Solutions across web, cloud, SaaS, AI, networking, and IT strategy.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1071d3",
    icons: [
      {
        src: "/admel-mark.png",
        sizes: "70x70",
        type: "image/png",
      },
    ],
  };
}

