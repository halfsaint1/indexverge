"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface CostLineItem {
  id: string;
  label: string;
  detail: string;
  freelancerCost: number;
  agencyCost: number;
}

const COST_ITEMS: CostLineItem[] = [
  {
    id: "sku-copy",
    label: "Rewriting your best-selling product pages",
    detail: "Up to 50 a month",
    freelancerCost: 2400,
    agencyCost: 4800,
  },
  {
    id: "schema",
    label: "Product data AI can read",
    detail: "Checked on a staging copy first",
    freelancerCost: 1400,
    agencyCost: 3200,
  },
  {
    id: "feed-parity",
    label: "Google Shopping feed kept in sync",
    detail: "Price, stock and shipping",
    freelancerCost: 1100,
    agencyCost: 2600,
  },
  {
    id: "guides",
    label: "Buying guides and comparison pages",
    detail: "For shoppers still deciding",
    freelancerCost: 900,
    agencyCost: 2400,
  },
  {
    id: "crawl-fixes",
    label: "Crawler and indexing checks",
    detail: "Every day",
    freelancerCost: 1200,
    agencyCost: 2900,
  },
  {
    id: "tracking",
    label: "Weekly AI answers and sales report",
    detail: "50 questions, 6 AI engines",
    freelancerCost: 650,
    agencyCost: 1600,
  },
];

const GRID_COLUMNS =
  "grid grid-cols-[minmax(0,1.7fr)_repeat(3,minmax(0,0.8fr))] gap-3";

function formatCurrency(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

/** Agency and freelancer market-rate comparison against the flat $2,500/mo plan. */
export function PricingCostCalculator() {
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(COST_ITEMS.map((item) => [item.id, true])),
  );

  const freelancerTotal = COST_ITEMS.reduce(
    (sum, item) => sum + (selectedIds[item.id] ? item.freelancerCost : 0),
    0,
  );
  const agencyTotal = COST_ITEMS.reduce(
    (sum, item) => sum + (selectedIds[item.id] ? item.agencyCost : 0),
    0,
  );

  function toggleItem(id: string) {
    setSelectedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <section
      id="compare-cost"
      className="iv-section border-t border-[#0A0A0C]/10 bg-[#F7F7F5]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="iv-h2 text-[#0A0A0C]">
              What this would cost you elsewhere.
            </h2>

            <p className="iv-body mt-6">
              We priced each part of the plan at going rates. An ecommerce SEO
              agency would bill about{" "}
              <span className="font-semibold text-[#0A0A0C]">$17,500</span> a
              month for the same work. Freelancers, about{" "}
              <span className="font-semibold text-[#0A0A0C]">$7,650</span>,
              plus your time managing them.
            </p>

            <p className="iv-body mt-4">
              Don&rsquo;t need something? Untick it and watch their totals
              drop. Ours doesn&rsquo;t move.
            </p>

            <details className="group mt-8 border-y border-[#0A0A0C]/15 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-[#0A0A0C] marker:hidden">
                <span>How we got these numbers</span>
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#52525B] transition-transform duration-150 group-open:rotate-180"
                />
              </summary>
              <ul className="mt-5 space-y-4 text-base leading-7 text-[#52525B]">
                <li>
                  <strong className="font-semibold text-[#0A0A0C]">
                    Product pages.
                  </strong>{" "}
                  Up to 50 rewrites a month, based on real reviews and specs.
                  About 30 to 60 minutes each, at $75 an hour freelance or $150
                  at an agency.
                </li>
                <li>
                  <strong className="font-semibold text-[#0A0A0C]">
                    Product data.
                  </strong>{" "}
                  Price, stock, barcodes and FAQs in the format AI reads,
                  tested on a staging copy before it goes on your store.
                </li>
                <li>
                  <strong className="font-semibold text-[#0A0A0C]">
                    Google Shopping feed.
                  </strong>{" "}
                  Titles, barcodes, stock and sizes kept in line, so products
                  stop dropping out of Shopping.
                </li>
                <li>
                  <strong className="font-semibold text-[#0A0A0C]">
                    Tracking.
                  </strong>{" "}
                  50 buying questions a week across ChatGPT, Perplexity and
                  Google, matched against orders in GA4.
                </li>
              </ul>
            </details>
          </div>

          <div className="lg:col-span-7">
            <div
              role="region"
              aria-labelledby="receipt-heading"
              className="border border-[#0A0A0C]/15 bg-white"
            >
              <p id="receipt-heading" className="sr-only">
                Monthly cost comparison. Untick an item to remove it from the
                freelancer and agency totals.
              </p>

              <div
                className={`${GRID_COLUMNS} items-end border-b border-[#0A0A0C] px-5 py-4 text-sm font-medium text-[#52525B] sm:px-7`}
              >
                <span>Each month</span>
                <span className="text-right">Freelancers</span>
                <span className="text-right">Agency</span>
                <span className="text-right font-semibold text-[#0A0A0C]">
                  IndexVerge
                </span>
              </div>

              <div className="divide-y divide-[#0A0A0C]/10">
                {COST_ITEMS.map((item) => {
                  const checked = Boolean(selectedIds[item.id]);
                  return (
                    <label
                      key={item.id}
                      className={`${GRID_COLUMNS} cursor-pointer items-center px-5 py-4 transition-colors hover:bg-[#F7F7F5] sm:px-7 ${
                        checked ? "opacity-100" : "opacity-45"
                      }`}
                    >
                      <span className="flex items-start gap-3 pr-2">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleItem(item.id)}
                          className="mt-1 size-4 shrink-0 cursor-pointer accent-[#0A0A0C]"
                        />
                        <span>
                          <span className="block text-[15px] font-semibold leading-5 text-[#0A0A0C]">
                            {item.label}
                          </span>
                          <span className="mt-1 block text-sm text-[#52525B]">
                            {item.detail}
                          </span>
                        </span>
                      </span>

                      <span
                        className={`text-right text-[15px] tabular-nums ${
                          checked
                            ? "text-[#52525B]"
                            : "text-[#A1A1AA] line-through"
                        }`}
                      >
                        {formatCurrency(item.freelancerCost)}
                      </span>

                      <span
                        className={`text-right text-[15px] tabular-nums ${
                          checked
                            ? "text-[#52525B]"
                            : "text-[#A1A1AA] line-through"
                        }`}
                      >
                        {formatCurrency(item.agencyCost)}
                      </span>

                      <span className="text-right text-[15px] font-medium text-[#0A0A0C]">
                        Included
                      </span>
                    </label>
                  );
                })}
              </div>

              <div
                className={`${GRID_COLUMNS} items-baseline border-t border-[#0A0A0C] px-5 py-5 sm:px-7`}
              >
                <span className="text-[15px] font-semibold text-[#0A0A0C]">
                  Total
                </span>
                <span className="text-right font-serif text-xl text-[#52525B] tabular-nums sm:text-2xl">
                  {formatCurrency(freelancerTotal)}
                </span>
                <span className="text-right font-serif text-xl text-[#52525B] tabular-nums sm:text-2xl">
                  {formatCurrency(agencyTotal)}
                </span>
                <span className="text-right font-serif text-2xl text-[#0A0A0C] tabular-nums sm:text-[1.75rem]">
                  $2,500
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
