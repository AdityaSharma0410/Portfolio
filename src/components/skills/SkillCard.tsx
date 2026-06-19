"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";

interface SkillCardProps {
  name: string;
  logo: string;
  level: number;
  description: string;
  relatedProjects: string[];
  brandColor: string;
}

export default function SkillCard({
  name,
  logo,
  level,
  description,
  relatedProjects,
  brandColor,
}: SkillCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <GlassCard
      className="p-0 cursor-pointer"
      tilt
      glow
      glowColor={brandColor}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 p-2"
            style={{
              backgroundColor: `${brandColor}12`,
              border: `1px solid ${brandColor}25`,
            }}
          >
            <img
              src={logo}
              alt={name}
              className="w-7 h-7 object-contain"
              loading="lazy"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-sm mb-1">
              {name}
            </h3>
            {/* Experience bar */}
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${brandColor}, ${brandColor}99)`,
                  }}
                />
              </div>
              <span
                className="text-xs font-medium shrink-0"
                style={{ color: brandColor }}
              >
                {level}%
              </span>
            </div>
          </div>
        </div>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                {description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {relatedProjects.map((project) => (
                  <span
                    key={project}
                    className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                    style={{
                      backgroundColor: `${brandColor}15`,
                      color: brandColor,
                      border: `1px solid ${brandColor}25`,
                    }}
                  >
                    {project}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Expand indicator */}
        <div className="flex justify-center mt-2">
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            className="w-5 h-5 flex items-center justify-center text-muted-foreground"
          >
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
              <path
                d="M1 1L5 5L9 1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </GlassCard>
  );
}
