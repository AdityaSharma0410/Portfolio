"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const InfrastructureBackground = dynamic(
  () => import("@/components/background/InfrastructureBackground"),
  { ssr: false }
);

const LoadingScreen = dynamic(
  () => import("@/components/loading/LoadingScreen"),
  { ssr: false }
);

export function ClientBackground() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const start = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 150 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(start, 50);
    return () => window.clearTimeout(id);
  }, []);

  if (!ready) return null;
  return <InfrastructureBackground />;
}

export function ClientLoadingScreen() {
  return <LoadingScreen />;
}
