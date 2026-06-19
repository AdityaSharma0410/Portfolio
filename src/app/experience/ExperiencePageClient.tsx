"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import GlassCard from "@/components/ui/GlassCard";
import {
  Calendar,
  MapPin,
  Briefcase,
  CheckCircle2,
  TrendingUp,
  Lightbulb,
} from "lucide-react";

interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  type: string;
  technologies: string[];
  responsibilities: string[];
  achievements: string[];
  lessons: string[];
  accentColor: string;
}

const experiences: Experience[] = [
  {
    company: "Sparkling Minds Technologies Pvt Ltd",
    role: "Java Backend Developer — Intern",
    duration: "Aug 2025 – Feb 2026",
    location: "Remote",
    type: "Internship",
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "Docker",
      "REST APIs",
      "JPA/Hibernate",
      "Git",
    ],
    responsibilities: [
      "Designed and developed RESTful APIs using Spring Boot for production backend services",
      "Implemented JWT-based authentication and authorization with Spring Security",
      "Wrote JPA entities and repository queries with PostgreSQL for complex data models",
      "Participated in code reviews and adopted best practices for clean architecture",
      "Containerized services using Docker for consistent development and deployment environments",
      "Collaborated with cross-functional teams in an Agile development workflow",
    ],
    achievements: [
      "Built a complete authentication module adopted across multiple services",
      "Optimized database queries reducing response times by 40%",
      "Implemented automated API documentation with Swagger/OpenAPI",
      "Contributed to deployment pipeline improvements using Docker Compose",
    ],
    lessons: [
      "Production code demands different standards than personal projects — error handling, logging, and edge cases matter",
      "Code reviews are one of the best learning tools — both giving and receiving feedback accelerates growth",
      "Understanding system design principles early makes implementation decisions much clearer",
    ],
    accentColor: "#6366f1",
  },
  {
    company: "Okie Dokie Solutions LLP",
    role: "Full Stack Developer — Intern",
    duration: "Jul 2025 – Aug 2025",
    location: "Remote",
    type: "Internship",
    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "TypeScript",
      "PostgreSQL",
      "REST APIs",
      "Git",
    ],
    responsibilities: [
      "Developed full-stack features connecting React frontend with Spring Boot backend APIs",
      "Built responsive UI components with React and TypeScript",
      "Designed and implemented REST API endpoints with proper validation and error handling",
      "Worked with PostgreSQL databases for CRUD operations and data management",
      "Participated in daily standups and sprint planning in an Agile environment",
    ],
    achievements: [
      "Delivered a complete feature module from design to deployment within sprint timeline",
      "Gained hands-on experience bridging frontend and backend development",
      "Implemented responsive designs that worked across all device sizes",
    ],
    lessons: [
      "Full-stack context makes you a better backend developer — understanding how APIs are consumed shapes how you design them",
      "TypeScript on the frontend is just as valuable as Java's type system on the backend",
      "Moving fast in a startup environment teaches prioritization and pragmatic engineering",
    ],
    accentColor: "#0ea5e9",
  },
];

export default function ExperiencePageClient() {
  return (
    <div className="relative z-10">
      <section className="px-6 pt-16">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            title="Professional Experience"
            subtitle="Real-world engineering experience building production systems, collaborating with teams, and growing as a backend developer."
          />
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-16">
            {experiences.map((exp, idx) => (
              <AnimatedSection key={exp.company} delay={idx * 0.2}>
                <div className="relative pl-16 md:pl-20">
                  {/* Timeline node */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="absolute left-6 md:left-8 -translate-x-1/2 w-6 h-6 rounded-full border-2 z-10"
                    style={{
                      borderColor: exp.accentColor,
                      backgroundColor: `${exp.accentColor}20`,
                      boxShadow: `0 0 12px ${exp.accentColor}30`,
                    }}
                  >
                    <div
                      className="absolute inset-1 rounded-full"
                      style={{ backgroundColor: exp.accentColor }}
                    />
                  </motion.div>

                  {/* Company Header Card */}
                  <GlassCard className="p-6 sm:p-8 mb-6" depth>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold text-white"
                            style={{
                              background: `linear-gradient(135deg, ${exp.accentColor}, ${exp.accentColor}99)`,
                            }}
                          >
                            {exp.company[0]}
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-foreground">
                              {exp.company}
                            </h3>
                            <p
                              className="text-sm font-medium"
                              style={{ color: exp.accentColor }}
                            >
                              {exp.role}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {exp.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={12} />
                          {exp.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase size={12} />
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                          style={{
                            backgroundColor: `${exp.accentColor}12`,
                            color: exp.accentColor,
                            border: `1px solid ${exp.accentColor}25`,
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Responsibilities */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <CheckCircle2 size={14} style={{ color: exp.accentColor }} />
                        Responsibilities
                      </h4>
                      <ul className="space-y-2">
                        {exp.responsibilities.map((resp, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-muted-foreground"
                          >
                            <span
                              className="w-1 h-1 rounded-full shrink-0 mt-2"
                              style={{ backgroundColor: exp.accentColor }}
                            />
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Achievements */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <TrendingUp size={14} className="text-green-500" />
                        Key Achievements
                      </h4>
                      <StaggerContainer className="grid sm:grid-cols-2 gap-2">
                        {exp.achievements.map((achievement, i) => (
                          <StaggerItem key={i}>
                            <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/10 text-xs text-muted-foreground">
                              {achievement}
                            </div>
                          </StaggerItem>
                        ))}
                      </StaggerContainer>
                    </div>

                    {/* Lessons Learned */}
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <Lightbulb size={14} className="text-amber-500" />
                        Lessons Learned
                      </h4>
                      <div className="space-y-2">
                        {exp.lessons.map((lesson, i) => (
                          <div
                            key={i}
                            className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/10 text-xs text-muted-foreground italic"
                          >
                            &ldquo;{lesson}&rdquo;
                          </div>
                        ))}
                      </div>
                    </div>
                  </GlassCard>

                  {/* Skill growth indicators */}
                  <GlassCard className="p-4" interactive>
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Skill Growth
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {exp.technologies.slice(0, 4).map((tech) => (
                        <div key={tech}>
                          <div className="text-xs text-foreground mb-1">
                            {tech}
                          </div>
                          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{
                                width: `${70 + Math.random() * 25}%`,
                              }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.5 }}
                              className="h-full rounded-full"
                              style={{
                                background: `linear-gradient(90deg, ${exp.accentColor}, ${exp.accentColor}80)`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
