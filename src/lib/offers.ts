export type PlanId = "founding" | "diagnostic";

export interface OfferPlan {
  id: PlanId;
  name: string;
  shortLabel: string;
  price: string;
  cadence: string;
  badge?: string;
  note: string;
  summary: string;
  ctaLabel: string;
  features: readonly string[];
  featured: boolean;
}

export const OFFERS: readonly OfferPlan[] = [
  {
    id: "founding",
    name: "Founding Brand Retainer",
    shortLabel: "Founding Brand",
    price: "$2,500",
    cadence: "/month",
    badge: "5 Founding Spots",
    note: "Three months to start, then month to month. We’re taking five stores at this price.",
    summary:
      "Every weekday we fix one thing in your product data, feed or crawler settings that stops AI from recommending your store, and a person checks it before it goes live.",
    ctaLabel: "Send my details",
    features: [
      "Top revenue SKUs enriched first",
      "Daily human-verified catalog & PDP schema upgrades",
      "Google Merchant Center & AI feed parity cleanup",
      "Weekly 50-prompt tracking + GA4 AI revenue report",
      "Async Slack/Email changelog (zero status calls)",
    ],
    featured: true,
  },
  {
    id: "diagnostic",
    name: "AI Commerce Diagnostic",
    shortLabel: "AI Commerce Diagnostic",
    price: "$500",
    cadence: "once",
    note: "Hire us within 30 days and the $500 comes off your first month.",
    summary:
      "A 27-page report on what ChatGPT, Perplexity and Google say when shoppers ask about your category, and 45 to 60 fixes in the order to make them.",
    ctaLabel: "Send my details",
    features: [
      "Top 100 SKU AI-readiness & JSON-LD audit",
      "25-prompt benchmark across 6 AI shopping engines",
      "Cloudflare WAF, robots.txt & price-mismatch inspection",
      "45–60 prioritized fixes in a 90-day team playbook",
    ],
    featured: false,
  },
] as const;

export const EXTERNAL_CAL_URL = process.env.NEXT_PUBLIC_CAL_URL || "";
export const EXTERNAL_DIAGNOSTIC_URL =
  process.env.NEXT_PUBLIC_STRIPE_DIAGNOSTIC_URL || "";

export function getPlanHref(planId: PlanId): string {
  if (planId === "diagnostic" && EXTERNAL_DIAGNOSTIC_URL.startsWith("http")) {
    return EXTERNAL_DIAGNOSTIC_URL;
  }
  if (planId !== "diagnostic" && EXTERNAL_CAL_URL.startsWith("http")) {
    return EXTERNAL_CAL_URL;
  }
  return `/pricing?plan=${planId}#start`;
}
