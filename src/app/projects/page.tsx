import { Metadata } from "next";
import ProjectsPageClient from "./ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Deep-dive case studies of production-grade distributed systems: Gigsly (Microservices Marketplace) and EventSphere (Full-Stack Event Platform).",
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
