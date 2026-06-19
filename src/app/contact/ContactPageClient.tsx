"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedSection from "@/components/ui/AnimatedSection";
import GlassCard from "@/components/ui/GlassCard";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
  CheckCircle,
  ArrowRight,
  Terminal,
  Users
} from "lucide-react";
import { contactInfo, socialLinks } from "@/lib/constants";

const contactCards = [
  {
    icon: Mail,
    label: "Email",
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
    color: "#6366f1",
  },
  {
    icon: Phone,
    label: "Phone",
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone}`,
    color: "#8b5cf6",
  },
  {
    icon: MapPin,
    label: "Location",
    value: contactInfo.location,
    href: "#",
    color: "#0ea5e9",
  },
  {
    icon: Terminal,
    label: "GitHub",
    value: `@${contactInfo.github}`,
    href: socialLinks.github,
    color: "#6b7280",
  },
];

export default function ContactPageClient() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate sending
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="relative z-10">
      <section className="px-6 pt-16">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            title="Let's Build Something Together"
            subtitle="Have a project idea, a backend engineering challenge, or just want to connect? I'd love to hear from you."
          />
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Contact Info — Left Column */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatedSection animation="slide-left">
                <h3 className="text-lg font-bold text-foreground mb-6">
                  Contact Information
                </h3>
              </AnimatedSection>

              {contactCards.map((card, i) => (
                <AnimatedSection
                  key={card.label}
                  animation="slide-left"
                  delay={i * 0.1}
                >
                  <a
                    href={card.href}
                    target={card.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <GlassCard
                      className="p-4 group"
                      interactive
                      hoverAccent
                      glow
                      glowColor={card.color}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `${card.color}15`,
                            border: `1px solid ${card.color}30`,
                          }}
                        >
                          <card.icon
                            className="w-5 h-5"
                            style={{ color: card.color }}
                          />
                        </div>
                        <div>
                          <div className="text-xs text-muted-foreground">
                            {card.label}
                          </div>
                          <div className="text-sm font-medium text-foreground">
                            {card.value}
                          </div>
                        </div>
                        <ArrowRight
                          size={14}
                          className="ml-auto text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      </div>
                    </GlassCard>
                  </a>
                </AnimatedSection>
              ))}

              {/* Social links */}
              <AnimatedSection animation="slide-left" delay={0.4}>
                <div className="pt-4">
                  <h4 className="text-sm font-semibold text-muted-foreground mb-3">
                    Social Links
                  </h4>
                  <div className="flex gap-2">
                    <a
                      href={socialLinks.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl glass hover:bg-primary/10 transition-colors"
                    >
                      <Terminal size={20} className="text-muted-foreground" />
                    </a>
                    <a
                      href={socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl glass hover:bg-primary/10 transition-colors"
                    >
                      <Users size={20} className="text-muted-foreground" />
                    </a>
                    <a
                      href={`mailto:${socialLinks.email}`}
                      className="p-3 rounded-xl glass hover:bg-primary/10 transition-colors"
                    >
                      <Mail size={20} className="text-muted-foreground" />
                    </a>
                  </div>
                </div>
              </AnimatedSection>

              {/* Open to work */}
              <AnimatedSection animation="slide-left" delay={0.5}>
                <GlassCard className="p-5 text-center mt-4" depth>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)] animate-pulse" />
                    <span className="text-sm font-medium text-green-400">
                      Open To Work
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Looking for Java Backend Developer roles
                  </p>
                </GlassCard>
              </AnimatedSection>
            </div>

            {/* Contact Form — Right Column */}
            <div className="lg:col-span-3">
              <AnimatedSection animation="slide-right">
                <GlassCard className="p-6 sm:p-8" depth>
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center py-16 text-center"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            delay: 0.2,
                            type: "spring",
                            stiffness: 200,
                          }}
                          className="w-16 h-16 rounded-full bg-green-500/15 flex items-center justify-center mb-6"
                        >
                          <CheckCircle className="w-8 h-8 text-green-500" />
                        </motion.div>
                        <h3 className="text-xl font-bold text-foreground mb-2">
                          Message Sent!
                        </h3>
                        <p className="text-sm text-muted-foreground mb-6">
                          Thank you for reaching out. I&apos;ll get back to you
                          soon.
                        </p>
                        <button
                          onClick={() => {
                            setSubmitted(false);
                            setFormState({
                              name: "",
                              email: "",
                              message: "",
                            });
                          }}
                          className="text-sm text-primary font-medium hover:underline"
                        >
                          Send another message
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSubmit}
                        className="space-y-6"
                      >
                        <h3 className="text-lg font-bold text-foreground mb-2">
                          Send a Message
                        </h3>
                        <p className="text-sm text-muted-foreground mb-6">
                          Fill out the form below and I&apos;ll respond as
                          quickly as possible.
                        </p>

                        {/* Name */}
                        <div className="relative">
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-medium text-muted-foreground mb-1.5"
                          >
                            Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={formState.name}
                            onChange={(e) =>
                              setFormState({ ...formState, name: e.target.value })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                            placeholder="Your name"
                          />
                        </div>

                        {/* Email */}
                        <div className="relative">
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-medium text-muted-foreground mb-1.5"
                          >
                            Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={formState.email}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                email: e.target.value,
                              })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                            placeholder="your.email@example.com"
                          />
                        </div>

                        {/* Message */}
                        <div className="relative">
                          <label
                            htmlFor="contact-message"
                            className="block text-xs font-medium text-muted-foreground mb-1.5"
                          >
                            Message
                          </label>
                          <textarea
                            id="contact-message"
                            required
                            rows={5}
                            value={formState.message}
                            onChange={(e) =>
                              setFormState({
                                ...formState,
                                message: e.target.value,
                              })
                            }
                            className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                            placeholder="Tell me about your project or just say hello..."
                          />
                        </div>

                        {/* Submit */}
                        <button
                          type="submit"
                          disabled={sending}
                          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium text-sm shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {sending ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                  duration: 1,
                                  repeat: Infinity,
                                  ease: "linear",
                                }}
                                className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                              />
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send size={16} />
                              Send Message
                            </>
                          )}
                        </button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </GlassCard>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
