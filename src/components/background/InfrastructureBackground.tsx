"use client";

import { useEffect, useRef, useCallback } from "react";

interface TechTerm {
  text: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  layer: number;
  opacity: number;
  scale: number;
}

interface PineTree {
  x: number;
  baseY: number;
  height: number;
  trunkW: number;
  layer: number;
  seed: number;
}

interface Mountain {
  peaks: { x: number; y: number }[];
  layer: number;
  color: string;
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  life: number;
}

const TECH_TERMS = [
  "Microservices", "Docker", "Kubernetes", "Spring Boot", "PostgreSQL",
  "Redis", "JWT", "REST API", "Eureka", "Kafka", "AWS", "CI/CD",
  "Spring Cloud", "WebFlux", "OpenFeign", "Hibernate", "MongoDB",
  "GraphQL", "Nginx", "Terraform", "Prometheus", "Grafana", "Git",
  "RabbitMQ", "OAuth2", "API Gateway", "Load Balancer", "Circuit Breaker",
];

function drawPineTree(
  ctx: CanvasRenderingContext2D,
  tree: PineTree,
  isDark: boolean,
  parallaxX: number
) {
  const x = tree.x + parallaxX;
  const { baseY, height, trunkW, layer, seed } = tree;
  const alpha = isDark ? 0.12 + layer * 0.1 : 0.06 + layer * 0.05;
  const color = isDark ? `rgba(15, 35, 28, ${alpha})` : `rgba(20, 55, 40, ${alpha})`;
  const trunkColor = isDark ? `rgba(10, 20, 15, ${alpha + 0.05})` : `rgba(15, 30, 22, ${alpha + 0.03})`;

  // Trunk
  ctx.fillStyle = trunkColor;
  ctx.fillRect(x - trunkW / 2, baseY - height * 0.25, trunkW, height * 0.25);

  // Foliage layers (realistic pine tiers)
  const tiers = 5;
  for (let t = 0; t < tiers; t++) {
    const tierY = baseY - height * 0.2 - (t / tiers) * height * 0.75;
    const tierW = trunkW * (2.5 - t * 0.35) + (seed % 20);
    const tierH = height * (0.22 - t * 0.02);

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, tierY - tierH);
    ctx.lineTo(x - tierW, tierY + tierH * 0.3);
    ctx.lineTo(x + tierW, tierY + tierH * 0.3);
    ctx.closePath();
    ctx.fill();

    // Branch detail
    ctx.fillStyle = isDark ? `rgba(20, 50, 38, ${alpha * 0.6})` : `rgba(25, 65, 48, ${alpha * 0.5})`;
    ctx.beginPath();
    ctx.moveTo(x, tierY - tierH * 0.7);
    ctx.lineTo(x - tierW * 0.7, tierY);
    ctx.lineTo(x + tierW * 0.7, tierY);
    ctx.closePath();
    ctx.fill();
  }
}

