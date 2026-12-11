import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { WorkModeSwitch } from "@/components/WorkModeSwitch";
import { EngineLogo } from "@/components/ThreeStepBand";
import { CtaArrow } from "@/components/CtaArrow";
import { PlanCtaLink } from "@/components/PlanCtaLink";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import {
  absoluteUrl,
  buildBreadcrumbNode,
  buildFaqNode,
  buildOrganizationNode,
  buildPageMetadata,
  buildWebPageNode,
} from "@/lib/seo";

const PAGE_TITLE = "The $500 Report: What AI Tells Your Shoppers";
const PAGE_DESCRIPTION =
  "See which stores ChatGPT, Perplexity, Gemini, Claude, Copilot and Google AI recommend instead of yours across 25 buying questions, plus 45 to 60 fixes in order. Delivered in 2 business days for $500.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/report",
  keywords: [
    "AI shopping diagnostic report",
    "ecommerce AI visibility audit",
    "Search Console AI SEO report",
    "3 month SKU playbook",
  ],
});

const REPORT_SPECS = [
  { label: "What you get", value: "A report on how AI and Google see your store" },
  { label: "Built on", value: "Your Search Console, 6 AI engines and Google" },
  { label: "Your fix list", value: "Top 100 products checked, 45 to 60 fixes in order" },
  {
    label: "Delivered",
    value: "Within 2 business days of Search Console access",
  },
  { label: "Price", value: "$500, once", bold: true },
] as const;

const TESTED_ENGINES = [
  { name: "ChatGPT", logo: "chatgpt" },
  { name: "Perplexity", logo: "perplexity" },
  { name: "Gemini", logo: "gemini" },
  { name: "Claude", logo: "claude" },
  { name: "Copilot", logo: "copilot" },
  { name: "Google AI Mode", logo: "google" },
] as const;

const REPORT_PARTS = [
  {
    page: "Page 3",
    sheetTitle: "25 questions, 6 engines",
    rows: [
      ["ChatGPT", "names a competitor"],
      ["Perplexity", "can’t read your site"],
      ["Gemini", "missing barcode"],
      ["Google AI", "you’re 2nd"],
    ],
    title: "Who AI names instead of you",
    detail:
      "25 questions your shoppers ask on 6 AI engines, and the product pages AI cites when it leaves you out.",
  },
  {
    page: "Page 10",
    sheetTitle: "Seen often, rarely clicked",
    rows: [
      ["6qt Dutch oven", "0.6% click rate"],
      ["12in cast skillet", "0.9% click rate"],
      ["Enamel braiser", "1.1% click rate"],
    ],
    title: "Your Search Console",
    detail:
      "Your own data: product pages Google shows a lot that shoppers rarely click, and searches close to paying off.",
  },
  {
    page: "Page 14",
    sheetTitle: "Crawlers and product data",
    rows: [
      ["ChatGPT crawler", "blocked"],
      ["Missing barcode", "42 products"],
      ["Missing weight", "68 products"],
      ["Price mismatch", "14 products"],
    ],
    title: "Blocked crawlers and missing details",
    detail:
      "Every crawler block, missing barcode, missing weight and feed price mismatch holding your catalog back.",
  },
  {
    page: "Page 16",
    sheetTitle: "56 fixes, in order",
    rows: [
      ["Let AI crawlers in", "Week 1"],
      ["Barcodes on 42 products", "Week 2"],
      ["Rewrite 18 titles", "Week 3"],
      ["Add FAQs to top pages", "Week 4"],
    ],
    title: "Your fix list",
    detail:
      "56 fixes in the example, on one ordered checklist, then each one written out in full.",
  },
] as const;

const PLAYBOOK_PHASES = [
  { phase: "Week 1", detail: "Quick crawler, firewall and feed fixes, most under an hour" },
  { phase: "Weeks 2 to 4", detail: "Product titles, barcodes and specs on your best sellers" },
  { phase: "Month 2", detail: "FAQs from customer reviews, and comparison tables" },
  { phase: "Month 3", detail: "Buying guides, and getting cited by review sites" },
  { phase: "Every month", detail: "Habits that keep AI naming your products" },
] as const;

