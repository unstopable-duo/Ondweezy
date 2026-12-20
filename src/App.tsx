/**
 * ============================================================================
 * Glowing Light-Blue Tulips & Hearts
 * Dedicated to: Onndwela
 * With love from: Alister
 * ============================================================================
 */

import React, { useState, useEffect, useRef } from 'react';
import './styles/flowers.scss';
import { Flowers } from './components/Flowers';
import { HeartCanvas } from './components/HeartCanvas';
import { Firefly } from './components/Firefly';
import { sound } from './utils/soundEngine';

const TWINKLE_STARS = [
  { top: '8%', left: '26%', size: 2, dur: '4.6s', delay: '0.2s' },
  { top: '12%', left: '42%', size: 1.5, dur: '5.4s', delay: '1.1s' },
  { top: '6%', left: '58%', size: 2.2, dur: '4.2s', delay: '0.7s' },
  { top: '14%', left: '72%', size: 1.8, dur: '6.0s', delay: '1.8s' },
  { top: '9%', left: '84%', size: 2.4, dur: '4.9s', delay: '0.4s' },
  { top: '20%', left: '19%', size: 1.6, dur: '5.2s', delay: '2.1s' },
  { top: '18%', left: '66%', size: 1.5, dur: '4.4s', delay: '1.4s' },
  { top: '24%', left: '88%', size: 2.0, dur: '5.8s', delay: '0.9s' },
  { top: '28%', left: '10%', size: 1.8, dur: '4.7s', delay: '1.6s' },
  { top: '22%', left: '34%', size: 1.4, dur: '5.6s', delay: '2.5s' },
  { top: '16%', left: '51%', size: 1.7, dur: '6.2s', delay: '0.5s' },
  { top: '31%', left: '77%', size: 1.5, dur: '4.5s', delay: '1.2s' },
  { top: '36%', left: '92%', size: 1.9, dur: '5.3s', delay: '2.0s' },
  { top: '38%', left: '6%', size: 1.6, dur: '4.8s', delay: '0.8s' },
  { top: '11%', left: '94%', size: 1.4, dur: '5.7s', delay: '1.9s' },
  { top: '26%', left: '46%', size: 1.3, dur: '5.0s', delay: '0.3s' },
];

