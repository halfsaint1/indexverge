import React from "react";
import { Navbar } from "./Navbar";
import { WorkModeSwitch } from "./WorkModeSwitch";
import { CtaArrow } from "./CtaArrow";
import { PlanCtaLink } from "./PlanCtaLink";
import { EngineLogo } from "./ThreeStepBand";
import { MatrixCells } from "./MatrixCells";

const SAMPLE_ANSWERS = [
  {
    engine: "ChatGPT",
    logo: "chatgpt",
    answer: "Recommends the NorthPeak Alpine Shell, $279",
    rank: "1st",
  },
  {
    engine: "Perplexity",
    logo: "perplexity",
    answer: "Cites NorthPeak’s size and weight table",
    rank: "1st",
  },
  {
    engine: "Google AI Mode",
    logo: "google",
    answer: "Lists the Alpine Shell with price and stock",
    rank: "2nd",
  },
] as const;

export function Hero() {
  return (
    <section className="index-dot-grid relative overflow-x-clip border-b border-[#0A0A0C]/10">
      <Navbar />
      <MatrixCells variant="hero" />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 pb-24 pt-6 sm:px-8 sm:pb-32 sm:pt-10 lg:px-12">
        <WorkModeSwitch active="done-for-you" />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="font-serif text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0A0A0C] sm:text-[3.75rem] lg:text-[4.25rem] xl:text-[5rem]">
              <span className="block sm:whitespace-nowrap">Be the product</span>
              <span className="block">
                <span className="underline decoration-[#FACC15] decoration-[0.09em] underline-offset-[0.12em]">
                  AI picks.
                </span>
              </span>
            </h1>

            <p className="mt-8 max-w-[680px] font-sans text-[1.125rem] font-semibold leading-[1.4] tracking-[-0.02em] text-[#0A0A0C] lg:text-[1.0625rem] xl:text-[1.25rem]">
              <span className="lg:block lg:whitespace-nowrap">
                We fix the product data ChatGPT, Perplexity and Google read,
              </span>{" "}
              <span className="lg:block lg:whitespace-nowrap">
                so they recommend your store when shoppers ask what to buy.
              </span>
            </p>

            <p className="iv-body mt-5 max-w-[580px]">
              Every weekday we fix one thing that stops AI from recommending
              you: a blocked crawler, a missing size, a price that doesn&rsquo;t
              match your feed. A person checks it before it goes live.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PlanCtaLink
                planId="founding"
                className="iv-btn iv-btn-primary group"
              >
                <span>Get started</span>
                <CtaArrow className="text-[#FACC15]" />
              </PlanCtaLink>

              <a href="#checker" className="iv-btn iv-btn-ghost">
                Check my store for free
              </a>
            </div>
          </div>

          <figure className="border border-[#0A0A0C]/15 bg-white p-6 shadow-[0_12px_32px_-16px_rgba(10,10,12,0.08)] sm:p-8 lg:col-span-5">
            <p className="iv-label">A shopper asks</p>
            <blockquote className="mt-3 font-serif text-[1.75rem] leading-[1.2] tracking-[-0.015em] text-[#0A0A0C] sm:text-[2rem]">
              &ldquo;Best waterproof hiking jacket under $300?&rdquo;
            </blockquote>

            <ul className="mt-8 border-t border-[#0A0A0C]">
              {SAMPLE_ANSWERS.map((row) => (
                <li
                  key={row.engine}
                  className="grid grid-cols-[24px_1fr_auto] items-start gap-x-4 border-b border-[#0A0A0C]/10 py-5 last:border-b-0 last:pb-0"
                >
                  <EngineLogo name={row.logo} className="mt-0.5 size-5" />
                  <div>
                    <p className="text-[15px] font-semibold text-[#0A0A0C]">
                      {row.engine}
                    </p>
                    <p className="mt-1 text-base leading-6 text-[#52525B]">
                      {row.answer}
                    </p>
                  </div>
                  <span className="font-serif text-2xl leading-none text-[#0A0A0C] tabular-nums">
                    {row.rank}
                  </span>
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </div>
    </section>
  );
}
