// Site-wide UI sound layer.
//
// Web Audio, and the cues are *synthesized live* — no audio files, no fetch, no
// decode. Each cue is a small recipe of tone layers (oscillator + envelope) and
// noise layers (filtered white noise), optionally with a soft shimmer tail, so
// the first press is instant and a cue can never fall silent from a missing
// asset. The AudioContext is created lazily on the first user gesture (browsers
// block audio before one), which also unlocks playback. Synthesis approach is
// prior art from the `cuelume` package, reimplemented here to keep zero runtime
// dependencies.
//
// On by default. Mute state persists in localStorage; default (no key) = on.
// Sibling of the global tactile-press CSS rule in globals.css — same intent,
// different channel.

export type UiSoundName =
  | "click"
  | "whoosh"
  | "success"
  | "fail"
  | "celebrate";

const MUTED_KEY = "ui-sound-muted";

// Master ceiling all cues route through: even at system volume 100, the
// interface never plays louder than this fraction of the recipe levels.
const MASTER_VOLUME = 0.9;

// Small guard values for the Web Audio graph.
const NEAR_ZERO = 0.0001; // exponential ramps can't target 0
const STOP_PADDING = 0.05; // let a source ring out before it's stopped
const CLEANUP_MARGIN = 0.05;
const INAUDIBLE_GAIN = 0.001;

type ToneLayer = {
  kind: "tone";
  waveform: OscillatorType;
  frequency: number;
  detune?: number;
  /** Glide the pitch to this frequency over `glideTime` (default attack+decay). */
  glideTo?: number;
  glideTime?: number;
  offset?: number;
  attack: number;
  decay: number;
  peak: number;
};

type NoiseLayer = {
  kind: "noise";
  filterType: BiquadFilterType;
  filterFrequency: number;
  filterQ?: number;
  /** Sweep the filter cutoff to this frequency over `filterGlideTime`. */
  filterTo?: number;
  filterGlideTime?: number;
  offset?: number;
  attack: number;
  decay: number;
  peak: number;
};

type Layer = ToneLayer | NoiseLayer;

type Shimmer = { delay: number; feedback: number; wet: number; lowpass: number };

type Recipe = { masterGain: number; layers: Layer[]; shimmer?: Shimmer };

const RECIPES: Record<UiSoundName, Recipe> = {
  // A focused bandpass tick with a faint sine ping on top — crisp, instant.
  click: {
    masterGain: 0.4,
    layers: [
      { kind: "noise", filterType: "bandpass", filterFrequency: 5400, filterQ: 1.8, attack: 0.001, decay: 0.018, peak: 0.14 },
      { kind: "tone", waveform: "sine", frequency: 2600, attack: 0.001, decay: 0.012, peak: 0.018 },
    ],
  },
  // An airy swell whose lowpass opens upward — a soft forward "whoosh".
  whoosh: {
    masterGain: 0.5,
    layers: [
      { kind: "noise", filterType: "lowpass", filterFrequency: 500, filterTo: 3200, filterQ: 0.8, attack: 0.03, decay: 0.22, peak: 0.1 },
    ],
    shimmer: { delay: 0.08, feedback: 0.18, wet: 0.1, lowpass: 3000 },
  },
  // A warm three-note ascending confirmation — "done", not a fanfare.
  success: {
    masterGain: 0.5,
    layers: [
      { kind: "tone", waveform: "sine", frequency: 880, attack: 0.004, decay: 0.09, peak: 0.06 },
      { kind: "tone", waveform: "sine", frequency: 1108.73, offset: 0.06, attack: 0.004, decay: 0.1, peak: 0.06 },
      { kind: "tone", waveform: "sine", frequency: 1318.51, offset: 0.12, attack: 0.004, decay: 0.18, peak: 0.07 },
    ],
    shimmer: { delay: 0.1, feedback: 0.22, wet: 0.16, lowpass: 4500 },
  },
  // A soft descending two-note "nope" — gentle, not harsh.
  fail: {
    masterGain: 0.5,
    layers: [
      { kind: "tone", waveform: "triangle", frequency: 392, attack: 0.004, decay: 0.1, peak: 0.06 },
      { kind: "tone", waveform: "triangle", frequency: 294, offset: 0.09, attack: 0.004, decay: 0.2, peak: 0.06 },
    ],
    shimmer: { delay: 0.1, feedback: 0.18, wet: 0.1, lowpass: 2500 },
  },
  // A confetti-popper transient into a rising C-major arpeggio that lands on a
  // held sparkle note — an actual fanfare, reserved for milestone moments.
  celebrate: {
    masterGain: 0.55,
    layers: [
      { kind: "noise", filterType: "bandpass", filterFrequency: 3200, filterQ: 1.2, attack: 0.001, decay: 0.05, peak: 0.12 },
      { kind: "tone", waveform: "triangle", frequency: 523.25, offset: 0, attack: 0.004, decay: 0.14, peak: 0.07 },
      { kind: "tone", waveform: "triangle", frequency: 659.25, offset: 0.08, attack: 0.004, decay: 0.14, peak: 0.07 },
      { kind: "tone", waveform: "triangle", frequency: 783.99, offset: 0.16, attack: 0.004, decay: 0.16, peak: 0.07 },
      { kind: "tone", waveform: "sine", frequency: 1046.5, offset: 0.24, attack: 0.004, decay: 0.22, peak: 0.08 },
      { kind: "tone", waveform: "sine", frequency: 1318.51, offset: 0.32, attack: 0.005, decay: 0.34, peak: 0.075 },
    ],
    shimmer: { delay: 0.12, feedback: 0.28, wet: 0.2, lowpass: 5200 },
  },

};

