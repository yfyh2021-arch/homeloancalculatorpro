import type { MetadataRoute } from "next";
import { states } from "@/lib/states";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-16T00:00:00Z");
  const calculatorPaths = [
    "mortgage-calculator-with-taxes-and-insurance",
    "mortgage-calculator-extra-payments",
    "mortgage-amortization-calculator",
    "mortgage-calculator-with-pmi",
  ];
  return [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/states/`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...calculatorPaths.map((path) => ({ url: `${siteUrl}/${path}/`, lastModified, changeFrequency: "monthly" as const, priority: 0.85 })),
    { url: `${siteUrl}/about/`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${siteUrl}/contact/`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    { url: `${siteUrl}/privacy-policy/`, lastModified, changeFrequency: "yearly", priority: 0.4 },
    ...states.map((state) => ({ url: `${siteUrl}/states/${state.slug}/`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
