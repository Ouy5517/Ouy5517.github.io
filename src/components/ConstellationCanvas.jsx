import { useEffect, useRef, useState } from "react";
import { heroConstellationModes } from "../content/research.js";

const PALETTE = ["#8052ff", "#a78bfa", "#ffb829", "#15846e", "#e040fb", "#38bdf8"];
const PARTICLE_COUNT = 1950;

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function sampleBrainTarget(rand) {
  const halo = rand() < 0.14;
  if (halo) {
    const angle = rand() * Math.PI * 2;
    const radius = 0.72 + rand() * 0.25;
    return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius * 0.84, z: (rand() - 0.5) * 0.6 };
  }
  const side = rand() < 0.5 ? -1 : 1;
  const u = rand() * Math.PI * 2;
  const v = Math.acos(2 * rand() - 1);
  const r = Math.cbrt(rand());
  const lobe = 0.42 + 0.11 * Math.sin(u * 3 + side * 0.8) + 0.06 * Math.cos(v * 4);
  const x = side * (0.21 + Math.abs(Math.sin(v) * Math.cos(u)) * lobe * r * 0.92);
  const y = Math.cos(v) * 0.52 * r + Math.sin(u * 2) * 0.06;
  const z = Math.sin(v) * Math.sin(u) * 0.52 * r;
  return { x: x * 0.96, y: y * 0.96 - 0.03, z };
}

function sampleSegment(ax, ay, bx, by, radius, rand) {
  const t = rand();
  const angle = rand() * Math.PI * 2;
  const spread = Math.sqrt(rand()) * radius;
  return {
    x: ax + (bx - ax) * t + Math.cos(angle) * spread,
    y: ay + (by - ay) * t + Math.sin(angle) * spread,
    z: (rand() - 0.5) * radius * 2.2,
  };
}

function sampleHumanoidTarget(rand) {
  const p = rand();
  if (p < 0.09) {
    const angle = rand() * Math.PI * 2;
    const r = Math.sqrt(rand()) * 0.11;
    return { x: 0.06 + Math.cos(angle) * r, y: -0.62 + Math.sin(angle) * r, z: (rand() - 0.5) * 0.18 };
  }
  if (p < 0.34) return sampleSegment(0.05, -0.48, -0.02, -0.02, 0.14, rand);
  if (p < 0.48) return sampleSegment(0.03, -0.42, 0.36, -0.22, 0.065, rand);
  if (p < 0.60) return sampleSegment(-0.02, -0.40, -0.34, -0.14, 0.065, rand);
  if (p < 0.74) return sampleSegment(0.02, -0.02, 0.28, 0.30, 0.08, rand);
  if (p < 0.84) return sampleSegment(0.28, 0.30, 0.16, 0.70, 0.06, rand);
  if (p < 0.94) return sampleSegment(-0.05, -0.02, -0.28, 0.34, 0.08, rand);
  return sampleSegment(-0.28, 0.34, -0.46, 0.66, 0.06, rand);
}

function sampleManifoldTarget(rand) {
  const ring = Math.floor(rand() * 3);
  const t = rand() * Math.PI * 2;
  const major = 0.52 + ring * 0.12;
  const minor = 0.12 + (rand() - 0.5) * 0.08;
  const phi = rand() * Math.PI * 2;
  const rx = (major + Math.cos(phi) * minor) * Math.cos(t);
  const ry = (major + Math.cos(phi) * minor) * Math.sin(t) * 0.62;
  const rz = Math.sin(phi) * minor + Math.sin(t * 2) * 0.14;
  const tilt = (ring - 1) * 0.58;
  return {
    x: rx * Math.cos(tilt) - ry * Math.sin(tilt),
    y: rx * Math.sin(tilt) + ry * Math.cos(tilt),
    z: rz,
  };
}

function createParticles() {
  const rand = seededRandom(55172026);
  return Array.from({ length: PARTICLE_COUNT }, () => {
    const brain = sampleBrainTarget(rand);
    const humanoid = sampleHumanoidTarget(rand);
    const manifold = sampleManifoldTarget(rand);
    return {
      x: brain.x,
      y: brain.y,
      z: brain.z,
      targets: { brain, humanoid, manifold },
      size: 1.8 + rand() * 3.1,
      angle: rand() * Math.PI * 2,
      spin: (rand() - 0.5) * 0.015,
      color: PALETTE[Math.floor(rand() * PALETTE.length)],
      alpha: 0.4 + rand() * 0.55,
      phase: rand() * Math.PI * 2,
    };
  });
}

const HALF_SQRT3 = 0.866;

