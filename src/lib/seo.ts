import type { Metadata } from "next";
import { contactInfo, siteConfig, socialLinks } from "./constants";

export const seoKeywords = [
  "Aditya Sharma",
  "Aditya Sharma Java Backend Developer",
  "Aditya Sharma Java Developer",
  "Aditya Sharma Backend Developer",
  "Aditya Sharma0410",
  "AdityaSharma0410",
  "adityasharma0410",
  "adityasharma0410.in",
  "Java Backend Developer",
  "Java Developer",
  "Spring Boot Developer",
  "Microservices Developer",
  "Spring Boot",
  "Spring Security",
  "Spring Cloud",
  "PostgreSQL",
  "Docker",
  "Distributed Systems",
  "REST API Developer",
  "Backend Engineer India",
  "Rohtak Java Developer",
  "Portfolio Aditya Sharma",
];

export const siteRoutes = [
  { path: "", priority: 1, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/skills", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/projects", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/experience", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/resume", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
];

type PageMetadataOptions = {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  path = "",
  keywords = [],
  noIndex = false,
}: PageMetadataOptions = {}): Metadata {
  const canonicalPath = path || "/";
  const url = `${siteConfig.url}${canonicalPath === "/" ? "" : canonicalPath}`;
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
  const pageDescription = description ?? siteConfig.description;
  const mergedKeywords = Array.from(new Set([...seoKeywords, ...keywords]));

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: mergedKeywords,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    applicationName: siteConfig.name,
    category: "technology",
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: `${siteConfig.name} Portfolio`,
      title: pageTitle,
      description: pageDescription,
      images: [
        {
          url: `${siteConfig.url}/og-image.svg`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${siteConfig.role}`,
          type: "image/svg+xml",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      creator: "@AdityaSharma0410",
      images: [`${siteConfig.url}/og-image.svg`],
    },
  };
}

export function getPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    alternateName: ["AdityaSharma0410", "adityasharma0410", "Aditya Sharma0410"],
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    url: siteConfig.url,
    email: `mailto:${contactInfo.email}`,
    telephone: `+91-${contactInfo.phone}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rohtak",
      addressRegion: "Haryana",
      addressCountry: "IN",
    },
    image: `${siteConfig.url}/og-image.svg`,
    sameAs: [socialLinks.github, socialLinks.linkedin],
    knowsAbout: [
      "Java",
      "Spring Boot",
      "Microservices",
      "PostgreSQL",
      "Docker",
      "Spring Security",
      "Spring Cloud",
      "Distributed Systems",
      "REST APIs",
    ],
  };
}

export function getWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteConfig.name} Portfolio`,
    alternateName: [
      "Aditya Sharma Portfolio",
      "Aditya Sharma Java Backend Developer",
    ],
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en-IN",
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function getProfessionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${siteConfig.name} — Backend Engineering`,
    description: siteConfig.description,
    url: siteConfig.url,
    areaServed: "IN",
    founder: {
      "@type": "Person",
      name: siteConfig.name,
    },
    sameAs: [socialLinks.github, socialLinks.linkedin],
  };
}
