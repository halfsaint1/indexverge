import React from "react";

interface BrandLogoProps {
  className?: string;
  surface?: "light" | "dark";
}

export function BrandLogo({
  className = "size-9",
  surface = "light",
}: BrandLogoProps) {
  const isDark = surface === "dark";

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="7"
        fill={isDark ? "#141418" : "#0A0A0C"}
        stroke={isDark ? "rgba(255,255,255,0.22)" : "#0A0A0C"}
        strokeWidth="1.5"
      />
      {/* Precision index rail */}
      <rect x="9.5" y="9.5" width="3" height="17" fill="#FFFFFF" />
      {/* Clean forward verge chevron */}
      <path
        d="M16.5 10L26 18L16.5 26"
        stroke="#FACC15"
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

interface BrandWordmarkProps {
  surface?: "light" | "dark";
}

export function BrandWordmark({ surface = "light" }: BrandWordmarkProps) {
  const isDark = surface === "dark";

  return (
    <span
      className={`font-display text-[22px] font-bold leading-none tracking-[-0.025em] select-none ${
        isDark ? "text-white" : "text-[#0A0A0C]"
      }`}
    >
      IndexVerge
    </span>
  );
}
