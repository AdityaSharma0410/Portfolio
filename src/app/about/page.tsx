import { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "About Aditya Sharma — Java Backend Developer (AdityaSharma0410). From learning Java to building distributed systems with Spring Boot, Microservices, and cloud-native architecture.",
  path: "/about",
  keywords: ["Aditya Sharma about", "Java developer story", "backend engineer biography"],
});

export default function AboutPage() {
  return <AboutPageClient />;
}
