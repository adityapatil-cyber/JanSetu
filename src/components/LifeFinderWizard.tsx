import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Square, Volume2 } from 'lucide-react';
import { ALL_RECORDS } from '../data/records';
import { UILabels } from '../data/i18n';
import { STATE_MAP } from '../data/states';
import { CivicRecord, LanguageCode } from '../types/jansetu';
import {
  CITIZEN_PERSONAS,
  CitizenPersonaId,
  matchRecordsForPersona,
} from '../utils/schemeLogic';

interface LifeFinderWizardProps {
  language: LanguageCode;
  selectedState: string;
  easyMode: boolean;
  speakingId: string | null;
  onSpeakText: (id: string, title: string, text: string) => void;
  onStopAudio: () => void;
  onOpenDetail: (id: string) => void;
  onExplorePersonaInDirectory: (query: string) => void;
  labels: UILabels;
}

export const LifeFinderWizard: React.FC<LifeFinderWizardProps> = ({
  language,
  selectedState,
  easyMode,
  speakingId,
  onSpeakText,
  onStopAudio,
  onOpenDetail,
  onExplorePersonaInDirectory,
  labels,
}) => {
  const [selectedPersona, setSelectedPersona] = useState<CitizenPersonaId>('farmer');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const matched = matchRecordsForPersona(ALL_RECORDS, selectedPersona, selectedState);
  const activePersonaMeta = CITIZEN_PERSONAS.find((p) => p.id === selectedPersona)!;
  const activeStateName =
    selectedState !== 'ALL' ? STATE_MAP.get(selectedState)?.name : 'All India';

  const summaryAudioId = `wizard-${selectedPersona}-${selectedState}`;
  const topMatched = matched.slice(0, 3);
  const summaryScript = `${activePersonaMeta.title} (${activePersonaMeta.hindiTitle}) in ${activeStateName}. ${matched.length} matching government schemes found. Top schemes: ${topMatched
    .map((r) => `${r.title}: ${r.benefitOrMandate}`)
    .join('. ')}.`;

  const showHindiPrimary = language === 'hi' || easyMode;

  return (
    <section
      aria-label="Visual scheme finder by life stage"
      className="mx-auto max-w-[1320px] px-6"
    >
      <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
              Tap Your Photo Card · अपनी श्रेणी चुनें
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B192C]">
              Who Are You Checking For Today?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              No typing needed — tap a photo to see matching Central and {activeStateName} benefits and hear them read aloud.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {speakingId === summaryAudioId ? (
              <button
                type="button"
                onClick={onStopAudio}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B192C] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <Square className="h-3.5 w-3.5 fill-current" />
                <span>{labels.stopBtn}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onSpeakText(summaryAudioId, activePersonaMeta.title, summaryScript)
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9A3412] transition-colors cursor-pointer"
              >
                <Volume2 className="h-4 w-4" />
                <span>Listen to Matches ({matched.length})</span>
              </button>
            )}
          </div>
        </div>

        {/* 6 Visual Photo Tiles */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {CITIZEN_PERSONAS.map((persona) => {
            const isSelected = persona.id === selectedPersona;
            const imgFailed = failedImages[persona.id];

            return (
              <button
                key={persona.id}
                type="button"
                onClick={() => setSelectedPersona(persona.id)}
                aria-pressed={isSelected}
                className={`group relative overflow-hidden rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] ${
                  isSelected
                    ? 'border-[#C2410C] ring-2 ring-[#C2410C]/30'
                    : 'border-stone-200 hover:border-stone-400'
                }`}
              >
                <div className="relative aspect-[4/3] w-full bg-[#0B192C] overflow-hidden">
                  {!imgFailed ? (
                    <img
                      src={persona.image}
                      alt={persona.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [persona.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#0B192C] p-3 text-center text-xs font-semibold text-white">
                      {persona.title}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/90 via-[#0B192C]/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 text-white">
                    <div className="font-display text-sm font-bold leading-tight">
                      {showHindiPrimary ? persona.hindiTitle : persona.title}
                    </div>
                    <div className="text-[11px] text-amber-200/95 truncate mt-0.5">
                      {showHindiPrimary ? persona.title : persona.hindiTitle}
                    </div>
                  </div>
                </div>

                <div
                  className={`px-2.5 py-2 text-[11px] leading-snug ${
                    isSelected
                      ? 'bg-[#FFF7ED] text-[#9A3412] font-semibold'
                      : 'bg-white text-slate-600'
                  }`}
                >
                  {persona.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Matched Benefits Output Strip */}
        <div className="mt-6 border-t border-stone-200 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="text-sm font-semibold text-[#0B192C]">
              {matched.length} Verified Schemes & Compliances for{' '}
              <span className="text-[#C2410C]">
                {activePersonaMeta.title} ({activePersonaMeta.hindiTitle})
              </span>{' '}
              in {activeStateName}
            </div>
            <button
              type="button"
              onClick={() =>
                onExplorePersonaInDirectory(activePersonaMeta.keywords[0] || '')
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
            >
              <span>See all {matched.length} in Directory</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topMatched.map((rec: CivicRecord) => {
              const recSpeakId = `wizard-rec-${rec.id}`;
              const isRecSpeaking = speakingId === recSpeakId;
              return (
                <div
                  key={rec.id}
                  className="rounded-xl border border-stone-200 bg-[#F7F5F0]/70 p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs text-slate-600">
                      <span className="font-semibold text-[#0F766E]">
                        {rec.jurisdiction === 'Central'
                          ? 'Central Govt'
                          : STATE_MAP.get(rec.jurisdiction)?.name ?? rec.jurisdiction}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span>{rec.sector}</span>
                    </div>

                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#0B192C] leading-snug">
                      {rec.title}
                    </h3>
                    {rec.hindiTitle && (
                      <p className="mt-0.5 text-xs font-medium text-slate-600">
                        {rec.hindiTitle}
                      </p>
                    )}

                    <div className="mt-2.5 text-sm font-bold text-[#C2410C]">
                      {rec.benefitOrMandate}
                    </div>
                    <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                      {rec.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-200 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        isRecSpeaking
                          ? onStopAudio()
                          : onSpeakText(
                              recSpeakId,
                              rec.title,
                              `${rec.title}. ${rec.benefitOrMandate}. ${rec.summary}`
                            )
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                        isRecSpeaking
                          ? 'border-[#0B192C] bg-[#0B192C] text-white'
                          : 'border-stone-300 bg-white text-slate-800 hover:bg-stone-50'
                      }`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>{isRecSpeaking ? labels.stopBtn : labels.listenBtn}</span>
                    </button>

                    <div className="flex items-center gap-3">
                      <a
                        href={rec.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open official website for ${rec.title}`}
                        className="text-xs font-medium text-slate-600 hover:text-[#0B192C] inline-flex items-center gap-1"
                      >
                        <span>.gov.in</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onOpenDetail(rec.id)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#0B192C] hover:text-[#C2410C] cursor-pointer"
                      >
                        <span>{labels.viewGuide}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
