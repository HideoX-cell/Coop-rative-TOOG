/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

export interface ShavingBurstOrigin {
  id: number;
  x: number;
  y: number;
}

interface WoodShavingsBurstProps {
  burst: ShavingBurstOrigin | null;
  onComplete: (id: number) => void;
}

interface ShavingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  drag: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  angle: number;
  spin: number;
  flipPhase: number;
  flipSpeed: number;
  size: number;
  curlType: 'spiral' | 'ribbon' | 'crescent';
  baseColor: string;
  innerColor: string;
  edgeColor: string;
  alpha: number;
  life: number;
  maxLife: number;
}

// Palette derived exclusively from orangewood, olive wood, and walnut
const WOOD_SHAVING_PALETTES = [
  { base: '#E5C287', inner: '#F2DCAF', edge: '#B68548' }, // Copeau clair d'oranger
  { base: '#D4A463', inner: '#E9C68E', edge: '#9F6F36' }, // Copeau doré d'oranger
  { base: '#C29156', inner: '#DCBA88', edge: '#84592E' }, // Copeau d'olivier
  { base: '#A97A47', inner: '#C89B67', edge: '#6E4926' }, // Copeau d'olivier veiné
  { base: '#7B543D', inner: '#9E7458', edge: '#4E3222' }, // Copeau de noyer
];

function drawWoodShaving(ctx: CanvasRenderingContext2D, p: ShavingParticle) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);

  // Perspective flutter scale along one axis to mimic thin curled wood
  const flipScale = 0.38 + 0.62 * Math.abs(Math.cos(p.flipPhase));
  ctx.scale(1, flipScale);
  ctx.globalAlpha = p.alpha;

  const s = p.size;

  if (p.curlType === 'spiral') {
    // Classic curled wood plane shaving (spiral ribbon)
    ctx.beginPath();
    ctx.moveTo(-s * 0.65, -s * 0.15);
    ctx.bezierCurveTo(-s * 0.35, -s * 0.65, s * 0.45, -s * 0.55, s * 0.62, 0);
    ctx.bezierCurveTo(s * 0.72, s * 0.48, s * 0.05, s * 0.62, -s * 0.25, s * 0.28);
    ctx.bezierCurveTo(-s * 0.42, s * 0.08, -s * 0.08, -s * 0.22, s * 0.18, -s * 0.05);
    ctx.bezierCurveTo(s * 0.02, s * 0.15, -s * 0.42, s * 0.16, -s * 0.65, -s * 0.15);
    ctx.closePath();

    const grad = ctx.createLinearGradient(-s * 0.6, -s * 0.5, s * 0.6, s * 0.5);
    grad.addColorStop(0, p.innerColor);
    grad.addColorStop(0.55, p.baseColor);
    grad.addColorStop(1, p.edgeColor);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.lineWidth = 0.9;
    ctx.strokeStyle = p.edgeColor;
    ctx.stroke();

    // Subtle wood fiber highlight along the curl
    ctx.beginPath();
    ctx.moveTo(-s * 0.35, -s * 0.28);
    ctx.quadraticCurveTo(s * 0.15, -s * 0.38, s * 0.42, -s * 0.05);
    ctx.lineWidth = 0.75;
    ctx.strokeStyle = p.innerColor;
    ctx.stroke();
  } else if (p.curlType === 'ribbon') {
    // Long twisted wood shaving ribbon
    ctx.beginPath();
    ctx.moveTo(-s * 0.85, -s * 0.22);
    ctx.bezierCurveTo(-s * 0.3, -s * 0.5, s * 0.25, s * 0.18, s * 0.85, -s * 0.18);
    ctx.bezierCurveTo(s * 0.92, s * 0.05, s * 0.72, s * 0.28, s * 0.68, s * 0.28);
    ctx.bezierCurveTo(s * 0.18, s * 0.42, -s * 0.35, -s * 0.18, -s * 0.82, s * 0.14);
    ctx.closePath();

    const grad = ctx.createLinearGradient(-s * 0.8, 0, s * 0.8, 0);
    grad.addColorStop(0, p.baseColor);
    grad.addColorStop(0.5, p.innerColor);
    grad.addColorStop(1, p.edgeColor);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.lineWidth = 0.8;
    ctx.strokeStyle = p.edgeColor;
    ctx.stroke();
  } else {
    // Small curved chisel chip / crescent shaving
    ctx.beginPath();
    ctx.moveTo(-s * 0.6, s * 0.1);
    ctx.quadraticCurveTo(0, -s * 0.55, s * 0.62, -s * 0.05);
    ctx.quadraticCurveTo(s * 0.05, -s * 0.16, -s * 0.6, s * 0.1);
    ctx.closePath();

    ctx.fillStyle = p.baseColor;
    ctx.fill();
    ctx.lineWidth = 0.75;
    ctx.strokeStyle = p.edgeColor;
    ctx.stroke();
  }

  ctx.restore();
}

