// Native Web Audio API Engine for Tactile Scientific Feedback
// Zero external asset overhead - pure algorithmic synthesis

class AudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;
  private droneGain: GainNode | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private isDroneRunning: boolean = false;
  private listeners: Set<(muted: boolean) => void> = new Set();

  constructor() {
    // Read saved preference from localStorage
    const saved = localStorage.getItem('physix_audio_muted');
    if (saved !== null) {
      this.isMuted = saved === 'true';
    }
  }

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    localStorage.setItem('physix_audio_muted', String(muted));
    
    if (!muted) {
      this.initContext();
      this.startSpaceDrone();
      this.playTactileClick(1400);
    } else {
      this.stopSpaceDrone();
    }

    this.notifyListeners();
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  public subscribe(listener: (muted: boolean) => void): () => void {
    this.listeners.add(listener);
    listener(this.isMuted);
    return () => this.listeners.delete(listener);
  }

  private notifyListeners() {
    this.listeners.forEach(fn => fn(this.isMuted));
  }

  /**
   * Tactile Micro-Click: 5ms decaying sine pulse at 1,200 Hz with high-pass filter
   * Gives instant tactile feedback on interactive symbol hovers, sliders, and button clicks.
   */
  public playTactileClick(freq: number = 1200, durationMs: number = 6) {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const highPass = this.ctx.createBiquadFilter();

      // High-pass filter for crispness
      highPass.type = 'highpass';
      highPass.frequency.setValueAtTime(800, now);

      // Pitch sweep downward slightly for a mechanical feel
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.4, now + durationMs / 1000);

      // Fast decay gain envelope (5ms)
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationMs / 1000);

      osc.connect(highPass);
      highPass.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + durationMs / 1000 + 0.01);
    } catch {
      // AudioContext errors ignored gracefully
    }
  }

  /**
   * Soft harmonic pulse for physics calculations or formula completions
   */
  public playCalculationChime() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      [587.33, 880, 1174.66].forEach((f, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + i * 0.04);

        gain.gain.setValueAtTime(0.02, now + i * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.04 + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + i * 0.04);
        osc.stop(now + i * 0.04 + 0.4);
      });
    } catch {
      // Ignore
    }
  }

  /**
   * Ambient Space Drone: Ultra-low frequency dual-sine oscillator (40 Hz + 43.5 Hz)
   * Creates a faint, hypnotic binaural background cosmic hum at ~1% master volume.
   */
  public startSpaceDrone() {
    if (this.isMuted || this.isDroneRunning) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      this.droneGain = this.ctx.createGain();
      this.droneGain.gain.setValueAtTime(0.0001, now);
      // Smooth fade-in over 2 seconds to 1% volume
      this.droneGain.gain.linearRampToValueAtTime(0.012, now + 2.0);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(120, now);

      this.droneOsc1 = this.ctx.createOscillator();
      this.droneOsc1.type = 'sine';
      this.droneOsc1.frequency.setValueAtTime(40.0, now); // 40 Hz base

      this.droneOsc2 = this.ctx.createOscillator();
      this.droneOsc2.type = 'sine';
      this.droneOsc2.frequency.setValueAtTime(43.5, now); // 43.5 Hz (3.5 Hz binaural delta)

      this.droneOsc1.connect(filter);
      this.droneOsc2.connect(filter);
      filter.connect(this.droneGain);
      this.droneGain.connect(this.ctx.destination);

      this.droneOsc1.start(now);
      this.droneOsc2.start(now);
      this.isDroneRunning = true;
    } catch {
      this.isDroneRunning = false;
    }
  }

  public stopSpaceDrone() {
    if (!this.isDroneRunning || !this.ctx || !this.droneGain) return;
    try {
      const now = this.ctx.currentTime;
      this.droneGain.gain.cancelScheduledValues(now);
      this.droneGain.gain.setValueAtTime(this.droneGain.gain.value, now);
      this.droneGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);

      setTimeout(() => {
        try {
          this.droneOsc1?.stop();
          this.droneOsc2?.stop();
          this.droneOsc1?.disconnect();
          this.droneOsc2?.disconnect();
          this.droneGain?.disconnect();
        } catch {}
        this.droneOsc1 = null;
        this.droneOsc2 = null;
        this.droneGain = null;
        this.isDroneRunning = false;
      }, 550);
    } catch {
      this.isDroneRunning = false;
    }
  }
}

export const audioEngine = new AudioEngine();
