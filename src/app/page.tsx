"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import HeroContent from "@/components/hero/HeroContent";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import GlassCard from "@/components/ui/GlassCard";
import GradientText from "@/components/ui/GradientText";
import Link from "next/link";
import { projects } from "@/data/projects";
import {
  Server,
  Cloud,
  Shield,
  Database,
  Container,
  Workflow,
  ArrowRight,
  Layers,
  Zap,
  GitBranch,
  Code2,
  Terminal,
  Cpu,
} from "lucide-react";

const HeroScene = dynamic(() => import("@/components/hero/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/20 to-transparent" />
  ),
});

const features = [
  {
    icon: Server,
    title: "RESTful APIs",
    description:
      "Production-grade REST APIs with Spring Boot, handling complex business logic with clean architecture patterns.",
    color: "#3b7dd8",
    image: "/images/gallery/api-server.svg",
  },
  {
    icon: Cloud,
    title: "Microservices",
    description:
      "Distributed systems with service discovery, API gateways, circuit breakers, and inter-service communication.",
    color: "#4a7c9b",
    image: "/images/gallery/microservices.svg",
  },
  {
    icon: Shield,
    title: "Security",
    description:
      "JWT authentication, OAuth2, Spring Security filter chains, and role-based access control across services.",
    color: "#3d8b7a",
    image: "/images/gallery/security.svg",
  },
  {
    icon: Database,
    title: "Data Layer",
    description:
      "PostgreSQL with JPA/Hibernate, optimized queries, indexing strategies, and database-per-service patterns.",
    color: "#5b9fd4",
    image: "/images/gallery/database.svg",
  },
  {
    icon: Container,
    title: "Containerization",
    description:
      "Docker multi-stage builds, Docker Compose orchestration, and container networking for deployment.",
    color: "#2d6a5a",
    image: "/images/gallery/docker.svg",
  },
  {
    icon: Workflow,
    title: "Reactive Systems",
    description:
      "Non-blocking reactive programming with Spring WebFlux, Project Reactor, and event-driven architectures.",
    color: "#0ea5e9",
    image: "/images/gallery/reactive.svg",
  },
];

const stats = [
  { value: "6+", label: "Microservices Built", icon: Layers },
  { value: "14+", label: "Technologies", icon: Zap },
  { value: "2", label: "Production Projects", icon: GitBranch },
  { value: "1000+", label: "Hours of Code", icon: Server },
];

const galleryItems = [
  {
    title: "Backend Architecture",
    description: "Designing scalable system blueprints",
    icon: Cpu,
    gradient: "from-[#3b7dd8]/20 to-[#4a7c9b]/20",
  },
  {
    title: "Clean Code",
    description: "SOLID principles in every service",
    icon: Code2,
    gradient: "from-[#3d8b7a]/20 to-[#2d6a5a]/20",
  },
  {
    title: "DevOps Pipeline",
    description: "CI/CD from commit to production",
    icon: Terminal,
    gradient: "from-[#5b9fd4]/20 to-[#0ea5e9]/20",
  },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden">
        <HeroScene />
        <HeroContent />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
      </section>

      {/* Stats Section */}
      <section className="relative z-10 -mt-20 px-6">
        <div className="max-w-5xl mx-auto">
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <GlassCard className="p-6 text-center" tilt variant="silver">
                  <stat.icon className="w-6 h-6 mx-auto mb-3 text-primary" />
                  <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Visual Gallery */}
      <section className="relative z-10 px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection animation="room-enter" className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              <GradientText animated>Engineering in Motion</GradientText>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A glimpse into the backend craft — architecture, code, and deployment pipelines.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galleryItems.map((item) => (
              <StaggerItem key={item.title}>
                <GlassCard
                  className={`p-0 overflow-hidden h-full bg-gradient-to-br ${item.gradient}`}
                  tilt
                  glow
                  glowColor="#3b7dd8"
                >
                  <div className="p-8 flex flex-col items-center text-center h-full min-h-[200px] justify-center">
                    <div className="w-16 h-16 rounded-2xl glass-silver flex items-center justify-center mb-5">
                      <item.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* What I Build */}
      <section className="relative z-10 px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection animation="tile-drop" className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              <GradientText animated>What I Build</GradientText>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Specializing in building robust, scalable backend systems that power modern applications.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <StaggerItem key={feature.title}>
                <GlassCard
                  className="p-0 overflow-hidden h-full group"
                  tilt
                  glow
                  glowColor={feature.color}
                  variant="gradient"
                >
                  <div
                    className="h-32 relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${feature.color}15, ${feature.color}05)`,
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-40 transition-opacity">
                      <feature.icon className="w-20 h-20" style={{ color: feature.color }} />
                    </div>
                  </div>
                  <div className="p-6">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                      style={{
                        backgroundColor: `${feature.color}15`,
                        border: `1px solid ${feature.color}30`,
                      }}
                    >
                      <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="relative z-10 px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection animation="room-enter" className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              <GradientText animated>Featured Projects</GradientText>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Real-world distributed systems built with production-grade engineering principles.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <AnimatedSection
                key={project.id}
                animation={idx === 0 ? "slide-left" : "slide-right"}
                delay={0.1 * idx}
              >
                <GlassCard
                  className="p-0 overflow-hidden group"
                  glow
                  glowColor={project.accentColor}
                  href={`/projects#${project.id}`}
                >
                  <div className="h-52 relative overflow-hidden">
                    <Image
                      src={project.imageUrl}
                      alt={`${project.name} preview`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="text-2xl font-bold text-white drop-shadow-lg">
                        {project.name}
                      </div>
                      <div className="text-xs text-white/70">{project.tagline.split("—")[1]?.trim()}</div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-full text-xs border"
                          style={{
                            backgroundColor: `${project.accentColor}10`,
                            color: project.accentColor,
                            borderColor: `${project.accentColor}30`,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm text-primary font-medium group-hover:gap-2 transition-all">
                      View Case Study <ArrowRight size={14} />
                    </span>
                  </div>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="relative z-10 px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection animation="tile-drop">
            <GlassCard className="p-10 sm:p-14 text-center" variant="silver" tilt>
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl glass-silver flex items-center justify-center">
                <Code2 className="w-10 h-10 text-primary" />
              </div>
              <blockquote className="text-xl sm:text-2xl font-medium text-foreground mb-6 leading-relaxed italic">
                &ldquo;I don&apos;t just write code — I design systems. Every API endpoint, every
                database schema, every service boundary is an architectural decision that compounds
                over time.&rdquo;
              </blockquote>
              <div className="flex items-center justify-center gap-3">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white/20 shadow-lg">
                  <Image
                    src="/images/about/developer.jpg"
                    alt="Aditya Sharma"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold">Aditya Sharma</div>
                  <div className="text-xs text-muted-foreground">Java Backend Developer</div>
                </div>
              </div>
            </GlassCard>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
