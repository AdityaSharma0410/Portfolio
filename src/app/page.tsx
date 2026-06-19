import { Metadata } from "next";
import HomePageClient from "./HomePageClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  description:
    "Aditya Sharma (AdityaSharma0410) — Java Backend Developer portfolio. Spring Boot, Microservices, PostgreSQL, Docker, Spring Security, and distributed systems engineering.",
  path: "/",
  keywords: [
    "Aditya Sharma portfolio",
    "hire Java backend developer",
    "Spring Boot portfolio India",
  ],
});

export default function HomePage() {
  return <HomePageClient />;
}
