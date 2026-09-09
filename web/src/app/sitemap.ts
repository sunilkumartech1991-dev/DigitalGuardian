import type { MetadataRoute } from "next";
import { TOOLS } from "@/lib/api";
import { FAQ_ITEMS, faqSlug } from "@/lib/content";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.digitalfraudsafe.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/about", "/contact", "/login", "/account", "/privacy", "/terms", "/scam-mode"].map(
    (path) => ({
      url: `${SITE}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : path === "/scam-mode" ? 0.9 : 0.7,
    })
  );

  const tools = TOOLS.map((t) => ({
    url: `${SITE}/check/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const faqs = FAQ_ITEMS.map((item) => ({
    url: `${SITE}/faq/${faqSlug(item.q)}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...tools, ...faqs];
}
