import React, { useState } from 'react';
import { ArrowRight, Calculator, Square, Volume2 } from 'lucide-react';
import { ALL_RECORDS } from '../data/records';
import { UILabels } from '../data/i18n';
import { STATE_MAP } from '../data/states';
import { LifeFinderWizard } from '../components/LifeFinderWizard';
import {
  AgeGroup,
  CITIZEN_PERSONAS,
  CitizenPersonaId,
  IncomeTier,
  estimateAnnualBenefits,
} from '../utils/schemeLogic';
import { SECTOR_VISUALS } from '../utils/sectorVisuals';
import { LanguageCode, SectorCategory } from '../types/jansetu';

interface FinderPageProps {
  labels: UILabels;
  language: LanguageCode;
  selectedState: string;
  easyMode: boolean;
  speakingId: string | null;
  onSpeakText: (id: string, title: string, text: string) => void;
  onStopAudio: () => void;
  onOpenDetail: (id: string) => void;
  onExploreSector: (sector: SectorCategory) => void;
  onExplorePersonaInDirectory: (query: string) => void;
}

const ALL_SECTORS: { sector: SectorCategory; subtitle: string }[] = [
  { sector: 'Agriculture', subtitle: 'PM-KISAN, solar pumps, crop & farmer grants' },
  { sector: 'Healthcare', subtitle: '₹5L Ayushman cover, state health cards' },
  { sector: 'Education', subtitle: 'NSP scholarships, student credit & APAAR' },
  { sector: 'MSME & Business', subtitle: 'MUDRA loans, Vishwakarma, Udyam' },
  { sector: 'Women & Child', subtitle: 'Monthly cash aid, Sukanya Samriddhi' },
  { sector: 'Social Security', subtitle: 'Old-age pensions, EPFO, ration & welfare' },
  { sector: 'Housing & Urban', subtitle: 'PM Awas housing grant & rooftop solar' },
  { sector: 'Taxation & Legal', subtitle: 'GST returns, ITR, FSSAI & statutory rules' },
];