function envelope(gain: GainNode, start: number, attack: number, decay: number, peak: number) {
  gain.gain.setValueAtTime(NEAR_ZERO, start);
  gain.gain.exponentialRampToValueAtTime(peak, start + attack);
  gain.gain.exponentialRampToValueAtTime(NEAR_ZERO, start + attack + decay);
}

function renderTone(ctx: AudioContext, destination: AudioNode, layer: ToneLayer, start: number) {
  const osc = ctx.createOscillator();
  osc.type = layer.waveform;
  osc.frequency.setValueAtTime(layer.frequency, start);
  if (layer.detune) osc.detune.value = layer.detune;
  if (layer.glideTo !== undefined) {
    const glideTime = layer.glideTime ?? layer.attack + layer.decay;
    osc.frequency.exponentialRampToValueAtTime(layer.glideTo, start + glideTime);
  }
  const gain = ctx.createGain();
  envelope(gain, start, layer.attack, layer.decay, layer.peak);
  osc.connect(gain).connect(destination);
  osc.start(start);
  osc.stop(start + layer.attack + layer.decay + STOP_PADDING);
}

function renderNoise(ctx: AudioContext, destination: AudioNode, layer: NoiseLayer, start: number) {
  const duration = layer.attack + layer.decay + STOP_PADDING;
  const length = Math.max(1, Math.floor(duration * ctx.sampleRate));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = 2 * Math.random() - 1;

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = layer.filterType;
  filter.frequency.setValueAtTime(layer.filterFrequency, start);
  if (layer.filterQ !== undefined) filter.Q.value = layer.filterQ;
  if (layer.filterTo !== undefined) {
    const glide = layer.filterGlideTime ?? layer.attack + layer.decay;
    filter.frequency.exponentialRampToValueAtTime(layer.filterTo, start + glide);
  }

  const gain = ctx.createGain();
  envelope(gain, start, layer.attack, layer.decay, layer.peak);
  source.connect(filter).connect(gain).connect(destination);
  source.start(start);
  source.stop(start + duration);
}

// A soft echo/shimmer send off `source`, feeding back into `destination`.
function attachShimmer(ctx: AudioContext, source: AudioNode, destination: AudioNode, shimmer: Shimmer): AudioNode[] {
  const delay = ctx.createDelay(1);
  delay.delayTime.value = shimmer.delay;
  const feedbackFilter = ctx.createBiquadFilter();
  feedbackFilter.type = "lowpass";
  feedbackFilter.frequency.value = shimmer.lowpass;
  const feedbackGain = ctx.createGain();
  feedbackGain.gain.value = shimmer.feedback;
  const wetGain = ctx.createGain();
  wetGain.gain.value = shimmer.wet;

  source.connect(delay);
  delay.connect(feedbackFilter);
  feedbackFilter.connect(feedbackGain);
  feedbackGain.connect(delay);
  feedbackFilter.connect(wetGain);
  wetGain.connect(destination);
  return [delay, feedbackFilter, feedbackGain, wetGain];
}

function sourceEnd(recipe: Recipe) {
  return Math.max(
    ...recipe.layers.map((l) => (l.offset ?? 0) + l.attack + l.decay + STOP_PADDING),
  );
}

function shimmerTail(shimmer?: Shimmer) {
  if (!shimmer || shimmer.feedback <= 0) return 0;
  if (shimmer.feedback >= 1) return shimmer.delay;
  return shimmer.delay * (1 + Math.ceil(Math.log(INAUDIBLE_GAIN) / Math.log(shimmer.feedback)));
}

class UiSound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private _muted = false;

  constructor() {
    if (typeof window !== "undefined") {
      try {
        this._muted = window.localStorage.getItem(MUTED_KEY) === "true";
      } catch {
        // Private browsing — fall back to the on-by-default in-memory state.
      }
    }
  }

  get isMuted() {
    return this._muted;
  }

  // Create / resume the AudioContext. Must run inside a user gesture the first
  // time, or the context stays suspended.
  unlock() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      this.ctx = new Ctor();
      // Single master ceiling all cues route through.
      this.master = this.ctx.createGain();
      this.master.gain.value = MASTER_VOLUME;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
  }

  private render(recipe: Recipe) {
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;

    const now = ctx.currentTime;
    const bus = ctx.createGain();
    bus.gain.value = recipe.masterGain;
    bus.connect(master);

    const shimmerNodes = recipe.shimmer ? attachShimmer(ctx, bus, master, recipe.shimmer) : [];

    for (const layer of recipe.layers) {
      const start = now + (layer.offset ?? 0);
      if (layer.kind === "tone") renderTone(ctx, bus, layer, start);
      else renderNoise(ctx, bus, layer, start);
    }

    const cleanupMs = (sourceEnd(recipe) + shimmerTail(recipe.shimmer) + CLEANUP_MARGIN) * 1000;
    window.setTimeout(() => {
      bus.disconnect();
      for (const node of shimmerNodes) node.disconnect();
    }, cleanupMs);
  }

  play(name: UiSoundName) {
    if (this._muted || typeof window === "undefined") return;
    this.unlock();
    if (!this.ctx) return;

    const recipe = RECIPES[name];
    if (!recipe) return;

    if (this.ctx.state === "running") {
      this.render(recipe);
    } else {
      // Blocked before a gesture — try to resume, then play if it took.
      void this.ctx.resume().then(
        () => {
          if (!this._muted && this.ctx?.state === "running") this.render(recipe);
        },
        () => {},
      );
    }
  }

  setMuted(muted: boolean) {
    this._muted = muted;
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(MUTED_KEY, String(muted));
      } catch {
        // Ignore storage failures; in-memory state still drives the session.
      }
    }
  }

  toggleMuted() {
    this.setMuted(!this._muted);
    return this._muted;
  }
}

export const uiSound = new UiSound();
