import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { CtaArrow } from "@/components/CtaArrow";
import { PlanCtaLink } from "@/components/PlanCtaLink";
import { ThreeStepBand } from "@/components/ThreeStepBand";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbNode,
  buildPageMetadata,
  buildWebPageNode,
} from "@/lib/seo";

const PAGE_TITLE = "How AI Shopping Visibility & SEO Works";
const PAGE_DESCRIPTION =
  "How IndexVerge lets AI crawlers into your store, cleans up your product feed, and fills in the product details ChatGPT, Perplexity and Google need to recommend you.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/how-it-works",
  keywords: [
    "AI crawler access",
    "OAI-SearchBot access",
    "PerplexityBot ecommerce",
    "Shopify JSON-LD schema",
    "SKU normalization",
  ],
});

const HOW_IT_WORKS_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    buildWebPageNode({
      title: `${PAGE_TITLE} | IndexVerge`,
      description: PAGE_DESCRIPTION,
      path: "/how-it-works",
    }),
    buildBreadcrumbNode([
      { name: "Home", path: "/" },
      { name: "How It Works", path: "/how-it-works" },
    ]),
  ],
};

const AUDIT_STAGES = [
  {
    title: "We look before we touch.",
    detail:
      "We check what your store actually sends to AI crawlers before changing anything. When we open access, it’s only for verified shopping bots, so checkout and your bot protection stay as they are.",
  },
  {
    title: "Changes start on a copy.",
    detail:
      "New product details, spec tables and FAQs go into an unpublished copy of your theme first, so you can compare it side by side with the live store.",
  },
  {
    title: "Every fact has a source.",
    detail:
      "Weights, sizes, materials and barcodes come from your supplier sheets, packaging or customer reviews. We never let AI make them up.",
  },
  {
    title: "A person signs off.",
    detail:
      "Someone on our team reviews every change before it goes live. You get a short note each weekday, and any change can be undone in one click.",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <div className="min-h-dvh bg-white text-[#0A0A0C]">
      <JsonLd data={HOW_IT_WORKS_SCHEMA} />
      <main>
        <section className="index-dot-grid relative overflow-x-clip border-b border-[#0A0A0C]/10">
          <Navbar />
          <div className="mx-auto max-w-[1360px] px-5 pb-24 pt-14 sm:px-8 sm:pb-32 sm:pt-20 lg:px-12">
            <h1 className="iv-h1-page max-w-5xl text-[#0A0A0C]">
              AI recommends products it can read. We make yours readable.
            </h1>

            <p className="iv-body mt-8 max-w-2xl">
              AI shopping assistants don&rsquo;t care how good your marketing
              copy sounds. They look for product pages they can load, specs they
              can compare, prices that match your feed, and real answers to
              shoppers&rsquo; questions.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PlanCtaLink planId="founding" className="iv-btn iv-btn-primary group">
                <span>Get started</span>
                <CtaArrow className="text-[#FACC15]" />
              </PlanCtaLink>
              <Link href="/#checker" className="iv-btn iv-btn-ghost">
                Check my store for free
              </Link>
            </div>
          </div>
        </section>

        <ThreeStepBand />

        <section className="iv-section bg-white">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <h2 className="iv-h2 max-w-3xl text-[#0A0A0C]">
                  What happens before anything goes live.
                </h2>
                <p className="iv-body mt-6 max-w-xl">
                  Nothing gets published to your store automatically. Every
                  change goes through these four steps.
                </p>
              </div>
              <Link href="/#daily-shipping" className="iv-link shrink-0 text-base">
                See a typical week
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-1 border-t border-[#0A0A0C] md:grid-cols-2">
              {AUDIT_STAGES.map((stage, idx) => (
                <div
                  key={stage.title}
                  className={`border-b border-[#0A0A0C]/10 py-10 ${
                    idx % 2 === 0 ? "md:pr-12" : "md:border-l md:pl-12"
                  }`}
                >
                  <p className="iv-label">Step {idx + 1}</p>
                  <h3 className="iv-h3 mt-3 text-[#0A0A0C]">{stage.title}</h3>
                  <p className="iv-body mt-4 max-w-lg">{stage.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