const PLAYBOOK_EXAMPLES = [
  {
    title: "Let ChatGPT’s crawler past Cloudflare",
    effort: "20 min · AI and Google",
    where: "All product pages (currently blocked)",
    detail:
      "Cloudflare’s Bot Fight Mode is stopping ChatGPT’s crawler from reading your prices and stock. Add a rule that lets the verified ChatGPT and Perplexity crawlers through.",
  },
  {
    title: "Add weight, oven rating and barcode to the Dutch oven",
    effort: "45 min · AI shopping",
    where: "/products/6qt-enameled-dutch-oven",
    detail:
      "Shoppers ask for “under 5kg” and “500°F oven safe.” Both specs are hidden in a tab AI can’t read. Move them into the product data.",
  },
  {
    title: "Fix 14 price mismatches in Google Merchant Center",
    effort: "1 hr · Google and ChatGPT",
    where: "Your main Google Shopping feed",
    detail:
      "The 6qt Dutch oven shows $189 on your site and $205 in your feed. Re-sync the variants so Google keeps showing your price in Shopping.",
  },
] as const;

const COMPARISON_ROWS = [
  {
    feature: "Built on your Search Console and best sellers",
    report: "Read once",
    done: "Read every week",
    reportStrong: true,
  },
  {
    feature: "Where you stand in AI answers and Google",
    report: "Once, in the report",
    done: "Every week",
    reportStrong: true,
  },
  {
    feature: "What to change, in order",
    report: "45 to 60 fixes",
    done: "We pick the next one every day",
    reportStrong: true,
  },
  {
    feature: "Who makes the changes",
    report: "You or your team",
    done: "We do",
    reportStrong: false,
  },
  {
    feature: "Each change checked before it goes live",
    report: "Up to you",
    done: "By us",
    reportStrong: false,
  },
  {
    feature: "New buying guides, product data and outreach",
    report: "Your team",
    done: "Included",
    reportStrong: false,
  },
  {
    feature: "A report on what moved",
    report: "Not included",
    done: "Every week",
    reportStrong: false,
  },
] as const;

const QUALITY_CHECKS = [
  {
    title: "A look at the current page",
    detail:
      "Before touching a product page, we check what AI crawlers get back, the current product data, and what Google Merchant Center has on file.",
  },
  {
    title: "The change, written out",
    detail:
      "Every change lists the exact before and after, whether it’s a title, a weight, a spec or an FAQ answer. Never vague advice.",
  },
  {
    title: "Kept separate",
    detail:
      "Theme edits, product data and feed rules are reviewed separately, so nothing breaks checkout or your design.",
  },
  {
    title: "A fact check",
    detail:
      "Every size, warranty and waterproof rating comes from your product sheet or customer reviews. Nothing is guessed.",
  },
  {
    title: "A person’s review",
    detail:
      "Someone on our team reviews every change on a staging copy before it reaches your live store.",
  },
] as const;

const REPORT_FAQS = [
  {
    q: "What do you need from me?",
    a: "Your store's web address and read-only access to Google Search Console. It lets us see search and product page data without changing anything. We send two-minute instructions, and the report arrives within two business days.",
  },
  {
    q: "What if I don't use Search Console?",
    a: "Tell us before you order. Without it, we still test all 6 AI engines and check your crawler settings and your best sellers' product data. You just won't get your own Google search numbers.",
  },
  {
    q: "Who is it for?",
    a: "Stores with someone who can edit the site or the product feed: a Shopify developer, an ecommerce manager, or you. If nobody has time to make changes each week, our monthly plan is the better fit.",
  },
  {
    q: "How is it different from an SEO audit tool?",
    a: "Audit tools check meta tags and page speed. We ask ChatGPT, Perplexity, Gemini and Claude the questions your shoppers ask, read your product pages the way their crawlers do, and put every fix in order of what it will do for sales.",
  },
  {
    q: "Can I share it?",
    a: "Yes, it's yours. Hand it to your team, your agency or your developer.",
  },
  {
    q: "What if I want you to make the changes later?",
    a: "Hire us for the monthly plan ($2,500 a month) within 30 days, and the full $500 comes off your first month.",
  },
] as const;

