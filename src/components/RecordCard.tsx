import React, { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  ExternalLink,
  FileCheck2,
  Landmark,
  Volume2,
} from 'lucide-react';
import { CivicRecord } from '../types/jansetu';
import { UILabels } from '../data/i18n';
import { STATE_MAP } from '../data/states';
import { SECTOR_VISUALS } from '../utils/sectorVisuals';

interface RecordCardProps {
  record: CivicRecord;
  isBookmarked: boolean;
  isSpeaking: boolean;
  easyMode?: boolean;
  onToggleBookmark: (id: string) => void;
  onSpeak: (record: CivicRecord) => void;
  onOpenDetail: (id: string) => void;
  labels: UILabels;
}

const KIND_LABELS: Record<CivicRecord['kind'], string> = {
  'central-scheme': 'Central Scheme',
  'state-scheme': 'State / UT Scheme',
  policy: 'National Policy',
  compliance: 'Statutory Compliance',
};

export const RecordCard: React.FC<RecordCardProps> = ({
  record,
  isBookmarked,
  isSpeaking,
  easyMode = false,
  onToggleBookmark,
  onSpeak,
  onOpenDetail,
  labels,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const jurisdictionName =
    record.jurisdiction === 'Central'
      ? 'Government of India'
      : STATE_MAP.get(record.jurisdiction)?.name ?? record.jurisdiction;

  const sectorMeta = SECTOR_VISUALS[record.sector];
  const stepOne = record.requiredDocuments[0] || 'Aadhaar / Basic ID';
  const stepTwo = record.officialPortalName;
  const stepThree = record.benefitOrMandate;

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white transition-colors hover:border-stone-300">
      <div>
        {/* Full-bleed Sector Photo Header with Benefit Scrim */}
        <button
          type="button"
          onClick={() => onOpenDetail(record.id)}
          className="relative block aspect-[16/9] w-full overflow-hidden bg-[#0B192C] text-left cursor-pointer group"
        >
          {!imgFailed ? (
            <img
              src={sectorMeta.image}
              alt={sectorMeta.alt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#0B192C] p-4 text-sm font-semibold text-white">
              {record.sector}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/95 via-[#0B192C]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 text-white">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-amber-300">
              {easyMode ? `${sectorMeta.simpleHindi} · ${record.sector}` : record.sector}
            </div>
            <div
              className={`mt-0.5 font-display font-bold leading-snug text-white ${
                easyMode ? 'text-lg' : 'text-base'
              }`}
            >
              {record.benefitOrMandate}
            </div>
          </div>
        </button>

        <div className="p-5">
          {/* Zero-pill metadata line with clean typographic separators */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
            <span className="font-bold text-[#C2410C]">{KIND_LABELS[record.kind]}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#0B192C]">{jurisdictionName}</span>
            <span aria-hidden="true">·</span>
            <span>{record.deadlineOrCadence}</span>
          </div>

          <h3
            className={`mt-2 font-display font-bold leading-snug text-[#0B192C] ${
              easyMode ? 'text-xl' : 'text-lg'
            }`}
          >
            <button
              type="button"
              onClick={() => onOpenDetail(record.id)}
              className="text-left hover:text-[#C2410C] transition-colors cursor-pointer"
            >
              {record.title}
            </button>
          </h3>

          {record.hindiTitle && (
            <p className={`mt-0.5 font-medium text-[#0F766E] ${easyMode ? 'text-sm' : 'text-xs'}`}>
              {record.hindiTitle}
            </p>
          )}

          <p className="mt-1 text-xs font-medium text-slate-500">{record.ministry}</p>

          <p
            className={`mt-2.5 leading-relaxed text-slate-700 ${
              easyMode ? 'text-sm' : 'text-sm line-clamp-3'
            }`}
          >
            {record.summary}
          </p>

          {/* 3-Step Pictorial Process Strip */}
          <div
            className={`mt-4 grid grid-cols-3 gap-2 rounded-xl border border-stone-200 bg-[#F7F5F0]/80 ${
              easyMode ? 'p-3' : 'p-2.5'
            }`}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1 text-[11px] font-bold text-[#0B192C]">
                <FileCheck2 className="h-3.5 w-3.5 text-[#C2410C] shrink-0" />
                <span>1. Keep ID</span>
              </div>
              <div className="mt-0.5 text-[11px] text-slate-700 truncate" title={stepOne}>
                {stepOne}
              </div>
            </div>

            <div className="min-w-0 border-l border-stone-200 pl-2">
              <div className="flex items-center gap-1 text-[11px] font-bold text-[#0B192C]">
                <Landmark className="h-3.5 w-3.5 text-[#0F766E] shrink-0" />
                <span>2. Apply</span>
              </div>
              <div className="mt-0.5 text-[11px] text-slate-700 truncate" title={stepTwo}>
                {stepTwo}
              </div>
            </div>

            <div className="min-w-0 border-l border-stone-200 pl-2">
              <div className="flex items-center gap-1 text-[11px] font-bold text-[#0B192C]">
                <BadgeCheck className="h-3.5 w-3.5 text-[#15803D] shrink-0" />
                <span>3. Receive</span>
              </div>
              <div className="mt-0.5 text-[11px] text-slate-700 truncate" title={stepThree}>
                {stepThree}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-5 pb-5 pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSpeak(record)}
            aria-label={`${labels.listenBtn} ${record.title}`}
            className={`inline-flex items-center gap-1.5 rounded-lg border font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              easyMode ? 'px-3.5 py-2 text-sm' : 'px-3 py-1.5 text-xs'
            } ${
              isSpeaking
                ? 'border-[#0B192C] bg-[#0B192C] text-white'
                : 'border-[#C2410C] bg-[#FFF7ED] text-[#9A3412] hover:bg-[#FFEDD5]'
            }`}
          >
            <Volume2 className="h-3.5 w-3.5" />
            <span>{isSpeaking ? labels.stopBtn : labels.listenBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(record.id)}
            aria-label={`${isBookmarked ? labels.bookmarkSaved : labels.bookmarkSave} ${record.title}`}
            className={`inline-flex items-center gap-1.5 rounded-lg border font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              easyMode ? 'px-3.5 py-2 text-sm' : 'px-2.5 py-1.5 text-xs'
            } ${
              isBookmarked
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                : 'border-stone-300 bg-white text-slate-700 hover:bg-stone-50'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
            <span>{isBookmarked ? labels.bookmarkSaved : labels.bookmarkSave}</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={record.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0B192C] whitespace-nowrap"
          >
            <span>{record.officialPortalName}</span>
            <ExternalLink className="h-3 w-3" />
          </a>

          <button
            type="button"
            onClick={() => onOpenDetail(record.id)}
            className={`inline-flex items-center gap-1 font-bold text-[#0B192C] hover:text-[#C2410C] whitespace-nowrap cursor-pointer ${
              easyMode ? 'text-sm' : 'text-xs'
            }`}
          >
            <span>{labels.viewGuide}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
