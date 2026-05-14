// Thin wrapper around the browser's Web Speech API (SpeechSynthesis) so the
// rest of the app can speak German without worrying about voice selection or
// browser quirks.

const VOICE_PREFERENCES = [
  // Prefer richer, more natural German voices when available
  /Google.*Deutsch/i,
  /Anna/i,
  /Petra/i,
  /Markus/i,
  /Microsoft.*German/i,
  /Deutsch/i,
];

let cachedVoice: SpeechSynthesisVoice | null = null;

function getGermanVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return null;
  }
  if (cachedVoice) return cachedVoice;

  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return null;

  const germanVoices = voices.filter(
    (v) => v.lang?.toLowerCase().startsWith("de"),
  );
  if (germanVoices.length === 0) return null;

  for (const pattern of VOICE_PREFERENCES) {
    const match = germanVoices.find((v) => pattern.test(v.name));
    if (match) {
      cachedVoice = match;
      return match;
    }
  }
  cachedVoice = germanVoices[0];
  return cachedVoice;
}

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (e: SpeechSynthesisErrorEvent) => void;
}

export function speakGerman(text: string, opts: SpeakOptions = {}): void {
  if (!isSpeechSupported()) return;
  const synth = window.speechSynthesis;

  // Always cancel anything currently queued so callers don't have to.
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "de-DE";
  utterance.rate = opts.rate ?? 0.95;
  utterance.pitch = opts.pitch ?? 1.0;

  const voice = getGermanVoice();
  if (voice) utterance.voice = voice;

  if (opts.onStart) utterance.onstart = opts.onStart;
  if (opts.onEnd) utterance.onend = opts.onEnd;
  if (opts.onError) utterance.onerror = opts.onError;

  synth.speak(utterance);
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
}

// Some browsers populate voices asynchronously. Call this once on app start so
// the voice list is warm by the time the user clicks "play".
export function warmUpVoices(): void {
  if (!isSpeechSupported()) return;
  // Touching getVoices triggers loading; the voiceschanged event will fire
  // once they're available.
  window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener?.("voiceschanged", () => {
    cachedVoice = null;
    getGermanVoice();
  });
}
