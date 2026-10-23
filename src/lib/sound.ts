// Lightweight procedural Web Audio API synthesizer + haptics for Game Room.
// Zero external asset downloads, 0ms latency, works completely offline in PWA.
import { useEffect, useState } from 'react';

const STORAGE_KEY_SOUND = 'gameroom_sound_enabled';
const STORAGE_KEY_HAPTICS = 'gameroom_haptics_enabled';

class SoundManager {
  private ctx: AudioContext | null = null;
  private soundEnabled: boolean;
  private hapticsEnabled: boolean;
  private listeners = new Set<(sound: boolean, haptics: boolean) => void>();
  private lastTickSec = -1;

  constructor() {
    this.soundEnabled = localStorage.getItem(STORAGE_KEY_SOUND) !== 'false';
    this.hapticsEnabled = localStorage.getItem(STORAGE_KEY_HAPTICS) !== 'false';

    // Auto-resume / unlock AudioContext on first user interaction
    if (typeof window !== 'undefined') {
      const unlock = () => {
        this.ensureContext();
        window.removeEventListener('pointerdown', unlock);
        window.removeEventListener('keydown', unlock);
      };
      window.addEventListener('pointerdown', unlock, { once: true });
      window.addEventListener('keydown', unlock, { once: true });
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public isSoundEnabled(): boolean {
    return this.soundEnabled;
  }

  public isHapticsEnabled(): boolean {
    return this.hapticsEnabled;
  }

  public setSoundEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
    localStorage.setItem(STORAGE_KEY_SOUND, enabled ? 'true' : 'false');
    this.notify();
  }

  public setHapticsEnabled(enabled: boolean) {
    this.hapticsEnabled = enabled;
    localStorage.setItem(STORAGE_KEY_HAPTICS, enabled ? 'true' : 'false');
    this.notify();
  }

  public toggleSound(): boolean {
    const next = !this.soundEnabled;
    this.setSoundEnabled(next);
    if (next) this.tap();
    return next;
  }

  public subscribe(fn: (sound: boolean, haptics: boolean) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private notify() {
    for (const fn of this.listeners) {
      fn(this.soundEnabled, this.hapticsEnabled);
    }
  }

  public vibrate(pattern: number | number[]) {
    if (!this.hapticsEnabled) return;
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch {
        /* Ignore if disallowed by browser policy */
      }
    }
  }

  // --- Sound Synthesizers ---

  /** Light, tactile pop for button presses & navigation */
  public tap() {
    this.vibrate(12);
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(650, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.04);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.045);
    } catch {
      /* Audio error guard */
    }
  }

  /** Pleasant two-tone chirp for picking an option */
  public select() {
    this.vibrate(20);
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      [
        { freq: 523.25, time: 0, dur: 0.05 }, // C5
        { freq: 659.25, time: 0.04, dur: 0.07 } // E5
      ].forEach(({ freq, time, dur }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + time;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.16, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + dur + 0.01);
      });
    } catch {
      /* Audio error guard */
    }
  }

  /** Upward bright confirmation chime when submitting answer/vote */
  public submit() {
    this.vibrate([20, 30, 35]);
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const notes = [440, 554.37, 659.25, 880]; // A4, C#5, E5, A5
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.04;
        const dur = 0.12;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.18, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + dur + 0.01);
      });
    } catch {
      /* Audio error guard */
    }
  }

  /** Crisp wooden tick for last seconds of countdown (3, 2, 1) */
  public tick(remainingSec?: number) {
    if (remainingSec !== undefined) {
      const sec = Math.ceil(remainingSec);
      if (sec > 3) {
        this.lastTickSec = -1;
        return;
      }
      if (sec === this.lastTickSec || sec <= 0) return;
      this.lastTickSec = sec;
    }

    this.vibrate(15);
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      // Pitch goes higher on urgent final second
      const isUrgent = this.lastTickSec === 1;
      osc.frequency.setValueAtTime(isUrgent ? 1100 : 880, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.035);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      /* Audio error guard */
    }
  }

  /** Time's up lock banner buzzer / low drop */
  public timeUp() {
    this.vibrate([60, 40, 60]);
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.22);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.24);
    } catch {
      /* Audio error guard */
    }
  }

  /** Exciting reveal chord sweep when cards flip */
  public reveal() {
    this.vibrate(35);
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const chord = [392, 523.25, 659.25, 783.99, 1046.5]; // G4, C5, E5, G5, C6
      chord.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.035;
        const dur = 0.25;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.16, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + dur + 0.01);
      });
    } catch {
      /* Audio error guard */
    }
  }

  /** Cheerful ding when earning points or picking the real answer */
  public correct() {
    this.vibrate([30, 40, 50]);
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const notes = [
        { freq: 783.99, time: 0, dur: 0.1 }, // G5
        { freq: 1046.5, time: 0.09, dur: 0.22 } // C6
      ];
      notes.forEach(({ freq, time, dur }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + time;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.22, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + dur + 0.02);
      });
    } catch {
      /* Audio error guard */
    }
  }

  /** Cartoon wah-wah / spring bounce when fooled */
  public psyched() {
    this.vibrate([40, 60, 40]);
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(330, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.25);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.26);
    } catch {
      /* Audio error guard */
    }
  }

  /** Celebratory victory fanfare for game over / podium */
  public win() {
    this.vibrate([100, 50, 100, 50, 250]);
    if (!this.soundEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      // Classic victory motif: C5, E5, G5, C6 (held) + flourish
      const melody = [
        { freq: 523.25, time: 0.0, dur: 0.12 }, // C5
        { freq: 659.25, time: 0.14, dur: 0.12 }, // E5
        { freq: 783.99, time: 0.28, dur: 0.14 }, // G5
        { freq: 1046.5, time: 0.44, dur: 0.45 }, // C6
        { freq: 880.0, time: 0.92, dur: 0.12 }, // A5
        { freq: 1046.5, time: 1.06, dur: 0.55 } // C6 final hold
      ];

      melody.forEach(({ freq, time, dur }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + time;

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.24, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + dur + 0.02);
      });
    } catch {
      /* Audio error guard */
    }
  }
}

export const sound = new SoundManager();

export function useSoundSettings() {
  const [soundEnabled, setSoundEnabledState] = useState(() => sound.isSoundEnabled());
  const [hapticsEnabled, setHapticsEnabledState] = useState(() => sound.isHapticsEnabled());

  useEffect(() => {
    return sound.subscribe((s, h) => {
      setSoundEnabledState(s);
      setHapticsEnabledState(h);
    });
  }, []);

  return {
    soundEnabled,
    hapticsEnabled,
    toggleSound: () => sound.toggleSound(),
    setSoundEnabled: (val: boolean) => sound.setSoundEnabled(val),
    setHapticsEnabled: (val: boolean) => sound.setHapticsEnabled(val)
  };
}

