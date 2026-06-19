import { Metadata } from "next";
import SkillsPageClient from "./SkillsPageClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Skills",
  description:
    "Skills of Aditya Sharma — Java, Spring Boot, Spring Security, Spring Cloud, PostgreSQL, Docker, React, TypeScript, microservices, and distributed systems.",
  path: "/skills",
  keywords: ["Aditya Sharma skills", "Java Spring Boot skills", "backend developer tech stack"],
});

export default function SkillsPage() {
  return <SkillsPageClient />;
}