function drawOutlinedTriangle(ctx, x, y, radius, angle, color, alpha) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const rx = radius * HALF_SQRT3;
  const ry = radius * 0.5;
  const rxc = rx * cos;
  const rxs = rx * sin;
  const ryc = ry * cos;
  const rys = ry * sin;

  ctx.beginPath();
  ctx.moveTo(x + radius * sin, y - radius * cos);
  ctx.lineTo(x + rxc - rys, y + rxs + ryc);
  ctx.lineTo(x - rxc - rys, y - rxs + ryc);
  ctx.closePath();
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.stroke();
}

export function ConstellationCanvas() {
  const [modeIndex, setModeIndex] = useState(0);
  const [manualLock, setManualLock] = useState(false);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const renderStaticRef = useRef(null);
  const activeModeId = heroConstellationModes[modeIndex].id;
  const modeRef = useRef(activeModeId);
  modeRef.current = activeModeId;

  useEffect(() => {
    if (manualLock) return undefined;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;
    const timer = window.setInterval(() => {
      setModeIndex((current) => (current + 1) % heroConstellationModes.length);
    }, 11_000);
    return () => window.clearInterval(timer);
  }, [manualLock]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const particles = createParticles();
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let width = 560;
    let height = 560;
    let visible = true;
    let rafId = 0;

    const renderFrame = (timeMs) => {
      const t = timeMs * 0.001;
      const mode = modeRef.current;
      const scale = Math.min(width, height) * 0.44;
      const cx = width * 0.5;
      const cy = height * 0.5;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1.15;
      const rotY = reducedMotion ? 0.18 : t * 0.18 + pointer.x * 0.42;
      const rotX = reducedMotion ? 0.08 : Math.sin(t * 0.25) * 0.08 + pointer.y * 0.26;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const target = p.targets[mode];
        if (reducedMotion) {
          p.x = target.x;
          p.y = target.y;
          p.z = target.z;
        } else {
          p.x += (target.x - p.x) * 0.055;
          p.y += (target.y - p.y) * 0.055;
          p.z += (target.z - p.z) * 0.055;
          p.angle += p.spin;
        }

        const drift = reducedMotion ? 0 : Math.sin(t * 1.1 + p.phase) * 0.012;
        const x1 = (p.x + drift) * cosY - p.z * sinY;
        const z1 = (p.x + drift) * sinY + p.z * cosY;
        const y2 = (p.y + drift) * cosX - z1 * sinX;
        const z2 = (p.y + drift) * sinX + z1 * cosX;

        const perspective = 2.4 / (2.4 - z2 * 0.55);
        const sx = cx + x1 * scale * perspective;
        const sy = cy + y2 * scale * perspective;
        const depthAlpha = Math.max(0.18, Math.min(0.95, p.alpha * (0.68 + z2 * 0.35)));

        drawOutlinedTriangle(ctx, sx, sy, p.size * perspective, p.angle, p.color, depthAlpha);
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(240, rect.width || 560);
      height = Math.max(240, rect.height || 560);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) renderFrame(0);
    };

    renderStaticRef.current = reducedMotion ? () => renderFrame(0) : null;
    resize();
    if (!reducedMotion) renderFrame(0);

    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(container);

    const onPointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointer.ty = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver((entries) => {
            visible = entries[0]?.isIntersecting ?? true;
          })
        : null;
    intersectionObserver?.observe(container);

    if (!reducedMotion) {
      const tick = (now) => {
        if (visible) renderFrame(now);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      renderStaticRef.current = null;
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  useEffect(() => {
    renderStaticRef.current?.();
  }, [activeModeId]);

  const currentMode = heroConstellationModes[modeIndex];

  return (
    <div className="constellation-stage">
      <div className="constellation-viewport" ref={containerRef}>
        <canvas
          ref={canvasRef}
          className="constellation-canvas"
          role="img"
          aria-label={`具身智能粒子星群：${currentMode.label}`}
        />
      </div>

      <div className="constellation-controls">
        <div className="carousel-dots" role="tablist" aria-label="切换粒子星群形态">
          {heroConstellationModes.map((mode, idx) => (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={idx === modeIndex}
              aria-label={`切换至 ${mode.label}`}
              className={idx === modeIndex ? "carousel-dot is-active" : "carousel-dot"}
              onClick={() => {
                setModeIndex(idx);
                setManualLock(true);
              }}
            />
          ))}
        </div>
        <p className="constellation-caption">
          <strong>{currentMode.label}</strong> · {currentMode.caption}
        </p>
      </div>
    </div>
  );
}
