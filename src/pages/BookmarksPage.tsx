import React, { useState } from 'react';
import {
  ArrowRight,
  BookmarkX,
  Check,
  CheckSquare,
  Copy,
  Download,
  FileCheck2,
  Printer,
  Square as UncheckedIcon,
  Volume2,
} from 'lucide-react';
import { UILabels } from '../data/i18n';
import { ALL_RECORDS } from '../data/records';
import { STATE_MAP } from '../data/states';
import {
  CORE_DOCUMENTS,
  calculateChecklistProgress,
  computeDocumentUnlocks,
} from '../utils/schemeLogic';
import { EDITORIAL_PHOTOS } from '../utils/sectorVisuals';
import { DocumentUnlockBarChart } from '../components/Charts';
import { CivicRecord } from '../types/jansetu';

interface BookmarksPageProps {
  labels: UILabels;
  bookmarks: string[];
  checklistState: Record<string, string[]>;
  ownedDocs: string[];
  speakingId: string | null;
  onToggleDoc: (docId: string) => void;
  onRemoveBookmark: (id: string) => void;
  onOpenDetail: (id: string) => void;
  onSpeakRecord: (record: CivicRecord) => void;
  onBrowseDirectory: () => void;
}

export const BookmarksPage: React.FC<BookmarksPageProps> = ({
  labels,
  bookmarks,
  checklistState,
  ownedDocs,
  speakingId,
  onToggleDoc,
  onRemoveBookmark,
  onOpenDetail,
  onSpeakRecord,
  onBrowseDirectory,
}) => {
  const [bannerError, setBannerError] = useState(false);
  const [copiedSlip, setCopiedSlip] = useState(false);

  const savedRecords = ALL_RECORDS.filter((r) => bookmarks.includes(r.id));

  const progressEntries = savedRecords.map((rec) => ({
    rec,
    progress: calculateChecklistProgress(rec, checklistState[rec.id] ?? []),
  }));

  const overallTotalSteps = progressEntries.reduce((acc, item) => acc + item.progress.total, 0);
  const overallDoneSteps = progressEntries.reduce((acc, item) => acc + item.progress.completed, 0);
  const overallPct =
    overallTotalSteps > 0 ? Math.round((overallDoneSteps / overallTotalSteps) * 100) : 0;

  const docUnlockSummary = computeDocumentUnlocks(ALL_RECORDS, ownedDocs);

  const readyDocsLabels = CORE_DOCUMENTS.filter((d) => ownedDocs.includes(d.id)).map(
    (d) => d.label
  );

  const buildPlanText = () =>
    [
      'JanSetu — Citizen Document Wallet & Jan Seva Kendra Prep Slip',
      `Generated: ${new Date().toLocaleDateString('en-IN')}`,
      `Documents Ready at Home (${ownedDocs.length}/${CORE_DOCUMENTS.length}): ${
        readyDocsLabels.length ? readyDocsLabels.join(', ') : 'None ticked yet'
      }`,
      `Schemes Unlocked: ${docUnlockSummary.readyCount} / ${ALL_RECORDS.length}`,
      `Checklist Progress: ${overallDoneSteps}/${overallTotalSteps} steps (${overallPct}%)`,
      '',
      ...progressEntries.map(({ rec, progress }) => {
        return [
          `• ${rec.title} (${rec.officialPortalName})`,
          `  Benefit/Mandate: ${rec.benefitOrMandate}`,
          `  Checklist Progress: ${progress.completed}/${progress.total} (${progress.percent}%)`,
          `  Next Pending Step: ${progress.nextStepTitle ?? 'All checklist steps completed'}`,
          `  Carry Documents: ${rec.requiredDocuments.join(', ')}`,
          '',
        ].join('\n');
      }),
    ].join('\n');

  const handleExportPlan = () => {
    const lines = buildPlanText();
    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jansetu-csc-prep-slip.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopySlip = async () => {
    try {
      await navigator.clipboard.writeText(buildPlanText());
      setCopiedSlip(true);
      setTimeout(() => setCopiedSlip(false), 2200);
    } catch {
      handleExportPlan();
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-8 space-y-8">
      {/* Documentary Photo Header */}
      <section className="rounded-2xl border border-stone-200 bg-white overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
              <FileCheck2 className="h-4 w-4" />
              <span>Document Wallet & Jan Seva Kendra Prep</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-[#0B192C]">
              {labels.bookmarksTitle}
            </h1>
            <p className="text-sm text-slate-600">{labels.bookmarksSubtitle}</p>

            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleExportPlan}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B192C] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Prep Slip (.txt)</span>
              </button>

              <button
                type="button"
                onClick={handleCopySlip}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B192C] hover:bg-stone-50 cursor-pointer"
              >
                {copiedSlip ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                    <span>Copied Visit Slip</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy CSC Slip</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-[#0B192C] hover:bg-stone-50 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print Checklist</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[210px] bg-[#0B192C]">
            {!bannerError ? (
              <img
                src={EDITORIAL_PHOTOS.familyWallet.src}
                alt={EDITORIAL_PHOTOS.familyWallet.alt}
                referrerPolicy="no-referrer"
                onError={() => setBannerError(true)}
                className="h-full w-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-6 text-white font-display">
                Family Document Folder
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/75 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 text-xs font-medium text-amber-100">
              Keep Aadhaar, Ration Card & Bank Passbook ready before visiting a CSC / e-Mitra center
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Document Wallet & Readiness Unlocks */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B192C]">
              My Document Wallet · मेरे दस्तावेज़
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Tick the documents you already hold at home to unlock matching Central and State schemes.
            </p>
          </div>
          <div className="rounded-xl border border-stone-200 bg-[#F7F5F0] px-4 py-2.5 text-right">
            <div className="text-[11px] font-medium text-slate-600">Schemes Unlocked</div>
            <div className="font-mono text-xl font-bold tabular-nums text-[#0F766E]">
              {docUnlockSummary.readyCount} / {ALL_RECORDS.length}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {CORE_DOCUMENTS.map((doc) => {
              const checked = ownedDocs.includes(doc.id);
              return (
                <button
                  key={doc.id}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => onToggleDoc(doc.id)}
                  className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    checked
                      ? 'border-[#0F766E] bg-emerald-50/70 text-[#0B192C]'
                      : 'border-stone-200 bg-[#F7F5F0]/60 text-slate-700 hover:bg-stone-100'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="h-4 w-4 text-[#0F766E] shrink-0" />
                  ) : (
                    <UncheckedIcon className="h-4 w-4 text-slate-400 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">{doc.label}</div>
                    <div className="text-[11px] text-slate-500 truncate">{doc.hindiLabel}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 rounded-xl border border-stone-200 bg-[#F7F5F0]/50 p-4">
            <DocumentUnlockBarChart
              docCounts={docUnlockSummary.docCounts}
              totalRecords={ALL_RECORDS.length}
            />
          </div>
        </div>
      </section>

      {savedRecords.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center">
          <h2 className="font-display text-xl font-bold text-[#0B192C]">
            No Saved Schemes Yet
          </h2>
          <p className="mt-2 max-w-md mx-auto text-sm text-slate-600">
            {labels.bookmarksEmpty}
          </p>
          <button
            type="button"
            onClick={onBrowseDirectory}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9A3412] cursor-pointer"
          >
            <span>{labels.heroPrimaryCta}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <>
          {/* Readiness Progress Chart Card */}
          <section className="rounded-2xl border border-stone-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0B192C]">
                  Application & Document Readiness Overview
                </h2>
                <p className="text-xs text-slate-600">
                  Progress across your {savedRecords.length} saved scheme(s) and compliance checklists.
                </p>
              </div>
              <div className="font-mono text-xl font-bold tabular-nums text-[#C2410C]">
                {overallDoneSteps}/{overallTotalSteps} steps ({overallPct}%)
              </div>
            </div>

            <div className="mt-4 h-3 w-full rounded-full bg-stone-100 overflow-hidden">
              <div
                style={{ width: `${overallPct}%` }}
                className="h-full bg-[#C2410C] transition-all duration-300"
              />
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {progressEntries.map(({ rec, progress }) => (
                <div
                  key={rec.id}
                  className="rounded-xl border border-stone-200 bg-[#F7F5F0]/70 p-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#0B192C] truncate">{rec.title}</span>
                    <span className="font-mono tabular-nums text-slate-700 shrink-0">
                      {progress.percent}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full rounded-full bg-stone-200 overflow-hidden">
                    <div
                      style={{ width: `${progress.percent}%` }}
                      className="h-full bg-[#0F766E]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Saved Items List */}
          <div className="space-y-4">
            {progressEntries.map(({ rec, progress }) => {
              const jurisdictionName =
                rec.jurisdiction === 'Central'
                  ? 'Government of India'
                  : STATE_MAP.get(rec.jurisdiction)?.name ?? rec.jurisdiction;

              return (
                <article
                  key={rec.id}
                  className="rounded-2xl border border-stone-200 bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-5"
                >
                  <div className="space-y-1.5">
                    <div className="text-xs text-slate-600">
                      <span className="font-semibold text-[#0F766E]">{jurisdictionName}</span> · {rec.sector} · {rec.officialPortalName}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0B192C]">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(rec.id)}
                        className="text-left hover:text-[#C2410C] cursor-pointer"
                      >
                        {rec.title}
                      </button>
                    </h3>
                    <p className="text-xs font-medium text-slate-700">
                      {progress.nextStepTitle
                        ? `Next step: ${progress.nextStepTitle}`
                        : 'All checklist steps completed — ready to verify on official portal'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSpeakRecord(rec)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        speakingId === rec.id
                          ? 'border-[#0B192C] bg-[#0B192C] text-white'
                          : 'border-[#C2410C] bg-[#FFF7ED] text-[#9A3412] hover:bg-[#FFEDD5]'
                      }`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>{speakingId === rec.id ? labels.stopBtn : labels.listenBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenDetail(rec.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B192C] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                    >
                      <span>Resume Checklist</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemoveBookmark(rec.id)}
                      aria-label={`Remove ${rec.title} from bookmarks`}
                      className="inline-flex items-center gap-1 rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 cursor-pointer"
                    >
                      <BookmarkX className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
