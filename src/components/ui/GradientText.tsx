"use client";

import { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  animated?: boolean;
  from?: string;
  to?: string;
}

export default function GradientText({
  children,
  className = "",
  animated = false,
  from = "from-sky-400",
  to = "to-teal-400",
}: GradientTextProps) {
  if (animated) {
    return (
      <span className={`gradient-text-animated ${className}`}>
        {children}
      </span>
    );
  }

  return (
    <span
      className={`bg-gradient-to-r ${from} ${to} bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  );
}
