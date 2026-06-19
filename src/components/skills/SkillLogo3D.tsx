"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface SkillLogo3DProps {
  src: string;
  alt: string;
  brandColor: string;
}

export default function SkillLogo3D({ src, alt, brandColor }: SkillLogo3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const spring = { stiffness: 280, damping: 20, mass: 0.5 };
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [18, -18]), spring);
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-18, 18]), spring);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width);
    pointerY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <div
      ref={ref}
      className="skill-logo-3d shrink-0"
      style={{ "--brand-color": brandColor } as React.CSSProperties}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="skill-logo-3d__stack"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", transformPerspective: 520 }}
      >
        <div className="skill-logo-3d__base" aria-hidden />
        <div className="skill-logo-3d__face">
          <img src={src} alt={alt} className="skill-logo-3d__icon" loading="lazy" />
        </div>
        <div className="skill-logo-3d__shine" aria-hidden />
      </motion.div>
    </div>
  );
}
