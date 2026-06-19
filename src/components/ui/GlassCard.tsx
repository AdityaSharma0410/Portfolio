"use client";

import { ReactNode, useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  glow?: boolean;
  glowColor?: string;
  hover?: boolean;
  onClick?: () => void;
  href?: string;
  variant?: "glass" | "silver" | "gradient";
}

export default function GlassCard({
  children,
  className = "",
  tilt = false,
  glow = false,
  glowColor,
  hover = true,
  onClick,
  href,
  variant = "glass",
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotateX((y - centerY) / 20);
    setRotateY((centerX - x) / 20);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const variantClass =
    variant === "silver"
      ? "glass-silver"
      : variant === "gradient"
        ? "glass-card bg-gradient-to-br from-primary/10 via-transparent to-accent/10"
        : "glass-card";

  const inner = (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={hover ? { y: -6, scale: 1.01, transition: { duration: 0.25 } } : undefined}
      whileTap={onClick || href ? { scale: 0.98 } : undefined}
      style={
        tilt
          ? {
              transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
              transition: "transform 0.15s ease",
            }
          : undefined
      }
      className={`${variantClass} rounded-2xl overflow-hidden relative glossy-reflection ${
        glow ? "glow-border" : ""
      } ${onClick || href ? "cursor-pointer" : ""} ${className}`}
    >
      {/* Glossy reflection */}
      <div className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.03) 45%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.03) 55%, transparent 60%)",
          }}
        />
      </div>

      {/* Glow accent */}
      {glow && glowColor && (
        <div
          className="absolute -inset-px rounded-2xl opacity-0 hover:opacity-30 transition-opacity duration-300 -z-10 blur-lg"
          style={{ background: glowColor }}
        />
      )}

      <div className="relative z-10">{children}</div>
    </motion.div>
  );

  if (href) {
    return <Link href={href}>{inner}</Link>;
  }
  return inner;
}
