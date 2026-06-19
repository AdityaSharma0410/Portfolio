"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { Project } from "@/data/projects";
import {
  Server,
  Shield,
  Users,
  ShoppingCart,
  Bell,
  Star,
  Calendar,
  Ticket,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Rocket,
  ExternalLink,
  Terminal,
} from "lucide-react";

const iconMap: Record<string, typeof Server> = {
  gateway: Server,
  user: Users,
  briefcase: Briefcase,
  "shopping-cart": ShoppingCart,
  bell: Bell,
  star: Star,
  server: Server,
  shield: Shield,
  calendar: Calendar,
  ticket: Ticket,
  users: Users,
};

interface ProjectShowcaseProps {
  project: Project;
}

type TabKey =
  | "overview"
  | "architecture"
  | "services"
  | "challenges"
  | "roadmap";

export default function ProjectShowcase({ project }: ProjectShowcaseProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  const tabs: { key: TabKey; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "architecture", label: "Architecture" },
    { key: "services", label: "Services" },
    { key: "challenges", label: "Challenges" },
    { key: "roadmap", label: "Roadmap" },
  ];

  return (
    <div id={project.id} className="scroll-mt-24">
      {/* Hero Banner */}
      <AnimatedSection>
        <div className="relative rounded-3xl overflow-hidden mb-8">
          {/* Project hero image */}
          <div className="relative h-64 sm:h-80">
            <Image
              src={project.imageUrl}
              alt={`${project.name} hero`}
              fill
              className="object-cover"
              priority
            />
            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60`} />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
          </div>

          <div className={`relative p-8 sm:p-12 lg:p-16 -mt-20 bg-gradient-to-br ${project.gradient} bg-opacity-20`}>
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%">
              <defs>
                <pattern
                  id={`grid-${project.id}`}
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="white"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect
                width="100%"
                height="100%"
                fill={`url(#grid-${project.id})`}
              />
            </svg>
          </div>

          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8">
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-3"
                >
                  {project.name}
                </motion.h2>
                <p className="text-lg text-white/80 max-w-xl">
                  {project.tagline}
                </p>
              </div>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 backdrop-blur-sm text-white text-sm font-medium hover:bg-white/20 transition-colors border border-white/20"
                >
                  <Terminal size={16} />
                  View Source
                  <ExternalLink size={14} />
                </a>
              )}
            </div>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-white/15 text-white border border-white/20 backdrop-blur-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
        </div>
      </AnimatedSection>

      {/* Project Gallery */}
      {project.galleryImages && project.galleryImages.length > 1 && (
        <AnimatedSection delay={0.05} animation="tile-drop">
          <div className="grid grid-cols-2 gap-4 mb-8">
            {project.galleryImages.map((img, i) => (
              <GlassCard key={i} className="p-0 overflow-hidden h-40 sm:h-48" interactive>
                <div className="relative w-full h-full">
                  <Image
                    src={img}
                    alt={`${project.name} screenshot ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              </GlassCard>
            ))}
          </div>
        </AnimatedSection>
      )}

      {/* Tab Navigation */}
      <AnimatedSection delay={0.1}>
        <div className="flex overflow-x-auto gap-1 mb-8 p-1 glass rounded-xl">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`relative px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.key
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <motion.div
                  layoutId={`tab-${project.id}`}
                  className="absolute inset-0 rounded-lg bg-primary/10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </AnimatedSection>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "overview" && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid lg:grid-cols-2 gap-6 mb-6">
              <GlassCard className="p-6 sm:p-8" depth>
                <h3 className="text-lg font-bold mb-4 text-foreground">
                  About This Project
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.longDescription}
                </p>
              </GlassCard>
              <GlassCard className="p-6 sm:p-8" depth>
                <h3 className="text-lg font-bold mb-4 text-foreground">
                  Key Features
                </h3>
                <ul className="space-y-2.5">
                  {project.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2
                        size={14}
                        className="shrink-0 mt-0.5"
                        style={{ color: project.accentColor }}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          </motion.div>
        )}

        {activeTab === "architecture" && (
          <motion.div
            key="architecture"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Architecture Diagram */}
            <GlassCard className="p-6 sm:p-8 mb-6" depth>
              <h3 className="text-lg font-bold mb-6 text-foreground">
                System Architecture
              </h3>
              <ArchitectureDiagramInline project={project} />
            </GlassCard>

            {/* Architecture Highlights */}
            <GlassCard className="p-6 sm:p-8" depth>
              <h3 className="text-lg font-bold mb-4 text-foreground">
                Architecture Highlights
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {project.architectureHighlights.map((highlight, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 text-sm text-muted-foreground p-3 rounded-lg bg-muted/30"
                  >
                    <ArrowRight
                      size={14}
                      className="shrink-0 mt-0.5 text-primary"
                    />
                    {highlight}
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}

        {activeTab === "services" && (
          <motion.div
            key="services"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.services.map((service) => {
                const Icon = iconMap[service.icon] || Server;
                return (
                  <StaggerItem key={service.name}>
                    <GlassCard
                      className="p-6 h-full"
                      interactive
                      glow
                      glowColor={project.accentColor}
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                        style={{
                          backgroundColor: `${project.accentColor}15`,
                          border: `1px solid ${project.accentColor}30`,
                        }}
                      >
                        <Icon
                          className="w-5 h-5"
                          style={{ color: project.accentColor }}
                        />
                      </div>
                      <h4 className="font-semibold text-foreground text-sm mb-2">
                        {service.name}
                      </h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </GlassCard>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </motion.div>
        )}

        {activeTab === "challenges" && (
          <motion.div
            key="challenges"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="space-y-6">
              {project.challenges.map((challenge, i) => (
                <AnimatedSection key={i} delay={i * 0.1}>
                  <GlassCard className="p-6 sm:p-8" depth>
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-amber-500/15 flex items-center justify-center shrink-0">
                        <AlertTriangle className="w-4 h-4 text-amber-500" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">
                          {challenge.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {challenge.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 ml-11">
                      <div className="w-8 h-8 rounded-lg bg-green-500/15 flex items-center justify-center shrink-0">
                        <Lightbulb className="w-4 h-4 text-green-500" />
                      </div>
                      <div>
                        <h5 className="text-xs font-semibold text-green-500 uppercase tracking-wider mb-1">
                          Solution
                        </h5>
                        <p className="text-sm text-muted-foreground">
                          {challenge.solution}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </AnimatedSection>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === "roadmap" && (
          <motion.div
            key="roadmap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <GlassCard className="p-6 sm:p-8" depth>
              <h3 className="text-lg font-bold mb-6 text-foreground">
                Future Roadmap
              </h3>
              <div className="space-y-4">
                {project.roadmap.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/30"
                  >
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold"
                      style={{
                        backgroundColor: `${project.accentColor}15`,
                        color: project.accentColor,
                        border: `1px solid ${project.accentColor}30`,
                      }}
                    >
                      {i + 1}
                    </div>
                    <Rocket
                      size={14}
                      className="shrink-0"
                      style={{ color: project.accentColor }}
                    />
                    <span className="text-sm text-muted-foreground">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Inline Architecture Diagram ── */
function ArchitectureDiagramInline({ project }: { project: Project }) {
  const isGigsly = project.id === "gigsly";

  if (isGigsly) {
    return (
      <div className="relative p-4">
        {/* Client */}
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-6 py-3 rounded-xl bg-violet-500/10 border border-violet-500/30 text-sm font-medium text-violet-400"
          >
            🌐 Client Requests
          </motion.div>
        </div>

        {/* Arrow */}
        <div className="flex justify-center mb-4">
          <div className="w-px h-8 bg-gradient-to-b from-violet-500/50 to-indigo-500/50" />
        </div>

        {/* API Gateway */}
        <div className="flex justify-center mb-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="px-8 py-4 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-center"
          >
            <div className="text-sm font-bold text-indigo-400 mb-1">
              🛡️ API Gateway
            </div>
            <div className="text-xs text-muted-foreground">
              Routing • Auth • Rate Limiting
            </div>
          </motion.div>
        </div>

        {/* Arrows fan out */}
        <div className="flex justify-center mb-4">
          <div className="w-px h-6 bg-gradient-to-b from-indigo-500/50 to-purple-500/50" />
        </div>

        {/* Eureka */}
        <div className="flex justify-center mb-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="px-6 py-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-center"
          >
            <div className="text-sm font-bold text-purple-400">
              📡 Eureka Server
            </div>
            <div className="text-xs text-muted-foreground">
              Service Discovery
            </div>
          </motion.div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {project.services
            .filter((s) => s.name !== "API Gateway" && s.name !== "Eureka Server")
            .map((service, i) => {
              const Icon = iconMap[service.icon] || Server;
              return (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="p-4 rounded-xl bg-muted/30 border border-border text-center"
                >
                  <Icon className="w-5 h-5 mx-auto mb-2 text-primary" />
                  <div className="text-xs font-medium text-foreground">
                    {service.name}
                  </div>
                </motion.div>
              );
            })}
        </div>

        {/* Database layer */}
        <div className="flex justify-center mt-6 mb-2">
          <div className="w-px h-6 bg-gradient-to-b from-blue-500/50 to-cyan-500/50" />
        </div>
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="px-8 py-4 rounded-xl bg-blue-500/10 border border-blue-500/30 text-center"
          >
            <div className="text-sm font-bold text-blue-400 mb-1">
              🗄️ PostgreSQL Instances
            </div>
            <div className="text-xs text-muted-foreground">
              Database-per-service pattern
            </div>
          </motion.div>
        </div>

        {/* Docker wrapper */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-6 p-4 rounded-xl border border-dashed border-cyan-500/30 text-center"
        >
          <div className="text-xs text-cyan-400 font-medium">
            🐳 Docker Compose — Containerized Deployment
          </div>
        </motion.div>
      </div>
    );
  }

  // EventSphere architecture
  return (
    <div className="relative p-4">
      <div className="grid sm:grid-cols-2 gap-8">
        {/* Backend */}
        <div>
          <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-4">
            Backend — Spring Boot
          </div>
          <div className="space-y-3">
            {[
              { label: "Controller Layer", desc: "REST API endpoints" },
              { label: "Service Layer", desc: "Business logic" },
              { label: "Repository Layer", desc: "JPA/Hibernate" },
              { label: "Security Layer", desc: "JWT + Spring Security" },
            ].map((layer, i) => (
              <motion.div
                key={layer.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-3 rounded-lg bg-muted/30 border border-border"
              >
                <div className="text-xs font-medium text-foreground">
                  {layer.label}
                </div>
                <div className="text-[10px] text-muted-foreground">
                  {layer.desc}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-3 p-3 rounded-lg bg-blue-500/10 border border-blue-500/30 text-center">
            <div className="text-xs font-medium text-blue-400">
              🗄️ PostgreSQL
            </div>
          </div>
        </div>

        {/* Frontend */}
        <div>
          <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-4">
            Frontend — React + TypeScript
          </div>
          <div className="space-y-3">
            {[
              { label: "Components", desc: "Reusable UI elements" },
              { label: "Pages", desc: "Route-based views" },
              { label: "API Client", desc: "Axios + interceptors" },
              { label: "Auth Context", desc: "JWT token management" },
            ].map((layer, i) => (
              <motion.div
                key={layer.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-3 rounded-lg bg-muted/30 border border-border"
              >
                <div className="text-xs font-medium text-foreground">
                  {layer.label}
                </div>
                <div className="text-[10px] text-muted-foreground">
                  {layer.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Connection */}
      <div className="mt-6 p-3 rounded-xl border border-dashed border-cyan-500/30 text-center">
        <div className="text-xs text-cyan-400 font-medium">
          🔗 REST API Communication — JSON over HTTPS
        </div>
      </div>
    </div>
  );
}
