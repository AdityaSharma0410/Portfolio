import { Metadata } from "next";
import ProjectsPageClient from "./ProjectsPageClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects",
  description:
    "Projects by Aditya Sharma — Gigsly microservices marketplace and EventSphere full-stack event platform built with Java, Spring Boot, PostgreSQL, and Docker.",
  path: "/projects",
  keywords: ["Aditya Sharma projects", "Java microservices projects", "Spring Boot case studies"],
});

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
