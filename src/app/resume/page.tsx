import { Metadata } from "next";
import ResumePageClient from "./ResumePageClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Resume",
  description:
    "Resume of Aditya Sharma — Java Backend Developer with expertise in Spring Boot, Microservices, PostgreSQL, Docker, and distributed systems.",
  path: "/resume",
  keywords: ["Aditya Sharma resume", "Java backend developer CV", "Aditya Sharma PDF resume"],
});

export default function ResumePage() {
  return <ResumePageClient />;
}
