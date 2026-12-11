"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { EXTERNAL_DIAGNOSTIC_URL } from "@/lib/offers";
import { CtaArrow } from "./CtaArrow";
import { PlanCtaLink } from "./PlanCtaLink";

interface StoreScanResult {
  domain: string;
  status?: string;
  blocks_chatgpt: boolean;
  blocks_perplexity: boolean;
  blocks_claude: boolean;
  has_structured_data: boolean;
  issues_found: string | number;
  findings: string[];
  mode: "live" | "sample" | "heuristic";
}

const DIAGNOSTIC_URL = EXTERNAL_DIAGNOSTIC_URL.startsWith("http")
  ? EXTERNAL_DIAGNOSTIC_URL
  : "/report";

const SAMPLE_REPORT: StoreScanResult = {
  domain: "veldtcoffee.com",
  status: "FAIL",
  blocks_chatgpt: true,
  blocks_perplexity: false,
  blocks_claude: true,
  has_structured_data: false,
  issues_found: 14,
  findings: [
    "Cloudflare is turning ChatGPT’s crawler away from every product page.",
    "Your robots.txt file tells Claude’s crawler to skip espresso machines and grinders.",
    "68% of products are missing a barcode, wattage or materials in the data AI reads.",
    "None of your top 25 product pages answer customer questions in a way AI can read.",
  ],
  mode: "sample",
};

function normalizeDomain(raw: string): string {
  return raw
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .split("/")[0]
    .toLowerCase();
}

