/**
 * ============================================================================
 * Dedication & Legal Ownership Notice
 * ============================================================================
 * Specially created for: Neo Naledi Mogoboya
 * Made by: Roland Penn
 *
 * This work was made by Roland Penn for Neo Naledi Mogoboya.
 * Use without acknowledgements of the creator (Roland Penn) is illegal.
 * ============================================================================
 */

import React, { useEffect, useRef } from 'react';
import { HeartParticle, SparkleParticle, AmbientPetal, ShootingStar } from '../types';
import { sound } from '../utils/soundEngine';

interface HeartCanvasProps {
  interactiveSparkles?: boolean;
  spawnRateMultiplier?: number;
}

// Ethereal light-blue palette (ice blue, baby blue, powder blue, sky blue)
const HEART_COLORS = [
  'rgba(125, 211, 252, 0.92)', // Soft Sky Blue
  'rgba(147, 217, 255, 0.90)', // Ice Blue
  'rgba(186, 230, 253, 0.88)', // Powder Blue
  'rgba(96, 195, 255, 0.92)',  // Clear Baby Blue
  'rgba(165, 204, 255, 0.90)', // Periwinkle Mist
  'rgba(130, 226, 248, 0.90)', // Glacial Blue
  'rgba(148, 197, 255, 0.88)', // Pale Cornflower
];

const SPARKLE_COLORS = ['#ffffff', '#e0f2fe', '#bae6fd', '#7dd3fc', '#fef9c3'];

const MAX_AUTO_HEARTS = 30;
const BASE_SPAWN_INTERVAL_MS = 650;
const SPARKLE_TRAIL_INTERVAL_MS = 85;
const WAND_SPARKLE_INTERVAL_MS = 65;
const WAND_HEART_INTERVAL_MS = 200;
const INITIAL_HEART_COUNT = 5;

// Mathematically balanced, slender, deeply emotional 2D romantic heart silhouette
const drawHeart = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  opacity: number,
  rotation: number
) => {
  if (size <= 0.5 || opacity <= 0.01) return;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = Math.max(0, Math.min(1, opacity));

  const s = size / 18;
  const yOff = -3 * s;

  ctx.beginPath();
  ctx.moveTo(0, -4.5 * s + yOff);
  ctx.bezierCurveTo(-5.5 * s, -13.5 * s + yOff, -14 * s, -11 * s + yOff, -14 * s, -1 * s + yOff);
  ctx.bezierCurveTo(-14 * s, 7 * s + yOff, -4 * s, 15 * s + yOff, 0, 20 * s + yOff);
  ctx.bezierCurveTo(4 * s, 15 * s + yOff, 14 * s, 7 * s + yOff, 14 * s, -1 * s + yOff);
  ctx.bezierCurveTo(14 * s, -11 * s + yOff, 5.5 * s, -13.5 * s + yOff, 0, -4.5 * s + yOff);
  ctx.closePath();

  ctx.fillStyle = color;
  ctx.fill();

  ctx.restore();
};

const drawSparkle = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  opacity: number,
  rotation: number,
  isStar: boolean
) => {
  if (size <= 0.2 || opacity <= 0.01) return;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = Math.max(0, Math.min(1, opacity));

  if (isStar) {
    ctx.fillStyle = color;
    ctx.beginPath();
    const rInner = Math.max(0.1, size * 0.22);
    const rOuter = Math.max(0.2, size);
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? rOuter : rInner;
      const angle = (i * Math.PI) / 4;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(0.05, size * 0.25), 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(0.4, size * 0.5), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
};

const drawPetal = (ctx: CanvasRenderingContext2D, p: AmbientPetal) => {
  if (p.size <= 0.5 || p.opacity <= 0.01) return;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotationZ);
  ctx.scale(Math.cos(p.rotationX), Math.sin(p.rotationY));
  ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));

  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.ellipse(0, 0, p.size * 0.6, p.size, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
};

