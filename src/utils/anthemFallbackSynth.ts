// Offline fallback Web Audio synthesizer using authentic Amar Sonar Bangla melody (G major / F#4)
const ANTHEM_MELODY: { freq: number; dur: number }[] = [
  // A-mar so-nar Ban-gla
  { freq: 392.0, dur: 0.45 },
  { freq: 440.0, dur: 0.45 },
  { freq: 369.99, dur: 0.35 },
  { freq: 392.0, dur: 0.55 },
  { freq: 369.99, dur: 0.35 },
  { freq: 329.63, dur: 0.7 },
  // A-mi to-may bha-lo-ba-shi
  { freq: 293.66, dur: 0.4 },
  { freq: 329.63, dur: 0.4 },
  { freq: 293.66, dur: 0.4 },
  { freq: 261.63, dur: 0.4 },
  { freq: 246.94, dur: 0.75 },
  // Chi-ro-din to-mar a-kash
  { freq: 246.94, dur: 0.4 },
  { freq: 261.63, dur: 0.4 },
  { freq: 293.66, dur: 0.45 },
  { freq: 293.66, dur: 0.45 },
  { freq: 329.63, dur: 0.45 },
  { freq: 369.99, dur: 0.45 },
  { freq: 392.0, dur: 0.75 },
  // To-mar ba-tash, a-mar pra-ne ba-jay ba-shi
  { freq: 369.99, dur: 0.4 },
  { freq: 329.63, dur: 0.4 },
  { freq: 293.66, dur: 0.55 },
  { freq: 329.63, dur: 0.4 },
  { freq: 261.63, dur: 0.4 },
  { freq: 293.66, dur: 0.9 }
];

export interface AnthemSynthController {
  stop: () => void;
  totalDurationSec: number;
}

export async function startAnthemFallbackSynth(onEnd: () => void): Promise<AnthemSynthController> {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtx();

  if (ctx.state === 'suspended') {
    await ctx.resume();
  }

  let time = ctx.currentTime + 0.05;
  let totalDur = 0;

  ANTHEM_MELODY.forEach((n) => {
    const osc = ctx.createOscillator();
    const oscHarmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(n.freq, time);
    oscHarmonic.type = 'sine';
    oscHarmonic.frequency.setValueAtTime(n.freq * 2, time);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.03, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(0.16, time + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, time + n.dur - 0.03);

    osc.connect(gain);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    oscHarmonic.start(time);
    osc.stop(time + n.dur);
    oscHarmonic.stop(time + n.dur);

    time += n.dur;
    totalDur += n.dur;
  });

  const timer = window.setTimeout(() => {
    ctx.close().catch(() => {});
    onEnd();
  }, Math.ceil(totalDur * 1000) + 120);

  return {
    totalDurationSec: Math.round(totalDur),
    stop: () => {
      window.clearTimeout(timer);
      ctx.close().catch(() => {});
    }
  };
}
