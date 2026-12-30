import React, { useEffect, useRef } from "react";

/**
 * Lightweight 60fps 3D-projected Fibonacci particle sphere rendered on Canvas.
 * Matches the decorative radial dot cluster in the Contact section.
 */
export function ParticleSphere({ className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const palette = [
      "#3B82F6",
      "#60A5FA",
      "#38BDF8",
      "#E2E8F0",
      "#1D4ED8",
      "#64748B",
      "#34D399",
    ];

    // Generate Fibonacci sphere points
    const count = 150;
    const points = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const jitter = 0.78 + ((i * 37) % 100) / 380;
      points.push({
        x: Math.cos(theta) * r * jitter,
        y: y * jitter,
        z: Math.sin(theta) * r * jitter,
        size: 1.8 + ((i * 19) % 10) * 0.28,
        color: palette[i % palette.length],
        seed: i * 0.4,
      });
    }

    let width = 340;
    let height = 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const side = Math.min(Math.max(rect.width, 220), 420);
      width = side;
      height = side;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    function handleMove(e) {
      const rect = canvas.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.8;
    }

    canvas.addEventListener("pointermove", handleMove);

    let rafId = 0;
    let angle = 0;

    function render() {
      ctx.clearRect(0, 0, width, height);

      pointerX += (targetX - pointerX) * 0.05;
      pointerY += (targetY - pointerY) * 0.05;
      if (!prefersReduced) {
        angle += 0.0042;
      }

      const rotY = angle + pointerX;
      const rotX = 0.28 + pointerY * 0.6;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const radius = width * 0.36;
      const cx = width / 2;
      const cy = height / 2;

      // Subtle core ember glow
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.05, cx, cy, radius * 1.15);
      glow.addColorStop(0, "rgba(59, 130, 246, 0.14)");
      glow.addColorStop(0.55, "rgba(56, 189, 248, 0.04)");
      glow.addColorStop(1, "rgba(9, 14, 26, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const scale = 2.4 / (2.4 - z2);
        return {
          sx: cx + x1 * radius * scale,
          sy: cy + y2 * radius * scale,
          z: z2,
          r: p.size * scale,
          color: p.color,
        };
      });

      projected.sort((a, b) => a.z - b.z);

      for (const pt of projected) {
        const alpha = Math.max(0.16, Math.min(0.95, 0.55 + pt.z * 0.45));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, Math.max(0.9, pt.r), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    }

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", handleMove);
    };
  }, []);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D particle sphere"
        className="block max-w-full cursor-crosshair"
      />
    </div>
  );
}
