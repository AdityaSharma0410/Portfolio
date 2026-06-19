import { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "The engineering story behind Aditya Sharma — from learning Java to building distributed systems with Spring Boot, Microservices, and Cloud-Native Architecture.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
