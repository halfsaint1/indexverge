"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, Loader2, Mail } from "lucide-react";
import { CtaArrow } from "./CtaArrow";
import { OFFERS, type PlanId } from "@/lib/offers";

const PLAN_LABELS: Record<PlanId, string> = {
  founding: "We do the work",
  diagnostic: "The $500 report",
};

const FIELD_LABEL_CLASS = "mb-2 block text-[15px] font-medium text-[#0A0A0C]";
const FIELD_INPUT_CLASS =
  "h-12 w-full border border-[#0A0A0C]/25 bg-white px-4 text-base text-[#0A0A0C] placeholder:text-[#A1A1AA] focus:border-[#0A0A0C] focus:outline-none";

const PLATFORM_OPTIONS = [
  "Shopify / Shopify Plus",
  "WooCommerce",
  "BigCommerce",
  "Magento",
  "Squarespace",
  "Wix",
  "PrestaShop",
  "Headless / Custom",
] as const;

function isValidPlan(value: string | null): value is PlanId {
  return value === "founding" || value === "diagnostic";
}

export function StartIntakeSection() {
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("founding");
  const [domain, setDomain] = useState("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState<string>(PLATFORM_OPTIONS[0]);
  const [targetPrompt, setTargetPrompt] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const syncFromLocation = () => {
      const params = new URLSearchParams(window.location.search);
      const initialPlan = params.get("plan");
      if (isValidPlan(initialPlan)) {
        setSelectedPlan(initialPlan);
      }
    };

    const rafId = window.requestAnimationFrame(syncFromLocation);

    function handleSelectEvent(e: Event) {
      const custom = e as CustomEvent<PlanId>;
      if (isValidPlan(custom.detail)) {
        setSelectedPlan(custom.detail);
      }
    }

    window.addEventListener("indexverge:select-plan", handleSelectEvent);
    window.addEventListener("popstate", syncFromLocation);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("indexverge:select-plan", handleSelectEvent);
      window.removeEventListener("popstate", syncFromLocation);
    };
  }, []);

  const currentOffer =
    OFFERS.find((o) => o.id === selectedPlan) ?? OFFERS[0];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedSummary(null);

    const cleanDomain = domain
      .trim()
      .replace(/^https?:\/\//i, "")
      .replace(/^www\./i, "")
      .split("/")[0]
      .toLowerCase();

    if (!cleanDomain || !cleanDomain.includes(".")) {
      setErrorMsg("Enter your store domain (e.g. yourstore.com).");
      return;
    }

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setErrorMsg("Enter your work email so we can reply within 1 business day.");
      return;
    }

    const summary = [
      `Plan: ${currentOffer.name} (${currentOffer.price} ${currentOffer.cadence})`,
      `Storefront: ${cleanDomain}`,
      `Platform: ${platform}`,
      `Work Email: ${cleanEmail}`,
      targetPrompt.trim()
        ? `Target buyer query: "${targetPrompt.trim()}"`
        : "Target buyer query: Top category buying prompts",
    ].join("\n");

    const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;

    if (webhookUrl) {
      setSubmitting(true);
      try {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            intent: "plan_onboarding",
            plan: currentOffer.id,
            plan_name: currentOffer.name,
            price: currentOffer.price,
            domain: cleanDomain,
            email: cleanEmail,
            platform,
            target_prompt: targetPrompt.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
      } catch {
        // Fall back seamlessly to direct email handoff so checkout/onboarding never dead-ends
      } finally {
        setSubmitting(false);
      }
    }

    setSubmittedSummary(summary);
  }

  function handleCopy() {
    if (!submittedSummary) return;
    navigator.clipboard.writeText(submittedSummary).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    });
  }

  const mailtoSubject = encodeURIComponent(
    `IndexVerge — ${currentOffer.shortLabel} (${domain.trim() || "Store Request"})`
  );
  const mailtoBody = encodeURIComponent(submittedSummary ?? "");

  return (
    <section
      id="start"
      className="index-dot-grid iv-section scroll-mt-16 border-t border-[#0A0A0C]/10"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="iv-h2 text-[#0A0A0C]">Tell us about your store.</h2>

            <p className="iv-body mt-6">
              Pick an option and give us your web address. We&rsquo;ll look at
              how AI sees your store and reply within one business day, with a
              plan or an honest &ldquo;not a fit.&rdquo;
            </p>

            <ol className="mt-10 border-t border-[#0A0A0C]">
              <li className="border-b border-[#0A0A0C]/10 py-5">
                <p className="text-[17px] font-semibold text-[#0A0A0C]">
                  Within one business day
                </p>
                <p className="mt-1.5 text-base leading-6 text-[#52525B]">
                  We check whether AI can read your products and tell you what
                  we&rsquo;d fix first.
                </p>
              </li>
              <li className="border-b border-[#0A0A0C]/10 py-5">
                <p className="text-[17px] font-semibold text-[#0A0A0C]">
                  One short access checklist
                </p>
                <p className="mt-1.5 text-base leading-6 text-[#52525B]">
                  Read-only Search Console and GA4, plus a staging copy of your
                  store if we&rsquo;re doing the work.
                </p>
              </li>
              <li className="border-b border-[#0A0A0C]/10 py-5">
                <p className="text-[17px] font-semibold text-[#0A0A0C]">
                  Then the work starts
                </p>
                <p className="mt-1.5 text-base leading-6 text-[#52525B]">
                  The $500 report arrives within two business days. If
                  we&rsquo;re doing the work, fixes go live every weekday.
                </p>
              </li>
            </ol>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-[#0A0A0C]/15 bg-white p-6 sm:p-10">
              <p className="text-[15px] font-medium text-[#0A0A0C]">
                Which one?
              </p>

              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {OFFERS.map((offer) => {
                  const active = offer.id === selectedPlan;
                  return (
                    <button
                      key={offer.id}
                      type="button"
                      onClick={() => {
                        setSelectedPlan(offer.id);
                        setSubmittedSummary(null);
                      }}
                      aria-pressed={active}
                      className={`flex flex-col items-start border px-5 py-4 text-left transition-colors ${
                        active
                          ? "border-[#0A0A0C] bg-[#0A0A0C] text-white"
                          : "border-[#0A0A0C]/15 bg-white text-[#0A0A0C] hover:border-[#0A0A0C]/50"
                      }`}
                    >
                      <span className="text-[15px] font-semibold">
                        {PLAN_LABELS[offer.id]}
                      </span>
                      <span
                        className={`mt-2 font-serif text-[1.75rem] leading-none tracking-[-0.02em] tabular-nums ${
                          active ? "text-white" : "text-[#0A0A0C]"
                        }`}
                      >
                        {offer.price}
                        <span
                          className={`font-sans text-sm font-normal tracking-normal ${
                            active ? "text-[#D4D4D8]" : "text-[#52525B]"
                          }`}
                        >
                          {" "}
                          {offer.cadence}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {submittedSummary ? (
                <div className="mt-8 border-t border-[#0A0A0C]/10 pt-8">
                  <div className="flex items-center gap-2 text-base font-semibold text-[#0A0A0C]">
                    <Check className="size-5 text-[#059669]" aria-hidden="true" />
                    <span>Ready to send: {PLAN_LABELS[currentOffer.id]}</span>
                  </div>

                  <p className="iv-body mt-3">
                    To make sure it reaches us today, send it by email as well.
                    Your details are below.
                  </p>

                  <pre className="mt-5 overflow-x-auto border border-[#0A0A0C]/10 bg-[#F7F7F5] p-5 font-mono text-sm leading-relaxed text-[#0A0A0C]">
                    {submittedSummary}
                  </pre>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:hello@indexverge.com?subject=${mailtoSubject}&body=${mailtoBody}`}
                      className="iv-btn iv-btn-primary group"
                    >
                      <Mail className="size-4 text-[#FACC15]" aria-hidden="true" />
                      <span>Email it to hello@indexverge.com</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="iv-btn iv-btn-secondary"
                    >
                      <Copy className="size-4" aria-hidden="true" />
                      <span>{copied ? "Copied!" : "Copy summary"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedSummary(null)}
                      className="text-sm font-medium text-[#52525B] underline underline-offset-4 hover:text-[#0A0A0C]"
                    >
                      Edit request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="intake-domain"
                        className={FIELD_LABEL_CLASS}
                      >
                        Store web address
                      </label>
                      <input
                        id="intake-domain"
                        type="text"
                        placeholder="yourstore.com"
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        className={FIELD_INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="intake-email"
                        className={FIELD_LABEL_CLASS}
                      >
                        Your email
                      </label>
                      <input
                        id="intake-email"
                        type="email"
                        placeholder="founder@yourstore.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={FIELD_INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="intake-platform"
                        className={FIELD_LABEL_CLASS}
                      >
                        Store platform
                      </label>
                      <select
                        id="intake-platform"
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value)}
                        className={FIELD_INPUT_CLASS}
                      >
                        {PLATFORM_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="intake-prompt"
                        className={FIELD_LABEL_CLASS}
                      >
                        A question shoppers ask AI (optional)
                      </label>
                      <input
                        id="intake-prompt"
                        type="text"
                        placeholder="best trail jacket under $250"
                        value={targetPrompt}
                        onChange={(e) => setTargetPrompt(e.target.value)}
                        className={FIELD_INPUT_CLASS}
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-[#DC2626]"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="iv-btn iv-btn-primary group"
                    >
                      {submitting ? (
                        <Loader2
                          className="size-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span>{currentOffer.ctaLabel}</span>
                      <CtaArrow className="text-[#FACC15]" />
                    </button>

                    <span className="max-w-xs text-sm leading-5 text-[#52525B]">
                      {currentOffer.note}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
