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
    // 1. Trigger tulip bouquet sprouting smoothly
    const t1 = setTimeout(() => {
      setIsLoaded(true);
    }, 350);
    timersRef.current.push(t1);

    // 2. Gracefully reveal Onndwela and message, keeping them clearly visible
    const t2 = setTimeout(() => {
      setShowText(true);
    }, 2400);
    timersRef.current.push(t2);

    // Subscribe to sound mute/unmute state changes
    const unsubscribeSound = sound.subscribe((muted) => {
      setIsMuted(muted);
    });

    // Attempt to start ambient soundtrack on load
    sound.startAmbient();

    // Ensure audio resumes seamlessly on user interaction
    const handleGesture = () => {
      sound.resume();
    };

    window.addEventListener('pointerdown', handleGesture, { passive: true });
    window.addEventListener('click', handleGesture, { passive: true });
    window.addEventListener('touchstart', handleGesture, { passive: true });
    window.addEventListener('keydown', handleGesture, { passive: true });

    return () => {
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
      {/* Background Night Sky Atmosphere with Soft Ice-Blue & Teal Horizon Glow */}
      <div className="night" />
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-50 mix-blend-screen"
        style={{
          background:
            'radial-gradient(ellipse at 50% 62%, rgba(125, 211, 252, 0.22) 0%, rgba(56, 189, 248, 0.14) 32%, rgba(16, 88, 70, 0.14) 58%, transparent 80%)',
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
