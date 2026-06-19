"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import SkillCard from "@/components/skills/SkillCard";
import GlassCard from "@/components/ui/GlassCard";
import { skills, skillCategories } from "@/data/skills";
import {
  Code2,
  Leaf,
  Database,
  Container,
  Monitor,
} from "lucide-react";

const categoryIcons: Record<string, typeof Code2> = {
  "Backend & Core": Code2,
  "Spring Ecosystem": Leaf,
  "Database & ORM": Database,
  "DevOps & Tools": Container,
  Frontend: Monitor,
};

const categoryColors: Record<string, string> = {
  "Backend & Core": "#ED8B00",
  "Spring Ecosystem": "#6DB33F",
  "Database & ORM": "#4169E1",
  "DevOps & Tools": "#2496ED",
  Frontend: "#61DAFB",
};

export default function SkillsPageClient() {
  return (
    <div className="relative z-10">
      {/* Header */}
      <section className="px-6 pt-16">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            title="Technology Ecosystem"
            subtitle="A comprehensive toolkit built over years of backend development — each technology chosen for its role in building production-grade distributed systems."
          />
        </div>
      </section>

      {/* Skill overview stats */}
      <section className="px-6 pb-16">
        <div className="max-w-4xl mx-auto">
          <StaggerContainer className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {skillCategories.map((category) => {
              const Icon = categoryIcons[category] || Code2;
              const color = categoryColors[category];
              const count = skills.filter(
                (s) => s.category === category
              ).length;
              return (
                <StaggerItem key={category}>
                  <GlassCard className="p-4 text-center" interactive glow glowColor={color}>
                    <Icon
                      className="w-5 h-5 mx-auto mb-2"
                      style={{ color }}
                    />
                    <div className="text-lg font-bold text-foreground">
                      {count}
                    </div>
                    <div className="text-[10px] text-muted-foreground leading-tight">
                      {category}
                    </div>
                  </GlassCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Skills by Category */}
      {skillCategories.map((category) => {
        const categorySkills = skills.filter(
          (s) => s.category === category
        );
        const Icon = categoryIcons[category] || Code2;
        const color = categoryColors[category];

        return (
          <section key={category} className="px-6 pb-16">
            <div className="max-w-6xl mx-auto">
              <AnimatedSection className="mb-8">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      backgroundColor: `${color}15`,
                      border: `1px solid ${color}30`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      {category}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {categorySkills.length} technologies
                    </p>
                  </div>
                </div>
              </AnimatedSection>

              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {categorySkills.map((skill) => (
                  <StaggerItem key={skill.name}>
                    <SkillCard
                      name={skill.name}
                      logo={skill.logo}
                      level={skill.level}
                      description={skill.description}
                      relatedProjects={skill.relatedProjects}
                      brandColor={skill.brandColor}
                    />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </section>
        );
      })}

      {/* Bottom CTA */}
      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <GlassCard className="p-8 text-center" depth>
              <h3 className="text-xl font-bold mb-3 gradient-text">
                Always Learning
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-lg mx-auto">
                Technology evolves rapidly. I&apos;m constantly exploring new tools,
                frameworks, and patterns — from Apache Kafka to Kubernetes to
                cloud-native architectures. The learning never stops.
              </p>
            </GlassCard>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
