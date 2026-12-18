import type { Locale } from "./i18n";

/**
 * Child-facing narration using the browser's built-in speech synthesis
 * (the same approach the public NovaKidz site uses). Nothing is recorded,
 * stored or sent by this module; speech is only triggered by a child's tap.
 */

const speechLang: Record<Locale, string> = { en: "en-US", ar: "ar-SA", id: "id-ID" };

let muted = false;

export function isMuted() {
  return muted;
}

export function setMuted(value: boolean) {
  muted = value;
  if (value && typeof window !== "undefined" && window.speechSynthesis) {
    try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
  }
}

/** Stop any speech that is playing now. Safe to call when nothing is speaking or speech is unsupported. */
export function stopSpeech() {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
}

export function speak(text: string, locale: Locale) {
  if (muted || typeof window === "undefined" || !window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = speechLang[locale] ?? "en-US";
    utterance.rate = 0.55;
    utterance.pitch = 1.3;
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(utterance);
  } catch {
    /* Speech is optional: the screen still works through pictures. */
  }
}

/**
 * Speak, then call `onDone` once the speech has finished (plus a short gap).
 * `onend` is not fired reliably on every device, so a length-based fallback
 * timer also calls `onDone`; whichever comes first wins, and it runs once.
 * If nothing can be spoken (voice off, no speech support), `onDone` runs now.
 * Returns a function that cancels the pending `onDone`.
 */
export function speakThen(text: string, locale: Locale, onDone: () => void, gapMs = 300): () => void {
  let finished = false;
  let cancelled = false;
  let fallback: number | null = null;
  let gap: number | null = null;
  const finish = () => {
    if (finished || cancelled) return;
    finished = true;
    if (fallback !== null) window.clearTimeout(fallback);
    fallback = null;
    gap = window.setTimeout(() => { gap = null; if (!cancelled) onDone(); }, gapMs);
  };
  const cancel = () => {
    cancelled = true;
    if (fallback !== null) window.clearTimeout(fallback);
    if (gap !== null) window.clearTimeout(gap);
    fallback = null;
    gap = null;
  };
  if (muted || typeof window === "undefined" || !window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
    onDone();
    return cancel;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = speechLang[locale] ?? "en-US";
    utterance.rate = 0.55;
    utterance.pitch = 1.3;
    utterance.onend = finish;
    utterance.onerror = finish;
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(utterance);
    // About 150 ms per character at rate 0.55, never less than 2 s.
    fallback = window.setTimeout(finish, Math.max(2000, text.length * 150));
  } catch {
    onDone();
  }
  return cancel;
}

/** A short, gentle synthesised bird chirp (Web Audio API). No audio file is used. */
export function playBirdChirp(): number {
  if (muted || typeof window === "undefined") return 0;
  const AudioCtx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return 0;
  try {
    const context = new AudioCtx();
    const start = context.currentTime + 0.05;
    for (let index = 0; index < 3; index++) {
      const at = start + index * 0.28;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(2600, at);
      oscillator.frequency.exponentialRampToValueAtTime(4200, at + 0.09);
      oscillator.frequency.exponentialRampToValueAtTime(3000, at + 0.16);
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.08, at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.18);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(at);
      oscillator.stop(at + 0.2);
    }
    window.setTimeout(() => { try { void context.close(); } catch { /* ignore */ } }, 1500);
    return 950;
  } catch {
    return 0;
  }
}
