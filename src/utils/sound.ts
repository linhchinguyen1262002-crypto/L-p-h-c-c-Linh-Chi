class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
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
  }

  private playTone(
    freq: number,
    duration: number,
    startTimeOffset = 0,
    type: OscillatorType = 'sine',
    volume = 0.12
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startTimeOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playTap() {
    this.playTone(520, 0.07, 0, 'sine', 0.07);
  }

  public playCorrect() {
    // Cheerful ascending major arpeggio (C5 - E5 - G5 - C6)
    this.playTone(523.25, 0.14, 0, 'triangle', 0.13);
    this.playTone(659.25, 0.14, 0.08, 'triangle', 0.13);
    this.playTone(783.99, 0.16, 0.16, 'triangle', 0.14);
    this.playTone(1046.5, 0.28, 0.24, 'sine', 0.15);
  }

  public playEncourage() {
    // Gentle warm two-note marimba chime (never harsh buzz)
    this.playTone(440, 0.16, 0, 'sine', 0.1);
    this.playTone(392, 0.22, 0.12, 'sine', 0.09);
  }

  public playVictory() {
    // Warm celebratory fanfare
    const notes = [
      { f: 523.25, t: 0, d: 0.14 },
      { f: 659.25, t: 0.11, d: 0.14 },
      { f: 783.99, t: 0.22, d: 0.16 },
      { f: 1046.5, t: 0.34, d: 0.36 },
      { f: 783.99, t: 0.52, d: 0.14 },
      { f: 1046.5, t: 0.64, d: 0.45 },
    ];
    notes.forEach((n) => this.playTone(n.f, n.d, n.t, 'triangle', 0.14));
  }
}

export const soundEngine = new SoundEngine();
