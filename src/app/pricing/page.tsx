import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { WorkModeSwitch } from "@/components/WorkModeSwitch";
import { CtaArrow } from "@/components/CtaArrow";
import { PlanCtaLink } from "@/components/PlanCtaLink";
import { PricingCostCalculator } from "@/components/PricingCostCalculator";
import { StartIntakeSection } from "@/components/StartIntakeSection";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildPageMetadata,
  buildServiceCatalogNode,
  buildWebPageNode,
} from "@/lib/seo";

const PAGE_TITLE = "Pricing: $2,500 a Month, or Start With the $500 Report";
const PAGE_DESCRIPTION =
  "Done-for-you AI shopping visibility for $2,500 a month: three months to start, then month to month. Or start with the $500 report and get it back if you hire us within 30 days.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/pricing",
  keywords: [
    "ecommerce AI SEO pricing",
    "AI visibility audit cost",
    "$500 AI Commerce Diagnostic",
    "$2500 done for you product schema service",
  ],
});

interface MonthlyRow {
  label: string;
  value: string;
}

const INCLUDED_MONTHLY: MonthlyRow[] = [
  { label: "Product pages rewritten and checked", value: "Up to 50" },
  { label: "Crawler and indexing checks", value: "Daily" },
  { label: "Google Shopping feed matched to your site", value: "Included" },
  { label: "Fixes when AI leaves your products out", value: "Included" },
  { label: "Buying guides and comparison pages", value: "Included" },
  { label: "Report on 50 buying questions and AI sales", value: "Weekly" },
];

interface PlanStage {
  id: string;
  title: string;
  summary: string;
  rows: MonthlyRow[];
}

const PLAN_STAGES: PlanStage[] = [
  {
    id: "stage-crawled",
    title: "It can get in.",
    summary: "Google and AI shopping bots can read every product.",
    rows: [
      { label: "Indexing checks and re-crawl requests", value: "Daily" },
      { label: "Crawler rules in Cloudflare and robots.txt", value: "Included" },
      { label: "Google Shopping feed checks", value: "Daily" },
      { label: "A person checks each change on staging", value: "Always" },
    ],
  },
  {
    id: "stage-structured",
    title: "It understands what you sell.",
    summary: "Your product pages answer shopper questions with real details.",
    rows: [
      { label: "Titles, specs and copy on best sellers", value: "Up to 50" },
      { label: "Price, stock, barcode and FAQ data", value: "Included" },
      { label: "Buying guides and comparison pages", value: "Included" },
      { label: "Customer reviews turned into answers", value: "Included" },
    ],
  },
  {
    id: "stage-recommended",
    title: "It recommends you.",
    summary: "AI names your store and gets the price right.",
    rows: [
      { label: "50 buying questions across 6 AI engines", value: "Weekly" },
      { label: "Fixes when AI leaves you out", value: "Included" },
      { label: "Price, stock and shipping kept consistent", value: "Included" },
      { label: "Sales from AI tracked in GA4", value: "Included" },
    ],
  },
];

const FAQS = [
  {
    q: "Do we need weekly calls?",
    a: "No. You get a short note each weekday saying what changed, and a Friday report on 50 buying questions and the sales AI sent you.",
  },
  {
    q: "Could a change break my store?",
    a: "Every change goes to a staging copy of your store first. A person checks it there before anything goes live, and any change can be undone.",
  },
  {
    q: "Can you promise a ranking in ChatGPT?",
    a: "No, and be wary of anyone who does. AI answers change from one day to the next. What we promise is the work: a fix every weekday, and an honest weekly count of what moved.",
  },
  {
    q: "How long do I sign up for?",
    a: "Three months to start, because Google and AI take a few weeks to re-read a catalog. After that it's month to month, and you keep every change we made.",
  },
  {
    q: "Can we start smaller?",
    a: "Yes. Get the $500 report first. If you hire us within 30 days, the $500 comes off your first month.",
  },
  {
    q: "What do you need from us?",
    a: "Read-only access to Search Console and GA4, and access to a staging copy of your store. We send a short checklist. After that, we do the research, the edits and the feed cleanup ourselves.",
  },
] as const;

const PRICING_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    buildWebPageNode({
      title: `${PAGE_TITLE} | IndexVerge`,
      description: PAGE_DESCRIPTION,
      path: "/pricing",
    }),
    buildBreadcrumbNode([
      { name: "Home", path: "/" },
      { name: "Pricing", path: "/pricing" },
    ]),
    buildServiceCatalogNode(),
    buildFaqNode(FAQS),
  ],
};

