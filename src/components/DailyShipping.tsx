import React from "react";
import Link from "next/link";

interface DailyItem {
  day: string;
  title: string;
  detail: string;
  status: string;
}

const DAILY_ITEMS: DailyItem[] = [
  {
    day: "Monday",
    title: "ChatGPT can see your jackets again.",
    detail:
      "Your Cloudflare settings were turning away ChatGPT’s and Perplexity’s crawlers. We let them in and checked that every product page loads for them.",
    status: "Checked, live at 10:15 am",
  },
  {
    day: "Tuesday",
    title: "Your 25 best sellers now list weight and size.",
    detail:
      "We replaced internal product names with the words shoppers actually type, and added the specs and barcodes AI looks for.",
    status: "Checked, live at 2:40 pm",
  },
  {
    day: "Wednesday",
    title: "“Does it run small?” now has an answer on the page.",
    detail:
      "We pulled the sizing and care questions customers keep asking from your reviews, and answered them on the product page.",
    status: "Checked, live at 11:05 am",
  },
  {
    day: "Thursday",
    title: "Google Shopping stopped showing the wrong price.",
    detail:
      "Fourteen products had one price on your site and another in your Google feed. They match now, and so does stock.",
    status: "Checked, live at 4:20 pm",
  },
  {
    day: "Friday",
    title: "Named in 31 of 50 answers, up from 22.",
    detail:
      "We asked ChatGPT, Perplexity and Google 50 buying questions, and sent you a short note on where you showed up and what it sold.",
    status: "Sent at 3:00 pm",
  },
];

export function DailyShipping() {
  return (
    <section
      id="daily-shipping"
      className="iv-section relative scroll-mt-16 border-t border-[#0A0A0C]/10 bg-white"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <h2 className="iv-h2 text-[#0A0A0C]">One week on your store.</h2>
            <p className="iv-body mt-6 max-w-md">
              Here&rsquo;s what a typical week looks like. You get a short note
              each day saying what changed. No status calls, no slide decks.
            </p>
            <Link
              href="/how-it-works"
              className="iv-link mt-8 inline-block text-base"
            >
              What we check before anything goes live
            </Link>
          </div>

          <ol className="border-t border-[#0A0A0C] lg:col-span-7">
            {DAILY_ITEMS.map((item) => (
              <li
                key={item.day}
                className="grid grid-cols-1 gap-3 border-b border-[#0A0A0C]/10 py-8 sm:grid-cols-[120px_1fr] sm:gap-8"
              >
                <p className="pt-1 text-[15px] font-semibold text-[#0A0A0C]">
                  {item.day}
                </p>
                <div>
                  <h3 className="iv-h3 text-[#0A0A0C]">{item.title}</h3>
                  <p className="iv-body mt-3">{item.detail}</p>
                  <p className="mt-4 text-sm font-medium text-[#0A0A0C]">
                    {item.status}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
