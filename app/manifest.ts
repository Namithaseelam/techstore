import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TechStore",

    short_name: "TechStore",

    description: "Premium Electronics Store",

    start_url: "/",

    display: "standalone",

    background_color: "#ffffff",

    theme_color: "#0d6efd",

    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
