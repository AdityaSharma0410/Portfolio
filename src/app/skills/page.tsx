import { Metadata } from "next";
import SkillsPageClient from "./SkillsPageClient";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technology ecosystem: Java, Spring Boot, Spring Security, Spring Cloud, PostgreSQL, Docker, React, TypeScript, and more.",
};

export default function SkillsPage() {
  return <SkillsPageClient />;
}
