"use client";

import React from "react";
import Link from "next/link";
import { getPlanHref, type PlanId } from "@/lib/offers";

interface PlanCtaLinkProps {
  planId: PlanId;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

export function PlanCtaLink({
  planId,
  className,
  onClick,
  children,
}: PlanCtaLinkProps) {
  const href = getPlanHref(planId);
  const isExternal = href.startsWith("http");

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
      >
        {children}
      </a>
    );
  }

  function handleLocalClick() {
    window.dispatchEvent(
      new CustomEvent<PlanId>("indexverge:select-plan", { detail: planId })
    );
    onClick?.();
  }

  return (
    <Link href={href} onClick={handleLocalClick} className={className}>
      {children}
    </Link>
  );
}
