import { Metadata } from "next";
import ResumePageClient from "./ResumePageClient";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Aditya Sharma's professional resume — Java Backend Developer with expertise in Spring Boot, Microservices, PostgreSQL, and Docker.",
};

export default function ResumePage() {
  return <ResumePageClient />;
}
