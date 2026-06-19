import { Metadata } from "next";
import ExperiencePageClient from "./ExperiencePageClient";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience: Java Backend Internship at Sparkling Minds Technologies, Full Stack Development at Okie Dokie Solutions.",
};

export default function ExperiencePage() {
  return <ExperiencePageClient />;
}
