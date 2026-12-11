import React from "react";
import Link from "next/link";

interface WorkModeSwitchProps {
  active: "done-for-you" | "report";
}

const MODES = [
  {
    id: "done-for-you",
    href: "/",
    label: "We do it",
    price: "$2,500 a month",
  },
  {
    id: "report",
    href: "/report",
    label: "You do it",
    price: "$500 report",
  },
] as const;

export function WorkModeSwitch({ active }: WorkModeSwitchProps) {
  return (
    <nav
      aria-label="How you want to work with us"
      className="mb-10 inline-flex w-full border border-[#0A0A0C]/15 bg-white sm:mb-14 sm:w-auto"
    >
      {MODES.map((mode) => {
        const isActive = mode.id === active;
        return (
          <Link
            key={mode.id}
            href={mode.href}
            aria-current={isActive ? "page" : undefined}
            className={`flex flex-1 flex-col items-start gap-0.5 px-4 py-2.5 text-[15px] transition-colors duration-150 sm:flex-initial sm:flex-row sm:items-baseline sm:gap-2 sm:px-5 sm:py-3 ${
              isActive
                ? "bg-[#0A0A0C] font-semibold text-white"
                : "font-medium text-[#0A0A0C] hover:bg-[#F4F4F5]"
            }`}
          >
            <span>{mode.label}</span>
            <span
              className={`text-sm font-normal tabular-nums ${
                isActive ? "text-[#D4D4D8]" : "text-[#52525B]"
              }`}
            >
              {mode.price}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
