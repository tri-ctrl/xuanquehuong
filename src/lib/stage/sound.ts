let context: AudioContext | undefined;
export function unlock() {
  try {
    context ??= new AudioContext();
    if (context.state === 'suspended') void context.resume().catch(() => {});
  } catch {
    /* Text results are always available. */
  }
}
function play(notes: number[], step: number) {
  try {
    const ctx = context;
    if (!ctx || ctx.state !== 'running') return;
    notes.forEach((hz, i) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + i * step;
      oscillator.frequency.value = hz;
      gain.gain.setValueAtTime(0.07, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + step * 2);
      oscillator.connect(gain).connect(ctx.destination);
      oscillator.start(start);
      oscillator.stop(start + step * 2);
    });
  } catch {
    /* The device may disconnect mid-game. */
  }
}
export function roll(duration: number) {
  unlock();
  const beat = () => play([390], 0.055);
  const timer = window.setInterval(beat, 115);
  window.setTimeout(() => clearInterval(timer), duration * 1000);
}
export function celebrate() {
  play([523, 659, 784, 1047, 1318, 1568], 0.13);
}
export function announce(n: number, winner: boolean) {
  if (winner) celebrate();
  else play([659, 988], 0.11);
  try {
    const voice = speechSynthesis
      .getVoices()
      .find((v) => v.localService && /^vi(-|$)/i.test(v.lang));
    if (!voice) return;
    speechSynthesis.cancel();
    const message = new SpeechSynthesisUtterance(String(n));
    message.lang = voice.lang;
    message.voice = voice;
    speechSynthesis.speak(message);
  } catch {
    /* No local speech service. */
  }
}
