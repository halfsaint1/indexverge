import React from "react";
import Link from "next/link";
import { EXTERNAL_DIAGNOSTIC_URL } from "@/lib/offers";
import { CtaArrow } from "./CtaArrow";
import { PlanCtaLink } from "./PlanCtaLink";

const INCLUDED_ITEMS = [
  "A fix on your store every weekday, checked by a person",
  "Crawler settings watched, so ChatGPT and Perplexity can always get in",
  "Your Google Shopping feed kept in line with your site",
  "Customer questions answered on your product pages",
  "A Friday note: 50 buying questions, and what AI sent you in sales",
] as const;

export function PricingBand() {
  const diagnosticHref = EXTERNAL_DIAGNOSTIC_URL.startsWith("http")
    ? EXTERNAL_DIAGNOSTIC_URL
    : "/report";
  const isDiagExternal = diagnosticHref.startsWith("http");

  return (
    <section
      id="pricing"
      className="index-dot-grid iv-section relative scroll-mt-16 overflow-x-clip border-t border-[#0A0A0C]/10"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <p className="iv-label">Done for you</p>
            <p className="iv-price mt-6 text-[#0A0A0C]">$2,500</p>
            <p className="iv-lead mt-4">a month.</p>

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
          </div>

          <div className="lg:col-span-6">
            <p className="iv-label">Every month</p>

            <ul className="mt-5 border-t border-[#0A0A0C]">
              {INCLUDED_ITEMS.map((item) => (
                <li
                  key={item}
                  className="border-b border-[#0A0A0C]/10 py-5 text-lg leading-7 text-[#0A0A0C]"
                >
                  {item}
                </li>
              ))}
            </ul>

            <p className="iv-body mt-8">
              Not ready?{" "}
              {isDiagExternal ? (
                <a
                  href={diagnosticHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="iv-link"
                >
                  Get the $500 report first
                </a>
              ) : (
                <Link href={diagnosticHref} className="iv-link">
                  Get the $500 report first
                </Link>
              )}
              . Hire us within 30 days and it comes off your first month.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
