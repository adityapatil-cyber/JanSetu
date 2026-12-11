import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Landmark,
  Mic,
  MicOff,
  Search,
  Square,
  Volume2,
} from 'lucide-react';
import { UILabels } from '../data/i18n';
import { STATE_MAP } from '../data/states';
import { ALL_RECORDS } from '../data/records';
import { EDITORIAL_PHOTOS } from '../utils/sectorVisuals';
import { startVoiceRecognition } from '../utils/voiceInput';
import { LanguageCode, PageRoute } from '../types/jansetu';

interface OverviewPageProps {
  labels: UILabels;
  language: LanguageCode;
  selectedState: string;
  easyMode: boolean;
  bookmarkCount: number;
  speakingId: string | null;
  onSpeakText: (id: string, title: string, text: string) => void;
  onStopAudio: () => void;
  onNavigate: (page: PageRoute) => void;
  onVoiceSearchNavigate: (query: string) => void;
}

interface PortalDestinationCard {
  route: PageRoute;
  title: string;
  hindiSubtitle: string;
  description: string;
  cta: string;
  image: string;
  alt: string;
  badgeText: string;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  labels,
  language,
  selectedState,
  easyMode,
  bookmarkCount,
  speakingId,
  onSpeakText,
  onStopAudio,
  onNavigate,
  onVoiceSearchNavigate,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);
  const [failedCards, setFailedCards] = useState<Record<string, boolean>>({});
  const [heroQuery, setHeroQuery] = useState('');
  const [listeningMic, setListeningMic] = useState(false);
  const [micNote, setMicNote] = useState<string | null>(null);
  const stopMicRef = useRef<(() => void) | null>(null);

  const complianceCount = ALL_RECORDS.filter(
    (r) => r.kind === 'compliance' || r.sector === 'Taxation & Legal'
  ).length;
  const activeStateInfo = selectedState !== 'ALL' ? STATE_MAP.get(selectedState) : null;
  const introAudioText = `${labels.heroTitle} ${labels.heroSubtitle}`;

  const destinations: PortalDestinationCard[] = [
    {
      route: 'finder',
      title: 'Scheme Finder & Benefit Calculator',
      hindiSubtitle: 'योजना खोजें व लाभ राशि जानें',
      description:
        'Tap your photo card (Farmer, Woman, Student, Shopkeeper, Senior) and calculate your estimated yearly benefits.',
      cta: 'Open Scheme Finder',
      image: '/src/assets/images/sector_agriculture_india_1796320162271.jpg',
      alt: 'Indian farmer beside a solar-powered irrigation pump in sunlit farmland',
      badgeText: 'Guided + Estimator',
    },
    {
      route: 'directory',
      title: 'Complete Schemes Directory',
      hindiSubtitle: 'केंद्र व राज्यों की पूरी सूची',
      description:
        'Filter all verified Central Ministry programs, State benefits, and National Policies with step-by-step checklists.',
      cta: 'Browse Directory',
      image: '/src/assets/images/sector_education_youth_1796320162557.jpg',
      alt: 'Indian students studying with laptops inside a bright public library',
      badgeText: `${ALL_RECORDS.length} Official Guides`,
    },
    {
      route: 'compliances',
      title: 'Tax, GST & Business Compliances',
      hindiSubtitle: 'जीएसटी, इनकम टैक्स व उद्यम नियम',
      description:
        'Check monthly GSTR-1/3B, ITR deadlines, EPFO/ESIC thresholds, Udyam MSME registration, and FSSAI licensing.',
      cta: 'View Compliance Calendar',
      image: EDITORIAL_PHOTOS.complianceShopkeeper.src,
      alt: EDITORIAL_PHOTOS.complianceShopkeeper.alt,
      badgeText: `${complianceCount} Statutory Rules`,
    },
    {
      route: 'states',
      title: 'All 36 States & UTs Explorer',
      hindiSubtitle: 'अपने राज्य के पोर्टल व तुलना देखें',
      description:
        'Switch your State/UT of belonging, compare any two states side-by-side, and tap official citizen helpline numbers.',
      cta: 'Explore 36 States',
      image: '/src/assets/images/sector_housing_solar_1796321059823.jpg',
      alt: 'Modern Indian family home with rooftop solar panels in clear daylight',
      badgeText: '28 States · 8 UTs',
    },
    {
      route: 'bookmarks',
      title: 'My Document Wallet & CSC Prep',
      hindiSubtitle: 'मेरा दस्तावेज़ बटुआ व कार्ययोजना',
      description:
        'Tick the documents you already hold at home, track saved scheme steps, and print a Jan Seva Kendra prep slip.',
      cta: 'Open My Wallet',
      image: EDITORIAL_PHOTOS.familyWallet.src,
      alt: EDITORIAL_PHOTOS.familyWallet.alt,
      badgeText: `${bookmarkCount} Saved Plans`,
    },
    {
      route: 'sync',
      title: 'Analytics & Live .gov.in Sync',
      hindiSubtitle: 'पोर्टल स्थिति व क्षेत्रीय आंकड़े',
      description:
        'Inspect sector coverage charts and run live HTTP health verification checks across official government portals.',
      cta: 'Inspect Live Sync',
      image: EDITORIAL_PHOTOS.civicHall.src,
      alt: EDITORIAL_PHOTOS.civicHall.alt,
      badgeText: '12 Live .gov.in Portals',
    },
  ];

  const handleToggleHeroMic = () => {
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
        setHeroQuery(text);
        setListeningMic(false);
        onVoiceSearchNavigate(text);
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
    <div className="space-y-12 pb-16">
      {/* Documentary Hero with Realistic Jan Seva Kendra Kiosk Photo */}
      <section className="relative overflow-hidden bg-[#0B192C] text-white">
        {!heroImgError && (
          <img
            src={EDITORIAL_PHOTOS.cscKiosk.src}
            alt={EDITORIAL_PHOTOS.cscKiosk.alt}
            referrerPolicy="no-referrer"
            onError={() => setHeroImgError(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/95 via-[#0B192C]/85 to-[#0B192C]/65"
        />

        <div className="relative mx-auto max-w-[1320px] px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-wide text-amber-300">
                {labels.heroEyebrow}
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.1] text-white text-balance">
                {labels.heroTitle}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
                {labels.heroSubtitle}
              </p>

              {/* Speak or Type Quick Search */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onVoiceSearchNavigate(heroQuery);
                }}
                className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-2xl"
              >
                <div className="relative flex-1 flex items-center">
                  <Search
                    className="absolute left-3.5 h-4 w-4 text-slate-400 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Speak or type: Farmer, Ladki Bahin, GST, Scholarship..."
                    aria-label="Search schemes by typing or speaking"
                    className="w-full rounded-xl border border-white/20 bg-white/95 pl-10 pr-24 py-3 text-sm text-[#0B192C] placeholder:text-slate-500 focus:border-[#C2410C] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleToggleHeroMic}
                    aria-label={listeningMic ? 'Stop voice search' : 'Speak to search schemes'}
                    className={`absolute right-2 inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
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

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9A3412] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{labels.heroPrimaryCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              {micNote && (
                <p className="mt-2 text-xs text-amber-200 font-medium">{micNote}</p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('finder')}
                  className="inline-flex items-center gap-2 rounded-lg bg-white text-[#0B192C] px-4 py-2 text-xs sm:text-sm font-semibold hover:bg-amber-50 transition-colors cursor-pointer"
                >
                  <Compass className="h-4 w-4 text-[#C2410C]" />
                  <span>Open Scheme Finder</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('advisor')}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <span>{labels.heroSecondaryCta}</span>
                </button>

                {speakingId === 'hero-intro' ? (
                  <button
                    type="button"
                    onClick={onStopAudio}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B192C] cursor-pointer"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                    <span>{labels.stopBtn}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSpeakText('hero-intro', 'JanSetu Overview', introAudioText)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/50 bg-amber-400/15 px-4 py-2 text-xs sm:text-sm font-semibold text-amber-200 hover:bg-amber-400/25 transition-colors cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>{labels.listenBtn} (Page Audio)</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Civic Summary Card */}
            <div className="lg:col-span-4 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <Landmark className="h-4 w-4" />
                <span>Verified Official Index</span>
              </div>
              <div className="font-display text-xl font-bold text-white">
                {activeStateInfo
                  ? `${activeStateInfo.name} + Central Ministries`
                  : 'All 28 States, 8 UTs & Union Ministries'}
              </div>
              <p className="text-xs leading-relaxed text-slate-200">
                {activeStateInfo
                  ? `Nodal Authority: ${activeStateInfo.nodalDepartment} · Citizen Helpline: ${activeStateInfo.helpline}`
                  : 'Organized across dedicated portals for scheme discovery, tax compliances, state exploration, and your personal document wallet.'}
              </p>
              <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs">
                <span className="text-slate-300">{ALL_RECORDS.length} Official Records</span>
                <button
                  type="button"
                  onClick={() => onNavigate('states')}
                  className="font-semibold text-amber-300 hover:underline cursor-pointer"
                >
                  Change State →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean 4-Column KPI Strip */}
      <section className="mx-auto max-w-[1320px] px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('directory')}
            className="text-left rounded-2xl border border-stone-200 bg-white p-5 hover:border-[#C2410C] transition-colors cursor-pointer"
          >
            <div className="text-xs font-semibold text-slate-500">{labels.kpiTotalRecords}</div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0B192C]">
              {ALL_RECORDS.length}
            </div>
            <div className="mt-1 text-xs text-slate-600">Curated .gov.in entries →</div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('states')}
            className="text-left rounded-2xl border border-stone-200 bg-white p-5 hover:border-[#C2410C] transition-colors cursor-pointer"
          >
            <div className="text-xs font-semibold text-slate-500">{labels.kpiStatesCovered}</div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#C2410C]">
              36 / 36
            </div>
            <div className="mt-1 text-xs text-slate-600">28 States + 8 Union Territories →</div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('compliances')}
            className="text-left rounded-2xl border border-stone-200 bg-white p-5 hover:border-[#0F766E] transition-colors cursor-pointer"
          >
            <div className="text-xs font-semibold text-slate-500">{labels.kpiCompliances}</div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0B192C]">
              {complianceCount}
            </div>
            <div className="mt-1 text-xs text-slate-600">GST, ITR, Udyam, EPFO, FSSAI →</div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('bookmarks')}
            className="text-left rounded-2xl border border-stone-200 bg-white p-5 hover:border-[#0F766E] transition-colors cursor-pointer"
          >
            <div className="text-xs font-semibold text-slate-500">{labels.kpiSavedPlans}</div>
            <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0F766E]">
              {bookmarkCount}
            </div>
            <div className="mt-1 text-xs text-slate-600">Document Wallet & CSC slip →</div>
          </button>
        </div>
      </section>

      {/* Organized 6 Photographic Destination Hub Grid */}
      <section className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
              Organized Citizen Portals · अलग-अलग विभाग और सेवाएं
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B192C]">
              Choose a Dedicated JanSetu Section
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Every service now lives on its own focused page — tap any section below to open it cleanly.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => {
            const imgFailed = failedCards[dest.route];
            return (
              <button
                key={dest.route}
                type="button"
                onClick={() => onNavigate(dest.route)}
                className="group text-left rounded-2xl border border-stone-200 bg-white overflow-hidden hover:border-[#C2410C] transition-colors flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B192C]">
                    {!imgFailed ? (
                      <img
                        src={dest.image}
                        alt={dest.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedCards((prev) => ({ ...prev, [dest.route]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-4 text-white font-display text-lg font-bold">
                        {dest.title}
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/90 via-[#0B192C]/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <div className="text-[11px] font-semibold text-amber-300">
                        {easyMode ? dest.hindiSubtitle : dest.badgeText}
                      </div>
                      <h3 className="mt-0.5 font-display text-xl font-bold leading-snug text-white">
                        {dest.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5">
                    {!easyMode && (
                      <div className="text-xs font-medium text-[#0F766E] mb-1.5">
                        {dest.hindiSubtitle}
                      </div>
                    )}
                    <p className="text-sm text-slate-600 leading-relaxed">{dest.description}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-bold text-[#C2410C]">
                  <span>{dest.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
