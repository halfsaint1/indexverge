import type { Metadata } from "next";
import React from "react";
import { Hero } from "@/components/Hero";
import { ProofAndMetrics } from "@/components/ProofAndMetrics";
import { ThreeStepBand } from "@/components/ThreeStepBand";
import { DailyShipping } from "@/components/DailyShipping";
import { PricingBand } from "@/components/PricingBand";
import { InteractiveChecker } from "@/components/InteractiveChecker";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  buildOrganizationNode,
  buildPageMetadata,
  buildServiceCatalogNode,
  buildWebSiteNode,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: DEFAULT_TITLE,
  absoluteTitle: true,
  description: DEFAULT_DESCRIPTION,
  path: "/",
});

const HOME_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    buildOrganizationNode(),
    buildWebSiteNode(),
    buildServiceCatalogNode(),
  ],
};

export default function Home() {
  return (
    <div className="min-h-dvh bg-[#FFFFFF] text-[#0A0A0C]">
      <JsonLd data={HOME_SCHEMA} />
      <main>
        <Hero />
        <ProofAndMetrics showPlatforms={false} />
        <InteractiveChecker />
        <ThreeStepBand />
        <DailyShipping />
        <PricingBand />
      </main>
      <Footer />
    </div>
  );
}
