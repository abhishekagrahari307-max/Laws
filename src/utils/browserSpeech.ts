import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';

/**
 * Minimal constructor declarations for the browser Web Speech Recognition API
 * (adapted from web-speech.d.ts pattern).
 */
interface SpeechRecognitionResultAlternative {
  transcript: string;
}

interface SpeechRecognitionResultItem {
  0: SpeechRecognitionResultAlternative;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultItem>;
}

interface BrowserSpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type BrowserSpeechRecognitionConstructor = new () => BrowserSpeechRecognitionInstance;

declare global {
  interface Window {
    SpeechRecognition?: BrowserSpeechRecognitionConstructor;
    webkitSpeechRecognition?: BrowserSpeechRecognitionConstructor;
  }
}

const NO_VOICES: SpeechSynthesisVoice[] = [];
const getServerSnapshot = (): SpeechSynthesisVoice[] => NO_VOICES;

interface BrowserVoiceCatalog {
  subscribe: (onStoreChange: () => void) => () => void;
  getSnapshot: () => SpeechSynthesisVoice[];
}

let cachedCatalog: BrowserVoiceCatalog | null = null;

function getBrowserVoiceCatalog(): BrowserVoiceCatalog {
  if (cachedCatalog) return cachedCatalog;

  let snapshot: SpeechSynthesisVoice[] = NO_VOICES;
  const updateSnapshot = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      snapshot = NO_VOICES;
      return;
    }
    const next = window.speechSynthesis.getVoices();
    if (
      next.length !== snapshot.length ||
      next.some((v, idx) => v.voiceURI !== snapshot[idx]?.voiceURI)
    ) {
      snapshot = next;
    }
  };

  updateSnapshot();

  cachedCatalog = {
    subscribe(onStoreChange) {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return () => {};
      }
      const handler = () => {
        updateSnapshot();
        onStoreChange();
      };
      window.speechSynthesis.addEventListener?.('voiceschanged', handler);
      return () => {
        window.speechSynthesis.removeEventListener?.('voiceschanged', handler);
      };
    },
    getSnapshot() {
      updateSnapshot();
      return snapshot;
    },
  };

  return cachedCatalog;
}

/**
 * Reactive browser speech synthesis voices via React 19 `useSyncExternalStore`
 * (adapted from use-browser-voices.ts).
 */
export function useBrowserVoices(): SpeechSynthesisVoice[] {
  const catalog = getBrowserVoiceCatalog();
  return useSyncExternalStore(catalog.subscribe, catalog.getSnapshot, getServerSnapshot);
}

/**
 * Picks best available Indian Hindi (`hi-IN`) or Indian English (`en-IN` / `en-GB` / `en-US`) voice.
 */
export function pickPreferredLegalVoice(
  voices: SpeechSynthesisVoice[],
  targetLang: 'hi' | 'en'
): SpeechSynthesisVoice | undefined {
  if (voices.length === 0) return undefined;
  if (targetLang === 'hi') {
    return (
      voices.find((v) => v.lang.toLowerCase().startsWith('hi-in')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('hi'))
    );
  }
  return (
    voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en-gb')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en'))
  );
}

/**
 * Hook for 100% offline Read-Aloud (TTS) of Bare-Act sections, AI Study notes & Legal Drafts.
 */
export function useSpeechAloud() {
  const voices = useBrowserVoices();
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeakingId(null);
  }, [supported]);

  const speak = useCallback(
    (id: string, rawText: string, langHint: 'hi' | 'en' = 'en') => {
      if (!supported) return;
      if (speakingId === id) {
        window.speechSynthesis.cancel();
        setSpeakingId(null);
        return;
      }
      window.speechSynthesis.cancel();
      const cleaned = rawText.replace(/[#*_`~>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 3200);
      if (!cleaned) return;

      const utterance = new SpeechSynthesisUtterance(cleaned);
      const hasDevanagari = /[\u0900-\u097F]/.test(cleaned);
      const effectiveLang: 'hi' | 'en' = langHint === 'hi' || hasDevanagari ? 'hi' : 'en';
      utterance.lang = effectiveLang === 'hi' ? 'hi-IN' : 'en-IN';
      const preferred = pickPreferredLegalVoice(voices, effectiveLang);
      if (preferred) {
        utterance.voice = preferred;
      }
      utterance.rate = 0.96;
      utterance.onend = () => setSpeakingId((curr) => (curr === id ? null : curr));
      utterance.onerror = () => setSpeakingId((curr) => (curr === id ? null : curr));

      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
    },
    [speakingId, supported, voices]
  );

  return { supported, speakingId, speak, stop };
}

/**
 * Hook for hands-free Voice Dictation (`SpeechRecognition` / `webkitSpeechRecognition`)
 * in English (`en-IN`) or Hindi (`hi-IN`).
 */
export function useVoiceDictation(
  langHint: 'hi' | 'en',
  onTranscript: (text: string) => void
) {
  const [listening, setListening] = useState(false);
  const Ctor =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : undefined;
  const supported = Boolean(Ctor);

  const toggleListening = useCallback(() => {
    if (!Ctor) return;
    if (listening) {
      setListening(false);
      return;
    }
    try {
      const rec = new Ctor();
      rec.lang = langHint === 'hi' ? 'hi-IN' : 'en-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (ev) => {
        const text = ev.results?.[0]?.[0]?.transcript?.trim();
        if (text) onTranscript(text);
      };
      rec.onerror = () => setListening(false);
      rec.onend = () => setListening(false);
      setListening(true);
      rec.start();
    } catch {
      setListening(false);
    }
  }, [Ctor, langHint, listening, onTranscript]);

  return { supported, listening, toggleListening };
}
