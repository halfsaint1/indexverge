"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { CtaArrow } from "./CtaArrow";

const STATS = [
  {
    value: "+72%",
    label: "higher conversion than shoppers who come from regular search",
  },
  {
    value: "+103%",
    label: "more revenue per visit from ChatGPT and Perplexity",
  },
  {
    value: "Mon–Fri",
    label: "a new fix goes live on your store every weekday",
  },
] as const;

// Realistic 88-day daily AI referral telemetry (Mon–Fri peaks, Sat–Sun dips, flat pre-launch baseline, compounding post-launch)
const DAILY_DATA: { date: string; clicks: number; impressions: number; orders: number }[] = [
  { date: "Sep 01", clicks: 58, impressions: 420, orders: 2 },
  { date: "Sep 02", clicks: 64, impressions: 480, orders: 2 },
  { date: "Sep 03", clicks: 52, impressions: 450, orders: 2 },
  { date: "Sep 04", clicks: 71, impressions: 510, orders: 3 },
  { date: "Sep 05", clicks: 49, impressions: 390, orders: 1 },
  { date: "Sep 06", clicks: 44, impressions: 360, orders: 1 },
  { date: "Sep 07", clicks: 63, impressions: 490, orders: 2 },
  { date: "Sep 08", clicks: 79, impressions: 540, orders: 3 },
  { date: "Sep 09", clicks: 61, impressions: 520, orders: 2 },
  { date: "Sep 10", clicks: 84, impressions: 610, orders: 3 },
  { date: "Sep 11", clicks: 68, impressions: 580, orders: 2 },
  { date: "Sep 12", clicks: 47, impressions: 410, orders: 2 },
  { date: "Sep 13", clicks: 51, impressions: 430, orders: 1 },
  { date: "Sep 14", clicks: 74, impressions: 590, orders: 2 },
  { date: "Sep 15", clicks: 88, impressions: 640, orders: 3 },
  { date: "Sep 16", clicks: 72, impressions: 610, orders: 3 },
  { date: "Sep 17", clicks: 65, impressions: 560, orders: 3 },
  { date: "Sep 18", clicks: 81, impressions: 680, orders: 2 },
  { date: "Sep 19", clicks: 48, impressions: 470, orders: 2 },
  { date: "Sep 20", clicks: 56, impressions: 520, orders: 2 },
  { date: "Sep 21", clicks: 94, impressions: 740, orders: 3 },
  { date: "Sep 22", clicks: 79, impressions: 710, orders: 4 },
  { date: "Sep 23", clicks: 86, impressions: 760, orders: 3 },
  { date: "Sep 24", clicks: 91, impressions: 820, orders: 4 },
  // Day 25: IndexVerge catalog + crawler fixes go live
  { date: "Sep 25", clicks: 96, impressions: 890, orders: 4 },
  { date: "Sep 26", clicks: 78, impressions: 840, orders: 3 },
  { date: "Sep 27", clicks: 72, impressions: 790, orders: 3 },
  { date: "Sep 28", clicks: 124, impressions: 1180, orders: 5 },
  { date: "Sep 29", clicks: 148, impressions: 1420, orders: 6 },
  { date: "Sep 30", clicks: 132, impressions: 1350, orders: 6 },
  { date: "Oct 01", clicks: 164, impressions: 1680, orders: 6 },
  { date: "Oct 02", clicks: 151, impressions: 1840, orders: 7 },
  { date: "Oct 03", clicks: 118, impressions: 1490, orders: 5 },
  { date: "Oct 04", clicks: 109, impressions: 1410, orders: 5 },
  { date: "Oct 05", clicks: 188, impressions: 2150, orders: 8 },
  { date: "Oct 06", clicks: 214, impressions: 2480, orders: 9 },
  { date: "Oct 07", clicks: 192, impressions: 2390, orders: 10 },
  { date: "Oct 08", clicks: 246, impressions: 2890, orders: 9 },
  { date: "Oct 09", clicks: 229, impressions: 3120, orders: 11 },
  { date: "Oct 10", clicks: 162, impressions: 2420, orders: 8 },
  { date: "Oct 11", clicks: 174, impressions: 2560, orders: 7 },
  { date: "Oct 12", clicks: 289, impressions: 3740, orders: 12 },
  { date: "Oct 13", clicks: 318, impressions: 4120, orders: 14 },
  { date: "Oct 14", clicks: 268, impressions: 3890, orders: 13 },
  { date: "Oct 15", clicks: 356, impressions: 4680, orders: 15 },
  { date: "Oct 16", clicks: 324, impressions: 4920, orders: 16 },
  { date: "Oct 17", clicks: 236, impressions: 3810, orders: 11 },
  { date: "Oct 18", clicks: 254, impressions: 4150, orders: 11 },
  { date: "Oct 19", clicks: 412, impressions: 6240, orders: 18 },
  { date: "Oct 20", clicks: 388, impressions: 6580, orders: 19 },
  { date: "Oct 21", clicks: 464, impressions: 7420, orders: 18 },
  { date: "Oct 22", clicks: 429, impressions: 7980, orders: 21 },
  { date: "Oct 23", clicks: 508, impressions: 8640, orders: 22 },
  { date: "Oct 24", clicks: 342, impressions: 6720, orders: 16 },
  { date: "Oct 25", clicks: 368, impressions: 7190, orders: 15 },
  { date: "Oct 26", clicks: 584, impressions: 10400, orders: 24 },
  { date: "Oct 27", clicks: 542, impressions: 11200, orders: 27 },
  { date: "Oct 28", clicks: 648, impressions: 12800, orders: 25 },
  { date: "Oct 29", clicks: 596, impressions: 12100, orders: 29 },
  { date: "Oct 30", clicks: 692, impressions: 14300, orders: 31 },
  { date: "Oct 31", clicks: 472, impressions: 10900, orders: 22 },
  { date: "Nov 01", clicks: 510, impressions: 11600, orders: 21 },
  { date: "Nov 02", clicks: 764, impressions: 16900, orders: 33 },
  { date: "Nov 03", clicks: 712, impressions: 17400, orders: 36 },
  { date: "Nov 04", clicks: 846, impressions: 19800, orders: 34 },
  { date: "Nov 05", clicks: 794, impressions: 21200, orders: 39 },
  { date: "Nov 06", clicks: 928, impressions: 23600, orders: 41 },
  { date: "Nov 07", clicks: 632, impressions: 16800, orders: 30 },
  { date: "Nov 08", clicks: 678, impressions: 18400, orders: 29 },
  { date: "Nov 09", clicks: 1024, impressions: 26400, orders: 44 },
  { date: "Nov 10", clicks: 942, impressions: 25100, orders: 47 },
  { date: "Nov 11", clicks: 1146, impressions: 29800, orders: 45 },
  { date: "Nov 12", clicks: 1068, impressions: 28200, orders: 51 },
  { date: "Nov 13", clicks: 1218, impressions: 32400, orders: 54 },
  { date: "Nov 14", clicks: 824, impressions: 23900, orders: 40 },
  { date: "Nov 15", clicks: 896, impressions: 25600, orders: 38 },
  { date: "Nov 16", clicks: 1342, impressions: 34200, orders: 57 },
  { date: "Nov 17", clicks: 1264, impressions: 31900, orders: 61 },
  { date: "Nov 18", clicks: 1418, impressions: 36800, orders: 58 },
  { date: "Nov 19", clicks: 1312, impressions: 33400, orders: 66 },
  { date: "Nov 20", clicks: 1486, impressions: 38900, orders: 68 },
  { date: "Nov 21", clicks: 1044, impressions: 28400, orders: 50 },
  { date: "Nov 22", clicks: 1128, impressions: 30200, orders: 48 },
  { date: "Nov 23", clicks: 1594, impressions: 41200, orders: 72 },
  { date: "Nov 24", clicks: 1488, impressions: 39400, orders: 77 },
  { date: "Nov 25", clicks: 1692, impressions: 42800, orders: 74 },
  { date: "Nov 26", clicks: 1584, impressions: 39800, orders: 81 },
  { date: "Nov 27", clicks: 1682, impressions: 41600, orders: 84 },
];

