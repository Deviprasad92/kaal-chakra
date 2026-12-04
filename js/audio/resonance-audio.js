/* resonance-audio.js — Web Audio ambient: 432Hz drone whose amplitude pulses at 40Hz (gamma-rate), plus breath chimes.
   AudioContext starts only after a user click (browser rule). Meant as ambience, not a health claim. */
export class ResonanceAudio {
  constructor() { this.ctx = null; this.on = false; }
  #build() {
    const c = this.ctx = new AudioContext(), out = c.createGain(); out.gain.value = 0.0001; out.connect(c.destination); this.out = out;
        // continuous drone removed: only the breath chime and the welcome voice remain
  }
  async toggle() {
    if (!this.ctx) this.#build();
    await this.ctx.resume(); this.on = !this.on;
    this.out.gain.cancelScheduledValues(this.ctx.currentTime);
    this.out.gain.linearRampToValueAtTime(this.on ? 0.12 : 0.0001, this.ctx.currentTime + 1.5);
    return this.on;
  }
  welcome() { // one-time greeting voice, plays once after the Enter tap (works even when Sound is Off)
    try { const a = new Audio('assets/audio/welcome.mp3'); a.volume = 0.8; a.play().catch(() => {}); } catch (e) { /* silent */ }
  }
  preloadIntro() { // loads the intro voice early so its length is known when the visitor taps Enter
    try { this.introEl = new Audio('assets/audio/intro.mp3'); this.introEl.preload = 'auto'; } catch (e) { this.introEl = null; }
  }
  playIntro() { // plays the intro voice and returns its length in seconds; 0 means it cannot play, so the short welcome is the fallback
    const a = this.introEl;
    if (a && !a.error) { a.volume = 0.85; a.play().catch(() => {}); return isFinite(a.duration) && a.duration > 3 ? a.duration : 27.3; }
    this.welcome(); return 0;
  }
  stopIntro() { // quick fade-out so a skip never cuts the voice with a click
    const a = this.introEl; if (!a || a.paused) return;
    const t = setInterval(() => { a.volume = Math.max(0, a.volume - 0.1); if (a.volume <= 0.01) { clearInterval(t); a.pause(); } }, 40);
  }
  chime(freq = 864) { // soft harmonic bell, called at the start of each inhale
    if (!this.on) return; const c = this.ctx, t = c.currentTime;
    for (const [m, a] of [[1, .5], [1.5, .2], [2, .12]]) {
      const o = c.createOscillator(), g = c.createGain(); o.frequency.value = freq * m;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a * .25, t + .05); g.gain.exponentialRampToValueAtTime(.0001, t + 4);
      o.connect(g).connect(this.out); o.start(t); o.stop(t + 4.2);
    }
  }
  fade(on) { if (this.ctx && this.on) this.out.gain.linearRampToValueAtTime(on ? 0.12 : 0.0001, this.ctx.currentTime + 2); }
}
