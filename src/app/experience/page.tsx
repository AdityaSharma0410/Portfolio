import { Metadata } from "next";
import ExperiencePageClient from "./ExperiencePageClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Experience",
  description:
    "Experience of Aditya Sharma — Java Backend Intern at Sparkling Minds Technologies and Full Stack Development at Okie Dokie Solutions.",
  path: "/experience",
  keywords: ["Aditya Sharma experience", "Java backend internship", "software developer experience"],
});

export default function ExperiencePage() {
  return <ExperiencePageClient />;
}
