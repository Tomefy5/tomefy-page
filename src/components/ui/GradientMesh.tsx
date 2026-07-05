"use client";

import { useEffect, useRef } from "react";

type Blob = {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  phase: number;
  layer: number;
};

const LAYER_CONFIG = [
  { count: 3, baseRadius: 500, opacity: 0.05, speed: 0.15 },
  { count: 3, baseRadius: 350, opacity: 0.07, speed: 0.3 },
  { count: 4, baseRadius: 200, opacity: 0.04, speed: 0.5 },
];

const COLORS = [
  "rgba(201, 169, 255, OPACITY)",
  "rgba(180, 140, 255, OPACITY)",
  "rgba(220, 190, 255, OPACITY)",
  "rgba(160, 120, 240, OPACITY)",
  "rgba(200, 160, 255, OPACITY)",
];

function buildBlobs(w: number, h: number): Blob[] {
  const blobs: Blob[] = [];
  LAYER_CONFIG.forEach((layer, li) => {
    for (let i = 0; i < layer.count; i++) {
      const color = COLORS[(li * layer.count + i) % COLORS.length].replace(
        "OPACITY",
        String(layer.opacity * (0.7 + Math.random() * 0.6)),
      );
      blobs.push({
        id: `b${li}-${i}`,
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * layer.speed,
        vy: (Math.random() - 0.5) * layer.speed,
        radius: layer.baseRadius * (0.6 + Math.random() * 0.8),
        color,
        phase: Math.random() * Math.PI * 2,
        layer: li,
      });
    }
  });
  return blobs;
}

export default function GradientMesh() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blobsRef = useRef<Blob[]>([]);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let running = true;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      canvas.style.display = "none";
      return;
    }

    function resize() {
      const dpr = Math.min(devicePixelRatio, 2);
      canvas!.width = window.innerWidth * dpr;
      canvas!.height = window.innerHeight * dpr;
      canvas!.style.width = `${window.innerWidth}px`;
      canvas!.style.height = `${window.innerHeight}px`;
      ctx!.scale(dpr, dpr);

      if (blobsRef.current.length === 0) {
        blobsRef.current = buildBlobs(window.innerWidth, window.innerHeight);
      }
    }

    resize();
    window.addEventListener("resize", resize);

    const onMouse = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };

    window.addEventListener("mousemove", onMouse, { passive: true });

    const gradientCache = new Map<string, CanvasGradient>();

    function draw(time: number) {
      if (!running) return;

      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      const { innerWidth: w, innerHeight: h } = window;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      blobsRef.current.forEach((blob) => {
        const t = time * 0.0003 + blob.phase;
        const layerInfluence = 1 - blob.layer * 0.25;

        blob.vx += Math.sin(t + blob.phase) * 0.003 * layerInfluence;
        blob.vy += Math.cos(t * 1.3 + blob.phase * 1.2) * 0.003 * layerInfluence;

        blob.vx += (mx - 0.5) * 0.002 * layerInfluence;
        blob.vy += (my - 0.5) * 0.002 * layerInfluence;

        const speed = Math.sqrt(blob.vx ** 2 + blob.vy ** 2);
        const maxSpeed = 0.3 + blob.layer * 0.15;
        if (speed > maxSpeed) {
          blob.vx = (blob.vx / speed) * maxSpeed;
          blob.vy = (blob.vy / speed) * maxSpeed;
        }

        blob.x += blob.vx;
        blob.y += blob.vy;

        const margin = blob.radius;
        if (blob.x < -margin) blob.x = w + margin;
        if (blob.x > w + margin) blob.x = -margin;
        if (blob.y < -margin) blob.y = h + margin;
        if (blob.y > h + margin) blob.y = -margin;

        const pulse = 1 + Math.sin(t * 0.4 + blob.phase) * 0.12;
        const r = blob.radius * pulse;

        const alpha = blob.layer === 0
          ? 0.06 * (1 + Math.sin(t * 0.2 + blob.phase) * 0.4)
          : blob.layer === 1
            ? 0.08 * (1 + Math.sin(t * 0.35 + blob.phase * 1.5) * 0.5)
            : 0.05 * (1 + Math.sin(t * 0.5 + blob.phase * 2) * 0.6);

        const colorStr = blob.color.replace(
          /[\d.]+(?=\)$)/,
          String(alpha),
        );

        const cacheKey = `${blob.id}-${r.toFixed(0)}-${blob.x.toFixed(0)}-${blob.y.toFixed(0)}`;
        let gradient = gradientCache.get(cacheKey);

        if (!gradient) {
          gradient = ctx!.createRadialGradient(
            blob.x, blob.y, 0,
            blob.x, blob.y, r,
          );
          gradient.addColorStop(0, colorStr);
          gradient.addColorStop(1, "transparent");
          gradientCache.set(cacheKey, gradient);

          if (gradientCache.size > 100) {
            const first = gradientCache.keys().next().value;
            if (first) gradientCache.delete(first);
          }
        }

        ctx!.fillStyle = gradient;
        ctx!.beginPath();
        ctx!.arc(blob.x, blob.y, r, 0, Math.PI * 2);
        ctx!.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafRef.current);
      } else {
        rafRef.current = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-10"
      aria-hidden="true"
    />
  );
}
