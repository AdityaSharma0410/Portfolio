"use client";

import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import GlassCard from "@/components/ui/GlassCard";
import Timeline from "@/components/about/Timeline";
import { Code2, BookOpen, Target, Rocket, Brain, Heart } from "lucide-react";

const journeyEvents = [
  {
    year: "2021",
    title: "The Spark — First Lines of Code",
    description:
      "Wrote my first Java program. Fascinated by the logic and structure, I dove deeper into object-oriented programming, data structures, and algorithms.",
    icon: "💡",
    color: "#f59e0b",
  },
  {
    year: "2022",
    title: "Building Foundations",
    description:
      "Mastered core Java, learned about databases with MySQL and PostgreSQL, and started building simple web applications. Discovered the power of backend development.",
    icon: "🏗️",
    color: "#6366f1",
  },
  {
    year: "2023",
    title: "Spring Boot Deep Dive",
    description:
      "Committed fully to the Spring ecosystem. Built REST APIs with Spring Boot, learned Spring Security for authentication, and JPA/Hibernate for data persistence.",
    icon: "🌱",
    color: "#22c55e",
  },
  {
    year: "2024",
    title: "Distributed Systems Journey",
    description:
      "Explored microservices architecture, Spring Cloud, Docker containerization, and service discovery. Started thinking in terms of system design and scalability.",
    icon: "🔗",
    color: "#8b5cf6",
  },
  {
    year: "2025",
    title: "Production-Grade Engineering",
    description:
      "Built Gigsly and EventSphere as production-ready platforms. Gained real-world experience through internships. Now engineering systems that can scale.",
    icon: "🚀",
    color: "#ec4899",
  },
];

const principles = [
  {
    icon: Code2,
    title: "Code is Communication",
    description:
      "Clean code communicates intent. Every method name, every class structure, every package organization tells a story about the system's design.",
    color: "#6366f1",
  },
  {
    icon: Target,
    title: "Design Before Code",
    description:
      "I think about system architecture, data flow, and failure modes before writing the first line of code. Good systems are designed, not debugged into existence.",
    color: "#8b5cf6",
  },
  {
    icon: BookOpen,
    title: "Learn by Building",
    description:
      "Theory is essential, but practice is where understanding deepens. Every project teaches lessons that documentation alone cannot convey.",
    color: "#3b82f6",
  },
  {
    icon: Brain,
    title: "Think in Systems",
    description:
      "Every component exists within a larger system. Understanding how services interact, how data flows, and where failures propagate is what separates engineers from coders.",
    color: "#0ea5e9",
  },
  {
    icon: Rocket,
    title: "Ship, Learn, Iterate",
    description:
      "Perfect is the enemy of good. Ship early, gather feedback, and iterate. Production teaches more than perfection in isolation.",
    color: "#22c55e",
  },
  {
    icon: Heart,
    title: "Craft Over Speed",
    description:
      "While speed matters, I prioritize craftsmanship. Well-engineered systems save time in the long run through maintainability and reliability.",
    color: "#ec4899",
  },
];

const stats = [
  { label: "Years Learning", value: "4+" },
  { label: "Technologies Explored", value: "14+" },
  { label: "Projects Shipped", value: "2" },
  { label: "Internships", value: "2" },
];

export default function AboutPageClient() {
  return (
    <div className="relative z-10">
      {/* ── Hero Section ── */}
      <section className="px-6 pt-16 pb-24">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="The Engineering Story"
            subtitle="From writing my first Java program to building distributed systems — here's the journey that shaped how I think about backend engineering."
          />

          <AnimatedSection>
            <GlassCard className="p-8 sm:p-12">
              <div className="flex flex-col md:flex-row items-start gap-8">
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shrink-0 border border-white/20 shadow-xl">
                  <Image
                    src="/images/about/developer.jpg"
                    alt="Aditya Sharma"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">Aditya Sharma</h3>
                  <p className="text-sm text-primary font-medium mb-4">
                    Java Backend Developer • Systems Thinker • Builder
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    I&apos;m a backend engineer who thinks in terms of systems, not
                    just code. My journey into programming started with
                    curiosity about how large-scale applications work under the
                    hood — from how Netflix routes millions of requests to how
                    payment systems ensure every transaction is consistent.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    That curiosity led me to Java, Spring Boot, and the entire
                    ecosystem of distributed systems engineering. Today, I
                    design and build microservices architectures that prioritize
                    scalability, reliability, and clean engineering principles.
                  </p>
                </div>
              </div>
            </GlassCard>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <GlassCard className="p-6 text-center">
                  <div className="text-3xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Journey Timeline ── */}
      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">
              The Journey
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A timeline of growth — from fundamentals to distributed systems
              engineering.
            </p>
          </AnimatedSection>
          <Timeline events={journeyEvents} />
        </div>
      </section>

      {/* ── Why Backend Engineering ── */}
      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">
              Why Backend Engineering?
            </h2>
          </AnimatedSection>

          <AnimatedSection>
            <GlassCard className="p-8 sm:p-12">
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  The frontend is what users see. The backend is what makes it
                  all work. I&apos;m drawn to the invisible infrastructure that powers
                  modern applications — the APIs that handle millions of
                  requests, the databases that maintain consistency under load,
                  the services that communicate seamlessly across distributed
                  networks.
                </p>
                <p>
                  What excites me about backend engineering is the{" "}
                  <span className="text-foreground font-medium">
                    depth of problems
                  </span>
                  . How do you ensure exactly-once delivery in a distributed
                  system? How do you scale a service from handling 100 requests
                  to 100,000? How do you design a database schema that remains
                  flexible as requirements evolve?
                </p>
                <p>
                  These aren&apos;t just coding challenges — they&apos;re{" "}
                  <span className="text-foreground font-medium">
                    engineering challenges
                  </span>{" "}
                  that require understanding trade-offs, thinking about failure
                  modes, and designing systems that are greater than the sum of
                  their parts.
                </p>
              </div>
            </GlassCard>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Learning Philosophy ── */}
      <section className="px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">
              Engineering Principles
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              The mindset and values that guide my approach to building software.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((principle) => (
              <StaggerItem key={principle.title}>
                <GlassCard
                  className="p-6 h-full"
                  tilt
                  glow
                  glowColor={principle.color}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{
                      backgroundColor: `${principle.color}15`,
                      border: `1px solid ${principle.color}30`,
                    }}
                  >
                    <principle.icon
                      className="w-5 h-5"
                      style={{ color: principle.color }}
                    />
                  </div>
                  <h3 className="text-base font-semibold mb-2 text-foreground">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {principle.description}
                  </p>
                </GlassCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── Future Vision ── */}
      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <GlassCard className="p-8 sm:p-12 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 gradient-text">
                What&apos;s Next?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 max-w-2xl mx-auto">
                My roadmap includes diving deeper into{" "}
                <span className="text-foreground font-medium">
                  event-driven architectures
                </span>{" "}
                with Apache Kafka,{" "}
                <span className="text-foreground font-medium">
                  container orchestration
                </span>{" "}
                with Kubernetes,{" "}
                <span className="text-foreground font-medium">
                  observability
                </span>{" "}
                with Prometheus and Grafana, and{" "}
                <span className="text-foreground font-medium">
                  cloud-native deployments
                </span>{" "}
                on AWS/GCP. The goal is to become a well-rounded backend
                engineer capable of designing and operating systems at scale.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  "Apache Kafka",
                  "Kubernetes",
                  "Prometheus",
                  "Grafana",
                  "AWS",
                  "gRPC",
                  "Redis",
                  "CI/CD",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs bg-primary/10 text-primary border border-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </GlassCard>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
