import React, { useRef, useState } from 'react';
import { Mic, MicOff, RotateCcw, Search } from 'lucide-react';
import { UILabels } from '../data/i18n';
import { STATE_MAP } from '../data/states';
import { ALL_RECORDS } from '../data/records';
import { filterCivicRecords } from '../utils/schemeLogic';
import { startVoiceRecognition } from '../utils/voiceInput';
import {
  CivicRecord,
  LanguageCode,
  RecordKind,
  SectorCategory,
} from '../types/jansetu';
import { RecordCard } from '../components/RecordCard';

interface DirectoryPageProps {
  labels: UILabels;
  language: LanguageCode;
  easyMode: boolean;
  selectedState: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  kindFilter: 'all' | RecordKind;
  onKindFilterChange: (k: 'all' | RecordKind) => void;
  sectorFilter: 'all' | SectorCategory;
  onSectorFilterChange: (s: 'all' | SectorCategory) => void;
  onlySelectedState: boolean;
  onOnlySelectedStateChange: (v: boolean) => void;
  bookmarks: string[];
  speakingId: string | null;
  onToggleBookmark: (id: string) => void;
  onSpeakRecord: (record: CivicRecord) => void;
  onOpenDetail: (id: string) => void;
}

const SECTORS: SectorCategory[] = [
  'Agriculture',
  'Healthcare',
  'Education',
  'MSME & Business',
  'Women & Child',
  'Social Security',
  'Taxation & Legal',
  'Housing & Urban',
];

export const DirectoryPage: React.FC<DirectoryPageProps> = ({
  labels,
  language,
  easyMode,
  selectedState,
  searchQuery,
  onSearchChange,
  kindFilter,
  onKindFilterChange,
  sectorFilter,
  onSectorFilterChange,
  onlySelectedState,
  onOnlySelectedStateChange,
  bookmarks,
  speakingId,
  onToggleBookmark,
  onSpeakRecord,
  onOpenDetail,
}) => {
  const [listeningMic, setListeningMic] = useState(false);
  const [micNote, setMicNote] = useState<string | null>(null);
  const stopMicRef = useRef<(() => void) | null>(null);

  const filtered = filterCivicRecords(ALL_RECORDS, {
    query: searchQuery,
    kind: kindFilter,
    sector: sectorFilter,
    stateCode: selectedState,
    onlySelectedState,
  });

  const activeStateName =
    selectedState !== 'ALL' ? STATE_MAP.get(selectedState)?.name : null;

  const kindTabs: { id: 'all' | RecordKind; label: string }[] = [
    { id: 'all', label: labels.filterAll },
    { id: 'central-scheme', label: labels.filterCentral },
    { id: 'state-scheme', label: labels.filterState },
    { id: 'policy', label: labels.filterPolicies },
    { id: 'compliance', label: labels.filterCompliances },
  ];

  const handleReset = () => {
    onSearchChange('');
    onKindFilterChange('all');
    onSectorFilterChange('all');
    onOnlySelectedStateChange(false);
  };

  const handleToggleMic = () => {
    if (listeningMic) {
      stopMicRef.current?.();
      setListeningMic(false);
      return;
    }
    setMicNote(null);
    setListeningMic(true);
    stopMicRef.current = startVoiceRecognition({
      language,
      onTranscript: (text) => {
        onSearchChange(text);
        setListeningMic(false);
      },
      onError: (msg) => {
        setMicNote(msg);
        setListeningMic(false);
      },
      onEnd: () => {
        setListeningMic(false);
      },
    });
  };

  return (
    <div className="mx-auto max-w-[1320px] px-6 py-8 space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#0B192C]">
          {labels.directoryTitle}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">{labels.directorySubtitle}</p>
      </div>

      {/* Filter & Voice Search Bar */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative flex items-center">
            <Search
              className="absolute left-3 h-4 w-4 text-slate-400 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={labels.searchPlaceholder}
              aria-label={labels.searchPlaceholder}
              className="w-full rounded-xl border border-stone-300 bg-white pl-9 pr-24 py-2 text-sm text-[#0B192C] placeholder:text-slate-400 focus:border-[#C2410C] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleToggleMic}
              aria-label={listeningMic ? 'Stop voice search' : 'Speak to search directory'}
              className={`absolute right-1.5 inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                listeningMic
                  ? 'bg-[#C2410C] text-white'
                  : 'bg-[#F7F5F0] text-[#0B192C] hover:bg-amber-100'
              }`}
            >
              {listeningMic ? (
                <>
                  <MicOff className="h-3.5 w-3.5" />
                  <span>Listening</span>
                </>
              ) : (
                <>
                  <Mic className="h-3.5 w-3.5 text-[#C2410C]" />
                  <span>Speak</span>
                </>
              )}
            </button>
          </div>

          <div className="md:col-span-3">
            <select
              value={sectorFilter}
              onChange={(e) => onSectorFilterChange(e.target.value as 'all' | SectorCategory)}
              aria-label="Filter by sector"
              className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-[#0B192C] focus:border-[#C2410C] focus:outline-none"
            >
              <option value="all">All Sectors</option>
              {SECTORS.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex items-center justify-between gap-2">
            {activeStateName ? (
              <button
                type="button"
                onClick={() => onOnlySelectedStateChange(!onlySelectedState)}
                className={`w-full rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer ${
                  onlySelectedState
                    ? 'border-[#C2410C] bg-[#C2410C] text-white'
                    : 'border-stone-300 bg-[#F7F5F0] text-[#0B192C] hover:bg-stone-200/70'
                }`}
              >
                {onlySelectedState
                  ? `Showing ${activeStateName} Only`
                  : `Central + ${activeStateName}`}
              </button>
            ) : (
              <div className="w-full rounded-xl border border-stone-200 bg-[#F7F5F0] px-3 py-2 text-xs font-medium text-slate-700 text-center">
                All India Scope
              </div>
            )}
          </div>
        </div>

        {micNote && (
          <div className="text-xs font-medium text-amber-900">{micNote}</div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-3">
          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F7F5F0] p-1">
            {kindTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onKindFilterChange(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  kindFilter === tab.id
                    ? 'bg-white text-[#0B192C] font-bold shadow-xs'
                    : 'text-slate-600 hover:text-[#0B192C]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-600">
            <span className="font-mono tabular-nums font-semibold text-[#0B192C]">
              {filtered.length} {filtered.length === 1 ? 'record' : 'records'}
            </span>
            {(searchQuery || kindFilter !== 'all' || sectorFilter !== 'all' || onlySelectedState) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 font-semibold text-[#C2410C] hover:underline cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center">
          <h2 className="font-display text-xl font-bold text-[#0B192C]">
            No matching schemes or compliances found
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Try clearing your search filter or switching your State/UT scope to include Central Government schemes.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#9A3412] cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div
          className={`grid gap-6 ${
            easyMode ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filtered.map((rec) => (
            <RecordCard
              key={rec.id}
              record={rec}
              isBookmarked={bookmarks.includes(rec.id)}
              isSpeaking={speakingId === rec.id}
              easyMode={easyMode}
              onToggleBookmark={onToggleBookmark}
              onSpeak={onSpeakRecord}
              onOpenDetail={onOpenDetail}
              labels={labels}
            />
          ))}
        </div>
      )}
    </div>
  );
};
