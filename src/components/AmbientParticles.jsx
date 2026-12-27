import { useEffect, useRef } from "react";

const COLORS = ["#8052ff", "#ffb829", "#15846e", "#a78bfa", "#38bdf8"];

export function AmbientParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const particles = Array.from({ length: 68 }, (_, index) => {
      const seed = (index + 1) * 9301;
      const frac = (n) => ((Math.sin(n) * 10000) % 1 + 1) % 1;
      return {
        x: frac(seed * 1.13) * width,
        y: frac(seed * 2.41) * height,
        vx: (frac(seed * 3.17) - 0.5) * 0.16,
        vy: (frac(seed * 4.79) - 0.5) * 0.16,
        size: 2.2 + frac(seed * 5.23) * 3.4,
        angle: frac(seed * 6.31) * Math.PI * 2,
        spin: (frac(seed * 7.19) - 0.5) * 0.008,
        color: COLORS[index % COLORS.length],
        alpha: 0.12 + frac(seed * 8.11) * 0.22,
      };
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (!reducedMotion) {
          p.x = (p.x + p.vx + width) % width;
          p.y = (p.y + p.vy + height) % height;
          p.angle += p.spin;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size * 0.866, p.size * 0.5);
        ctx.lineTo(-p.size * 0.866, p.size * 0.5);
        ctx.closePath();
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) draw();
    };

    resize();
    if (!reducedMotion) draw();
    window.addEventListener("resize", resize);

    if (!reducedMotion) {
      const tick = () => {
        draw();
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-particles" aria-hidden="true" />;
}
