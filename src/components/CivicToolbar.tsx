import React from 'react';
import { Eye, Globe, MapPin, Square, Volume2 } from 'lucide-react';
import { INDIA_STATES_AND_UTS } from '../data/states';
import { SUPPORTED_LANGUAGES, UILabels } from '../data/i18n';
import { LanguageCode } from '../types/jansetu';
import { VoiceEngineMode } from '../utils/audio';

interface CivicToolbarProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  selectedState: string;
  onStateChange: (code: string) => void;
  voiceMode: VoiceEngineMode;
  onVoiceModeChange: (mode: VoiceEngineMode) => void;
  easyMode: boolean;
  onEasyModeChange: (v: boolean) => void;
  speakingTitle: string | null;
  onStopAudio: () => void;
  audioNotice: string | null;
  labels: UILabels;
}

export const CivicToolbar: React.FC<CivicToolbarProps> = ({
  language,
  onLanguageChange,
  selectedState,
  onStateChange,
  voiceMode,
  onVoiceModeChange,
  easyMode,
  onEasyModeChange,
  speakingTitle,
  onStopAudio,
  audioNotice,
  labels,
}) => {
  return (
    <section
      aria-label="Personalization, easy visual mode, and audio controls"
      className="border-b border-stone-200 bg-[#EFECE4]/70"
    >
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 px-6 py-2.5">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {/* State Selector */}
          <div className="flex items-center gap-2 min-w-0 max-w-full">
            <MapPin className="h-4 w-4 text-[#C2410C] shrink-0" aria-hidden="true" />
            <label htmlFor="global-state-select" className="text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
              {labels.myStateLabel}
            </label>
            <select
              id="global-state-select"
              value={selectedState}
              onChange={(e) => onStateChange(e.target.value)}
              className="min-w-0 max-w-[190px] sm:max-w-none truncate rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-[#C2410C] focus:outline-none"
            >
              <option value="ALL">All India (Central + All States)</option>
              {INDIA_STATES_AND_UTS.map((st) => (
                <option key={st.code} value={st.code}>
                  {st.name}
                </option>
              ))}
            </select>
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-2 min-w-0 max-w-full">
            <Globe className="h-4 w-4 text-[#0F766E] shrink-0" aria-hidden="true" />
            <label htmlFor="global-lang-select" className="text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0">
              {labels.languageLabel}
            </label>
            <select
              id="global-lang-select"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              className="min-w-0 max-w-[190px] sm:max-w-none rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-900 focus:border-[#0F766E] focus:outline-none"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName} ({lang.englishName})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Easy Pictorial Mode Toggle */}
          <button
            type="button"
            onClick={() => onEasyModeChange(!easyMode)}
            aria-pressed={easyMode}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              easyMode
                ? 'border-[#0F766E] bg-[#0F766E] text-white'
                : 'border-stone-300 bg-white text-slate-800 hover:bg-stone-50'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{easyMode ? 'Easy Visual Mode: ON' : 'Easy Visual Mode'}</span>
          </button>

          {/* Voice Mode Segmented Control */}
          <div className="flex items-center gap-1.5">
            <Volume2 className="h-4 w-4 text-slate-600 shrink-0 hidden sm:inline" aria-hidden="true" />
            <div className="inline-flex rounded-lg border border-stone-300 bg-white p-0.5">
              <button
                type="button"
                onClick={() => onVoiceModeChange('browser')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  voiceMode === 'browser'
                    ? 'bg-[#0B192C] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {labels.voiceFree}
              </button>
              <button
                type="button"
                onClick={() => onVoiceModeChange('neural')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  voiceMode === 'neural'
                    ? 'bg-[#0B192C] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {labels.voiceHD}
              </button>
            </div>
          </div>

          {speakingTitle && (
            <button
              type="button"
              onClick={onStopAudio}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C2410C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#9A3412] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Square className="h-3 w-3 fill-current" />
              <span className="max-w-[160px] truncate">{labels.stopBtn}: {speakingTitle}</span>
            </button>
          )}
        </div>
      </div>

      {audioNotice && (
        <div className="mx-auto max-w-[1320px] px-6 pb-2 text-xs text-amber-900 font-medium">
          {audioNotice}
        </div>
      )}
    </section>
  );
};
