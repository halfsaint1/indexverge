"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo, BrandWordmark } from "./BrandLogo";
import { CtaArrow } from "./CtaArrow";
import { PlanCtaLink } from "./PlanCtaLink";

const NAV_LINKS = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Results", href: "/results" },
  { label: "The $500 report", href: "/report" },
  { label: "Pricing", href: "/pricing" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="relative z-30">
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <BrandLogo className="size-9 shrink-0" surface="light" />
          <BrandWordmark surface="light" />
        </Link>

        <div className="hidden items-center gap-9 lg:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`whitespace-nowrap text-[15px] font-medium text-[#0A0A0C] transition-colors duration-150 ${
                    isActive
                      ? "underline decoration-[#FACC15] decoration-2 underline-offset-[6px]"
                      : "hover:text-[#52525B]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <PlanCtaLink
            planId="founding"
            className="iv-btn iv-btn-primary iv-btn-sm group whitespace-nowrap"
          >
            <span>Get started</span>
            <CtaArrow className="text-[#FACC15]" />
          </PlanCtaLink>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="inline-flex size-11 items-center justify-center border border-[#0A0A0C]/15 bg-white text-[#0A0A0C] transition-colors hover:bg-[#F4F4F5] lg:hidden"
        >
          {mobileOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="index-dot-grid border-y border-[#0A0A0C]/10 px-5 pb-6 pt-2 sm:px-8 lg:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-[#0A0A0C]/10"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`py-4 text-lg font-medium text-[#0A0A0C] ${
                    isActive
                      ? "underline decoration-[#FACC15] decoration-2 underline-offset-4"
                      : ""
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4">
            <PlanCtaLink
              planId="founding"
              onClick={() => setMobileOpen(false)}
              className="iv-btn iv-btn-primary group flex w-full"
            >
              <span>Get started</span>
              <CtaArrow className="text-[#FACC15]" />
            </PlanCtaLink>
          </div>
        </div>
      )}
    </header>
  );
}