const PRODUCT_WINS = [
  {
    category: "Outdoor apparel",
    platform: "Shopify Plus",
    jump: "16% → 70%",
    detail:
      "Named in 70% of AI answers for waterproof jackets under $250, after we let ChatGPT’s crawler in and added barcodes to every jacket.",
    when: "ChatGPT · 15 weeks",
  },
  {
    category: "Espresso and kitchen",
    platform: "WooCommerce",
    jump: "4% → 49%",
    detail:
      "Now cited by Perplexity and ChatGPT, after we turned 640 customer reviews into answers on the product pages.",
    when: "Perplexity & ChatGPT · 11 weeks",
  },
  {
    category: "Trail footwear",
    platform: "BigCommerce",
    jump: "39% → 72%",
    detail:
      "In AI’s top three across 50 running-shoe questions, after we added weight, drop and sole details to every size and color.",
    when: "Top-3 share · 50 buyer prompts",
  },
  {
    category: "Clean skincare",
    platform: "Shopify Plus",
    jump: "7% → 40%",
    detail:
      "Shoppers from AI now convert 2.1x better, after we fixed feed prices that didn’t match the site and listed every ingredient.",
    when: "2.1x AI referral conversion",
  },
] as const;

const STACK_PLATFORMS = [
  { name: "Shopify", logo: "shopify" },
  { name: "WooCommerce", logo: "woocommerce" },
  { name: "BigCommerce", logo: "bigcommerce" },
  { name: "Magento", logo: "magento" },
  { name: "Squarespace", logo: "squarespace" },
  { name: "Wix", logo: "wix" },
  { name: "PrestaShop", logo: "prestashop" },
] as const;

const CHART_LEFT = 54;
const CHART_RIGHT = 846;
const CHART_TOP = 30;
const CHART_BOTTOM = 220;
const MAX_CLICKS = 1800;
const MAX_IMPRESSIONS = 45000;

