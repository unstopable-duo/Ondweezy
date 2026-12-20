/**
 * ============================================================================
 * Romantic Twilight Felt-Piano, Harp & Velvet Strings Sound Engine (Web Audio)
 * Dedicated to: Onndwela
 * With love from: Alister
 * ============================================================================
 */

type MuteListener = (isMuted: boolean) => void;

interface ChordStep {
  bass: number;
  pad: number[];
  arp: number[];
  melody: Array<{ freq: number; beat: number; dur: number; vel: number }>;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  public isMuted: boolean = false;
  private isAmbientRunning: boolean = false;
  private masterGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private sfxGain: GainNode | null = null;
  private listeners: Set<MuteListener> = new Set();
  private chordTimer: number | null = null;
  private stepTimers: number[] = [];
  private chordIndex: number = 0;
  private activeChordNotes: number[] = [349.23, 440.0, 523.25, 659.25];
  private burstNoteIdx: number = 0;

  // Timeless, yearning romantic chord progression with composed felt-piano melody
  // (Fmaj9 -> Em7/Am7 feel -> Dm9 -> Bbmaj9 -> C9sus4 -> Fmaj9 -> Gm9 -> C13)
  private readonly progression: ChordStep[] = [
    {
      // Fmaj9
      bass: 87.31, // F2
      pad: [174.61, 220.0, 261.63, 329.63, 392.0],
      arp: [261.63, 329.63, 392.0, 440.0, 523.25],
      melody: [
        { freq: 523.25, beat: 0.4, dur: 2.6, vel: 0.085 }, // C5
        { freq: 659.25, beat: 2.2, dur: 2.4, vel: 0.09 },  // E5
        { freq: 587.33, beat: 4.1, dur: 2.6, vel: 0.075 }, // D5
      ],
    },
    {
      // Am7 (softly nostalgic)
      bass: 110.0, // A2
      pad: [164.81, 196.0, 246.94, 261.63, 329.63],
      arp: [246.94, 261.63, 329.63, 392.0, 493.88],
      melody: [
        { freq: 523.25, beat: 0.6, dur: 2.8, vel: 0.08 },  // C5
        { freq: 440.0, beat: 2.8, dur: 2.6, vel: 0.072 },  // A4
        { freq: 392.0, beat: 4.8, dur: 2.4, vel: 0.068 },  // G4
      ],
    },
    {
      // Dm9
      bass: 73.42, // D2
      pad: [146.83, 220.0, 261.63, 329.63, 349.23],
      arp: [220.0, 261.63, 329.63, 349.23, 440.0],
      melody: [
        { freq: 440.0, beat: 0.5, dur: 2.5, vel: 0.085 },  // A4
        { freq: 523.25, beat: 2.3, dur: 2.2, vel: 0.082 }, // C5
        { freq: 659.25, beat: 4.0, dur: 3.0, vel: 0.088 }, // E5
      ],
    },
    {
      // Bbmaj9 (warm glowing lift)
      bass: 58.27, // Bb1
      pad: [116.54, 174.61, 220.0, 261.63, 293.66],
      arp: [233.08, 293.66, 349.23, 440.0, 523.25],
      melody: [
        { freq: 587.33, beat: 0.5, dur: 2.8, vel: 0.085 }, // D5
        { freq: 523.25, beat: 2.7, dur: 2.2, vel: 0.075 }, // C5
        { freq: 440.0, beat: 4.5, dur: 2.8, vel: 0.08 },   // A4
      ],
    },
    {
      // Gm9 (tender anticipation)
      bass: 98.0, // G2
      pad: [196.0, 233.08, 293.66, 349.23, 440.0],
      arp: [233.08, 293.66, 349.23, 440.0, 587.33],
      melody: [
        { freq: 466.16, beat: 0.5, dur: 2.6, vel: 0.078 }, // Bb4
        { freq: 523.25, beat: 2.5, dur: 2.2, vel: 0.08 },  // C5
        { freq: 587.33, beat: 4.3, dur: 2.8, vel: 0.085 }, // D5
      ],
    },
    {
      // C9sus4 -> resolve softly back toward Fmaj9
      bass: 65.41, // C2
      pad: [130.81, 174.61, 233.08, 293.66, 392.0],
      arp: [233.08, 261.63, 293.66, 349.23, 440.0],
      melody: [
        { freq: 659.25, beat: 0.6, dur: 2.8, vel: 0.086 }, // E5
        { freq: 523.25, beat: 2.8, dur: 2.4, vel: 0.078 }, // C5
        { freq: 440.0, beat: 4.8, dur: 2.8, vel: 0.072 },  // A4
      ],
    },
  ];

  constructor() {
    this.isMuted = false;
  }