export default function App() {
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [showText, setShowText] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(sound.isMuted);
  const recipientName = 'Onndwela';
  const birthdayWish = 'Happy Birthday — wishing you endless joy and every happiness your heart desires.';
  const dedicationMessage = 'I love you - Alister';

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    // 1. Trigger flower blooming on the very first paint frame (no artificial freeze!)
    const rafId = requestAnimationFrame(() => {
      setIsLoaded(true);
    });

    // 2. Gracefully reveal Onndwela, birthday wish, and signature as the slower bouquet opens
    const t2 = setTimeout(() => {
      setShowText(true);
    }, 3200);
    timersRef.current.push(t2);

    // Subscribe to sound mute/unmute state changes
    const unsubscribeSound = sound.subscribe((muted) => {
      setIsMuted(muted);
    });

    // Defer AudioContext creation so it never blocks frame 0 during the bloom animation
    const tAudio = setTimeout(() => {
      sound.startAmbient();
    }, 700);
    timersRef.current.push(tAudio);

    // Ensure audio resumes seamlessly on user interaction
    const handleGesture = () => {
      sound.resume();
    };

    window.addEventListener('pointerdown', handleGesture, { passive: true });
    window.addEventListener('click', handleGesture, { passive: true });
    window.addEventListener('touchstart', handleGesture, { passive: true });
    window.addEventListener('keydown', handleGesture, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      clearAllTimers();
      unsubscribeSound();
      window.removeEventListener('pointerdown', handleGesture);
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('touchstart', handleGesture);
      window.removeEventListener('keydown', handleGesture);
    };
  }, []);

  const handleToggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.toggleMute();
  };

  return (
    <main
      id="main-app"
      className="relative w-full h-screen overflow-hidden select-none bg-[#020812] font-sans"
    >
      {/* Background Night Sky Atmosphere with Warm Golden Moon & Starlight */}
      <div className="night" />
      <div className="moon-glow" aria-hidden="true">
        <svg viewBox="0 0 120 120" className="moon-svg" overflow="visible">
          <defs>
            <radialGradient id="moon-halo-grad" cx="46%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.42" />
              <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="moon-surface" x1="15%" y1="12%" x2="88%" y2="90%">
              <stop offset="0%" stopColor="#fffbeb" />
              <stop offset="32%" stopColor="#fef08a" />
              <stop offset="72%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#d99a1e" />
            </linearGradient>
            <radialGradient id="moon-crater-shade" cx="42%" cy="42%" r="58%">
              <stop offset="0%" stopColor="#b47812" stopOpacity="0.34" />
              <stop offset="70%" stopColor="#d99a1e" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#d99a1e" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="moon-earthshine" cx="52%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#fef3c7" stopOpacity="0.02" />
            </radialGradient>
            <mask id="moon-crescent-mask">
              <rect x="0" y="0" width="120" height="120" fill="#000" />
              <circle cx="60" cy="60" r="34" fill="#fff" />
              <circle cx="77" cy="49" r="30" fill="#000" />
            </mask>
          </defs>

          {/* Soft warm golden ambient halo */}
          <circle cx="56" cy="62" r="62" fill="url(#moon-halo-grad)" />

          {/* Faint earthshine hinting the full circular silhouette of the moon */}
          <circle cx="60" cy="60" r="34" fill="url(#moon-earthshine)" stroke="rgba(254, 240, 138, 0.08)" strokeWidth="0.8" />

          {/* Sculpted warm golden crescent moon */}
          <g mask="url(#moon-crescent-mask)">
            <circle cx="60" cy="60" r="34" fill="url(#moon-surface)" />
            {/* Subtle lunar maria & soft craters */}
            <ellipse cx="38" cy="56" rx="9" ry="7" transform="rotate(-18 38 56)" fill="url(#moon-crater-shade)" />
            <circle cx="46" cy="76" r="5.5" fill="url(#moon-crater-shade)" />
            <circle cx="34" cy="71" r="3.4" fill="url(#moon-crater-shade)" />
            <circle cx="42" cy="42" r="4.2" fill="url(#moon-crater-shade)" />
            <circle cx="58" cy="84" r="4.8" fill="url(#moon-crater-shade)" />
            <circle cx="30" cy="58" r="2.1" fill="rgba(161, 98, 7, 0.25)" />
            <circle cx="50" cy="88" r="1.8" fill="rgba(161, 98, 7, 0.22)" />
            <circle cx="36" cy="47" r="1.6" fill="rgba(161, 98, 7, 0.22)" />
          </g>
        </svg>
      </div>
      <div className="stars-layer" aria-hidden="true">
        {TWINKLE_STARS.map((s, idx) => (
          <span
            key={idx}
            className="star-dot"
            style={
              {
                top: s.top,
                left: s.left,
                width: `${s.size}px`,
                height: `${s.size}px`,
                '--twinkle-dur': s.dur,
                '--twinkle-delay': s.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-60 mix-blend-screen"
        style={{
          background:
            'radial-gradient(ellipse at 50% 62%, rgba(125, 211, 252, 0.24) 0%, rgba(186, 230, 253, 0.14) 26%, rgba(254, 243, 199, 0.08) 42%, rgba(16, 88, 70, 0.12) 60%, transparent 82%)',
        }}
      />

      {/* Subtle Audio Control Button */}
      <div className="absolute top-4 right-4 z-40">
        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          className="w-10 h-10 rounded-full flex items-center justify-center opacity-50 hover:opacity-95 transition-all duration-200 bg-white/[0.06] hover:bg-white/[0.14] border border-sky-200/20 text-sky-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
        >
          {isMuted ? (
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          ) : (
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          )}
        </button>
      </div>

      {/* Gentle Moonlight Ice-Blue & Starlight Fireflies */}
      <Firefly />

      {/* Interactive Light-Blue Floating Hearts & Sparkles */}
      <HeartCanvas interactiveSparkles={true} spawnRateMultiplier={1} />

      {/* Lush Bouquet of 9 Glowing Light-Blue Tulips */}
      <div className="flowers-container">
        <Flowers isLoaded={isLoaded} />
      </div>

      {/* Dedication Inscription — Outside .flowers so it is never clipped or distorted */}
      <div className={`dedication-block ${showText ? 'show' : ''}`}>
        <h1 id="text" className="dedication-name">
          {recipientName}
        </h1>
        <p className="dedication-wish">{birthdayWish}</p>
        <p className="dedication-subtitle">{dedicationMessage}</p>
      </div>
    </main>
  );
}
