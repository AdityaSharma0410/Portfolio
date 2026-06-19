"use client";

import { useRef } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GlassCard from "@/components/ui/GlassCard";
import { Download, Printer, ExternalLink } from "lucide-react";
import { resumeConfig } from "@/lib/constants";

export default function ResumePageClient() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handlePrint = () => {
    const frame = iframeRef.current?.contentWindow;
    if (frame) {
      frame.focus();
      frame.print();
      return;
    }
    window.open(resumeConfig.path, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative z-10">
      <section className="px-6 pt-16">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            title="Resume"
            subtitle="Download or print my latest resume — updated May 2026."
          />
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl liquid-glass text-foreground font-medium text-sm hover:bg-white/10 transition-all"
          >
            <Printer size={16} />
            Print Resume
          </button>
          <a
            href={resumeConfig.path}
            download={resumeConfig.fileName}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#3b7dd8] to-[#3d8b7a] text-white font-medium text-sm shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
          >
            <Download size={16} />
            Download PDF
          </a>
          <a
            href={resumeConfig.path}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl liquid-glass text-foreground font-medium text-sm hover:bg-white/10 transition-all"
          >
            <ExternalLink size={16} />
            Open in New Tab
          </a>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection delay={0.05}>
            <GlassCard className="p-0 overflow-hidden" tilt={false} depth>
              <iframe
                ref={iframeRef}
                src={resumeConfig.path}
                title={resumeConfig.title}
                className="w-full h-[min(85vh,1100px)] min-h-[600px] bg-white"
              />
            </GlassCard>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