  public subscribe(listener: MuteListener): () => void {
    this.listeners.add(listener);
    listener(this.isMuted);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((l) => l(this.isMuted));
  }

  /**
   * Generates a lush, warm stereo hall impulse response for dreamy convolution reverb
   */
  private createVelvetReverb(ctx: AudioContext): ConvolverNode {
    const duration = 3.2;
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = ctx.createBuffer(2, length, rate);

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / length;
        // Soft exponential tail with gentle initial swell for silky velvet ambience
        const env = Math.pow(1 - t, 2.75) * (0.65 + 0.35 * Math.min(1, t * 18));
        // Filtered soft noise
        data[i] = (Math.random() * 2 - 1) * env * 0.42;
      }
    }

    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  public init(): AudioContext | null {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        this.ctx = ctx;

        // Master channel
        const master = ctx.createGain();
        master.gain.setValueAtTime(this.isMuted ? 0 : 0.92, ctx.currentTime);
        master.connect(ctx.destination);
        this.masterGain = master;

        // Gentle master warmth shelf (removes any brittle highs)
        const warmth = ctx.createBiquadFilter();
        warmth.type = 'lowpass';
        warmth.frequency.setValueAtTime(3400, ctx.currentTime);
        warmth.Q.setValueAtTime(0.5, ctx.currentTime);
        warmth.connect(master);

        // Dry path
        const dry = ctx.createGain();
        dry.gain.setValueAtTime(0.58, ctx.currentTime);
        dry.connect(warmth);
        this.dryGain = dry;

        // Wet velvet hall reverb path
        const wet = ctx.createGain();
        wet.gain.setValueAtTime(0.62, ctx.currentTime);
        const reverb = this.createVelvetReverb(ctx);
        const reverbTone = ctx.createBiquadFilter();
        reverbTone.type = 'lowpass';
        reverbTone.frequency.setValueAtTime(1900, ctx.currentTime);
        reverb.connect(reverbTone);
        reverbTone.connect(wet);
        wet.connect(warmth);
        this.wetGain = wet;
        this.reverbNode = reverb;

        // Sound Effects bus feeding both dry and reverb for shimmering touch chimes
        const sfx = ctx.createGain();
        sfx.gain.setValueAtTime(0.45, ctx.currentTime);
        sfx.connect(dry);
        sfx.connect(reverb);
        this.sfxGain = sfx;
      }
    }
    return this.ctx;
  }

  public resume() {
    const ctx = this.init();
    if (ctx && ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => {
          if (!this.isAmbientRunning) {
            this.startAmbient();
          }
        })
        .catch(() => {});
    } else if (!this.isAmbientRunning) {
      this.startAmbient();
    }
  }

  public startAmbient() {
    const ctx = this.init();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    if (this.isAmbientRunning) return;
    this.isAmbientRunning = true;

    if (this.masterGain && !this.isMuted) {
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(0.001, now);
      this.masterGain.gain.linearRampToValueAtTime(0.92, now + 2.4);
    }

    this.playNextChord();
  }

  private clearStepTimers() {
    this.stepTimers.forEach((t) => clearTimeout(t));
    this.stepTimers = [];
  }

  /**
   * Warm detuned string pad swell
   */
  private playPadChord(step: ChordStep, now: number) {
    if (!this.ctx || !this.dryGain || !this.reverbNode) return;
    const ctx = this.ctx;

    const voiceGain = ctx.createGain();
    voiceGain.gain.setValueAtTime(0.0001, now);
    voiceGain.gain.linearRampToValueAtTime(0.18, now + 2.8);
    voiceGain.gain.setValueAtTime(0.17, now + 5.6);
    voiceGain.gain.exponentialRampToValueAtTime(0.0001, now + 10.6);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, now);
    filter.frequency.linearRampToValueAtTime(920, now + 3.6);
    filter.frequency.linearRampToValueAtTime(520, now + 9.4);
    filter.Q.setValueAtTime(0.75, now);

    voiceGain.connect(filter);
    filter.connect(this.dryGain);
    filter.connect(this.reverbNode);

    // Deep velvety cello bass
    const bassOsc = ctx.createOscillator();
    bassOsc.type = 'sine';
    bassOsc.frequency.setValueAtTime(step.bass, now);
    const bassGain = ctx.createGain();
    bassGain.gain.setValueAtTime(0.24, now);
    bassOsc.connect(bassGain);
    bassGain.connect(voiceGain);
    bassOsc.start(now);
    bassOsc.stop(now + 10.8);

    // Warm choral string voices (subtle +/- 3.5 cents detune for lush stereo warmth)
    step.pad.forEach((freq, idx) => {
      const detunes = [-4.2, 4.2];
      detunes.forEach((det) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime(det, now);

        const g = ctx.createGain();
        g.gain.setValueAtTime(osc.type === 'triangle' ? 0.032 : 0.055, now);
        osc.connect(g);
        g.connect(voiceGain);

        osc.start(now);
        osc.stop(now + 10.8);
      });
    });
  }

  /**
   * Soft felt-piano / celesta note with warm harmonic overtone & natural decay
   */
  private playFeltPianoNote(freq: number, startTime: number, duration: number, velocity: number) {
    if (!this.ctx || !this.dryGain || !this.reverbNode) return;
    const ctx = this.ctx;

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(velocity, startTime + 0.032);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.42, startTime + duration * 0.35);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(2600, freq * 3.8), startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.4), startTime + duration);
    filter.Q.setValueAtTime(0.6, startTime);

    noteGain.connect(filter);
    filter.connect(this.dryGain);
    filter.connect(this.reverbNode);

    // Fundamental pure tone
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);
    osc1.connect(noteGain);
    osc1.start(startTime);
    osc1.stop(startTime + duration + 0.1);

    // Gentle soft octave shimmer (like a warm felt piano / music box overtone)
    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, startTime);
    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.14, startTime);
    osc2.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    osc2.start(startTime);
    osc2.stop(startTime + duration * 0.65);
  }

  private playNextChord() {
    if (!this.ctx || !this.isAmbientRunning) return;
    this.clearStepTimers();

    const now = this.ctx.currentTime;
    const step = this.progression[this.chordIndex];
    this.chordIndex = (this.chordIndex + 1) % this.progression.length;
    this.activeChordNotes = step.arp;

    // 1. Lush velvet string-pad harmony
    this.playPadChord(step, now);

    // 2. Delicate rising harp arpeggio gently rippling inside the bar
    step.arp.forEach((freq, i) => {
      const delay = 0.25 + i * 0.72;
      const t = window.setTimeout(() => {
        if (this.ctx && this.isAmbientRunning && !this.isMuted) {
          this.playFeltPianoNote(freq, this.ctx.currentTime, 3.2, 0.036 + i * 0.004);
        }
      }, delay * 1000);
      this.stepTimers.push(t);
    });

    // 3. Lyrical romantic felt-piano melody phrase
    step.melody.forEach((note) => {
      const t = window.setTimeout(() => {
        if (this.ctx && this.isAmbientRunning && !this.isMuted) {
          this.playFeltPianoNote(note.freq, this.ctx.currentTime, note.dur, note.vel);
        }
      }, note.beat * 1000);
      this.stepTimers.push(t);
    });

    // 7.4s lush breathing chord cycle
    this.chordTimer = window.setTimeout(() => {
      this.playNextChord();
    }, 7400);
  }

  public toggleMute(): boolean {
    this.resume();
    this.isMuted = !this.isMuted;

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      if (this.isMuted) {
        this.masterGain.gain.linearRampToValueAtTime(0, now + 0.35);
      } else {
        this.masterGain.gain.linearRampToValueAtTime(0.92, now + 0.55);
        if (!this.isAmbientRunning) {
          this.startAmbient();
        }
      }
    }

    this.notify();
    return this.isMuted;
  }

  // Soft shimmering harp chime harmonized with the currently playing chord
  public playChime(freq?: number, volume: number = 0.055) {
    if (this.isMuted) return;
    this.resume();
    if (!this.ctx || !this.sfxGain) return;

    try {
      const now = this.ctx.currentTime;
      const noteFreq =
        freq ?? this.activeChordNotes[this.burstNoteIdx++ % this.activeChordNotes.length];

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, now);
      filter.Q.setValueAtTime(0.5, now);

      gain.connect(filter);
      filter.connect(this.sfxGain);

      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(noteFreq * 2, now);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 2.0);
    } catch {
      // Audio context may be restricted before user gesture
    }
  }

  public playHeartBurst() {
    if (this.isMuted) return;
    // Play a tender two-note ascending harp interval synced to the current chord
    const base = this.activeChordNotes[this.burstNoteIdx++ % this.activeChordNotes.length];
    const upper = this.activeChordNotes[(this.burstNoteIdx + 1) % this.activeChordNotes.length];
    this.playChime(base, 0.048);
    window.setTimeout(() => {
      this.playChime(upper, 0.038);
    }, 95);
  }

  public playBloomChime() {
    if (this.isMuted) return;
    this.playChime(349.23, 0.05);
  }

  public dispose() {
    this.isAmbientRunning = false;
    if (this.chordTimer) clearTimeout(this.chordTimer);
    this.clearStepTimers();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
    }
    this.wetGain = null;
    this.reverbNode = null;
    this.dryGain = null;
    this.masterGain = null;
    this.sfxGain = null;
  }
}

export const sound = new SoundEngine();
