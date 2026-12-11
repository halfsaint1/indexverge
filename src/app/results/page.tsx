import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { CtaArrow } from "@/components/CtaArrow";
import { ProofAndMetrics } from "@/components/ProofAndMetrics";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbNode,
  buildPageMetadata,
  buildWebPageNode,
} from "@/lib/seo";

const PAGE_TITLE = "Ecommerce AI Visibility Case Studies & Results";
const PAGE_DESCRIPTION =
  "How often ChatGPT, Perplexity and Google name four online stores before and after IndexVerge, and the sales AI sent them, tracked in GA4.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/results",
  keywords: [
    "ecommerce AI visibility case studies",
    "ChatGPT Shopping traffic results",
    "GA4 AI referral revenue",
    "Perplexity product citations",
  ],
});

const RESULTS_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    buildWebPageNode({
      title: `${PAGE_TITLE} | IndexVerge`,
      description: PAGE_DESCRIPTION,
      path: "/results",
    }),
    buildBreadcrumbNode([
      { name: "Home", path: "/" },
      { name: "Results", path: "/results" },
    ]),
  ],
};

const CASE_STUDIES = [
  {
    brand: "Outdoor technical apparel",
    gmv: "$18M a year · Shopify Plus",
    metric: "16% → 70%",
    metricLabel: "of AI answers name the store",
    revenue: "+$64,200 a month in sales from AI",
    summary:
      "Cloudflare was blocking ChatGPT’s crawler from 420 product pages. We let it in, then added waterproof ratings, weights and barcodes to the 180 best sellers. Weekly visits from AI grew 19x in 15 weeks.",
    fixes: [
      "Cloudflare exception for the ChatGPT and Perplexity crawlers",
      "180 best sellers given weight, waterproof and fit details",
      "520 customer reviews turned into answers on product pages",
    ],
  },
  {
    brand: "Specialty espresso and brew gear",
    gmv: "$9M a year · WooCommerce",
    metric: "4% → 49%",
    metricLabel: "of AI answers cite the store",
    revenue: "+38% order value from AI shoppers",
    summary:
      "Shoppers asking AI to compare dual-boiler machines skipped this store, because wattage, boiler size and prices were buried. Once the specs were laid out to compare, citations climbed within 11 weeks.",
    fixes: [
      "34 price and stock mismatches fixed in the Google feed",
      "640 customer reviews turned into answers on product pages",
      "Shipping and returns details added in a format AI reads",
    ],
  },
  {
    brand: "Direct-to-consumer trail footwear",
    gmv: "$32M a year · BigCommerce",
    metric: "39% → 72%",
    metricLabel: "of answers put the store in the top three",
    revenue: "$71,330 a month in checkouts from AI",
    summary:
      "Every size and color had its own page, which split the signal, and none listed the sole or heel drop. We merged the variants and cleaned up the titles, and the store moved up across 50 running-shoe questions.",
    fixes: [
      "Duplicate color and size pages merged",
      "Titles now list terrain, heel drop and Vibram sole",
      "50 questions tracked weekly and matched to GA4 sales",
    ],
  },
  {
    brand: "Clean skincare and refills",
    gmv: "$14M a year · Shopify Plus",
    metric: "7% → 40%",
    metricLabel: "of AI answers cite the store",
    revenue: "2.1x the conversion rate of regular search",
    summary:
      "Questions about fragrance-free and sensitive-skin products missed this catalog, because ingredients and refill prices sat inside images. Once that became readable text, shoppers from AI converted at twice the rate.",
    fixes: [
      "Refill prices matched between the site and the Google feed",
      "Active ingredients and skin types listed on every product",
      "Review-based Q&A on the 60 best sellers",
    ],
  },
] as const;

export default function ResultsPage() {
  return (
    <div className="min-h-dvh bg-white text-[#0A0A0C]">
      <JsonLd data={RESULTS_SCHEMA} />
      <main>
        <section className="index-dot-grid relative overflow-x-clip border-b border-[#0A0A0C]/10">
          <Navbar />
          <div className="mx-auto max-w-[1360px] px-5 pb-24 pt-14 sm:px-8 sm:pb-32 sm:pt-20 lg:px-12">
            <h1 className="iv-h1-page max-w-5xl text-[#0A0A0C]">
              What changed, store by store.
            </h1>

            <p className="iv-body mt-8 max-w-2xl">
              We ask AI the same 50 buying questions every week and count how
              often each store comes up. Sales are counted from real checkouts
              that came from ChatGPT and Perplexity.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/#checker" className="iv-btn iv-btn-primary group">
                <span>Check my store for free</span>
                <CtaArrow className="text-[#FACC15]" />
              </Link>
              <Link href="/pricing" className="iv-btn iv-btn-ghost">
                See pricing
              </Link>
            </div>
          </div>
        </section>

        <ProofAndMetrics showProductWins={false} />

        <section className="index-dot-grid-ink iv-section relative overflow-x-clip text-white">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <h2 className="iv-h2 max-w-3xl text-white">
                  Four stores, and exactly what we changed.
                </h2>
                <p className="mt-6 max-w-xl text-[17px] leading-7 text-[#D4D4D8]">
                  Store names are withheld. The fixes are listed as we made
                  them.
                </p>
              </div>
              <Link
                href="/how-it-works"
                className="shrink-0 text-base font-medium text-white underline decoration-[#FACC15] decoration-2 underline-offset-[5px] hover:decoration-white"
              >
                How we work
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-1 border-t border-white/25 lg:grid-cols-2">
              {CASE_STUDIES.map((cs, idx) => (
                <article
                  key={cs.brand}
                  className={`flex flex-col justify-between border-b border-white/15 py-12 ${
                    idx % 2 === 0 ? "lg:pr-12" : "lg:border-l lg:pl-12"
                  }`}
                >
                  <div>
                    <p className="text-sm font-medium text-[#A1A1AA]">
                      {cs.gmv}
                    </p>
                    <h3 className="iv-h3 mt-3 text-white">{cs.brand}</h3>

                    <p className="mt-8 font-serif text-[3rem] leading-none tracking-[-0.035em] text-white tabular-nums sm:text-[3.75rem]">
                      {cs.metric}
                    </p>
                    <p className="mt-3 text-base text-[#D4D4D8]">
                      {cs.metricLabel}
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#FACC15]">
                      {cs.revenue}
                    </p>

                    <p className="mt-8 max-w-lg text-[17px] leading-7 text-[#D4D4D8]">
                      {cs.summary}
                    </p>
                  </div>

                  <ul className="mt-8 border-t border-white/15">
                    {cs.fixes.map((fix) => (
                      <li
                        key={fix}
                        className="border-b border-white/10 py-3 text-base leading-6 text-[#D4D4D8]"
                      >
                        {fix}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
