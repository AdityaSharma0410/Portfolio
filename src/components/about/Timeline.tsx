"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

export default function Timeline({ events }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative">
      {/* Center line */}
      <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-border">
        <motion.div
          className="w-full bg-gradient-to-b from-primary to-accent"
          style={{ height: lineHeight }}
        />
      </div>

      {/* Events */}
      <div className="space-y-12">
        {events.map((event, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`relative flex items-start gap-6 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Node dot */}
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                className="w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-lg"
                style={{
                  backgroundColor: `${event.color}20`,
                  border: `2px solid ${event.color}`,
                  boxShadow: `0 0 20px ${event.color}30`,
                }}
              >
                {event.icon}
              </motion.div>
            </div>

            {/* Content card */}
            <div
              className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${
                index % 2 === 0
                  ? "md:pr-8 md:text-right"
                  : "md:pl-8 md:text-left"
              }`}
            >
              <GlassCard className="p-6" interactive>
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3"
                  style={{
                    backgroundColor: `${event.color}15`,
                    color: event.color,
                  }}
                >
                  {event.year}
                </span>
                <h3 className="text-lg font-bold mb-2 text-foreground">
                  {event.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {event.description}
                </p>
              </GlassCard>
            </div>

            {/* Spacer for alternating layout */}
            <div className="hidden md:block md:w-[calc(50%-2rem)]" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
