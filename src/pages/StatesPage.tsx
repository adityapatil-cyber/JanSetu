import React, { useState } from 'react';
import {
  ArrowLeftRight,
  Check,
  ExternalLink,
  MapPin,
  Phone,
  Search,
  Square,
  Volume2,
} from 'lucide-react';
import { INDIA_STATES_AND_UTS, STATE_MAP } from '../data/states';
import { ALL_RECORDS } from '../data/records';
import { UILabels } from '../data/i18n';
import {
  buildStateComparisonSummary,
  computeRegionCoverage,
} from '../utils/schemeLogic';
import { RegionalStatesChart } from '../components/Charts';
import { IndiaRegionMap } from '../components/IndiaRegionMap';
import { RegionName } from '../types/jansetu';

interface StatesPageProps {
  labels: UILabels;
  selectedState: string;
  speakingId: string | null;
  onSpeakText: (id: string, title: string, text: string) => void;
  onStopAudio: () => void;
  onSelectMyState: (code: string) => void;
  onBrowseStateSchemes: (code: string) => void;
  onOpenDetail: (id: string) => void;
}

export const StatesPage: React.FC<StatesPageProps> = ({
  labels,
  selectedState,
  speakingId,
  onSpeakText,
  onStopAudio,
  onSelectMyState,
  onBrowseStateSchemes,
  onOpenDetail,
}) => {
  const [regionFilter, setRegionFilter] = useState<'All' | RegionName>('All');
  const [query, setQuery] = useState('');
  const [compareA, setCompareA] = useState<string>(
    selectedState !== 'ALL' && STATE_MAP.has(selectedState) ? selectedState : 'MH'
  );
  const [compareB, setCompareB] = useState<string>('TN');

  const regionCoverage = computeRegionCoverage(INDIA_STATES_AND_UTS, ALL_RECORDS);

  const visibleStates = INDIA_STATES_AND_UTS.filter((st) => {
    if (regionFilter !== 'All' && st.region !== regionFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        st.name.toLowerCase().includes(q) ||
        st.capital.toLowerCase().includes(q) ||
        st.code.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const stateObjA = STATE_MAP.get(compareA) ?? INDIA_STATES_AND_UTS[0];
  const stateObjB = STATE_MAP.get(compareB) ?? INDIA_STATES_AND_UTS[1];
  const comparison = buildStateComparisonSummary(ALL_RECORDS, stateObjA, stateObjB);

  return (
    <div className="mx-auto max-w-[1320px] px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#0B192C]">
            {labels.statesTitle}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
            {labels.statesSubtitle}
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any State, UT, or capital..."
            aria-label="Search State or Union Territory"
            className="w-full rounded-xl border border-stone-300 bg-white pl-9 pr-3 py-2 text-sm text-[#0B192C] placeholder:text-slate-400 focus:border-[#C2410C] focus:outline-none"
          />
        </div>
      </div>

      {/* Interactive India Zone Map + Regional Coverage Bars */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B192C]">
              Interactive India Regional Selector (28 States + 8 UTs)
            </h2>
            <p className="text-xs text-slate-600">
              Tap a geographic zone on the map or zone bar below to filter regional portals and citizen helplines.
            </p>
          </div>
          {regionFilter !== 'All' && (
            <button
              type="button"
              onClick={() => setRegionFilter('All')}
              className="text-xs font-bold text-[#C2410C] hover:underline cursor-pointer"
            >
              Show All Regions
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4">
            <IndiaRegionMap
              activeRegion={regionFilter}
              onSelectRegion={setRegionFilter}
              onQuickSelectState={(code) => onBrowseStateSchemes(code)}
            />
          </div>
          <div className="lg:col-span-8">
            <RegionalStatesChart
              data={regionCoverage}
              activeRegion={regionFilter}
              onSelectRegion={setRegionFilter}
            />
          </div>
        </div>
      </section>

      {/* Side-by-Side State Scheme Comparison Tool */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="flex items-center gap-2">
            <ArrowLeftRight className="h-5 w-5 text-[#C2410C]" />
            <div>
              <h2 className="font-display text-xl font-bold text-[#0B192C]">
                Compare Any Two States or Union Territories
              </h2>
              <p className="text-xs text-slate-600">
                Inspect regional welfare schemes, nodal helplines, and Central coverage side by side.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <select
              value={compareA}
              onChange={(e) => setCompareA(e.target.value)}
              aria-label="Select first state to compare"
              className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 font-semibold text-[#0B192C]"
            >
              {INDIA_STATES_AND_UTS.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>
            <span className="font-bold text-slate-500">vs</span>
            <select
              value={compareB}
              onChange={(e) => setCompareB(e.target.value)}
              aria-label="Select second state to compare"
              className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 font-semibold text-[#0B192C]"
            >
              {INDIA_STATES_AND_UTS.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            { state: comparison.stateA, records: comparison.stateARecords },
            { state: comparison.stateB, records: comparison.stateBRecords },
          ].map(({ state, records }) => (
            <div
              key={state.code}
              className="rounded-xl border border-stone-200 bg-[#F7F5F0]/70 p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs text-slate-500">
                    {state.region} · Capital: {state.capital}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B192C]">
                    {state.name}
                  </h3>
                </div>
                <span className="font-mono text-xs font-bold text-[#0F766E]">
                  {records.length} State + {comparison.centralCount} Central
                </span>
              </div>

              <div className="text-xs text-slate-700">
                Helpline: <span className="font-mono font-semibold">{state.helpline}</span> · Portal:{' '}
                <a
                  href={state.officialPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#C2410C] hover:underline"
                >
                  {state.officialPortal.replace(/^https?:\/\//, '')}
                </a>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-stone-200">
                {records.map((rec) => (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => onOpenDetail(rec.id)}
                    className="w-full text-left flex items-center justify-between gap-3 rounded-lg bg-white border border-stone-200 px-3 py-2 text-xs hover:border-[#C2410C] cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-[#0B192C] truncate">{rec.title}</div>
                      <div className="text-[11px] text-slate-500 truncate">{rec.benefitOrMandate}</div>
                    </div>
                    <span className="font-bold text-[#C2410C] whitespace-nowrap shrink-0">
                      Guide →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* States & UTs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleStates.map((st) => {
          const isCurrent = selectedState === st.code;
          const stateRecordCount = ALL_RECORDS.filter(
            (r) => r.jurisdiction === st.code
          ).length;
          const speakKey = `state-info-${st.code}`;
          const isSpeakingState = speakingId === speakKey;

          return (
            <article
              key={st.code}
              className={`rounded-2xl border p-5 flex flex-col justify-between transition-colors ${
                isCurrent
                  ? 'border-[#C2410C] bg-[#FFF7ED]/70'
                  : 'border-stone-200 bg-white hover:border-stone-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                  <span>
                    {st.region} · Capital: {st.capital}
                  </span>
                  <span className="font-mono font-bold text-[#0B192C]">{st.code}</span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-[#0B192C]">
                  {st.name}
                </h3>

                <p className="mt-1 text-xs text-slate-600">{st.nodalDepartment}</p>

                <div className="mt-3 space-y-1.5 text-xs text-slate-700">
                  <a
                    href={`tel:${st.helpline.replace(/[^\d+]/g, '')}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E] hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Tap to Call Helpline: {st.helpline}</span>
                  </a>
                  <div className="font-mono tabular-nums font-semibold text-[#0B192C]">
                    {stateRecordCount} State + 16 Central Records
                  </div>
                </div>

                <div className="mt-2 text-xs text-slate-500">
                  Focus: {st.focusSectors.join(' · ')}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectMyState(st.code)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isCurrent
                        ? 'border-[#C2410C] bg-[#C2410C] text-white'
                        : 'border-stone-300 bg-white text-[#0B192C] hover:bg-stone-50'
                    }`}
                  >
                    {isCurrent ? <Check className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />}
                    <span>{isCurrent ? 'My State' : 'Set as My State'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      isSpeakingState
                        ? onStopAudio()
                        : onSpeakText(
                            speakKey,
                            st.name,
                            `${st.name}. Capital ${st.capital}. Citizen Helpline ${st.helpline}. Nodal portal: ${st.nodalDepartment}. Focus sectors: ${st.focusSectors.join(', ')}.`
                          )
                    }
                    aria-label={`${labels.listenBtn} ${st.name}`}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      isSpeakingState
                        ? 'border-[#0B192C] bg-[#0B192C] text-white'
                        : 'border-stone-300 bg-white text-slate-700 hover:bg-stone-50'
                    }`}
                  >
                    {isSpeakingState ? (
                      <Square className="h-3 w-3 fill-current" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" />
                    )}
                    <span>{isSpeakingState ? labels.stopBtn : labels.listenBtn}</span>
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={st.officialPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#0B192C]"
                  >
                    <span>Portal</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onBrowseStateSchemes(st.code)}
                    className="text-xs font-bold text-[#C2410C] hover:underline cursor-pointer"
                  >
                    View Schemes →
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
