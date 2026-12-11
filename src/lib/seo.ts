import type { Metadata } from "next";
import { OFFERS } from "@/lib/offers";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://indexverge.com"
).replace(/\/$/, "");

export const SITE_NAME = "IndexVerge";

export const DEFAULT_TITLE =
  "IndexVerge | Get Recommended When Shoppers Ask AI";

export const DEFAULT_DESCRIPTION =
  "Get your products recommended when shoppers ask ChatGPT, Perplexity, Gemini, Claude, and Google AI Mode. Daily catalog, feed, and schema fixes verified by a human.";

export const CORE_KEYWORDS = [
  "AI shopping visibility",
  "ecommerce AI SEO",
  "ChatGPT Shopping optimization",
  "Perplexity ecommerce SEO",
  "Google AI Mode shopping",
  "AI product recommendations",
  "ecommerce product schema JSON-LD",
  "Google Merchant Center feed optimization",
  "IndexVerge",
] as const;

export const SITE_LAST_MODIFIED = new Date("2026-12-07T00:00:00.000Z");

export function absoluteUrl(path: string): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  absoluteTitle?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords ? [...keywords, ...CORE_KEYWORDS] : [...CORE_KEYWORDS],
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: DEFAULT_TITLE,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/twitter-image"],
    },
  };
}

export function buildOrganizationNode() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    email: "hello@indexverge.com",
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icon.svg"),
    },
    description: DEFAULT_DESCRIPTION,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "hello@indexverge.com",
        availableLanguage: ["English"],
      },
    ],
  };
}

export function buildWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    inLanguage: "en-US",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function buildWebPageNode({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

export function buildBreadcrumbNode(
  items: ReadonlyArray<{ name: string; path: string }>,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildServiceCatalogNode() {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}/#service`,
    name: "AI Shopping Visibility & Ecommerce SEO",
    serviceType: "Ecommerce AI Search & Catalog Optimization",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Worldwide",
    description: DEFAULT_DESCRIPTION,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IndexVerge Plans",
      itemListElement: OFFERS.map((offer) => ({
        "@type": "Offer",
        name: offer.name,
        description: offer.summary,
        price: offer.price.replace(/[^0-9.]/g, ""),
        priceCurrency: "USD",
        url: absoluteUrl(
          offer.id === "diagnostic" ? "/report" : `/pricing?plan=${offer.id}`,
        ),
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: offer.price.replace(/[^0-9.]/g, ""),
          priceCurrency: "USD",
          unitText: offer.cadence === "once" ? "ONE_TIME" : "MONTH",
        },
      })),
    },
  };
}

export function buildFaqNode(
  faqs: ReadonlyArray<{ q: string; a: string }>,
) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
