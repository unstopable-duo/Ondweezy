/**
 * ============================================================================
 * Ethereal Firefly Canvas (Pre-rendered Glow Sprites for Silky 60fps)
 * Dedicated to: Onndwela
 * With love from: Alister
 * ============================================================================
 */

import React, { useEffect, useRef } from 'react';

interface FireflyParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  spriteIdx: number;
  phase: number;
  blinkSpeed: number;
  wanderAngle: number;
  wanderSpeed: number;
  depthAlpha: number;
}

const FIREFLY_PALETTE = [
  { core: '#f0f9ff', glow: 'rgba(125, 211, 252, 0.78)' },
  { core: '#e0f2fe', glow: 'rgba(96, 195, 255, 0.72)' },
  { core: '#ffffff', glow: 'rgba(186, 230, 253, 0.74)' },
  { core: '#dbeafe', glow: 'rgba(147, 197, 253, 0.68)' },
  { core: '#fef9c3', glow: 'rgba(254, 240, 138, 0.58)' },
];

const createGlowSprite = (core: string, glow: string): HTMLCanvasElement => {
  const size = 48;
  const half = size / 2;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (!sctx) return sprite;

  const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, core);
  grad.addColorStop(0.18, glow);
  grad.addColorStop(0.5, glow.replace(/[\d.]+\)$/, '0.22)'));
  grad.addColorStop(1, 'rgba(125, 211, 252, 0)');
  sctx.fillStyle = grad;
  sctx.beginPath();
  sctx.arc(half, half, half, 0, Math.PI * 2);
  sctx.fill();

  return sprite;
};

export const Firefly: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const firefliesRef = useRef<FireflyParticle[]>([]);
  const animFrameIdRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Pre-render each firefly glow sprite once (replaces 42 radial gradients per frame!)
    const sprites = FIREFLY_PALETTE.map((p) => createGlowSprite(p.core, p.glow));

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const count = 38;
    firefliesRef.current = Array.from({ length: count }).map((_, i) => {
      const depth = 0.5 + Math.random() * 0.5;
      return {
        id: i,
        x: Math.random() * canvas.width,
        y: Math.random() * (canvas.height * 0.9),
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.2,
        size: (12 + Math.random() * 14) * depth,
        spriteIdx: i % sprites.length,
        phase: Math.random() * Math.PI * 2,
        blinkSpeed: 0.018 + Math.random() * 0.032,
        wanderAngle: Math.random() * Math.PI * 2,
        wanderSpeed: 0.015 + Math.random() * 0.02,
        depthAlpha: 0.55 + depth * 0.45,
      };
    });

    const render = () => {
      if (!document.hidden) {
        const width = canvas.width;
        const height = canvas.height;
        ctx.clearRect(0, 0, width, height);

        const flies = firefliesRef.current;
        for (let i = 0; i < flies.length; i++) {
          const fly = flies[i];
          fly.wanderAngle += (Math.random() - 0.5) * fly.wanderSpeed;
          const targetVx = Math.cos(fly.wanderAngle) * 0.35;
          const targetVy = Math.sin(fly.wanderAngle) * 0.25 - 0.04;

          fly.vx += (targetVx - fly.vx) * 0.03;
          fly.vy += (targetVy - fly.vy) * 0.03;

          fly.x += fly.vx;
          fly.y += fly.vy;

          if (fly.x < -30) fly.x = width + 25;
          if (fly.x > width + 30) fly.x = -25;
          if (fly.y < -30) fly.y = height * 0.95;
          if (fly.y > height * 0.98) fly.y = -20;

          fly.phase += fly.blinkSpeed;
          const rawSine = Math.sin(fly.phase);
          const pulse = rawSine > 0 ? rawSine * rawSine : 0;
          const currentAlpha = (0.12 + 0.88 * pulse) * fly.depthAlpha;

          if (currentAlpha > 0.03) {
            ctx.globalAlpha = currentAlpha;
            const half = fly.size * 0.5;
            ctx.drawImage(sprites[fly.spriteIdx], fly.x - half, fly.y - half, fly.size, fly.size);
          }
        }
        ctx.globalAlpha = 1;
      }

      animFrameIdRef.current = requestAnimationFrame(render);
    };

    animFrameIdRef.current = requestAnimationFrame(render);

    return () => {
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="firefly-canvas"
      aria-hidden="true"
      className="absolute inset-0 z-5 pointer-events-none"
    />
  );
};