export const FinderPage: React.FC<FinderPageProps> = ({
  labels,
  language,
  selectedState,
  easyMode,
  speakingId,
  onSpeakText,
  onStopAudio,
  onOpenDetail,
  onExploreSector,
  onExplorePersonaInDirectory,
}) => {
  const [persona, setPersona] = useState<CitizenPersonaId>('farmer');
  const [incomeTier, setIncomeTier] = useState<IncomeTier>('under-2.5l');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('adult');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const estimate = estimateAnnualBenefits(ALL_RECORDS, {
    persona,
    incomeTier,
    stateCode: selectedState,
    ageGroup,
  });

  const activeStateName =
    selectedState !== 'ALL' ? STATE_MAP.get(selectedState)?.name : 'All India';
  const estimatorAudioId = `estimator-${persona}-${incomeTier}-${ageGroup}-${selectedState}`;
  const isSpeakingEstimate = speakingId === estimatorAudioId;

  return (
    <div className="space-y-12 pb-16 pt-8">
      {/* Page Header */}
      <section className="mx-auto max-w-[1320px] px-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
          Guided Scheme Discovery · नागरिक योजना खोज एवं लाभ अनुमान
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#0B192C]">
          Scheme Finder & Household Benefit Estimator
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Tap your visual household category, calculate estimated yearly rupee benefits and insurance protection in{' '}
          {activeStateName}, or explore any of the 8 official civic sectors.
        </p>
      </section>

      {/* Interactive Photo-Tile Visual Scheme Finder */}
      <LifeFinderWizard
        language={language}
        selectedState={selectedState}
        easyMode={easyMode}
        speakingId={speakingId}
        onSpeakText={onSpeakText}
        onStopAudio={onStopAudio}
        onOpenDetail={onOpenDetail}
        onExplorePersonaInDirectory={onExplorePersonaInDirectory}
        labels={labels}
      />

      {/* Household Benefit Estimator Calculator */}
      <section
        aria-label="Household annual benefit estimator"
        className="mx-auto max-w-[1320px] px-6"
      >
        <div className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                <Calculator className="h-4 w-4" />
                <span>Household Benefit Calculator · परिवार लाभ कैलकुलेटर</span>
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#0B192C]">
                Estimate Your Annual Government Benefit Value
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Select your role, household income range, and age group to calculate potential Central + {activeStateName} support.
              </p>
            </div>

            {isSpeakingEstimate ? (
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
                  onSpeakText(estimatorAudioId, 'Benefit Estimate', estimate.speechSummary)
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D5F59] transition-colors cursor-pointer"
              >
                <Volume2 className="h-4 w-4" />
                <span>Listen to Estimate</span>
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Inputs */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  1. Primary Citizen Role
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {CITIZEN_PERSONAS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPersona(p.id)}
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                        persona === p.id
                          ? 'border-[#C2410C] bg-[#FFF7ED] text-[#9A3412]'
                          : 'border-stone-200 bg-[#F7F5F0]/60 text-slate-700 hover:bg-stone-100'
                      }`}
                    >
                      {p.title}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  2. Annual Household Income
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'under-2.5l', label: 'Under ₹2.5 Lakh' },
                      { id: '2.5l-5l', label: '₹2.5L – ₹5 Lakh' },
                      { id: '5l-10l', label: '₹5L – ₹10 Lakh' },
                      { id: 'above-10l', label: 'Above ₹10 Lakh' },
                    ] as { id: IncomeTier; label: string }[]
                  ).map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setIncomeTier(tier.id)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        incomeTier === tier.id
                          ? 'border-[#0B192C] bg-[#0B192C] text-white'
                          : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-50'
                      }`}
                    >
                      {tier.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  3. Age Bracket
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'youth', label: '18 – 25 Youth' },
                      { id: 'adult', label: '26 – 59 Adult' },
                      { id: 'senior', label: '60+ Senior' },
                    ] as { id: AgeGroup; label: string }[]
                  ).map((grp) => (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => setAgeGroup(grp.id)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        ageGroup === grp.id
                          ? 'border-[#0F766E] bg-[#0F766E] text-white'
                          : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-50'
                      }`}
                    >
                      {grp.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Output Metrics & Matching List */}
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-stone-200 bg-[#FFF7ED] p-4">
                  <div className="text-[11px] font-semibold text-[#9A3412]">
                    Est. Annual Cash / Support
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#C2410C]">
                    ₹{estimate.annualCashTotalInr.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[11px] text-slate-600">per year recurring</div>
                </div>

                <div className="rounded-xl border border-stone-200 bg-emerald-50/70 p-4">
                  <div className="text-[11px] font-semibold text-[#0F766E]">
                    Grants & Health Cover
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0F766E]">
                    ₹{estimate.oneTimeGrantOrCoverTotalInr.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[11px] text-slate-600">one-time / coverage value</div>
                </div>

                <div className="rounded-xl border border-stone-200 bg-[#F7F5F0] p-4">
                  <div className="text-[11px] font-semibold text-slate-600">
                    Matching Programs
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0B192C]">
                    {estimate.matchedCount}
                  </div>
                  <div className="text-[11px] text-slate-600">in {activeStateName}</div>
                </div>
              </div>

              <div className="rounded-xl border border-stone-200 divide-y divide-stone-100">
                {estimate.breakdown.length === 0 ? (
                  <div className="p-4 text-xs text-slate-600">
                    No direct cash/grant programs match the highest income bracket filter; adjust income tier or explore Business/Taxation schemes.
                  </div>
                ) : (
                  estimate.breakdown.slice(0, 5).map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs"
                    >
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onOpenDetail(item.id)}
                          className="font-bold text-[#0B192C] hover:text-[#C2410C] text-left cursor-pointer"
                        >
                          {item.title}
                        </button>
                        <div className="text-[11px] text-slate-500">
                          {item.jurisdiction === 'Central'
                            ? 'Central Govt'
                            : STATE_MAP.get(item.jurisdiction)?.name ?? item.jurisdiction}{' '}
                          · {item.benefitOrMandate}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono font-bold tabular-nums text-[#0F766E]">
                          {item.annualCashInr > 0
                            ? `₹${item.annualCashInr.toLocaleString('en-IN')}/yr`
                            : `₹${item.oneTimeOrCoverInr.toLocaleString('en-IN')}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenDetail(item.id)}
                          className="font-semibold text-[#C2410C] hover:underline cursor-pointer"
                        >
                          Guide →
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full 8-Sector Photographic Pathways Grid */}
      <section className="mx-auto max-w-[1320px] px-6">
        <div className="mb-5">
          <h2 className="font-display text-2xl font-bold text-[#0B192C]">
            Explore All 8 Official Citizen Sectors
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Select any visual pathway to open verified Central and State schemes in the Directory.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ALL_SECTORS.map((item) => {
            const visual = SECTOR_VISUALS[item.sector];
            const imgFailed = failedImages[item.sector];
            return (
              <button
                key={item.sector}
                type="button"
                onClick={() => onExploreSector(item.sector)}
                className="group text-left rounded-2xl border border-stone-200 bg-white overflow-hidden hover:border-[#C2410C] transition-colors cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B192C]">
                  {!imgFailed ? (
                    <img
                      src={visual.image}
                      alt={visual.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.sector]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-4 text-center text-sm font-bold text-white">
                      {item.sector}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/85 via-[#0B192C]/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                    <div className="text-[11px] font-semibold text-amber-300">
                      {visual.simpleHindi}
                    </div>
                    <h3 className="font-display text-lg font-bold leading-snug text-white">
                      {item.sector}
                    </h3>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between gap-2 text-xs text-slate-600 font-medium">
                  <span>{item.subtitle}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C2410C] shrink-0" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