export const HeartCanvas: React.FC<HeartCanvasProps> = ({
  interactiveSparkles = true,
  spawnRateMultiplier = 1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const heartsRef = useRef<HeartParticle[]>([]);
  const sparklesRef = useRef<SparkleParticle[]>([]);
  const petalsRef = useRef<AmbientPetal[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const nextIdRef = useRef<number>(1);
  const seededRef = useRef<boolean>(false);
  const mousePosRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const spawnHeart = (
    startX: number,
    startY: number,
    customSize?: number,
    customVy?: number,
    initialLife: number = 0
  ) => {
    const selectedColor = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
    const baseSize = customSize ?? (8 + Math.random() * 8);

    const heart: HeartParticle = {
      id: nextIdRef.current++,
      x: startX + (Math.random() - 0.5) * 32,
      y: startY,
      vx: (Math.random() - 0.5) * 0.28,
      vy: customVy ?? -(0.42 + Math.random() * 0.36),
      size: baseSize,
      scale: initialLife > 0 ? 1 : 0.1,
      baseScale: 1,
      opacity: initialLife > 0 ? 0.88 : 0,
      maxOpacity: 0.88 + Math.random() * 0.12,
      rotation: (Math.random() - 0.5) * 0.3,
      rotSpeed: (Math.random() - 0.5) * 0.006,
      swayAmplitude: 10 + Math.random() * 12,
      swayFrequency: 0.011 + Math.random() * 0.008,
      swayOffset: Math.random() * Math.PI * 2,
      color: selectedColor,
      glowColor: selectedColor,
      life: initialLife,
      maxLife: 320 + Math.random() * 120,
      pulsePhase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.035 + Math.random() * 0.015,
    };

    heartsRef.current.push(heart);
  };

  const spawnSparkle = (
    x: number,
    y: number,
    color: string = '#e0f2fe',
    isBurst: boolean = false
  ) => {
    const selectedColor = isBurst
      ? SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)]
      : color;

    const sparkle: SparkleParticle = {
      id: nextIdRef.current++,
      x: x + (Math.random() - 0.5) * 3,
      y: y + (Math.random() - 0.5) * 3,
      vx: (Math.random() - 0.5) * (isBurst ? 2.2 : 0.35),
      vy: isBurst ? (Math.random() - 0.5) * 2.2 : 0.15 + Math.random() * 0.3,
      size: isBurst ? 2.5 + Math.random() * 4 : 1.6 + Math.random() * 2.8,
      color: selectedColor,
      opacity: 0.85 + Math.random() * 0.15,
      maxLife: isBurst ? 24 + Math.random() * 20 : 18 + Math.random() * 18,
      life: 0,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.08,
      isStar: Math.random() > 0.45,
    };

    sparklesRef.current.push(sparkle);
  };

  const triggerBurst = (x: number, y: number, count: number = 7) => {
    sound.playHeartBurst();
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.35;
      const speed = 1.8 + Math.random() * 3;
      const customVy = Math.sin(angle) * speed - 1.0;
      const customVx = Math.cos(angle) * speed;

      const selectedColor = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
      const heart: HeartParticle = {
        id: nextIdRef.current++,
        x,
        y,
        vx: customVx,
        vy: customVy,
        size: 7 + Math.random() * 7,
        scale: 0.2,
        baseScale: 1,
        opacity: 1,
        maxOpacity: 1,
        rotation: (Math.random() - 0.5) * 0.35,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        swayAmplitude: 12,
        swayFrequency: 0.02,
        swayOffset: Math.random() * Math.PI * 2,
        color: selectedColor,
        glowColor: selectedColor,
        life: 0,
        maxLife: 150 + Math.random() * 60,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.06,
      };
      heartsRef.current.push(heart);
    }

    for (let j = 0; j < 14; j++) {
      spawnSparkle(x, y, '#ffffff', true);
    }
  };

  // Main animation loop (time-based spawning & frame-rate-independent motion)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = performance.now();
    let spawnAccumulator = 0;
    let trailAccumulator = 0;
    let wandSparkleAccumulator = 0;
    let wandHeartAccumulator = 0;

    const getViewportSize = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.round(rect.width || window.innerWidth || document.documentElement.clientWidth || 0);
      const height = Math.round(rect.height || window.innerHeight || document.documentElement.clientHeight || 0);
      return { width, height };
    };

    const seedInitialScene = (width: number, height: number) => {
      if (seededRef.current || width <= 0 || height <= 0) return;
      seededRef.current = true;

      if (petalsRef.current.length === 0) {
        petalsRef.current = Array.from({ length: 12 }).map(() => ({
          id: nextIdRef.current++,
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4 - 0.2,
          vy: 0.4 + Math.random() * 0.5,
          size: 4 + Math.random() * 5,
          rotationX: Math.random() * Math.PI,
          rotationY: Math.random() * Math.PI,
          rotationZ: Math.random() * Math.PI,
          rotSpeedX: 0.01 + Math.random() * 0.015,
          rotSpeedY: 0.01 + Math.random() * 0.015,
          rotSpeedZ: 0.01 + Math.random() * 0.015,
          opacity: 0.25 + Math.random() * 0.25,
          color: Math.random() > 0.4 ? '#bae6fd' : '#7dd3fc',
        }));
      }

      if (heartsRef.current.length === 0) {
        for (let i = 0; i < INITIAL_HEART_COUNT; i++) {
          const x = width * (0.28 + (i / (INITIAL_HEART_COUNT - 1)) * 0.44 + (Math.random() - 0.5) * 0.08);
          const y = height * (0.42 + Math.random() * 0.34);
          // Stagger initial life so hearts gently appear already rising from the bouquet
          spawnHeart(x, y, undefined, undefined, Math.floor(Math.random() * 24));
        }
      }
    };

    const resize = () => {
      const { width, height } = getViewportSize();
      if (width <= 0 || height <= 0) return;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      seedInitialScene(width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => resize());
      resizeObserver.observe(canvas);
    }

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const safeRate = Math.max(0.25, spawnRateMultiplier);
    const spawnIntervalMs = Math.max(320, BASE_SPAWN_INTERVAL_MS / safeRate);

    const render = (now: number) => {
      const rawDt = now - lastTime;
      lastTime = now;
      const dtMs = Math.max(0, Math.min(50, rawDt));
      const step = dtMs / 16.667;

      // Ensure canvas always has valid dimensions even if mounted before layout settled
      if (canvas.width === 0 || canvas.height === 0) {
        resize();
      }

      if (!document.hidden && canvas.width > 0 && canvas.height > 0 && step > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 1. Time-based automatic spawning of romantic rising 2D hearts
        spawnAccumulator += dtMs;
        while (spawnAccumulator >= spawnIntervalMs) {
          spawnAccumulator -= spawnIntervalMs;
          if (heartsRef.current.length < MAX_AUTO_HEARTS) {
            const flowerZoneX = canvas.width * 0.5 + (Math.random() - 0.5) * (canvas.width * 0.56);
            const flowerZoneY = canvas.height * 0.74 + (Math.random() - 0.5) * (canvas.height * 0.14);
            spawnHeart(flowerZoneX, flowerZoneY);
          }
        }

        // 2. Interactive Sparkle Wand when pointer moves
        if (interactiveSparkles && mousePosRef.current.active) {
          wandSparkleAccumulator += dtMs;
          wandHeartAccumulator += dtMs;

          if (wandSparkleAccumulator >= WAND_SPARKLE_INTERVAL_MS) {
            wandSparkleAccumulator %= WAND_SPARKLE_INTERVAL_MS;
            spawnSparkle(mousePosRef.current.x, mousePosRef.current.y, '#bae6fd', false);
          }

          if (wandHeartAccumulator >= WAND_HEART_INTERVAL_MS) {
            wandHeartAccumulator %= WAND_HEART_INTERVAL_MS;
            spawnHeart(mousePosRef.current.x, mousePosRef.current.y, 7 + Math.random() * 6, -1.5);
          }
        } else {
          wandSparkleAccumulator = 0;
          wandHeartAccumulator = 0;
        }

        // 3. Occasionally spawn soft shooting star
        if (Math.random() < 0.005 * step && shootingStarsRef.current.length < 2) {
          shootingStarsRef.current.push({
            id: nextIdRef.current++,
            x: Math.random() * canvas.width * 0.8,
            y: Math.random() * canvas.height * 0.35,
            length: 50 + Math.random() * 60,
            speed: 7 + Math.random() * 5,
            angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
            opacity: 0.75,
            life: 0,
            maxLife: 26 + Math.random() * 16,
          });
        }

        // 4. Update and draw shooting stars
        shootingStarsRef.current = shootingStarsRef.current.filter((star) => {
          star.life += step;
          star.x += Math.cos(star.angle) * star.speed * step;
          star.y += Math.sin(star.angle) * star.speed * step;
          const progress = Math.min(1, star.life / star.maxLife);
          const currentOpacity = star.opacity * (1 - progress);

          ctx.save();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.4;
          ctx.globalAlpha = currentOpacity;
          ctx.beginPath();
          ctx.moveTo(star.x, star.y);
          ctx.lineTo(
            star.x - Math.cos(star.angle) * star.length * (1 - progress * 0.5),
            star.y - Math.sin(star.angle) * star.length * (1 - progress * 0.5)
          );
          ctx.stroke();
          ctx.restore();

          return star.life < star.maxLife;
        });

        // 5. Update and draw trailing sparkles
        sparklesRef.current = sparklesRef.current.filter((sp) => {
          sp.life += step;
          sp.x += sp.vx * step;
          sp.y += sp.vy * step;
          sp.rotation += sp.rotSpeed * step;

          const progress = Math.min(1, sp.life / sp.maxLife);
          const currentOpacity = sp.opacity * (1 - progress);

          drawSparkle(ctx, sp.x, sp.y, sp.size, sp.color, currentOpacity, sp.rotation, sp.isStar);

          return sp.life < sp.maxLife;
        });

        // 6. Emit stardust trails on a steady timer
        trailAccumulator += dtMs;
        const shouldEmitTrail = trailAccumulator >= SPARKLE_TRAIL_INTERVAL_MS;
        if (shouldEmitTrail) {
          trailAccumulator %= SPARKLE_TRAIL_INTERVAL_MS;
        }

        // 7. Update and draw delicate 2D hearts with sparkle trails
        heartsRef.current = heartsRef.current.filter((heart) => {
          heart.life += step;
          heart.swayOffset += heart.swayFrequency * step;
          heart.pulsePhase += heart.pulseSpeed * step;

          const swayForce = Math.sin(heart.swayOffset) * 0.65;
          heart.x += (heart.vx + swayForce) * step;
          heart.y += heart.vy * step;
          heart.rotation += heart.rotSpeed * step;

          const pulse = 1 + Math.sin(heart.pulsePhase) * 0.05;

          const birthFrames = 26;
          const deathFrames = 36;
          let alpha = heart.maxOpacity;
          if (heart.life < birthFrames) {
            const t = Math.max(0, Math.min(1, heart.life / birthFrames));
            heart.scale = Math.max(0.01, t * heart.baseScale);
            alpha = t * heart.maxOpacity;
          } else if (heart.life > heart.maxLife - deathFrames) {
            const t = Math.max(0, Math.min(1, (heart.maxLife - heart.life) / deathFrames));
            heart.scale = Math.max(0.01, t * heart.baseScale);
            alpha = t * heart.maxOpacity;
          } else {
            heart.scale = Math.max(0.01, heart.baseScale * pulse);
            alpha = heart.maxOpacity;
          }

          if (shouldEmitTrail && alpha > 0.25) {
            const tipOffset = heart.size * heart.scale * 0.6;
            const tipX = heart.x - Math.sin(heart.rotation) * tipOffset;
            const tipY = heart.y + Math.cos(heart.rotation) * tipOffset;
            spawnSparkle(tipX, tipY, '#e0f2fe', false);
          }

          const computedSize = heart.size * heart.scale;
          if (computedSize > 0.5 && alpha > 0.01) {
            drawHeart(ctx, heart.x, heart.y, computedSize, heart.color, alpha, heart.rotation);
          }

          if (heart.life >= heart.maxLife && heart.y < canvas.height * 0.4) {
            for (let k = 0; k < 3; k++) {
              spawnSparkle(heart.x, heart.y, heart.color, true);
            }
          }

          return heart.life < heart.maxLife && heart.y > -50;
        });

        // 8. Ambient drifting petals
        petalsRef.current.forEach((p) => {
          p.x += p.vx * step;
          p.y += p.vy * step;
          p.rotationX += p.rotSpeedX * step;
          p.rotationY += p.rotSpeedY * step;
          p.rotationZ += p.rotSpeedZ * step;

          if (p.y > canvas.height + 20) {
            p.y = -20;
            p.x = Math.random() * canvas.width;
          }
          if (p.x < -20) p.x = canvas.width + 20;
          if (p.x > canvas.width + 20) p.x = -20;

          drawPetal(ctx, p);
        });
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      resizeObserver?.disconnect();
    };
  }, [interactiveSparkles, spawnRateMultiplier]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    triggerBurst(x, y, 7);
    mousePosRef.current = { x, y, active: true };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    mousePosRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerUp = () => {
    mousePosRef.current.active = false;
  };

  return (
    <canvas
      ref={canvasRef}
      id="heart-sparkle-canvas"
      className="absolute inset-0 z-30 block w-full h-full pointer-events-auto cursor-pointer"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    />
  );
};
