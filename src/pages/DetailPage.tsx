import React, { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  CheckCircle2,
  Circle,
  ExternalLink,
  FileCheck2,
  FileText,
  Landmark,
  Square,
  Volume2,
} from 'lucide-react';
import { CivicRecord } from '../types/jansetu';
import { UILabels } from '../data/i18n';
import { STATE_MAP } from '../data/states';
import { SECTOR_VISUALS } from '../utils/sectorVisuals';
import {
  calculateChecklistProgress,
  evaluateEligibility,
} from '../utils/schemeLogic';

interface DetailPageProps {
  record: CivicRecord;
  labels: UILabels;
  easyMode: boolean;
  isBookmarked: boolean;
  completedSteps: string[];
  isSpeaking: boolean;
  onBack: () => void;
  onToggleBookmark: (id: string) => void;
  onToggleStep: (recordId: string, stepId: string) => void;
  onSpeak: (record: CivicRecord, rate: number) => void;
  onStopAudio: () => void;
  onAskAiAboutRecord: (record: CivicRecord) => void;
}

export const DetailPage: React.FC<DetailPageProps> = ({
  record,
  labels,
  easyMode,
  isBookmarked,
  completedSteps,
  isSpeaking,
  onBack,
  onToggleBookmark,
  onToggleStep,
  onSpeak,
  onStopAudio,
  onAskAiAboutRecord,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [speechRate, setSpeechRate] = useState<number>(1);
  const [imgFailed, setImgFailed] = useState(false);

  const jurisdictionName =
    record.jurisdiction === 'Central'
      ? 'Government of India (Central)'
      : STATE_MAP.get(record.jurisdiction)?.name ?? record.jurisdiction;

  const sectorMeta = SECTOR_VISUALS[record.sector];
  const eligibility = evaluateEligibility(record, answers);
  const progress = calculateChecklistProgress(record, completedSteps);

  return (
    <div className="mx-auto max-w-[1140px] px-6 py-8 space-y-8">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B192C] hover:text-[#C2410C] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{labels.backToDirectory}</span>
        </button>

        <div className="text-xs font-mono text-slate-500">
          Verified {record.lastVerified}
        </div>
      </div>

      {/* Photographic Hero Banner + Main Header */}
      <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <div className="relative h-56 sm:h-64 w-full bg-[#0B192C] overflow-hidden">
          {!imgFailed ? (
            <img
              src={sectorMeta.image}
              alt={sectorMeta.alt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#0B192C] text-white font-display text-xl">
              {record.sector}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/95 via-[#0B192C]/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
            <div className="flex flex-wrap items-center gap-2 text-xs text-amber-300 font-semibold">
              <span>{jurisdictionName}</span>
              <span aria-hidden="true">·</span>
              <span>{record.sector}</span>
              <span aria-hidden="true">·</span>
              <span>{sectorMeta.simpleHindi}</span>
            </div>
            <div className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-white">
              {record.benefitOrMandate}
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#0B192C] text-balance">
            {record.title}
          </h1>
          {record.hindiTitle && (
            <p className="mt-1 text-base font-semibold text-[#0F766E]">
              {record.hindiTitle}
            </p>
          )}
          <p className="mt-1 text-xs font-medium text-slate-500">{record.ministry}</p>

          <p className={`mt-4 leading-relaxed text-slate-700 max-w-3xl ${easyMode ? 'text-lg' : 'text-base'}`}>
            {record.summary}
          </p>

          {/* 3-Step Visual How-To-Apply Strip */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl border border-stone-200 bg-[#F7F5F0] p-4">
            <div className="flex items-start gap-3">
              <FileCheck2 className="h-5 w-5 text-[#C2410C] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#0B192C]">Step 1 · Keep Documents Ready</div>
                <div className="mt-0.5 text-xs text-slate-700">
                  {record.requiredDocuments.slice(0, 2).join(', ')}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:border-l sm:border-stone-300 sm:pl-4">
              <Landmark className="h-5 w-5 text-[#0F766E] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#0B192C]">Step 2 · Apply via Official Portal / CSC</div>
                <div className="mt-0.5 text-xs text-slate-700">
                  {record.officialPortalName}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 sm:border-l sm:border-stone-300 sm:pl-4">
              <BadgeCheck className="h-5 w-5 text-[#15803D] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#0B192C]">Step 3 · Direct Benefit / Status</div>
                <div className="mt-0.5 text-xs text-slate-700">
                  {record.deadlineOrCadence}
                </div>
              </div>
            </div>
          </div>

          {/* Official Link + Audio Toolbar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-5">
            <div className="flex flex-wrap items-center gap-2.5">
              {isSpeaking ? (
                <button
                  type="button"
                  onClick={onStopAudio}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B192C] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  <span>{labels.stopBtn}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSpeak(record, speechRate)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#9A3412] cursor-pointer"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>{labels.listenBtn}</span>
                </button>
              )}

              <div className="inline-flex items-center rounded-lg border border-stone-200 bg-[#F7F5F0] p-0.5 text-xs">
                {[0.85, 1, 1.2].map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setSpeechRate(rate)}
                    className={`px-2.5 py-1 rounded-md font-mono tabular-nums cursor-pointer ${
                      speechRate === rate
                        ? 'bg-white text-[#0B192C] font-bold shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onToggleBookmark(record.id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold cursor-pointer ${
                  isBookmarked
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : 'border-stone-300 bg-white text-[#0B192C] hover:bg-stone-50'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                <span>{isBookmarked ? labels.bookmarkSaved : labels.bookmarkSave}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={record.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:underline"
              >
                <span>{record.officialPortalName}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => onAskAiAboutRecord(record)}
                className="text-sm font-semibold text-[#C2410C] hover:underline cursor-pointer"
              >
                Ask AI Advisor →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Interactive Eligibility & Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Eligibility Checker */}
        <section className="lg:col-span-6 rounded-2xl border border-stone-200 bg-white p-6 space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B192C]">
              {labels.eligibilityTitle}
            </h2>
            <ul className="mt-3 space-y-1.5 text-sm text-slate-700 list-disc pl-5">
              {record.eligibilitySummary.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
          </div>

          <div className="border-t border-stone-200 pt-4 space-y-4">
            {record.eligibilityQuiz.map((q) => (
              <div key={q.id} className="space-y-2">
                <div className="text-sm font-semibold text-[#0B192C]">{q.question}</div>
                <div className="flex flex-wrap gap-2">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: opt.value }))
                        }
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#C2410C] bg-[#C2410C] text-white'
                            : 'border-stone-200 bg-[#F7F5F0] text-[#0B192C] hover:bg-stone-200/70'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-stone-200 pt-4">
            {eligibility.status === 'unanswered' && (
              <div className="rounded-lg border border-stone-200 bg-[#F7F5F0] p-3 text-xs text-slate-700">
                Answer {eligibility.totalQuestions - eligibility.answeredCount} more question(s) above to check eligibility.
              </div>
            )}
            {eligibility.status === 'eligible' && (
              <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-900">
                <div className="font-bold">Likely Eligible</div>
                <p className="mt-1">
                  Based on your answers, you meet the core criteria. Proceed with the action checklist and verify on {record.officialPortalName}.
                </p>
              </div>
            )}
            {eligibility.status === 'conditional' && (
              <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
                <div className="font-bold">Eligible Once Pre-Conditions Are Met</div>
                <ul className="mt-1 list-disc pl-4 space-y-0.5">
                  {eligibility.notes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              </div>
            )}
            {eligibility.status === 'ineligible' && (
              <div className="rounded-lg border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900">
                <div className="font-bold">May Not Qualify Under Standard Criteria</div>
                <ul className="mt-1 list-disc pl-4 space-y-0.5">
                  {eligibility.notes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Action Checklist & Documents */}
        <section className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-[#0B192C]">
                {labels.checklistTitle}
              </h2>
              <span className="font-mono text-xs font-bold tabular-nums text-[#0F766E]">
                {progress.completed}/{progress.total} ({progress.percent}%)
              </span>
            </div>

            <div className="mt-3 h-2 w-full rounded-full bg-stone-100 overflow-hidden">
              <div
                style={{ width: `${progress.percent}%` }}
                className="h-full bg-[#0F766E] transition-all duration-300"
              />
            </div>

            <div className="mt-5 space-y-3">
              {record.actionSteps.map((step) => {
                const done = completedSteps.includes(step.id);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => onToggleStep(record.id, step.id)}
                    className={`w-full text-left flex items-start gap-3 rounded-xl border p-3.5 transition-colors cursor-pointer ${
                      done
                        ? 'border-emerald-300 bg-emerald-50/50'
                        : 'border-stone-200 bg-white hover:bg-[#F7F5F0]/60'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 text-[#0F766E] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="h-5 w-5 text-stone-300 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div
                        className={`text-sm font-semibold ${
                          done ? 'line-through text-slate-500' : 'text-[#0B192C]'
                        }`}
                      >
                        {step.title}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-600">{step.detail}</p>
                      {step.documentRequired && (
                        <p className="mt-1 text-[11px] font-semibold text-[#C2410C]">
                          Document: {step.documentRequired}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#0B192C] flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#C2410C]" />
              <span>{labels.documentsTitle}</span>
            </h2>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {record.requiredDocuments.map((doc) => (
                <li
                  key={doc}
                  className="rounded-lg border border-stone-200 bg-[#F7F5F0] px-3 py-2 text-xs font-semibold text-[#0B192C]"
                >
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};
