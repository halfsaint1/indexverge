import React from "react";

export function CtaArrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      className={`h-2 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${className}`}
    >
      <path d="M0 4h14M10 0l4 4-4 4" />
    </svg>
  );
}
