/**
 * Zen audio synthesizer utilizing Web Audio API for standalone sound generation
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  // Resume context if suspended (common in browsers due to autoplay policy)
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Synthesizes the authentic hollow wood knock of a "Mõ" (wooden fish)
 */
export function playWoodenFishSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const startTime = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    // Mõ has a quick downward-sliding pitch that gives its hollow wooden character
    osc.frequency.setValueAtTime(580, startTime);
    osc.frequency.exponentialRampToValueAtTime(260, startTime + 0.08);

    // High attack, ultra-fast decay
    gain.gain.setValueAtTime(0.6, startTime);
    gain.gain.exponentialRampToValueAtTime(0.005, startTime + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + 0.15);
  } catch (e) {
    console.warn("Failed to synthesize wooden fish sound", e);
  }
}

/**
 * Synthesizes a deep resonant Tibetan bell/gong sound with long metallic ring decay
 */
export function playBellSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const startTime = ctx.currentTime;
    const gain = ctx.createGain();

    // Create a combination of frequencies for realistic metallic resonance
    const frequencies = [220, 330, 440, 554, 659];
    const oscillators: OscillatorNode[] = [];

    gain.gain.setValueAtTime(0.3, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 2.5); // Rich long ring

    frequencies.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      // Use different types of waves to construct complex harmonic colors
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, startTime);
      
      // Slightly detune to create a warm chorus/vibrato beat
      osc.detune.setValueAtTime((idx - 2) * 4, startTime);
      
      osc.connect(gain);
      osc.start(startTime);
      osc.stop(startTime + 3.0);
      oscillators.push(osc);
    });

    gain.connect(ctx.destination);
  } catch (e) {
    console.warn("Failed to synthesize bell sound", e);
  }
}