function drawMountains(
  ctx: CanvasRenderingContext2D,
  mountains: Mountain[],
  width: number,
  height: number,
  parallaxX: number
) {
  for (const m of mountains) {
    ctx.fillStyle = m.color;
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (const peak of m.peaks) {
      ctx.lineTo(peak.x + parallaxX * (m.layer + 1) * 0.3, peak.y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();
  }
}

function drawFog(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isDark: boolean,
  time: number
) {
  const fogGrad = ctx.createLinearGradient(0, height * 0.45, 0, height);
  fogGrad.addColorStop(0, "transparent");
  fogGrad.addColorStop(
    0.5,
    isDark ? "rgba(10, 20, 35, 0.4)" : "rgba(180, 200, 220, 0.35)"
  );
  fogGrad.addColorStop(
    1,
    isDark ? "rgba(8, 15, 25, 0.85)" : "rgba(160, 185, 210, 0.7)"
  );
  ctx.fillStyle = fogGrad;
  ctx.fillRect(0, height * 0.4, width, height * 0.6);

  // Drifting mist bands
  for (let i = 0; i < 3; i++) {
    const y = height * (0.55 + i * 0.12) + Math.sin(time * 0.0003 + i) * 15;
    const mistGrad = ctx.createLinearGradient(0, y - 30, 0, y + 30);
    mistGrad.addColorStop(0, "transparent");
    mistGrad.addColorStop(
      0.5,
      isDark ? "rgba(15, 30, 50, 0.15)" : "rgba(200, 220, 240, 0.2)"
    );
    mistGrad.addColorStop(1, "transparent");
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, y - 30, width, 60);
  }
}

export default function InfrastructureBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const termsRef = useRef<TechTerm[]>([]);
  const treesRef = useRef<PineTree[]>([]);
  const mountainsRef = useRef<Mountain[]>([]);
  const firefliesRef = useRef<Firefly[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);
  const isDark = false;

  const initTerms = useCallback((width: number, height: number) => {
    termsRef.current = TECH_TERMS.map((text, i) => ({
      text,
      x: Math.random() * width,
      y: Math.random() * height * 0.75,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.25,
      layer: Math.floor(Math.random() * 3),
      opacity: 0.35 + Math.random() * 0.35,
      scale: 0.75 + Math.random() * 0.35,
    }));
  }, []);

  const initTrees = useCallback((width: number, height: number) => {
    const count = Math.min(18, Math.floor(width / 90));
    treesRef.current = Array.from({ length: count }, (_, i) => ({
      x: (width / count) * i + (Math.random() - 0.5) * 30,
      baseY: height * (0.72 + Math.random() * 0.28),
      height: 60 + Math.random() * 100,
      trunkW: 4 + Math.random() * 6,
      layer: Math.floor(Math.random() * 4),
      seed: Math.random() * 100,
    }));
  }, []);

  const initMountains = useCallback((width: number, height: number) => {
    const mkPeaks = (baseY: number, variance: number) => {
      const peaks: { x: number; y: number }[] = [];
      const segments = 8;
      for (let i = 0; i <= segments; i++) {
        peaks.push({
          x: (width / segments) * i,
          y: baseY - Math.random() * variance,
        });
      }
      return peaks;
    };

    mountainsRef.current = [
      {
        peaks: mkPeaks(height * 0.72, height * 0.08),
        layer: 0,
        color: isDark ? "rgba(8, 18, 32, 0.9)" : "rgba(100, 130, 160, 0.25)",
      },
      {
        peaks: mkPeaks(height * 0.65, height * 0.12),
        layer: 1,
        color: isDark ? "rgba(12, 25, 42, 0.7)" : "rgba(80, 110, 140, 0.2)",
      },
      {
        peaks: mkPeaks(height * 0.58, height * 0.15),
        layer: 2,
        color: isDark ? "rgba(18, 35, 55, 0.5)" : "rgba(120, 150, 180, 0.15)",
      },
    ];
  }, [isDark]);

  const initFireflies = useCallback((width: number, height: number) => {
    firefliesRef.current = Array.from({ length: 15 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.7,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.2,
      size: Math.random() * 1.5 + 0.5,
      phase: Math.random() * Math.PI * 2,
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initTerms(canvas.width, canvas.height);
      initTrees(canvas.width, canvas.height);
      initMountains(canvas.width, canvas.height);
      initFireflies(canvas.width, canvas.height);
    };

    let mousePending = { x: -1000, y: -1000 };
    let mouseRaf = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mousePending = { x: e.clientX, y: e.clientY };
      if (mouseRaf) return;
      mouseRaf = requestAnimationFrame(() => {
        mouseRef.current = mousePending;
        mouseRaf = 0;
      });
    };

    let isVisible = true;
    const handleVisibility = () => {
      isVisible = document.visibilityState === "visible";
    };

    const handleClick = (e: MouseEvent) => {
      for (let i = 0; i < 4; i++) {
        ripplesRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 40,
          y: e.clientY + (Math.random() - 0.5) * 40,
          radius: 0,
          opacity: 0.5,
          life: 1,
        });
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("click", handleClick);
    document.addEventListener("visibilitychange", handleVisibility);

    let lastFrame = 0;
    const targetFps = 30;
    const frameInterval = 1000 / targetFps;

    const animate = (time: number) => {
      if (!ctx || !canvas) return;

      if (!isVisible) {
        animRef.current = requestAnimationFrame(animate);
        return;
      }

      if (time - lastFrame < frameInterval) {
        animRef.current = requestAnimationFrame(animate);
        return;
      }
      lastFrame = time;

      timeRef.current = time;

      // Sky gradient — twilight
      const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
      if (isDark) {
        sky.addColorStop(0, "#0f1a2e");
        sky.addColorStop(0.25, "#152238");
        sky.addColorStop(0.5, "#0d1828");
        sky.addColorStop(0.75, "#0a1220");
        sky.addColorStop(1, "#060d18");
      } else {
        sky.addColorStop(0, "#8ab4d4");
        sky.addColorStop(0.3, "#b0cce8");
        sky.addColorStop(0.6, "#c8dce8");
        sky.addColorStop(1, "#a0bdd4");
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const mouse = mouseRef.current;
      const parallaxBase = (mouse.x - canvas.width / 2) * 0.015;

      // Mountains (back to front)
      drawMountains(ctx, mountainsRef.current, canvas.width, canvas.height, parallaxBase * 0.3);

      // Trees sorted by layer
      const sortedTrees = [...treesRef.current].sort((a, b) => a.layer - b.layer);
      for (const tree of sortedTrees) {
        drawPineTree(ctx, tree, isDark, parallaxBase * (tree.layer + 1) * 0.5);
      }

      // Fog
      drawFog(ctx, canvas.width, canvas.height, isDark, time);

      // Fireflies
      for (const ff of firefliesRef.current) {
        const dx = mouse.x - ff.x;
        const dy = mouse.y - ff.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180 && dist > 0) {
          ff.vx += (dx / dist) * 0.015;
          ff.vy += (dy / dist) * 0.015;
        }
        ff.vx *= 0.98;
        ff.vy *= 0.98;
        ff.x += ff.vx;
        ff.y += ff.vy;
        ff.phase += 0.025;
        if (ff.x < 0) ff.x = canvas.width;
        if (ff.x > canvas.width) ff.x = 0;

        const bright = 0.4 + Math.sin(ff.phase) * 0.6;
        ctx.fillStyle = isDark
          ? `rgba(100, 200, 160, ${bright * 0.7})`
          : `rgba(50, 140, 100, ${bright * 0.5})`;
        ctx.beginPath();
        ctx.arc(ff.x, ff.y, ff.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating tech terms
      for (const term of termsRef.current) {
        const parallax = parallaxBase * (term.layer + 1) * 0.008;
        const mdx = mouse.x - term.x;
        const mdy = mouse.y - term.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 160 && mdist > 0) {
          const force = ((160 - mdist) / 160) * 0.06;
          term.vx += (mdx / mdist) * force;
          term.vy += (mdy / mdist) * force;
        }
        term.vx += (Math.random() - 0.5) * 0.002;
        term.vy += (Math.random() - 0.5) * 0.002;
        term.vx *= 0.995;
        term.vy *= 0.995;
        term.x += term.vx + parallax;
        term.y += term.vy;

        if (term.x < -100) term.x = canvas.width + 50;
        if (term.x > canvas.width + 100) term.x = -50;
        if (term.y < 0) term.y = canvas.height * 0.75;
        if (term.y > canvas.height * 0.85) term.y = 0;

        const fontSize = Math.round(10 * term.scale);
        ctx.font = `500 ${fontSize}px ui-monospace, monospace`;
        const textW = ctx.measureText(term.text).width;
        const padX = 8;
        const padY = 4;
        const bx = term.x - textW / 2 - padX;
        const by = term.y - fontSize / 2 - padY;
        const bw = textW + padX * 2;
        const bh = fontSize + padY * 2;

        const hoverBoost = mdist < 120 ? 1.3 : 1;
        const alpha = term.opacity * hoverBoost * (0.5 + term.layer * 0.15);

        // Glass pill background
        ctx.fillStyle = isDark
          ? `rgba(255, 255, 255, ${alpha * 0.06})`
          : `rgba(255, 255, 255, ${alpha * 0.35})`;
        ctx.strokeStyle = isDark
          ? `rgba(120, 180, 220, ${alpha * 0.35})`
          : `rgba(59, 125, 216, ${alpha * 0.4})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isDark
          ? `rgba(180, 220, 255, ${alpha * 0.9})`
          : `rgba(30, 60, 100, ${alpha * 0.85})`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(term.text, term.x, term.y);
      }

      // Cursor glow
      if (mouse.x > 0) {
        const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 200);
        glow.addColorStop(0, isDark ? "rgba(100, 180, 255, 0.08)" : "rgba(80, 140, 200, 0.06)");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Click ripples
      ripplesRef.current = ripplesRef.current.filter((r) => {
        r.radius += 2.5;
        r.life -= 0.018;
        r.opacity = r.life * 0.4;
        if (r.life <= 0) return false;
        ctx.strokeStyle = isDark
          ? `rgba(100, 200, 255, ${r.opacity})`
          : `rgba(59, 125, 216, ${r.opacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
        return true;
      });

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
      if (mouseRaf) cancelAnimationFrame(mouseRaf);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isDark, initTerms, initTrees, initMountains, initFireflies]);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0" />;
}
