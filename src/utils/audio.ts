import { getBcp47ForLanguage } from '../data/i18n';
import { LanguageCode } from '../types/jansetu';

export type VoiceEngineMode = 'browser' | 'neural';

class JanSetuAudioController {
  private currentAudio: HTMLAudioElement | null = null;
  private onEndCallback: (() => void) | null = null;

  stop() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.src = '';
      this.currentAudio = null;
    }
    if (this.onEndCallback) {
      this.onEndCallback();
      this.onEndCallback = null;
    }
  }

  async speak(options: {
    text: string;
    language: LanguageCode;
    mode: VoiceEngineMode;
    rate?: number;
    onEnd?: () => void;
    onFallback?: (msg: string) => void;
  }): Promise<void> {
    this.stop();
    this.onEndCallback = options.onEnd ?? null;
    const rate = options.rate ?? 1;

    if (options.mode === 'neural') {
      try {
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: options.text,
            language: options.language,
          }),
        });
        const data = await res.json();
        if (res.ok && data.audioBase64) {
          const audio = new Audio(`data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`);
          audio.playbackRate = rate;
          this.currentAudio = audio;
          audio.onended = () => {
            this.currentAudio = null;
            this.onEndCallback?.();
            this.onEndCallback = null;
          };
          audio.onerror = () => {
            this.currentAudio = null;
            this.speakWithBrowser(options.text, options.language, rate);
          };
          await audio.play();
          return;
        }
        options.onFallback?.(
          data.error || 'HD Voice unavailable; playing via Free Browser Speech.'
        );
      } catch {
        options.onFallback?.('HD Voice unavailable; playing via Free Browser Speech.');
      }
    }

    this.speakWithBrowser(options.text, options.language, rate);
  }

  private speakWithBrowser(text: string, language: LanguageCode, rate: number) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.onEndCallback?.();
      this.onEndCallback = null;
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const bcp47 = getBcp47ForLanguage(language);
    utterance.lang = bcp47;
    utterance.rate = rate;

    const voices = window.speechSynthesis.getVoices();
    const matched =
      voices.find((v) => v.lang.toLowerCase() === bcp47.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(language.toLowerCase())) ||
      voices.find((v) => v.lang.toLowerCase().includes('in'));
    if (matched) {
      utterance.voice = matched;
    }

    utterance.onend = () => {
      this.onEndCallback?.();
      this.onEndCallback = null;
    };
    utterance.onerror = () => {
      this.onEndCallback?.();
      this.onEndCallback = null;
    };

    window.speechSynthesis.speak(utterance);
  }
}

export const audioController = new JanSetuAudioController();
