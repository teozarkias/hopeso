/**
 * The soft crackle of a record, heard while Spotify fetches the first song. It is worked out in the
 * browser, so there is no audio file to download or to license.
 */

const LONGEST = 6; // seconds: if no song ever starts, the crackle ends by itself
const TURN = 1.8; // seconds for one turn of a record at 33⅓ rpm
const VOLUME = 0.6;

/** The share a one-pole low-pass filter moves towards its input on each sample. */
function filter(cutoff: number, rate: number) {
  return 1 - Math.exp((-2 * Math.PI * cutoff) / rate);
}

/** The needle touches down softly, then a warm hiss with a few faint ticks, breathing once a turn. */
export function writeNeedle(samples: Float32Array, rate: number) {
  let warm = 0; // noise with the harsh high notes taken out
  let deep = 0; // its low notes, subtracted so that nothing rumbles
  let tick = 0;
  let soft = 0; // the ticks with their edges rounded off
  for (let i = 0; i < samples.length; i++) {
    const time = i / rate;
    const noise = Math.random() * 2 - 1;
    const touch = Math.sin(2 * Math.PI * 90 * time) * Math.min(time / 0.01, 1) * Math.exp(-time / 0.07) * 0.22;

    warm += (noise - warm) * filter(2200, rate);
    deep += (warm - deep) * filter(250, rate);
    const hiss = (warm - deep) * 0.12 * (1 + 0.25 * Math.sin((2 * Math.PI * time) / TURN));

    if (Math.random() < 5 / rate) tick = (Math.random() * 2 - 1) * (0.12 + 0.3 * Math.random());
    tick *= Math.exp(-1 / (rate * 0.001));
    soft += (tick - soft) * filter(3500, rate);

    const fadeIn = Math.min(time / 0.3, 1);
    const ending = Math.min(1, LONGEST - time);
    samples[i] = (touch + (hiss + soft) * fadeIn) * ending;
  }
}

let context: AudioContext | null = null;
let sound: AudioBuffer | null = null;
let current: { source: AudioBufferSourceNode; gain: GainNode } | null = null;

/** Call straight from a tap or a key press: browsers only let a page make sound in answer to one. */
export function dropNeedle() {
  if (typeof AudioContext === "undefined") return;
  liftNeedle();
  context ??= new AudioContext();
  context.resume().catch(function staySilent() {});
  if (!sound) {
    sound = context.createBuffer(1, Math.round(context.sampleRate * LONGEST), context.sampleRate);
    writeNeedle(sound.getChannelData(0), context.sampleRate);
  }
  const source = context.createBufferSource();
  const gain = context.createGain();
  source.buffer = sound;
  gain.gain.value = VOLUME;
  source.connect(gain).connect(context.destination);
  source.start();
  current = { source, gain };
}

/** Fades the effect out, when the music takes over or the player is closed. */
export function liftNeedle() {
  if (!context || !current) return;
  const { source, gain } = current;
  const end = context.currentTime + 0.6;
  current = null;
  gain.gain.setValueAtTime(gain.gain.value, context.currentTime);
  gain.gain.linearRampToValueAtTime(0, end);
  source.stop(end);
}