const INCLUDED_LIST = [
  { label: "Buying questions tested on 6 AI engines", value: "25" },
  { label: "Best-selling products checked", value: "100" },
  { label: "Searches where you’re close to page one", value: "Included" },
  { label: "What Google and AI shopping bots see", value: "Included" },
  { label: "Fixes in your 90-day list", value: "45 to 60" },
  { label: "Delivered after Search Console access", value: "2 business days" },
] as const;

const REPORT_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    buildOrganizationNode(),
    buildWebPageNode({
      title: `${PAGE_TITLE} | IndexVerge`,
      description: PAGE_DESCRIPTION,
      path: "/report",
    }),
    buildBreadcrumbNode([
      { name: "Home", path: "/" },
      { name: "The $500 Report", path: "/report" },
    ]),
    {
      "@type": "Service",
      name: "AI Commerce Diagnostic",
      description: PAGE_DESCRIPTION,
      provider: { "@id": `${absoluteUrl("/")}#organization` },
      offers: {
        "@type": "Offer",
        price: "500",
        priceCurrency: "USD",
        url: absoluteUrl("/report"),
      },
    },
    buildFaqNode(REPORT_FAQS),
  ],
};

export default function ReportPage() {
  return (
    <div className="min-h-dvh bg-white text-[#0A0A0C]">
      <JsonLd data={REPORT_SCHEMA} />
      <main>
        <section className="index-dot-grid relative overflow-x-clip border-b border-[#0A0A0C]/10">
          <Navbar />

          <div className="mx-auto max-w-[1360px] px-5 pb-24 pt-6 sm:px-8 sm:pb-32 sm:pt-10 lg:px-12">
            <WorkModeSwitch active="report" />

            <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <h1 className="iv-h1-page text-[#0A0A0C]">
                  See the{" "}
                  <span className="underline decoration-[#FACC15] decoration-[0.08em] underline-offset-[0.12em]">
                    sales
                  </span>{" "}
                  AI sends to competitors.
                </h1>

                <p className="iv-lead mt-8 max-w-xl">
                  Then get the 90-day list of fixes to win those shoppers back.
                </p>

                <dl className="mt-10 border-t border-[#0A0A0C]">
                  {REPORT_SPECS.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col justify-between gap-1 border-b border-[#0A0A0C]/10 py-4 sm:flex-row sm:items-baseline sm:gap-8"
                    >
                      <dt className="shrink-0 text-[15px] text-[#52525B]">
                        {item.label}
                      </dt>
                      <dd
                        className={`text-base text-[#0A0A0C] sm:text-right ${
                          "bold" in item && item.bold
                            ? "font-semibold"
                            : "font-medium"
                        }`}
                      >
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <PlanCtaLink
                    planId="diagnostic"
                    className="iv-btn iv-btn-primary group"
                  >
                    <span>Get the $500 report</span>
                    <CtaArrow className="text-[#FACC15]" />
                  </PlanCtaLink>

                  <a href="#inside" className="iv-btn iv-btn-ghost">
                    See what&rsquo;s inside
                  </a>
                </div>
              </div>

              <figure className="lg:col-span-5 lg:pt-4">
                <div className="border border-[#0A0A0C]/20 bg-white p-8 sm:p-10">
                  <div className="flex items-baseline justify-between border-b border-[#0A0A0C] pb-4 text-sm">
                    <span className="font-semibold text-[#0A0A0C]">IndexVerge</span>
                    <span className="text-[#52525B]">cedarcookware.com</span>
                  </div>

                  <div className="py-12 sm:py-16">
                    <p className="text-sm font-medium text-[#52525B]">
                      Search and AI shopping report
                    </p>
                    <p className="mt-4 font-serif text-[2rem] leading-[1.1] tracking-[-0.02em] text-[#0A0A0C] sm:text-[2.5rem]">
                      Where AI names competitors instead of your store.
                    </p>
                  </div>

                  <ul className="border-t border-[#0A0A0C]/10 pt-5 text-sm text-[#52525B]">
                    <li className="flex justify-between py-1">
                      <span>25 buying questions on 6 AI engines</span>
                      <span className="text-[#0A0A0C] tabular-nums">p. 3</span>
                    </li>
                    <li className="flex justify-between py-1">
                      <span>Search Console and top 100 products</span>
                      <span className="text-[#0A0A0C] tabular-nums">p. 10</span>
                    </li>
                    <li className="flex justify-between py-1">
                      <span>56 fixes, in order</span>
                      <span className="text-[#0A0A0C] tabular-nums">p. 16</span>
                    </li>
                  </ul>
                </div>

                <figcaption className="iv-label mt-4">
                  Cover of a 27-page sample report for Cedar Cookware.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="index-dot-grid-ink iv-section relative overflow-x-clip text-white">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <p className="iv-h2 max-w-4xl text-white">
              Your shoppers ask AI before they ever reach your store. The report
              shows what it tells them, and what to change.
            </p>

            <div className="mt-20">
              <p className="text-sm font-medium text-[#A1A1AA]">
                We ask your shoppers&rsquo; questions on
              </p>
              <ul className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-5 xl:justify-between xl:gap-x-4">
                {TESTED_ENGINES.map((engine) => (
                  <li
                    key={engine.name}
                    className="flex items-center gap-3 text-xl font-medium leading-7 text-white"
                  >
                    <EngineLogo name={engine.logo} className="size-6 shrink-0" />
                    <span>{engine.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="inside" className="index-dot-grid iv-section scroll-mt-12">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <h2 className="iv-h2 text-[#0A0A0C]">27 pages, in four parts.</h2>

            <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {REPORT_PARTS.map((part) => (
                <div key={part.page} className="flex flex-col">
                  <div className="aspect-[8.5/10] border border-[#0A0A0C]/15 bg-[#F7F7F5] p-6">
                    <p className="border-b border-[#0A0A0C] pb-3 text-sm font-medium text-[#0A0A0C]">
                      {part.page}
                    </p>
                    <p className="mt-4 font-serif text-xl leading-tight text-[#0A0A0C]">
                      {part.sheetTitle}
                    </p>
                    <ul className="mt-4 border-t border-[#0A0A0C]/10 text-sm text-[#52525B]">
                      {part.rows.map(([left, right]) => (
                        <li
                          key={left}
                          className="flex justify-between gap-3 border-b border-[#0A0A0C]/10 py-2"
                        >
                          <span>{left}</span>
                          <span className="text-right text-[#0A0A0C]">{right}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <h3 className="mt-6 font-serif text-[1.5rem] font-medium leading-tight tracking-[-0.012em] text-[#0A0A0C]">
                    {part.title}
                  </h3>
                  <p className="iv-body mt-3">{part.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="iv-section border-t border-[#0A0A0C]/10 bg-white">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <h2 className="iv-h2 text-[#0A0A0C]">
                  Every fix names the page, the change and the time it takes.
                </h2>
                <p className="iv-body mt-6 max-w-xl">
                  It also says whether the fix helps Google, AI answers or both.
                  Do it yourself or hand it to your team.
                </p>

                <ul className="mt-10 border-t border-[#0A0A0C]">
                  {PLAYBOOK_PHASES.map((item) => (
                    <li
                      key={item.phase}
                      className="grid grid-cols-[120px_1fr] items-baseline gap-4 border-b border-[#0A0A0C]/10 py-4 sm:grid-cols-[150px_1fr]"
                    >
                      <b className="font-serif text-xl font-medium text-[#0A0A0C]">
                        {item.phase}
                      </b>
                      <span className="text-base leading-6 text-[#52525B]">
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-base font-medium text-[#0A0A0C]">
                  We check every number against the raw data before it reaches
                  you.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="border border-[#0A0A0C]/15 bg-[#F7F7F5] p-6 sm:p-10">
                  <div className="flex items-baseline justify-between border-b border-[#0A0A0C] pb-4 text-sm font-medium text-[#0A0A0C]">
                    <span>Example from the report, week 1</span>
                    <span className="text-[#52525B]">3 of 56 fixes</span>
                  </div>

                  <div className="divide-y divide-[#0A0A0C]/10">
                    {PLAYBOOK_EXAMPLES.map((fix) => (
                      <div key={fix.title} className="py-7 last:pb-0">
                        <h3 className="font-serif text-[1.375rem] font-medium leading-tight text-[#0A0A0C]">
                          {fix.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#52525B]">
                          {fix.effort} · {fix.where}
                        </p>
                        <p className="mt-3 text-base leading-7 text-[#3F3F46]">
                          {fix.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="compare"
          className="index-dot-grid iv-section border-t border-[#0A0A0C]/10"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="iv-h2 max-w-2xl text-[#0A0A0C]">
                Fix it yourself, or have us do it.
              </h2>
              <p className="iv-body max-w-md">
                The report tells you what to change. If we&rsquo;re doing the
                work, we change it, every weekday.
              </p>
            </div>

            <table className="mt-16 hidden w-full table-fixed border-collapse bg-white text-left md:table">
              <thead>
                <tr className="border-b border-[#0A0A0C]">
                  <th className="w-[34%] p-7 align-bottom" />
                  <th className="w-[33%] border-x border-[#0A0A0C]/10 p-7 align-bottom">
                    <div className="flex flex-col items-start gap-1.5">
                      <b className="font-serif text-[2rem] font-medium tracking-[-0.015em] text-[#0A0A0C]">
                        We do it
                      </b>
                      <span className="text-base font-normal text-[#52525B] tabular-nums">
                        $2,500 a month
                      </span>
                      <PlanCtaLink
                        planId="founding"
                        className="iv-btn iv-btn-primary group mt-4"
                      >
                        <span>Get started</span>
                        <CtaArrow className="text-[#FACC15]" />
                      </PlanCtaLink>
                    </div>
                  </th>
                  <th className="w-[33%] p-7 align-bottom">
                    <div className="flex flex-col items-start gap-1.5">
                      <b className="font-serif text-[2rem] font-medium tracking-[-0.015em] text-[#0A0A0C]">
                        You do it
                      </b>
                      <span className="text-base font-normal text-[#52525B] tabular-nums">
                        $500, once
                      </span>
                      <PlanCtaLink
                        planId="diagnostic"
                        className="iv-btn iv-btn-secondary group mt-4"
                      >
                        <span>Get the report</span>
                        <CtaArrow className="text-[#0A0A0C]" />
                      </PlanCtaLink>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0A0A0C]/10 border-b border-[#0A0A0C]/10">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <th className="p-5 pl-7 text-base font-medium text-[#0A0A0C]">
                      {row.feature}
                    </th>
                    <td className="border-x border-[#0A0A0C]/10 p-5 px-7 text-base font-semibold text-[#0A0A0C]">
                      {row.done}
                    </td>
                    <td
                      className={`p-5 px-7 text-base ${
                        row.reportStrong
                          ? "font-medium text-[#0A0A0C]"
                          : "text-[#71717A]"
                      }`}
                    >
                      {row.report}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-12 space-y-6 md:hidden">
              <div className="border-t border-[#0A0A0C] bg-white p-6">
                <b className="font-serif text-[1.75rem] font-medium text-[#0A0A0C]">
                  We do it
                </b>
                <p className="mt-1 text-base text-[#52525B]">$2,500 a month</p>
                <ul className="mt-5 space-y-2 text-base text-[#0A0A0C]">
                  <li>Where you stand, every week</li>
                  <li>We make the changes, every weekday</li>
                  <li>We check each one before it goes live</li>
                </ul>
                <PlanCtaLink
                  planId="founding"
                  className="iv-btn iv-btn-primary group mt-6"
                >
                  <span>Get started</span>
                  <CtaArrow className="text-[#FACC15]" />
                </PlanCtaLink>
              </div>

              <div className="border-t border-[#0A0A0C] bg-white p-6">
                <b className="font-serif text-[1.75rem] font-medium text-[#0A0A0C]">
                  You do it
                </b>
                <p className="mt-1 text-base text-[#52525B]">$500, once</p>
                <ul className="mt-5 space-y-2 text-base text-[#0A0A0C]">
                  <li>Where you stand in AI answers and Google</li>
                  <li>45 to 60 fixes, in order</li>
                  <li>You or your team make the changes</li>
                </ul>
                <PlanCtaLink
                  planId="diagnostic"
                  className="iv-btn iv-btn-secondary group mt-6"
                >
                  <span>Get the report</span>
                  <CtaArrow className="text-[#0A0A0C]" />
                </PlanCtaLink>
              </div>
            </div>

            <p className="iv-body mt-8 max-w-2xl">
              Start with the report and hire us within 30 days, and the{" "}
              <strong className="font-semibold text-[#0A0A0C]">
                $500 comes off your first month.
              </strong>
            </p>
          </div>
        </section>

        <section className="iv-section border-t border-[#0A0A0C]/10 bg-white">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="iv-h2 max-w-3xl text-[#0A0A0C]">
                What happens before anything goes live.
              </h2>
              <p className="iv-body max-w-md">
                If we&rsquo;re doing the work, every product change goes
                through these five checks.
              </p>
            </div>

            <ol className="mt-16 max-w-4xl border-t border-[#0A0A0C]">
              {QUALITY_CHECKS.map((item) => (
                <li
                  key={item.title}
                  className="grid grid-cols-1 gap-2 border-b border-[#0A0A0C]/10 py-6 sm:grid-cols-[240px_1fr] sm:items-baseline sm:gap-8"
                >
                  <b className="font-serif text-[1.375rem] font-medium text-[#0A0A0C]">
                    {item.title}
                  </b>
                  <span className="text-base leading-7 text-[#52525B]">
                    {item.detail}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="buy"
          className="index-dot-grid-ink iv-section relative scroll-mt-16 overflow-x-clip text-white"
        >
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-end lg:gap-16">
              <div className="lg:col-span-6">
                <h2 className="iv-price text-white">$500</h2>

                <p className="iv-h3 mt-8 max-w-md text-white">
                  Yours to keep, and to hand to your developer.
                </p>

                <p className="mt-5 max-w-md text-[17px] leading-7 text-[#D4D4D8]">
                  Hire us within 30 days and the $500 comes off your first
                  month.
                </p>
              </div>

              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#A1A1AA]">
                  In your report
                </p>

                <ul className="mt-5 border-t border-white/25">
                  {INCLUDED_LIST.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-baseline justify-between gap-6 border-b border-white/15 py-5"
                    >
                      <span className="text-lg leading-7 text-white">
                        {item.label}
                      </span>
                      <span className="shrink-0 text-[15px] font-medium text-[#D4D4D8] tabular-nums">
                        {item.value}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <PlanCtaLink
                    planId="diagnostic"
                    className="iv-btn iv-btn-gold group"
                  >
                    <span>Get the $500 report</span>
                    <CtaArrow className="text-[#0A0A0C]" />
                  </PlanCtaLink>

                  <Link
                    href="/"
                    className="text-base font-medium text-[#D4D4D8] underline decoration-white/40 underline-offset-[6px] hover:text-white hover:decoration-white"
                  >
                    Rather have us do the work?
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="iv-section bg-white">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <h2 className="iv-h2 text-[#0A0A0C]">Questions about the report.</h2>

            <div className="mt-14 max-w-3xl border-t border-[#0A0A0C]">
              {REPORT_FAQS.map((faq, idx) => (
                <details
                  key={faq.q}
                  open={idx === 0}
                  className="group border-b border-[#0A0A0C]/10 py-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-[1.5rem] font-medium leading-tight text-[#0A0A0C]">
                    <span>{faq.q}</span>
                    <span
                      aria-hidden="true"
                      className="size-3 shrink-0 border-2 border-[#0A0A0C] transition-colors group-open:bg-[#FACC15]"
                    />
                  </summary>
                  <p className="iv-body mt-4 max-w-2xl">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