export const WoodShavingsBurst: React.FC<WoodShavingsBurstProps> = ({ burst, onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!burst) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onComplete(burst.id);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const curlTypes: Array<'spiral' | 'ribbon' | 'crescent'> = ['spiral', 'ribbon', 'crescent'];
    const particles: ShavingParticle[] = [];
    const count = 42;

    for (let i = 0; i < count; i++) {
      const palette =
        WOOD_SHAVING_PALETTES[Math.floor(Math.random() * WOOD_SHAVING_PALETTES.length)];
      const isDirectBurst = i < 28;
      const spreadX = isDirectBurst ? (Math.random() - 0.35) * 140 : (Math.random() - 0.15) * 320;
      const startX = Math.max(12, Math.min(width - 12, burst.x + spreadX));
      const startY = burst.y + (Math.random() - 0.4) * 28;

      particles.push({
        x: startX,
        y: startY,
        vx: (isDirectBurst ? (Math.random() - 0.35) * 3.8 : (Math.random() - 0.5) * 2.2),
        vy: isDirectBurst ? -1.8 + Math.random() * 3.4 : 0.6 + Math.random() * 2.2,
        gravity: 0.085 + Math.random() * 0.06,
        drag: 0.988,
        swayAmp: 0.45 + Math.random() * 1.15,
        swayFreq: 0.045 + Math.random() * 0.045,
        swayPhase: Math.random() * Math.PI * 2,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.11,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.06 + Math.random() * 0.08,
        size: 8 + Math.random() * 10,
        curlType: curlTypes[i % curlTypes.length],
        baseColor: palette.base,
        innerColor: palette.inner,
        edgeColor: palette.edge,
        alpha: 0.95,
        life: 0,
        maxLife: 105 + Math.floor(Math.random() * 45), // ~1.8s to 2.5s at 60fps
      });
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.6667, 2.5);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      let aliveCount = 0;
      for (const p of particles) {
        p.life += dt;
        if (p.life >= p.maxLife || p.y > height + 40) continue;

        aliveCount++;
        p.vx *= Math.pow(p.drag, dt);
        p.vy = (p.vy + p.gravity * dt) * Math.pow(0.994, dt);
        // Terminal fall velocity so wood shavings drift softly like real thin curls
        if (p.vy > 4.4) p.vy = 4.4;

        const sway = Math.sin(p.life * p.swayFreq + p.swayPhase) * p.swayAmp;
        p.x += (p.vx + sway) * dt;
        p.y += p.vy * dt;
        p.angle += p.spin * dt;
        p.flipPhase += p.flipSpeed * dt;

        const progress = p.life / p.maxLife;
        p.alpha = progress > 0.68 ? Math.max(0, 1 - (progress - 0.68) / 0.32) : 0.96;

        drawWoodShaving(ctx, p);
      }

      if (aliveCount > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        onComplete(burst.id);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [burst, onComplete]);

  if (!burst) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[60] pointer-events-none w-full h-full"
    />
  );
};
