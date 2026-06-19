"use client";

import AnimatedSection from "./AnimatedSection";
import GradientText from "./GradientText";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  gradient?: boolean;
  center?: boolean;
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  gradient = true,
  center = true,
  className = "",
}: SectionHeaderProps) {
  return (
    <AnimatedSection
      className={`mb-16 ${center ? "text-center" : ""} ${className}`}
    >
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
        {gradient ? (
          <GradientText animated>{title}</GradientText>
        ) : (
          title
        )}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-6 flex items-center justify-center gap-2">
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/50" />
        <div className="w-2 h-2 rounded-full bg-primary/60" />
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/50" />
      </div>
    </AnimatedSection>
  );
}
