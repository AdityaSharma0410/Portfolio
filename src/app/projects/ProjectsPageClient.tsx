"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import ProjectShowcase from "@/components/projects/ProjectShowcase";
import { projects } from "@/data/projects";

export default function ProjectsPageClient() {
  return (
    <div className="relative z-10">
      <section className="px-6 pt-16">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            title="Engineering Case Studies"
            subtitle="Production-grade systems designed with scalability, reliability, and clean architecture principles. Each project is a deep dive into real-world backend engineering."
          />
        </div>
      </section>

      {/* Project stats */}
      <section className="px-6 pb-16">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-4">
          <div className="glass-card rounded-xl p-5 text-center">
            <div className="text-2xl font-bold gradient-text mb-1">
              {projects.length}
            </div>
            <div className="text-xs text-muted-foreground">
              Production Projects
            </div>
          </div>
          <div className="glass-card rounded-xl p-5 text-center">
            <div className="text-2xl font-bold gradient-text mb-1">10+</div>
            <div className="text-xs text-muted-foreground">
              Microservices Built
            </div>
          </div>
          <div className="glass-card rounded-xl p-5 text-center">
            <div className="text-2xl font-bold gradient-text mb-1">9+</div>
            <div className="text-xs text-muted-foreground">
              Technologies Used
            </div>
          </div>
        </div>
      </section>

      {/* Project Showcases */}
      {projects.map((project) => (
        <section key={project.id} className="px-6 pb-24">
          <div className="max-w-6xl mx-auto">
            <ProjectShowcase project={project} />
          </div>
        </section>
      ))}
    </div>
  );
}
