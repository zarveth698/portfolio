/**
 * Subtle, optional Web Audio UI feedback manager.
 * Defaults to muted/off and never autoplays before user gesture.
 */
class SoundManager {
  constructor() {
    this.enabled = false;
    this.ctx = null;
  }

  getContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(next) {
    this.enabled = Boolean(next);
    if (this.enabled) {
      this.playClick();
    }
    return this.enabled;
  }

  playTone({ freq = 520, endFreq = 380, duration = 0.06, gain = 0.035, type = 'sine' }) {
    if (!this.enabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const vol = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    vol.gain.setValueAtTime(0.0001, now);
    vol.gain.exponentialRampToValueAtTime(gain, now + 0.008);
    vol.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(vol);
    vol.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  playClick() {
    this.playTone({ freq: 620, endFreq: 420, duration: 0.045, gain: 0.03, type: 'triangle' });
  }

  playNav() {
    this.playTone({ freq: 480, endFreq: 640, duration: 0.055, gain: 0.028, type: 'sine' });
  }

  playEnter() {
    if (!this.enabled) return;
    this.playTone({ freq: 220, endFreq: 440, duration: 0.22, gain: 0.04, type: 'sine' });
    setTimeout(() => {
      this.playTone({ freq: 554, endFreq: 659, duration: 0.18, gain: 0.028, type: 'triangle' });
    }, 70);
  }
}

export const soundManager = new SoundManager();
