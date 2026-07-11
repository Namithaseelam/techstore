import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://techstore.vercel.app",
    },

    {
      url: "https://techstore.vercel.app/products",
    },

    {
      url: "https://techstore.vercel.app/about",
    },

    {
      url: "https://techstore.vercel.app/contact",
    },
  ];
}
