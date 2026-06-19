"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { loadingMessages } from "@/lib/constants";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [messages, setMessages] = useState<
    { prefix: string; message: string; success?: boolean; visible: boolean }[]
  >([]);
  const [progress, setProgress] = useState(0);
  const [systemReady, setSystemReady] = useState(false);

  const startSequence = useCallback(() => {
    loadingMessages.forEach((msg, index) => {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { ...msg, visible: true },
        ]);
        setProgress(((index + 1) / loadingMessages.length) * 100);

        if (index === loadingMessages.length - 1) {
          setTimeout(() => setSystemReady(true), 120);
          setTimeout(() => setVisible(false), 400);
        }
      }, msg.delay);
    });
  }, []);

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem("portfolio-loaded");
    if (hasLoaded) {
      setVisible(false);
      window.dispatchEvent(new CustomEvent("portfolio:audio-unlock"));
      return;
    }
    startSequence();
    sessionStorage.setItem("portfolio-loaded", "true");
  }, [startSequence]);

  useEffect(() => {
    if (!visible) {
      window.dispatchEvent(new CustomEvent("portfolio:audio-unlock"));
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030712]"
        >
          {/* Background grid pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(rgba(129,140,248,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(129,140,248,0.3) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="w-full max-w-2xl mx-4">
            {/* ASCII art header */}
            <motion.pre
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-indigo-400 text-[10px] sm:text-xs font-mono mb-6 text-center leading-tight"
            >
              {`
   ___       ___ __              ____  __                           
  / _ | ____/ (_) /___ _____ _  / __/ / /  ___ _______ _  ___ _    
 / __ |/ _  / / __/ // / _ '/ _\\ \\  / _ \\/ _ '/ __/  ' \\/ _ '/    
/_/ |_|\\_,_/_/\\__/\\_, /\\_,_/ /___/ /_//_/\\_,_/_/ /_/_/_/\\_,_/     
                 /___/                                             
`}
            </motion.pre>

            {/* Terminal window */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="rounded-xl overflow-hidden border border-gray-800 bg-gray-950/90 shadow-2xl shadow-indigo-500/5"
            >
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-900/80 border-b border-gray-800">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs text-gray-500 font-mono ml-2">
                  aditya@backend ~ spring-boot-init
                </span>
              </div>

              {/* Terminal body */}
              <div className="p-4 sm:p-6 font-mono text-sm min-h-[300px] max-h-[400px] overflow-y-auto">
                {/* Spring Boot banner */}
                <div className="text-green-400 text-[10px] sm:text-xs mb-4 opacity-60">
                  :: Spring Boot :: (v3.4.0)
                </div>

                {/* Log messages */}
                {messages.map((msg, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-start gap-2 mb-1.5"
                  >
                    <span className="text-gray-600 text-xs shrink-0">
                      {new Date().toISOString().split("T")[1].slice(0, 12)}
                    </span>
                    <span
                      className={`text-xs font-semibold shrink-0 ${
                        msg.prefix === "DB"
                          ? "text-blue-400"
                          : msg.prefix === "EUREKA"
                            ? "text-purple-400"
                            : msg.prefix === "SECURITY"
                              ? "text-yellow-400"
                              : msg.prefix === "DOCKER"
                                ? "text-cyan-400"
                                : msg.prefix === "SERVICE"
                                  ? "text-emerald-400"
                                  : msg.prefix === "SYSTEM"
                                    ? "text-green-400"
                                    : "text-gray-400"
                      }`}
                    >
                      [{msg.prefix}]
                    </span>
                    <span className="text-gray-300 text-xs">
                      {msg.message}
                    </span>
                    {msg.success && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="text-green-400 text-xs"
                      >
                        ✓
                      </motion.span>
                    )}
                  </motion.div>
                ))}

                {/* Cursor blink */}
                {!systemReady && (
                  <span className="inline-block w-2 h-4 bg-green-400 animate-pulse ml-1" />
                )}
              </div>

              {/* Progress bar */}
              <div className="px-4 sm:px-6 pb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-500 font-mono">
                    {systemReady ? "All services online" : "Booting services..."}
                  </span>
                  <span className="text-xs text-gray-500 font-mono">
                    {Math.round(progress)}%
                  </span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Service health indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="flex flex-wrap justify-center gap-3 mt-6"
            >
              {["API Gateway", "User Service", "Notification", "Payment", "Eureka"].map(
                (service, idx) => (
                  <motion.div
                    key={service}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      opacity: progress > (idx + 1) * 18 ? 1 : 0.3,
                      scale: 1,
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-900/50 border border-gray-800 text-xs font-mono"
                  >
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        progress > (idx + 1) * 18
                          ? "bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.5)]"
                          : "bg-gray-600"
                      }`}
                    />
                    <span className="text-gray-400">{service}</span>
                  </motion.div>
                )
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
