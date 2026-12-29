import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://stthira.vercel.app";

  const routes = [
    "",
    "/projects",
    "/legal/privacy-policy",
    "/legal/terms",
    "/legal/cookies",
    "/legal/rera",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/projects" ? 0.9 : 0.7,
  }));
}
