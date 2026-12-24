import type { MetadataRoute } from "next";
import { states } from "@/lib/states";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const calculatorPaths = [
    "mortgage-calculator-with-taxes-and-insurance",
    "mortgage-calculator-extra-payments",
    "mortgage-amortization-calculator",
    "mortgage-calculator-with-pmi",
  ];
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/states/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/mortgage-guides/`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${siteUrl}/data-methodology/`, changeFrequency: "yearly", priority: 0.65 },
    ...[
      "how-mortgage-payments-are-calculated",
      "how-extra-mortgage-payments-save-interest",
      "how-property-taxes-affect-mortgage-payments",
      "piti-vs-pmi-explained",
    ].map((slug) => ({ url: `${siteUrl}/mortgage-guides/${slug}/`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...calculatorPaths.map((path) => ({ url: `${siteUrl}/${path}/`, changeFrequency: "monthly" as const, priority: 0.85 })),
    { url: `${siteUrl}/about/`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${siteUrl}/contact/`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${siteUrl}/privacy-policy/`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${siteUrl}/terms/`, changeFrequency: "yearly", priority: 0.4 },
    ...states.map((state) => ({ url: `${siteUrl}/states/${state.slug}/`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