export default function PricingPage() {
  return (
    <div className="min-h-dvh bg-white text-[#0A0A0C]">
      <JsonLd data={PRICING_SCHEMA} />
      <main>
        <section
          id="pricing"
          className="index-dot-grid relative overflow-x-clip border-b border-[#0A0A0C]/10"
        >
          <Navbar />
          <div className="mx-auto max-w-[1360px] px-5 pb-24 pt-6 sm:px-8 sm:pb-32 sm:pt-10 lg:px-12">
            <WorkModeSwitch active="done-for-you" />

            <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-end lg:gap-16">
              <div className="lg:col-span-6">
                <h1 className="text-[#0A0A0C]">
                  <span className="iv-price block">$2,500</span>
                  <span className="iv-h1-page mt-3 block">a month.</span>
                </h1>

                <p className="iv-body mt-8 max-w-md">
                  We start with three months, because AI takes a few weeks to
                  re-read a catalog. After that, it&rsquo;s month to month.
                  We&rsquo;re taking five stores at this price.
                </p>

                <div className="mt-10">
                  <PlanCtaLink
                    planId="founding"
                    className="iv-btn iv-btn-primary group"
                  >
                    <span>Get started</span>
                    <CtaArrow className="text-[#FACC15]" />
                  </PlanCtaLink>
                </div>

                <p className="iv-body mt-8 max-w-md">
                  Not ready?{" "}
                  <Link href="/report" className="iv-link">
                    Get the $500 report first
                  </Link>
                  . Hire us within 30 days and it comes off your first month.
                </p>
              </div>

              <div className="lg:col-span-6">
                <p className="iv-label">Every month</p>
                <ul className="mt-5 border-t border-[#0A0A0C]">
                  {INCLUDED_MONTHLY.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-baseline justify-between gap-6 border-b border-[#0A0A0C]/10 py-5"
                    >
                      <span className="text-lg leading-7 text-[#0A0A0C]">
                        {item.label}
                      </span>
                      <span className="shrink-0 text-[15px] font-medium text-[#52525B] tabular-nums">
                        {item.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="iv-section bg-white">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl">
              <h2 className="iv-h2 text-[#0A0A0C]">What we do each month.</h2>
              <p className="iv-body mt-6 max-w-xl">
                These are the most we&rsquo;ll do in a month. Most months we
                spend the time where your store needs it, starting with your
                best sellers.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 border-t border-[#0A0A0C] lg:grid-cols-3">
              {PLAN_STAGES.map((stage, idx) => (
                <section
                  key={stage.id}
                  aria-labelledby={stage.id}
                  className={`border-b border-[#0A0A0C]/10 py-10 lg:border-b-0 ${
                    idx > 0 ? "lg:border-l lg:pl-10" : ""
                  } ${idx < PLAN_STAGES.length - 1 ? "lg:pr-10" : ""}`}
                >
                  <h3 id={stage.id} className="iv-h3 text-[#0A0A0C]">
                    {stage.title}
                  </h3>
                  <p className="iv-body mt-3">{stage.summary}</p>

                  <ul className="mt-8 border-t border-[#0A0A0C]/10">
                    {stage.rows.map((row) => (
                      <li
                        key={row.label}
                        className="flex items-baseline justify-between gap-4 border-b border-[#0A0A0C]/10 py-4"
                      >
                        <span className="text-base leading-6 text-[#0A0A0C]">
                          {row.label}
                        </span>
                        <span className="shrink-0 text-sm font-medium text-[#52525B] tabular-nums">
                          {row.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </section>

        <PricingCostCalculator />

        <section className="iv-section border-t border-[#0A0A0C]/10 bg-white">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <h2 className="iv-h2 text-[#0A0A0C]">Who this works for.</h2>

            <div className="mt-14 grid grid-cols-1 border-t border-[#0A0A0C] md:grid-cols-2">
              <div className="border-b border-[#0A0A0C]/10 py-10 md:border-b-0 md:pr-12">
                <h3 className="iv-h3 text-[#0A0A0C]">
                  Shopify, WooCommerce and BigCommerce
                </h3>
                <p className="iv-body mt-4 max-w-lg">
                  We make changes directly on stores with 50 to 5,000 products.
                  Each one goes to a staging copy, gets checked by a person,
                  then goes live on your product pages and feeds.
                </p>
              </div>

              <div className="py-10 md:border-l md:border-[#0A0A0C]/10 md:pl-12">
                <h3 className="iv-h3 text-[#0A0A0C]">
                  Magento, Squarespace, Wix, PrestaShop and custom builds
                </h3>
                <p className="iv-body mt-4 max-w-lg">
                  We hand over the changes as CMS drafts or as pull requests in
                  your code repository, ready for your team to approve.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="iv-section border-t border-[#0A0A0C]/10 bg-white">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <h2 className="iv-h2 text-[#0A0A0C]">Before you sign.</h2>

            <dl className="mt-14 grid grid-cols-1 gap-x-16 border-t border-[#0A0A0C] md:grid-cols-2">
              {FAQS.map((item) => (
                <div
                  key={item.q}
                  className="border-b border-[#0A0A0C]/10 py-8"
                >
                  <dt className="font-serif text-[1.5rem] font-medium leading-tight tracking-[-0.012em] text-[#0A0A0C]">
                    {item.q}
                  </dt>
                  <dd className="iv-body mt-3">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <StartIntakeSection />
      </main>
      <Footer />
    </div>
  );
}
