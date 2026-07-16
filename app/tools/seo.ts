import type { Metadata } from "next";
import type { Tool } from "../tools-data";

const baseUrl = "https://docforge-pink.vercel.app";

export function toolMetadata(tool: Tool): Metadata {
  return {
    title: tool.name,
    description: tool.description,
    alternates: {
      canonical: `${baseUrl}/tools/${tool.slug}`,
    },
    openGraph: {
      title: `${tool.name} | DocForge`,
      description: tool.description,
      url: `${baseUrl}/tools/${tool.slug}`,
      siteName: "DocForge",
      locale: "en_US",
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${tool.name} | DocForge`,
      description: tool.description,
      images: ["/og-image.png"],
    },
  };
}

export function toolJsonLd(
  tool: Tool,
  howItWorks?: string[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url: `${baseUrl}/tools/${tool.slug}`,
    description: tool.description,
    applicationCategory: "UtilityApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    ...(howItWorks && howItWorks.length > 0
      ? { description: `${tool.description} ${howItWorks.join(" ")}` }
      : {}),
  };
}