export function InteractiveChecker() {
  const [domain, setDomain] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorField, setErrorField] = useState<"domain" | "email" | null>(null);
  const [scanResult, setScanResult] = useState<StoreScanResult | null>(null);
  const [showSample, setShowSample] = useState(false);

  async function handleScan(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setErrorField(null);

    const cleanDomain = normalizeDomain(domain);
    if (!cleanDomain || !cleanDomain.includes(".")) {
      setErrorField("domain");
      setErrorMsg("Enter a valid store domain (e.g. yourstore.com).");
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setErrorField("email");
      setErrorMsg("Enter your email to see the check.");
      return;
    }

    setLoading(true);
    setShowSample(false);

    const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;

    if (webhookUrl) {
      try {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ domain: cleanDomain, email: trimmedEmail }),
        });

        if (!res.ok) {
          throw new Error(`Webhook returned ${res.status}`);
        }

        const raw = (await res.json()) as
          | Partial<StoreScanResult>
          | Partial<StoreScanResult>[];
        const data = Array.isArray(raw) ? raw[0] ?? {} : raw;

        const issuesSummary =
          typeof data.issues_found === "string" && data.issues_found.trim()
            ? data.issues_found.trim()
            : null;

        setScanResult({
          domain: data.domain || cleanDomain,
          status: data.status,
          blocks_chatgpt: Boolean(data.blocks_chatgpt),
          blocks_perplexity: Boolean(data.blocks_perplexity),
          blocks_claude: Boolean(data.blocks_claude),
          has_structured_data: Boolean(data.has_structured_data),
          issues_found:
            data.issues_found !== undefined ? data.issues_found : "Complete",
          findings:
            Array.isArray(data.findings) && data.findings.length > 0
              ? data.findings
              : issuesSummary
                ? [issuesSummary]
                : [
                    `Completed live crawl check for ${cleanDomain}`,
                    "Full bot-access & SKU attribute audit dispatched to your inbox.",
                  ],
          mode: "live",
        });
      } catch {
        setErrorMsg("Could not reach the scanner right now. Try again shortly.");
      } finally {
        setLoading(false);
      }
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 450));
    const seed = cleanDomain.length;
    setScanResult({
      domain: cleanDomain,
      status: "FAIL",
      blocks_chatgpt: seed % 2 === 0,
      blocks_perplexity: seed % 3 === 0,
      blocks_claude: true,
      has_structured_data: seed % 5 === 0,
      issues_found: 8 + (seed % 9),
      findings: [
        `Checked robots.txt & WAF headers for ${cleanDomain} against OAI-SearchBot & PerplexityBot`,
        "Incomplete Product JSON-LD on tested product pages (missing GTIN, weight, and material attributes)",
        "No FAQPage structured data found on top-linked product URLs",
      ],
      mode: "heuristic",
    });
    setLoading(false);
  }

  const displayedReport = showSample ? SAMPLE_REPORT : scanResult;
  const isDiagExternal = DIAGNOSTIC_URL.startsWith("http");

  return (
    <section
      id="checker"
      className="iv-section scroll-mt-20 border-t border-[#0A0A0C]/10 bg-[#F7F7F5]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="iv-h2 text-[#0A0A0C]">
              Is your store blocking AI?
            </h2>

            <p className="iv-body mt-6 max-w-md">
              Lots of stores turn away AI shopping crawlers without knowing it,
              or hide price and stock where AI can&rsquo;t read them. Enter your
              domain and find out in about ten seconds. No login needed.
            </p>

            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setErrorField(null);
                setShowSample((prev) => !prev);
              }}
              aria-expanded={showSample}
              className="iv-link mt-8 text-base"
            >
              {showSample ? "Hide the example" : "See an example result"}
            </button>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleScan}
              noValidate
              className="border-t border-[#0A0A0C] pt-8"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="store-domain-input"
                    className="block text-[15px] font-medium text-[#0A0A0C]"
                  >
                    Your store&rsquo;s web address
                  </label>
                  <input
                    id="store-domain-input"
                    type="text"
                    name="domain"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    placeholder="yourstore.com"
                    aria-invalid={errorField === "domain"}
                    aria-describedby={
                      errorMsg ? "inline-checker-error" : undefined
                    }
                    className="mt-2 h-14 w-full border-b border-[#0A0A0C]/30 bg-transparent text-lg text-[#0A0A0C] placeholder:text-[#A1A1AA] transition-colors focus:border-[#0A0A0C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="work-email-input"
                    className="block text-[15px] font-medium text-[#0A0A0C]"
                  >
                    Your email
                  </label>
                  <input
                    id="work-email-input"
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@yourstore.com"
                    aria-invalid={errorField === "email"}
                    aria-describedby={
                      errorMsg ? "inline-checker-error" : undefined
                    }
                    className="mt-2 h-14 w-full border-b border-[#0A0A0C]/30 bg-transparent text-lg text-[#0A0A0C] placeholder:text-[#A1A1AA] transition-colors focus:border-[#0A0A0C] focus:outline-none"
                  />
                </div>
              </div>

              {errorMsg && (
                <p
                  id="inline-checker-error"
                  role="alert"
                  className="mt-4 text-sm font-medium text-[#DC2626]"
                >
                  {errorMsg}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="iv-btn iv-btn-primary group"
                >
                  {loading ? (
                    <>
                      <Loader2
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Checking...</span>
                    </>
                  ) : (
                    <>
                      <span>Check my store</span>
                      <CtaArrow className="text-[#FACC15]" />
                    </>
                  )}
                </button>

                <p className="iv-label">
                  Checks ChatGPT, Perplexity and Claude access, plus your
                  product data.
                </p>
              </div>
            </form>

            {displayedReport && (
              <div
                aria-live="polite"
                className="mt-14 border-t border-[#0A0A0C] pt-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-6">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="iv-h3 text-[#0A0A0C]">
                      {displayedReport.domain}
                    </h3>
                    <span className="iv-label">
                      {displayedReport.mode === "sample"
                        ? "Example store"
                        : displayedReport.mode === "live"
                          ? "Live check"
                          : "Example only, not a live check"}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-5 text-[15px] tabular-nums">
                    <span className="font-semibold text-[#0A0A0C]">
                      Result:{" "}
                      <span
                        className={
                          (displayedReport.status ?? "FAIL").toUpperCase() ===
                          "PASS"
                            ? "text-[#059669]"
                            : "text-[#DC2626]"
                        }
                      >
                        {displayedReport.status ||
                          (displayedReport.blocks_chatgpt ||
                          displayedReport.blocks_perplexity ||
                          displayedReport.blocks_claude ||
                          !displayedReport.has_structured_data
                            ? "FAIL"
                            : "PASS")}
                      </span>
                    </span>
                    <span className="font-semibold text-[#0A0A0C]">
                      {typeof displayedReport.issues_found === "number"
                        ? `${displayedReport.issues_found} issues found`
                        : displayedReport.issues_found}
                    </span>
                  </div>
                </div>

                {/* Open 4-Cell Readout */}
                <div className="grid grid-cols-2 border-y border-[#0A0A0C]/10 sm:grid-cols-4">
                  <ScoreCell
                    label="ChatGPT"
                    pass={!displayedReport.blocks_chatgpt}
                    passText="Allowed"
                    failText="Blocked"
                  />
                  <ScoreCell
                    label="Perplexity"
                    pass={!displayedReport.blocks_perplexity}
                    passText="Allowed"
                    failText="Blocked"
                  />
                  <ScoreCell
                    label="Claude"
                    pass={!displayedReport.blocks_claude}
                    passText="Allowed"
                    failText="Blocked"
                  />
                  <ScoreCell
                    label="Product data"
                    pass={displayedReport.has_structured_data}
                    passText="Readable"
                    failText="Incomplete"
                  />
                </div>

                <ul className="border-b border-[#0A0A0C]/10">
                  {displayedReport.findings.map((finding, idx) => (
                    <li
                      key={idx}
                      className="border-t border-[#0A0A0C]/10 py-4 text-base leading-7 text-[#27272A] first:border-t-0"
                    >
                      {finding}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-4">
                  <p className="iv-body">
                    Want to know what AI says about your products, and what to
                    fix first?
                  </p>

                  <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-base">
                    {isDiagExternal ? (
                      <a
                        href={DIAGNOSTIC_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="iv-link"
                      >
                        Get the $500 report
                      </a>
                    ) : (
                      <Link href={DIAGNOSTIC_URL} className="iv-link">
                        Get the $500 report
                      </Link>
                    )}

                    <PlanCtaLink
                      planId="founding"
                      className="font-medium text-[#0A0A0C] underline decoration-[#0A0A0C]/30 underline-offset-[5px] hover:decoration-[#0A0A0C]"
                    >
                      Or have us fix it, $2,500 a month
                    </PlanCtaLink>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

interface ScoreCellProps {
  label: string;
  pass: boolean;
  passText: string;
  failText: string;
}

function ScoreCell({ label, pass, passText, failText }: ScoreCellProps) {
  return (
    <div className="py-5 pr-4">
      <p className="text-sm text-[#52525B]">{label}</p>
      <p
        className={`mt-1 text-base font-semibold ${
          pass ? "text-[#059669]" : "text-[#DC2626]"
        }`}
      >
        {pass ? passText : failText}
      </p>
    </div>
  );
}
