import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AudioProvider } from "@/components/providers/AudioProvider";
import { ClientBackground, ClientLoadingScreen } from "@/components/providers/ClientComponents";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Aditya Sharma — Java Backend Developer",
    template: "%s | Aditya Sharma",
  },
  description:
    "Building scalable backend systems using Java, Spring Boot, Microservices, PostgreSQL, Docker, Spring Security, Spring Cloud, and Distributed System principles.",
  keywords: [
    "Java Developer",
    "Backend Developer",
    "Spring Boot",
    "Microservices",
    "PostgreSQL",
    "Docker",
    "Spring Security",
    "Spring Cloud",
    "Distributed Systems",
    "Aditya Sharma",
  ],
  authors: [{ name: "Aditya Sharma" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Aditya Sharma — Java Backend Developer",
    description:
      "Building scalable backend systems using Java, Spring Boot, Microservices, PostgreSQL, Docker, Spring Security, Spring Cloud, and Distributed System principles.",
    siteName: "Aditya Sharma Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <ThemeProvider>
          <AudioProvider>
            <ClientLoadingScreen />
            <ClientBackground />
            <Navbar />
            <main className="relative z-10 flex-1 pt-20">{children}</main>
            <Footer />
          </AudioProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
