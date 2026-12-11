import React from "react";
import Link from "next/link";
import { BrandLogo, BrandWordmark } from "./BrandLogo";
import { CtaArrow } from "./CtaArrow";
import { PlanCtaLink } from "./PlanCtaLink";
import { MatrixCells } from "./MatrixCells";

const FOOTER_LINKS = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Results", href: "/results" },
  { label: "The $500 report", href: "/report" },
  { label: "Pricing", href: "/pricing" },
  { label: "Free store check", href: "/#checker" },
] as const;

export function Footer() {
  return (
    <footer className="index-dot-grid-ink relative overflow-x-clip border-t border-white/15 text-white">
      <MatrixCells variant="footer" />
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 pb-12 pt-28 sm:px-8 sm:pt-36 lg:px-12">
        <div className="border-b border-white/15 pb-20">
          <h2 className="iv-h2 max-w-4xl text-white">
            Next time someone asks ChatGPT what to buy, make it your product.
          </h2>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            <PlanCtaLink
              planId="founding"
              className="iv-btn iv-btn-gold group shrink-0"
            >
              <span>Get started</span>
              <CtaArrow className="text-[#0A0A0C]" />
            </PlanCtaLink>

            <Link
              href="/#checker"
              className="text-base font-medium text-white underline decoration-white/40 underline-offset-[6px] transition-colors hover:decoration-white"
            >
              Check my store for free
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <BrandLogo className="size-8 shrink-0" surface="dark" />
            <BrandWordmark surface="dark" />
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[15px] text-[#D4D4D8]"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="mailto:hello@indexverge.com"
              className="transition-colors hover:text-white"
            >
              hello@indexverge.com
            </a>
          </nav>

          <p className="text-sm text-[#A1A1AA] tabular-nums">© 2026 IndexVerge</p>
        </div>
      </div>
    </footer>
  );
}
