"use client";

import { ReactNode, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /** 3D tilt + cursor glare + lift — use on tiles, not long text panels */
  interactive?: boolean;
  /** Subtle dark tint on hover — only for clickable highlights */
  hoverAccent?: boolean;
  glow?: boolean;
  glowColor?: string;
  hover?: boolean;
  /** Slightly richer glass without losing transparency */
  depth?: boolean;
  onClick?: () => void;
  href?: string;
  variant?: "glass" | "silver" | "gradient";
  /** @deprecated Use `interactive` instead */
  tilt?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  interactive = false,
  hoverAccent = false,
  glow = false,
  glowColor,
  hover = true,
  depth = false,
  onClick,
  href,
  variant = "glass",
  tilt,
}: GlassCardProps) {
  const isInteractive = tilt ?? interactive;
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const springConfig = { stiffness: 260, damping: 22, mass: 0.6 };
  const rotateX = useSpring(
    useTransform(pointerY, [0, 1], isInteractive ? [8, -8] : [0, 0]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(pointerX, [0, 1], isInteractive ? [-8, 8] : [0, 0]),
    springConfig
  );
  const glareX = useSpring(useTransform(pointerX, [0, 1], [0, 100]), springConfig);
  const glareY = useSpring(useTransform(pointerY, [0, 1], [0, 100]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isInteractive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 32%, transparent 60%)`
  );

  const variantClass =
    variant === "silver"
      ? "glass-silver"
      : variant === "gradient"
        ? "glass-card glass-gradient"
        : depth
          ? "glass-card glass-panel"
          : "glass-card";

  const inner = (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={
        hover && isInteractive ? { y: -3, transition: { duration: 0.2 } } : undefined
      }
      whileTap={onClick || href ? { scale: 0.99 } : undefined}
      style={{
        rotateX: isInteractive ? rotateX : 0,
        rotateY: isInteractive ? rotateY : 0,
        transformStyle: isInteractive ? "preserve-3d" : undefined,
        transformPerspective: isInteractive ? 1000 : undefined,
      }}
      className={[
        variantClass,
        "rounded-2xl overflow-hidden relative glossy-reflection",
        isInteractive ? "glass-card-interactive card-3d" : "",
        hoverAccent ? "glass-card-hover-accent" : "",
        glow ? "glow-border" : "",
        onClick || href ? "cursor-pointer" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {isInteractive && (
        <motion.div
          className="card-3d-glare pointer-events-none absolute inset-0 rounded-2xl z-[1]"
          style={{ background: glareBackground }}
        />
      )}

      <div className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden z-[1]">
        <div className="glass-card-sheen absolute inset-0" />
      </div>

      {glow && glowColor && (
        <div
          className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-25 hover:opacity-25 transition-opacity duration-300 -z-10 blur-lg"
          style={{ background: glowColor }}
        />
      )}

      <div
        className="relative z-10"
        style={{ transform: isInteractive ? "translateZ(12px)" : undefined }}
      >
        {children}
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} className="block group">
        {inner}
      </Link>
    );
  }
  return <div className="group">{inner}</div>;
}
