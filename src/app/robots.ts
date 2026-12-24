import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/documentos", "/documents/"],
    },
    sitemap: "https://matiaspaillalef.dev/sitemap.xml",
  };
}
