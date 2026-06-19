"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, MapPin, ExternalLink, Terminal, Users } from "lucide-react";
import { socialLinks, footerTechStack } from "@/lib/constants";

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

const projectLinks = [
  { label: "Gigsly", href: "/projects#gigsly" },
  { label: "EventSphere", href: "/projects#eventsphere" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 mt-auto">
      {/* Gradient separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="glass-card border-t-0 rounded-none">
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Main footer grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3b7dd8] to-[#3d8b7a] flex items-center justify-center text-white font-bold shadow-lg shadow-primary/25">
                  A
                </div>
                <div>
                  <span className="font-bold text-lg text-foreground">
                    Aditya<span className="text-primary">.dev</span>
                  </span>
                  <p className="text-xs text-muted-foreground">
                    Java Backend Developer
                  </p>
                </div>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Building scalable backend systems with Java, Spring Boot, and
                distributed architecture principles.
              </p>

              {/* Open To Work Badge */}
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20"
              >
                <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
                <span className="text-xs font-medium text-green-400">
                  Open To Work
                </span>
              </motion.div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group"
                    >
                      <span className="w-0 group-hover:w-2 transition-all duration-200 h-px bg-primary" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {footerTechStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs bg-primary/10 text-primary border border-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
                Projects
              </h4>
              <ul className="space-y-2">
                {projectLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5"
                    >
                      <ExternalLink size={12} />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Professional Links */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                Connect
              </h4>
              <div className="space-y-3">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-muted/50 group-hover:bg-primary/10 transition-colors">
                    <Terminal size={16} />
                  </div>
                  <div>
                    <span className="block">GitHub</span>
                    <span className="text-xs text-muted-foreground">
                      @AdityaSharma0410
                    </span>
                  </div>
                </a>
                <a
                  href="https://www.linkedin.com/in/adityasharma0410/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-muted/50 group-hover:bg-primary/10 transition-colors">
                    <Users size={16} />
                  </div>
                  <div>
                    <span className="block">LinkedIn</span>
                    <span className="text-xs text-muted-foreground">
                      linkedin.com/in/adityasharma0410
                    </span>
                  </div>
                </a>
                <a
                  href={`mailto:${socialLinks.email}`}
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-muted/50 group-hover:bg-primary/10 transition-colors">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="block">Email</span>
                    <span className="text-xs text-muted-foreground">
                      {socialLinks.email}
                    </span>
                  </div>
                </a>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="p-2 rounded-lg bg-muted/50">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <span className="block text-foreground">Location</span>
                    <span className="text-xs">Rohtak, Haryana</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-border">
            <p className="text-xs text-muted-foreground text-center sm:text-left">
              © {new Date().getFullYear()} Aditya Sharma. Engineered with
              precision.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
