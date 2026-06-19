"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import DeveloperAvatar from "@/components/ui/DeveloperAvatar";
import { ArrowRight, FileText, Mail, ChevronDown } from "lucide-react";

export default function HeroContent() {
  return (
    <div className="relative z-20 flex flex-col lg:flex-row items-center justify-center min-h-screen px-6 gap-8 lg:gap-4 pointer-events-auto">
      {/* Left: text content */}
      <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left max-w-xl lg:max-w-none lg:pl-8 xl:pl-16 pt-24 lg:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full liquid-glass text-xs font-medium text-foreground/80">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)] animate-pulse" />
            Available for opportunities
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 tracking-tight"
        >
          <span className="gradient-text-animated">Aditya Sharma</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mb-5"
        >
          <span className="text-lg sm:text-xl lg:text-2xl font-medium text-primary">
            Java Backend Developer
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-sm sm:text-base text-muted-foreground max-w-lg leading-relaxed mb-8"
        >
          Building scalable backend systems using{" "}
          <span className="text-foreground font-semibold">Java</span>,{" "}
          <span className="text-foreground font-semibold">Spring Boot</span>,{" "}
          <span className="text-foreground font-semibold">Microservices</span>, and{" "}
          <span className="text-foreground font-semibold">Distributed Systems</span>
          — from the twilight of design to production deployment.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center lg:justify-start gap-3 relative z-30"
        >
          <Link
            href="/projects"
            className="relative z-30 group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#3b7dd8] to-[#3d8b7a] text-white font-medium text-sm shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:scale-105 pointer-events-auto"
          >
            Explore Projects
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/resume"
            className="relative z-30 group inline-flex items-center gap-2 px-6 py-3 rounded-xl liquid-glass text-foreground font-medium text-sm hover:bg-white/15 transition-all hover:scale-105 pointer-events-auto"
          >
            <FileText size={16} />
            View Resume
          </Link>
          <Link
            href="/contact"
            className="relative z-30 group inline-flex items-center gap-2 px-6 py-3 rounded-xl liquid-glass text-foreground font-medium text-sm hover:bg-white/15 transition-all hover:scale-105 pointer-events-auto"
          >
            <Mail size={16} />
            Contact Me
          </Link>
        </motion.div>
      </div>

      {/* Mobile: developer photo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.7 }}
        className="lg:hidden relative w-48 h-48 rounded-2xl overflow-hidden liquid-glass border border-white/20 mb-6"
      >
        <DeveloperAvatar priority className="object-cover object-top" />
      </motion.div>

      {/* Right: 3D scene space */}
      <div className="flex-1 hidden lg:block min-h-[400px]" aria-hidden="true" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs">Scroll to explore</span>
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </div>
  );
}