const CHART_COORDS = DAILY_DATA.map((pt, idx) => {
  const x =
    CHART_LEFT + (idx / (DAILY_DATA.length - 1)) * (CHART_RIGHT - CHART_LEFT);
  const y =
    CHART_BOTTOM - (pt.clicks / MAX_CLICKS) * (CHART_BOTTOM - CHART_TOP);
  const impY =
    CHART_BOTTOM -
    (pt.impressions / MAX_IMPRESSIONS) * (CHART_BOTTOM - CHART_TOP);
  return {
    ...pt,
    idx,
    x: Number(x.toFixed(1)),
    y: Number(y.toFixed(1)),
    impY: Number(impY.toFixed(1)),
  };
});

const CLICKS_PATH = CHART_COORDS.map(
  (pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x} ${pt.y}`
).join(" ");
const IMPRESSIONS_PATH = CHART_COORDS.map(
  (pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x} ${pt.impY}`
).join(" ");

const LAUNCH_IDX = 24; // Sep 25
const LAUNCH_X = CHART_COORDS[LAUNCH_IDX].x;

export function ProofAndMetrics({
  showProductWins = true,
  showPlatforms = true,
}: {
  showProductWins?: boolean;
  showPlatforms?: boolean;
}) {
  const pathname = usePathname();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const hoveredPoint = hoverIdx !== null ? CHART_COORDS[hoverIdx] : null;
  const displayPoint = hoveredPoint ?? CHART_COORDS[CHART_COORDS.length - 1];

  function handlePointerMove(e: React.MouseEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 900;
    const clamped = Math.max(CHART_LEFT, Math.min(CHART_RIGHT, relX));
    const ratio = (clamped - CHART_LEFT) / (CHART_RIGHT - CHART_LEFT);
    const nextIdx = Math.round(ratio * (CHART_COORDS.length - 1));
    setHoverIdx(nextIdx);
  }

  return (
    <>
    <section className="iv-section relative bg-white">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <h2 className="iv-h2 text-[#0A0A0C]">
            Shoppers sent by AI arrive ready to buy.
          </h2>
          <p className="iv-body mt-6 max-w-xl">
            They&rsquo;ve already compared sizes, specs and prices in the chat.
            When your product page has the answers, they check out.
          </p>
        </div>

        <dl className="mt-16 grid grid-cols-1 border-t border-[#0A0A0C] sm:grid-cols-3">
          {STATS.map((stat, idx) => (
            <div
              key={stat.value}
              className={`flex flex-col-reverse justify-end border-b border-[#0A0A0C]/10 py-7 sm:border-b-0 ${
                idx > 0 ? "sm:border-l sm:pl-8" : ""
              } ${idx < STATS.length - 1 ? "sm:pr-8" : ""}`}
            >
              <dt className="mt-4 max-w-[260px] text-base leading-6 text-[#52525B]">
                {stat.label}
              </dt>
              <dd className="font-serif text-[3.25rem] leading-none tracking-[-0.035em] text-[#0A0A0C] tabular-nums sm:text-[4rem]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 border-t border-[#0A0A0C]/10 pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6">
            <div className="flex flex-wrap items-center gap-7 text-sm font-medium text-[#0A0A0C]">
              <span className="inline-flex items-center gap-2.5">
                <span className="inline-block h-1 w-6 bg-[#0A0A0C]" />
                Daily visits from AI
              </span>
              <span className="inline-flex items-center gap-2.5 text-[#52525B]">
                <span className="inline-block h-0.5 w-6 bg-[#0A0A0C]/45" />
                Times shown in AI answers
              </span>
            </div>

            <div className="flex items-center gap-5 text-sm text-[#0A0A0C] tabular-nums">
              <span className="text-[#52525B]">{displayPoint.date}</span>
              <span className="font-semibold">
                {displayPoint.clicks.toLocaleString()} clicks
              </span>
              <span className="text-[#52525B]">
                {(displayPoint.impressions / 1000).toFixed(1)}K views
              </span>
              <span className="font-semibold">
                {displayPoint.orders} orders
              </span>
            </div>
          </div>

          <svg
            viewBox="0 0 900 250"
            onMouseMove={handlePointerMove}
            onMouseLeave={() => setHoverIdx(null)}
            className="h-auto w-full cursor-crosshair overflow-visible select-none"
            role="img"
            aria-label="Daily AI referral clicks climbing from 58 to 1,682 clicks per day and AI shopping impressions climbing to 41.6K per day after starting IndexVerge"
          >
            {[
              { value: 1800, leftLabel: "1,800", rightLabel: "45K" },
              { value: 1200, leftLabel: "1,200", rightLabel: "30K" },
              { value: 600, leftLabel: "600", rightLabel: "15K" },
              { value: 0, leftLabel: "0", rightLabel: "0" },
            ].map((tick) => {
              const y =
                CHART_BOTTOM -
                (tick.value / MAX_CLICKS) * (CHART_BOTTOM - CHART_TOP);
              const isZero = tick.value === 0;
              return (
                <g key={tick.leftLabel}>
                  <line
                    x1={CHART_LEFT}
                    y1={y}
                    x2={CHART_RIGHT}
                    y2={y}
                    stroke="#0A0A0C"
                    strokeOpacity={isZero ? 0.5 : 0.18}
                    strokeWidth={isZero ? "1.5" : "1"}
                    strokeDasharray={isZero ? undefined : "2 6"}
                  />
                  <text
                    x={CHART_LEFT - 10}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-[#52525B] text-[13px]"
                  >
                    {tick.leftLabel}
                  </text>
                  <text
                    x={CHART_RIGHT + 10}
                    y={y + 4}
                    textAnchor="start"
                    className="fill-[#52525B] text-[13px]"
                  >
                    {tick.rightLabel}
                  </text>
                </g>
              );
            })}

            <line
              x1={LAUNCH_X}
              y1={CHART_TOP - 8}
              x2={LAUNCH_X}
              y2={CHART_BOTTOM}
              stroke="#0A0A0C"
              strokeWidth="1.5"
              strokeDasharray="2 4"
            />
            <rect
              x={LAUNCH_X + 8}
              y={CHART_TOP - 6}
              width="8"
              height="8"
              fill="#FACC15"
              stroke="#0A0A0C"
              strokeWidth="1"
            />
            <text
              x={LAUNCH_X + 22}
              y={CHART_TOP + 2}
              className="fill-[#0A0A0C] text-[13px] font-semibold"
            >
              IndexVerge starts
            </text>

            {/* Secondary Telemetry Series: Impressions in AI features (muted charcoal, sharp spikes) */}
            <motion.path
              d={IMPRESSIONS_PATH}
              fill="none"
              stroke="#0A0A0C"
              strokeOpacity="0.42"
              strokeWidth="2"
              strokeLinejoin="round"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8 }}
            />

            <motion.path
              d={CLICKS_PATH}
              fill="none"
              stroke="#0A0A0C"
              strokeWidth="3.25"
              strokeLinejoin="round"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Interactive Hover Crosshair — shown ONLY while hovering, never frozen at chart end */}
            {hoveredPoint && (
              <>
                <line
                  x1={hoveredPoint.x}
                  y1={CHART_TOP}
                  x2={hoveredPoint.x}
                  y2={CHART_BOTTOM}
                  stroke="#0A0A0C"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />
                <circle
                  cx={hoveredPoint.x}
                  cy={hoveredPoint.impY}
                  r="3.5"
                  fill="#FFFFFF"
                  stroke="#0A0A0C"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                />
                <circle
                  cx={hoveredPoint.x}
                  cy={hoveredPoint.y}
                  r="4.5"
                  fill="#FACC15"
                  stroke="#0A0A0C"
                  strokeWidth="2"
                />
              </>
            )}

            {/* Real Calendar X-Axis Dates */}
            {[
              { label: "Sep 01", idx: 0, anchor: "start" as const },
              { label: "Sep 25", idx: LAUNCH_IDX, anchor: "middle" as const },
              { label: "Oct 15", idx: 44, anchor: "middle" as const },
              { label: "Nov 05", idx: 65, anchor: "middle" as const },
              { label: "Nov 27", idx: CHART_COORDS.length - 1, anchor: "end" as const },
            ].map((axis) => (
              <text
                key={axis.label}
                x={CHART_COORDS[axis.idx].x}
                y={CHART_BOTTOM + 22}
                textAnchor={axis.anchor}
                className="fill-[#71717A] text-[13px]"
              >
                {axis.label}
              </text>
            ))}
          </svg>
          <p className="iv-label mt-4">
            Illustration of a typical catalog after fixes go live. Not one
            client&rsquo;s data.
          </p>
        </div>

        {showPlatforms && (
        <div className="mt-20">
          <p className="iv-label">Works with</p>
          <ul className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-5 xl:justify-between xl:gap-x-0">
            {STACK_PLATFORMS.map((platform) => (
              <li
                key={platform.name}
                className="flex items-center gap-3 text-xl font-medium leading-7 tracking-[-0.01em] text-[#0A0A0C]"
              >
                <StackPlatformLogo name={platform.logo} />
                <span>{platform.name}</span>
              </li>
            ))}
          </ul>
        </div>
        )}
      </div>
    </section>

    {showProductWins && (
      <section className="iv-section border-t border-[#0A0A0C]/10 bg-white">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="iv-h2 max-w-2xl text-[#0A0A0C]">
              What changed in four catalogs.
            </h2>
            <p className="max-w-[430px] pb-1 text-base leading-6 text-[#52525B]">
              Each number is the share of buyer questions where AI names the
              store or links to its product page. We ask the same ones every
              week.{" "}
              {pathname !== "/results" && (
                <Link href="/results" className="iv-link whitespace-nowrap">
                  See all results
                </Link>
              )}
            </p>
          </div>

          <ul className="mt-14 grid grid-cols-1 border-l border-t border-[#0A0A0C]/15 md:grid-cols-2">
            {PRODUCT_WINS.map((win) => (
              <li
                key={win.category}
                className="flex flex-col justify-between gap-10 border-b border-r border-[#0A0A0C]/15 bg-white p-6 transition-colors duration-150 hover:bg-[#FAFAFA] sm:p-8 lg:p-10"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-[#0A0A0C]">
                      <span
                        aria-hidden="true"
                        className="size-2.5 shrink-0 bg-[#FACC15] ring-1 ring-[#0A0A0C]"
                      />
                      <span>{win.category}</span>
                    </span>
                    <span className="font-mono text-xs text-[#71717A]">
                      {win.platform}
                    </span>
                  </div>

                  <p className="mt-9 inline-block font-serif text-[clamp(2.5rem,4.3vw,4rem)] font-medium leading-none tracking-[-0.03em] text-[#0A0A0C] underline decoration-[#FACC15] decoration-[3px] underline-offset-[6px] tabular-nums">
                    {win.jump}
                  </p>

                  <p className="mt-5 max-w-md text-[17px] leading-[1.55] text-[#27272A]">
                    {win.detail}
                  </p>
                </div>

                <p className="border-t border-[#0A0A0C]/10 pt-4 text-sm text-[#52525B]">
                  {win.when}
                </p>
              </li>
            ))}
          </ul>

          {pathname !== "/results" && (
            <div className="mt-10">
              <Link href="/results" className="iv-btn iv-btn-primary group">
                <span>See all results</span>
                <CtaArrow className="text-[#FACC15]" />
              </Link>
            </div>
          )}
        </div>
      </section>
    )}
    </>
  );
}

export function StackPlatformLogo({
  name,
}: {
  name:
    | "shopify"
    | "woocommerce"
    | "bigcommerce"
    | "magento"
    | "squarespace"
    | "wix"
    | "prestashop";
}) {
  switch (name) {
    case "shopify":
      return (
        <svg viewBox="0 0 256 292" className="h-7 w-auto shrink-0" fill="none" aria-hidden="true">
          <path
            d="M223.774 57.34c-.201-1.46-1.48-2.268-2.537-2.357-1.055-.088-23.383-1.743-23.383-1.743s-15.507-15.395-17.209-17.099c-1.703-1.703-5.029-1.185-6.32-.805-.19.056-3.388 1.043-8.678 2.68-5.18-14.906-14.322-28.604-30.405-28.604-.444 0-.901.018-1.358.044C129.31 3.407 123.644.779 118.75.779c-37.465 0-55.364 46.835-60.976 70.635-14.558 4.511-24.9 7.718-26.221 8.133-8.126 2.549-8.383 2.805-9.45 10.462C21.3 95.806.038 260.235.038 260.235l165.678 31.042 89.77-19.42S223.973 58.8 223.775 57.34zM156.49 40.848l-14.019 4.339c.005-.988.01-1.96.01-3.023 0-9.264-1.286-16.723-3.349-22.636 8.287 1.04 13.806 10.469 17.358 21.32zm-27.638-19.483c2.304 5.773 3.802 14.058 3.802 25.238 0 .572-.005 1.095-.01 1.624-9.117 2.824-19.024 5.89-28.953 8.966 5.575-21.516 16.025-31.908 25.161-35.828zm-11.131-10.537c1.617 0 3.246.549 4.805 1.622-12.007 5.65-24.877 19.88-30.312 48.297l-22.886 7.088C75.694 46.16 90.81 10.828 117.72 10.828z"
            fill="#95BF46"
          />
          <path
            d="M221.237 54.983c-1.055-.088-23.383-1.743-23.383-1.743s-15.507-15.395-17.209-17.099c-.637-.634-1.496-.959-2.394-1.099l-12.527 256.233 89.762-19.418S223.972 58.8 223.774 57.34c-.201-1.46-1.48-2.268-2.537-2.357"
            fill="#5E8E3E"
          />
          <path
            d="M135.242 104.585l-11.069 32.926s-9.698-5.176-21.586-5.176c-17.428 0-18.305 10.937-18.305 13.693 0 15.038 39.2 20.8 39.2 56.024 0 27.713-17.577 45.558-41.277 45.558-28.44 0-42.984-17.7-42.984-17.7l7.615-25.16s14.95 12.835 27.565 12.835c8.243 0 11.596-6.49 11.596-11.232 0-19.616-32.16-20.491-32.16-52.724 0-27.129 19.472-53.382 58.778-53.382 15.145 0 22.627 4.338 22.627 4.338"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "woocommerce":
      return (
        <svg viewBox="0 0 256 153" className="h-5 w-auto shrink-0" fill="none" aria-hidden="true">
          <path
            d="M23.759 0h208.378C245.325 0 256 10.675 256 23.863v79.541c0 13.188-10.675 23.863-23.863 23.863H157.41l10.257 25.118-45.109-25.118H23.863c-13.187 0-23.862-10.675-23.862-23.863V23.863C-.104 10.78 10.57 0 23.759 0z"
            fill="#9B5C8F"
          />
          <path
            d="M14.578 21.75c1.457-1.978 3.642-3.018 6.556-3.226 5.308-.417 8.326 2.08 9.054 7.492 3.226 21.75 6.764 40.17 10.51 55.259l22.79-43.395c2.082-3.955 4.684-6.036 7.806-6.244 4.579-.312 7.388 2.601 8.533 8.741 2.602 13.84 5.932 25.6 9.886 35.59 2.706-26.432 7.285-45.476 13.737-57.235 1.56-2.914 3.85-4.371 6.868-4.58 2.394-.207 4.579.521 6.556 2.082 1.977 1.561 3.018 3.538 3.226 5.932.104 1.873-.208 3.434-1.04 4.995-4.059 7.493-7.39 20.085-10.095 37.567-2.601 16.963-3.538 30.18-2.914 39.65.209 2.6-.208 4.89-1.248 6.868-1.25 2.289-3.122 3.538-5.516 3.746-2.706.208-5.515-1.04-8.221-3.85-9.678-9.887-17.379-24.664-22.998-44.332-6.765 13.32-11.76 23.31-14.986 29.97-6.14 11.76-11.343 17.796-15.714 18.108-2.81.208-5.203-2.186-7.284-7.18-5.307-13.633-11.031-39.962-17.17-78.986-.417-2.706.207-5.1 1.664-6.972zm223.636 16.338c-3.746-6.556-9.262-10.51-16.65-12.072-1.978-.416-3.85-.624-5.62-.624-9.99 0-18.107 5.203-24.455 15.61-5.412 8.845-8.117 18.627-8.117 29.346 0 8.013 1.665 14.881 4.995 20.605 3.746 6.556 9.262 10.51 16.65 12.071 1.977.417 3.85.625 5.62.625 10.094 0 18.211-5.203 24.455-15.61 5.411-8.95 8.117-18.732 8.117-29.45.104-8.117-1.665-14.882-4.995-20.501zm-13.112 28.826c-1.457 6.868-4.059 11.967-7.91 15.401-3.017 2.706-5.827 3.85-8.428 3.33-2.498-.52-4.58-2.705-6.14-6.764-1.25-3.226-1.873-6.452-1.873-9.47 0-2.601.208-5.203.728-7.596.937-4.267 2.706-8.43 5.515-12.384 3.435-5.1 7.077-7.18 10.823-6.452 2.498.52 4.58 2.706 6.14 6.764 1.249 3.226 1.873 6.452 1.873 9.47 0 2.706-.208 5.307-.728 7.7zm-52.033-28.826c-3.746-6.556-9.366-10.51-16.65-12.072-1.977-.416-3.85-.624-5.62-.624-9.99 0-18.107 5.203-24.455 15.61-5.411 8.845-8.117 18.627-8.117 29.346 0 8.013 1.665 14.881 4.995 20.605 3.746 6.556 9.262 10.51 16.65 12.071 1.978.417 3.85.625 5.62.625 10.094 0 18.211-5.203 24.455-15.61 5.412-8.95 8.117-18.732 8.117-29.45 0-8.117-1.665-14.882-4.995-20.501zm-13.216 28.826c-1.457 6.868-4.059 11.967-7.909 15.401-3.018 2.706-5.828 3.85-8.43 3.33-2.497-.52-4.578-2.705-6.14-6.764-1.248-3.226-1.872-6.452-1.872-9.47 0-2.601.208-5.203.728-7.596.937-4.267 2.706-8.43 5.516-12.384 3.434-5.1 7.076-7.18 10.822-6.452 2.498.52 4.58 2.706 6.14 6.764 1.25 3.226 1.873 6.452 1.873 9.47.105 2.706-.208 5.307-.728 7.7z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "bigcommerce":
      return (
        <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" aria-hidden="true">
          <path
            fill="#121118"
            d="M12.645 13.663h3.027c.861 0 1.406-.474 1.406-1.235 0-.717-.545-1.234-1.406-1.234h-3.027c-.1 0-.187.086-.187.172v2.125c.015.1.086.172.187.172zm0 4.896h3.128c.961 0 1.535-.488 1.535-1.35 0-.746-.545-1.35-1.535-1.35h-3.128c-.1 0-.187.087-.187.173v2.34c.015.115.086.187.187.187zM23.72.053l-8.953 8.93h1.464c2.281 0 3.63 1.435 3.63 3 0 1.235-.832 2.14-1.722 2.541-.143.058-.143.259.014.316 1.033.402 1.765 1.48 1.765 2.742 0 1.78-1.19 3.202-3.5 3.202h-6.342c-.1 0-.187-.086-.187-.172V13.85L.062 23.64c-.13.13-.043.359.143.359h23.631a.16.16 0 0 0 .158-.158V.182c.043-.158-.158-.244-.273-.13z"
          />
        </svg>
      );
    case "magento":
      return (
        <svg viewBox="1.5 1.8 30.6 36.2" className="h-7 w-auto shrink-0" fill="none" aria-hidden="true">
          <path
            d="M18.753 12.797v20.001L16.786 34l-1.967-1.207v-19.98l-5.098 3.138v17.104l7.064 4.323 7.125-4.354V15.94l-5.157-3.143zM16.786 2.266L1.929 11.268v17.106l3.859 2.272V13.54L16.79 6.85l11.013 6.68.046.026-.006 17.066 3.821-2.248V11.268L16.786 2.266z"
            fill="#F37B20"
          />
          <path
            d="M31.664 11.267L16.788 2.266 1.929 11.267l3.857 2.273L16.79 6.85l11.059 6.706 3.815-2.289zm-12.911 1.529v6.307l5.158-3.164-5.158-3.143zm-9.031 3.156l5.096 3.112v-6.251l-5.096 3.139z"
            fill="#FAB37C"
          />
        </svg>
      );
    case "squarespace":
      return (
        <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" aria-hidden="true">
          <path
            fill="#0A0A0C"
            d="M22.655 8.719c-1.802-1.801-4.726-1.801-6.564 0l-7.351 7.35c-.45.45-.45 1.2 0 1.65.45.449 1.2.449 1.65 0l7.351-7.351c.899-.899 2.362-.899 3.264 0 .9.9.9 2.364 0 3.264l-7.239 7.239c.9.899 2.362.899 3.263 0l5.589-5.589c1.836-1.838 1.836-4.763.037-6.563zm-2.475 2.437c-.451-.45-1.201-.45-1.65 0l-7.354 7.389c-.9.899-2.361.899-3.262 0-.45-.45-1.2-.45-1.65 0s-.45 1.2 0 1.649c1.801 1.801 4.726 1.801 6.564 0l7.351-7.35c.449-.487.449-1.239.001-1.688zm-2.439-7.35c-1.801-1.801-4.726-1.801-6.564 0l-7.351 7.351c-.45.449-.45 1.199 0 1.649s1.2.45 1.65 0l7.395-7.351c.9-.899 2.371-.899 3.27 0 .451.45 1.201.45 1.65 0 .421-.487.421-1.199-.029-1.649h-.021zm-2.475 2.437c-.45-.45-1.2-.45-1.65 0l-7.351 7.389c-.899.9-2.363.9-3.265 0-.9-.899-.9-2.363 0-3.264l7.239-7.239c-.9-.9-2.362-.9-3.263 0L1.35 8.719c-1.8 1.8-1.8 4.725 0 6.563 1.801 1.801 4.725 1.801 6.564 0l7.35-7.351c.451-.488.451-1.238 0-1.688h.002z"
          />
        </svg>
      );
    case "wix":
      return (
        <svg viewBox="-0.5 6.8 25 10.4" className="h-[19px] w-auto shrink-0" fill="none" aria-hidden="true">
          <path
            fill="#0C6EFC"
            d="m0 7.354 2.113 9.292h.801a1.54 1.54 0 0 0 1.506-1.218l1.351-6.34a.171.171 0 0 1 .167-.137c.08 0 .15.058.167.137l1.352 6.34a1.54 1.54 0 0 0 1.506 1.218h.805l2.113-9.292h-.565c-.62 0-1.159.43-1.296 1.035l-1.26 5.545-1.106-5.176a1.76 1.76 0 0 0-2.19-1.324c-.639.176-1.113.716-1.251 1.365l-1.094 5.127-1.26-5.537A1.33 1.33 0 0 0 .563 7.354H0zm13.992 0a.951.951 0 0 0-.951.95v8.342h.635a.952.952 0 0 0 .951-.95V7.353h-.635zm1.778 0 3.158 4.66-3.14 4.632h1.325c.368 0 .712-.181.918-.486l1.756-2.59a.12.12 0 0 1 .197 0l1.754 2.59c.206.305.55.486.918.486h1.326l-3.14-4.632L24 7.354h-1.326c-.368 0-.712.181-.918.486l-1.772 2.617a.12.12 0 0 1-.197 0L18.014 7.84a1.108 1.108 0 0 0-.918-.486H15.77z"
          />
        </svg>
      );
    case "prestashop":
      return (
        <svg viewBox="0 0 24 24" className="size-7 shrink-0" fill="none" aria-hidden="true">
          <circle cx="11.55" cy="12.55" r="10.4" fill="#FFFFFF" />
          <path
            fill="#DF0067"
            d="M11.558 1.034C5.174 1.034 0 6.21 0 12.592c0 1.258.201 2.47.574 3.597l.002-.007a12.415 12.415 0 01.53-1.787l.011-.03c.085-.222.179-.442.277-.66l.084-.181c.08-.171.165-.34.253-.507.036-.068.07-.136.108-.203.02-.038.044-.073.064-.11.094-.166.19-.332.29-.493l.075-.114c.125-.195.256-.386.393-.573l.035-.05c.144-.193.295-.38.451-.563l.1-.118c.155-.177.315-.35.481-.517l.099-.097a10.321 10.321 0 01.546-.503c.74-2.48 3.005-4.285 5.686-4.285 1.079 0 2.152.31 3.071.873a6.017 6.017 0 012.211 2.407l.007.015.04.074v.003l.004.002a9.925 9.925 0 011.567 1.198c.04.037.081.071.12.109.002 0 .006.005.007.006l-.002-.006-.001-.004v-.003l.042-.084c.377-2.384 1.43-4.102 2.67-4.102.934 0 1.762.975 2.276 2.476l.005.016.001.002c.145.158.287.331.424.521l.007.01.021.067-.02-.078c-1.542-4.569-5.863-7.857-10.952-7.857zM9.927 5.477C7.586 5.52 5.34 7.132 4.574 9.365l-.012.034a10.14 10.14 0 011.315-.895c2.806-1.656 6.479-1.646 9.278.016-.895-1.653-2.631-2.819-4.5-3.004a5.14 5.14 0 00-.728-.039zm9.834.5a1.36 1.36 0 00-.39.067c-1.265.562-1.719 2.073-2.031 3.303l-.016.072c.365-.62.808-1.215 1.396-1.642.835-.687 2.105-.655 2.916.053.308.326.141.008.031-.22-.342-.75-1.025-1.653-1.906-1.634zM21.67 7.98zm-9.32.335l-1.07 3.27-.002.005-.006.002-4.498 1.112h-.009l4.456 1.087c.105.11.227.205.36.28h.002c.042.024.085.045.129.065l.01.005c.041.018.083.033.126.047l.021.008c.04.013.08.023.12.032l.033.008a1.677 1.677 0 00.318.033 1.546 1.546 0 001.43-.948c.08-.186.123-.39.123-.604v-.011l-.001-.012c-.001-.054-.004-.107-.01-.16l-.001-.002a1.506 1.506 0 00-.026-.153l-.001-.004a1.511 1.511 0 00-.096-.288v-.003a1.521 1.521 0 00-.348-.49v-.003zm3.148.626c.048 1.008.036 2.046-.1 3.057-.17 2.018-1.19 3.798-1.972 5.616l-.03.08-.035.086c1.51-1.522 3.17-3.04 3.969-5.082.383-.636.118-1.342-.115-1.976-.17-.877-1.069-1.278-1.717-1.781zm6.172.572l-.588 2.688a1.764 1.764 0 00-.047.2c-.002.02-.007.04-.01.06a1.76 1.76 0 00-.016.222l-.002.031h.003c0 .628.297 1.136.663 1.137a.41.41 0 00.182-.045l.027-.015a.537.537 0 00.07-.047c.013-.01.024-.022.036-.033a.752.752 0 00.137-.168l.03-.054a1.23 1.23 0 00.052-.108l.017-.04c.02-.053.038-.108.053-.166l.002-.002.001-.003.404-.451-.407-.456v.001l-.02-.063zm-4.381.856c.69 1.716.85 3.707.091 5.43-.49 1.368-1.587 2.463-1.874 3.905.73.115 1.468.176 2.21.186 2.166.029 4.332-.42 6.284-1.365-2.04-2.869-4.121-5.755-6.711-8.156zm-4.948.977a.583.583 0 110 1.166.583.583 0 010-1.166zm9.352.37c.138 0 .249.19.249.426s-.111.426-.249.426c-.137 0-.248-.19-.248-.426 0-.235.11-.426.248-.426zm-4.044.184c-.016.112-.033.209-.05.29l-.006.023c-.01.05-.022.094-.033.128-.48 1.417-1.275 2.52-2.36 3.697-.147.16-.301.32-.459.484a58.883 58.883 0 01-1.196 1.205c-.112.11-.259.261-.425.436-.103.287-.22.61-.318.95-.044-.016-.086-.031-.131-.049-2.108-.815-3.519-1.904-3.519-1.904s1.086 1.414 2.915 2.74c.177.129.351.24.522.339-.075 1.194.452 2.34 2.83 2.682a4.81 4.81 0 001.228.008l-.01-.029a.062.062 0 00-.004-.01s-.167-.133-.379-.377a3.842 3.842 0 01-.584-.897 3.382 3.382 0 01-.266-.862 3.176 3.176 0 01-.006-.972c.017-.12.04-.241.072-.366.093-.374.255-.772.507-1.192l.002-.003.241-.404c1.103-1.86 1.797-3.275 1.506-5.441a8.943 8.943 0 00-.078-.476zm4.668.576zm.013.203l.003.036v.01c0 .013-.003.025-.003.038 0-.014.003-.028.003-.043 0-.014-.002-.026-.003-.04zm-.012.275v.001l-.002.01-.002.014.004-.025zm1.353 5.928c-2.553 1.138-5.44 1.44-8.192 1.007-.14 1.108.384 2.218 1.214 2.93l.012.01c2.703-.433 4.975-2.168 6.966-3.946z"
          />
        </svg>
      );
  }
}
