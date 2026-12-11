import {
  CivicRecord,
  LanguageCode,
  PageRoute,
  RecordKind,
  RegionName,
  SectorCategory,
  StateInfo,
} from '../types/jansetu';

export interface RecordFilterOptions {
  query?: string;
  kind?: 'all' | RecordKind;
  sector?: 'all' | SectorCategory;
  stateCode?: string; // e.g., 'MH' - when 'all-states' or empty, show all; when stateCode provided & includeCentral=true, show Central + that State
  onlySelectedState?: boolean;
}

export function filterCivicRecords(
  records: CivicRecord[],
  options: RecordFilterOptions
): CivicRecord[] {
  const query = (options.query ?? '').trim().toLowerCase();
  const kind = options.kind ?? 'all';
  const sector = options.sector ?? 'all';
  const stateCode = options.stateCode ?? '';
  const onlySelectedState = options.onlySelectedState ?? false;

  return records.filter((rec) => {
    if (kind !== 'all' && rec.kind !== kind) {
      return false;
    }

    if (sector !== 'all' && rec.sector !== sector) {
      return false;
    }

    if (stateCode && stateCode !== 'ALL') {
      if (onlySelectedState) {
        if (rec.jurisdiction !== stateCode) return false;
      } else {
        if (rec.jurisdiction !== 'Central' && rec.jurisdiction !== stateCode) {
          return false;
        }
      }
    }

    if (query) {
      const haystack = [
        rec.title,
        rec.hindiTitle ?? '',
        rec.ministry,
        rec.summary,
        rec.sector,
        rec.jurisdiction,
        rec.officialPortalName,
        ...rec.beneficiaryGroups,
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(query)) {
        return false;
      }
    }

    return true;
  });
}

export interface EligibilityResult {
  status: 'unanswered' | 'eligible' | 'conditional' | 'ineligible';
  answeredCount: number;
  totalQuestions: number;
  notes: string[];
}

export function evaluateEligibility(
  record: CivicRecord,
  answers: Record<string, string>
): EligibilityResult {
  const total = record.eligibilityQuiz.length;
  if (total === 0) {
    return { status: 'eligible', answeredCount: 0, totalQuestions: 0, notes: [] };
  }

  let answeredCount = 0;
  let hasDisqualifier = false;
  let hasNote = false;
  const notes: string[] = [];

  for (const question of record.eligibilityQuiz) {
    const selectedVal = answers[question.id];
    if (!selectedVal) continue;
    answeredCount += 1;

    const option = question.options.find((opt) => opt.value === selectedVal);
    if (!option) continue;

    if (!option.qualifies) {
      hasDisqualifier = true;
      if (option.note) notes.push(option.note);
    } else if (option.note) {
      hasNote = true;
      notes.push(option.note);
    }
  }

  if (answeredCount < total) {
    return {
      status: hasDisqualifier ? 'ineligible' : 'unanswered',
      answeredCount,
      totalQuestions: total,
      notes,
    };
  }

  if (hasDisqualifier) {
    return { status: 'ineligible', answeredCount, totalQuestions: total, notes };
  }

  if (hasNote) {
    return { status: 'conditional', answeredCount, totalQuestions: total, notes };
  }

  return { status: 'eligible', answeredCount, totalQuestions: total, notes };
}

export function calculateChecklistProgress(
  record: CivicRecord,
  completedStepIds: string[]
): { completed: number; total: number; percent: number; nextStepTitle: string | null } {
  const total = record.actionSteps.length;
  if (total === 0) {
    return { completed: 0, total: 0, percent: 100, nextStepTitle: null };
  }
  const completedSet = new Set(completedStepIds);
  const completed = record.actionSteps.filter((s) => completedSet.has(s.id)).length;
  const nextStep = record.actionSteps.find((s) => !completedSet.has(s.id)) ?? null;
  const percent = Math.round((completed / total) * 100);
  return {
    completed,
    total,
    percent,
    nextStepTitle: nextStep ? nextStep.title : null,
  };
}

export interface SectorDistributionItem {
  sector: SectorCategory;
  count: number;
  centralCount: number;
  stateCount: number;
}

export function computeSectorDistribution(records: CivicRecord[]): SectorDistributionItem[] {
  const map = new Map<SectorCategory, SectorDistributionItem>();
  for (const rec of records) {
    const existing = map.get(rec.sector) ?? {
      sector: rec.sector,
      count: 0,
      centralCount: 0,
      stateCount: 0,
    };
    existing.count += 1;
    if (rec.jurisdiction === 'Central') {
      existing.centralCount += 1;
    } else {
      existing.stateCount += 1;
    }
    map.set(rec.sector, existing);
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}

export interface KindBreakdownItem {
  kind: RecordKind;
  label: string;
  count: number;
  percent: number;
  color: string;
}

export function computeKindBreakdown(records: CivicRecord[]): KindBreakdownItem[] {
  const total = Math.max(records.length, 1);
  const counts: Record<RecordKind, number> = {
    'central-scheme': 0,
    'state-scheme': 0,
    policy: 0,
    compliance: 0,
  };
  for (const rec of records) {
    counts[rec.kind] += 1;
  }

  return [
    {
      kind: 'central-scheme',
      label: 'Central Schemes',
      count: counts['central-scheme'],
      percent: Math.round((counts['central-scheme'] / total) * 100),
      color: '#1E3A8A',
    },
    {
      kind: 'state-scheme',
      label: 'State & UT Schemes',
      count: counts['state-scheme'],
      percent: Math.round((counts['state-scheme'] / total) * 100),
      color: '#0F766E',
    },
    {
      kind: 'compliance',
      label: 'Statutory Compliances',
      count: counts.compliance,
      percent: Math.round((counts.compliance / total) * 100),
      color: '#B45309',
    },
    {
      kind: 'policy',
      label: 'National Policies',
      count: counts.policy,
      percent: Math.round((counts.policy / total) * 100),
      color: '#475569',
    },
  ];
}

export interface RegionCoverageItem {
  region: RegionName;
  statesCount: number;
  recordsCount: number;
}

export function computeRegionCoverage(
  states: StateInfo[],
  records: CivicRecord[]
): RegionCoverageItem[] {
  const stateToRegion = new Map<string, RegionName>(states.map((s) => [s.code, s.region]));
  const regionMap = new Map<RegionName, RegionCoverageItem>();

  for (const state of states) {
    const entry = regionMap.get(state.region) ?? {
      region: state.region,
      statesCount: 0,
      recordsCount: 0,
    };
    entry.statesCount += 1;
    regionMap.set(state.region, entry);
  }

  for (const rec of records) {
    if (rec.jurisdiction === 'Central') continue;
    const region = stateToRegion.get(rec.jurisdiction);
    if (!region) continue;
    const entry = regionMap.get(region);
    if (entry) entry.recordsCount += 1;
  }

  return Array.from(regionMap.values()).sort((a, b) => b.statesCount - a.statesCount);
}

export function buildSpeechScript(record: CivicRecord, lang: LanguageCode): string {
  const header =
    lang === 'hi' && record.hindiTitle ? record.hindiTitle : record.title;
  return `${header}. ${record.ministry}. ${record.benefitOrMandate}. ${record.summary} Official portal: ${record.officialPortalName}.`;
}

export type CitizenPersonaId =
  | 'farmer'
  | 'woman'
  | 'student'
  | 'business'
  | 'senior'
  | 'home';

export interface CitizenPersonaMeta {
  id: CitizenPersonaId;
  title: string;
  hindiTitle: string;
  subtitle: string;
  sectors: SectorCategory[];
  keywords: string[];
  image: string;
}

export const CITIZEN_PERSONAS: CitizenPersonaMeta[] = [
  {
    id: 'farmer',
    title: 'Farmer & Rural',
    hindiTitle: 'किसान भाई-बहन',
    subtitle: 'Crop money, solar pumps, KCC',
    sectors: ['Agriculture'],
    keywords: ['farmer', 'kisan', 'rythu', 'krishi', 'land'],
    image: '/src/assets/images/sector_agriculture_india_1796320162271.jpg',
  },
  {
    id: 'woman',
    title: 'Women & Mothers',
    hindiTitle: 'महिला एवं माताएं',
    subtitle: 'Monthly cash aid, girl savings',
    sectors: ['Women & Child'],
    keywords: ['women', 'girl', 'mother', 'ladki', 'ladli', 'lakshmir', 'subhadra', 'sukanya'],
    image: '/src/assets/images/sector_women_shg_1796321059365.jpg',
  },
  {
    id: 'student',
    title: 'Students & Youth',
    hindiTitle: 'छात्र और युवा',
    subtitle: 'Scholarships, credit cards, APAAR',
    sectors: ['Education'],
    keywords: ['student', 'scholarship', 'education', 'youth', 'college'],
    image: '/src/assets/images/sector_education_youth_1796320162557.jpg',
  },
  {
    id: 'business',
    title: 'Shop & Artisan',
    hindiTitle: 'दुकानदार व कारीगर',
    subtitle: 'MUDRA loans, GST, Udyam, FSSAI',
    sectors: ['MSME & Business', 'Taxation & Legal'],
    keywords: ['msme', 'business', 'artisan', 'mudra', 'gst', 'udyam', 'vishwakarma'],
    image: '/src/assets/images/sector_msme_digital_1796320161632.jpg',
  },
  {
    id: 'senior',
    title: 'Senior & Health',
    hindiTitle: 'बुजुर्ग व इलाज',
    subtitle: '₹5L free hospital, monthly pension',
    sectors: ['Healthcare', 'Social Security'],
    keywords: ['senior', 'pension', 'health', 'hospital', 'ayushman', '70+'],
    image: '/src/assets/images/sector_senior_pension_1796321061321.jpg',
  },
  {
    id: 'home',
    title: 'Home & Solar',
    hindiTitle: 'घर और सोलर',
    subtitle: 'Housing grant, free solar power',
    sectors: ['Housing & Urban'],
    keywords: ['house', 'awas', 'solar', 'bijli', 'electricity'],
    image: '/src/assets/images/sector_housing_solar_1796321059823.jpg',
  },
];

export function matchRecordsForPersona(
  records: CivicRecord[],
  personaId: CitizenPersonaId,
  stateCode: string
): CivicRecord[] {
  const persona = CITIZEN_PERSONAS.find((p) => p.id === personaId);
  if (!persona) return [];

  return records.filter((rec) => {
    const stateOk =
      !stateCode ||
      stateCode === 'ALL' ||
      rec.jurisdiction === 'Central' ||
      rec.jurisdiction === stateCode;
    if (!stateOk) return false;

    if (persona.sectors.includes(rec.sector)) return true;

    const hay = `${rec.title} ${rec.summary} ${rec.beneficiaryGroups.join(' ')}`.toLowerCase();
    return persona.keywords.some((kw) => hay.includes(kw));
  });
}

export interface CoreDocumentItem {
  id: string;
  label: string;
  hindiLabel: string;
  keywords: string[];
}

export const CORE_DOCUMENTS: CoreDocumentItem[] = [
  { id: 'aadhaar', label: 'Aadhaar Card', hindiLabel: 'आधार कार्ड', keywords: ['aadhaar'] },
  { id: 'bank', label: 'Bank Passbook', hindiLabel: 'बैंक पासबुक', keywords: ['bank', 'passbook', 'cheque'] },
  { id: 'ration', label: 'Ration Card', hindiLabel: 'राशन कार्ड', keywords: ['ration', 'nfsa'] },
  { id: 'income', label: 'Income Certificate', hindiLabel: 'आय प्रमाण पत्र', keywords: ['income'] },
  { id: 'pan', label: 'PAN Card', hindiLabel: 'पैन कार्ड', keywords: ['pan'] },
  { id: 'land', label: 'Land / Residence Proof', hindiLabel: 'जमीन / निवास प्रमाण', keywords: ['land', 'domicile', 'residence', 'bonafide', 'roR'] },
];

export function computeDocumentUnlocks(
  records: CivicRecord[],
  ownedDocIds: string[]
): {
  docCounts: { id: string; label: string; hindiLabel: string; count: number; owned: boolean }[];
  readyCount: number;
} {
  const ownedSet = new Set(ownedDocIds);

  const docCounts = CORE_DOCUMENTS.map((doc) => {
    const count = records.filter((rec) => {
      const joined = rec.requiredDocuments.join(' ').toLowerCase();
      return doc.keywords.some((kw) => joined.includes(kw.toLowerCase()));
    }).length;
    return {
      id: doc.id,
      label: doc.label,
      hindiLabel: doc.hindiLabel,
      count,
      owned: ownedSet.has(doc.id),
    };
  });

  const readyCount = records.filter((rec) => {
    if (ownedSet.size === 0) return false;
    const joined = rec.requiredDocuments.join(' ').toLowerCase();
    return CORE_DOCUMENTS.some(
      (doc) =>
        ownedSet.has(doc.id) &&
        doc.keywords.some((kw) => joined.includes(kw.toLowerCase()))
    );
  }).length;

  return { docCounts, readyCount };
}

export interface ParsedRoute {
  page: PageRoute;
  detailId?: string;
}

export function parseRouteFromPath(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { page: 'overview' };
  if (clean === '/finder') return { page: 'finder' };
  if (clean === '/directory') return { page: 'directory' };
  if (clean === '/compliances') return { page: 'compliances' };
  if (clean === '/states') return { page: 'states' };
  if (clean === '/bookmarks' || clean === '/wallet') return { page: 'bookmarks' };
  if (clean === '/sync') return { page: 'sync' };
  if (clean === '/advisor') return { page: 'advisor' };
  if (clean.startsWith('/scheme/')) {
    const id = decodeURIComponent(clean.slice('/scheme/'.length)).trim();
    if (id) return { page: 'detail', detailId: id };
  }
  return { page: 'overview' };
}

export function getPathForRoute(page: PageRoute, detailId?: string): string {
  switch (page) {
    case 'overview':
      return '/';
    case 'finder':
      return '/finder';
    case 'directory':
      return '/directory';
    case 'compliances':
      return '/compliances';
    case 'states':
      return '/states';
    case 'bookmarks':
      return '/bookmarks';
    case 'sync':
      return '/sync';
    case 'advisor':
      return '/advisor';
    case 'detail':
      return `/scheme/${encodeURIComponent(detailId || 'pm-kisan')}`;
  }
}

export type IncomeTier = 'under-2.5l' | '2.5l-5l' | '5l-10l' | 'above-10l';
export type AgeGroup = 'youth' | 'adult' | 'senior';

export interface BenefitEstimatorProfile {
  persona: CitizenPersonaId;
  incomeTier: IncomeTier;
  stateCode: string;
  ageGroup: AgeGroup;
}

export interface BenefitBreakdownItem {
  id: string;
  title: string;
  jurisdiction: string;
  benefitOrMandate: string;
  annualCashInr: number;
  oneTimeOrCoverInr: number;
  category: 'annual-cash' | 'cover-or-grant' | 'credit';
}

export interface BenefitEstimateResult {
  matchedCount: number;
  annualCashTotalInr: number;
  oneTimeGrantOrCoverTotalInr: number;
  breakdown: BenefitBreakdownItem[];
  speechSummary: string;
}

export function extractRupeeValue(text: string): {
  annualCashInr: number;
  oneTimeOrCoverInr: number;
  category: 'annual-cash' | 'cover-or-grant' | 'credit';
} {
  const lower = text.toLowerCase();
  const match = text.match(/₹\s*([\d,]+(?:\.\d+)?)\s*(lakh|lakhs|l|cr|crore|k)?/i);
  if (!match) {
    return { annualCashInr: 0, oneTimeOrCoverInr: 0, category: 'cover-or-grant' };
  }

  let num = parseFloat(match[1].replace(/,/g, ''));
  const unit = (match[2] ?? '').toLowerCase();
  if (unit === 'l' || unit === 'lakh' || unit === 'lakhs') num *= 100000;
  else if (unit === 'cr' || unit === 'crore') num *= 10000000;
  else if (unit === 'k') num *= 1000;
  num = Math.round(num);

  // Use upper range if there's a range like ₹1,000 – ₹5,000 / month
  const rangeMatch = text.match(/₹\s*[\d,]+(?:\.\d+)?\s*(?:l|lakh|k)?\s*[–-]\s*₹?\s*([\d,]+(?:\.\d+)?)\s*(lakh|lakhs|l|cr|crore|k)?/i);
  if (rangeMatch) {
    let hi = parseFloat(rangeMatch[1].replace(/,/g, ''));
    const hiUnit = (rangeMatch[2] ?? '').toLowerCase();
    if (hiUnit === 'l' || hiUnit === 'lakh' || hiUnit === 'lakhs') hi *= 100000;
    else if (hiUnit === 'cr' || hiUnit === 'crore') hi *= 10000000;
    else if (hiUnit === 'k') hi *= 1000;
    if (!Number.isNaN(hi) && hi > num) num = Math.round(hi);
  }

  if (lower.includes('credit') || lower.includes('loan')) {
    return { annualCashInr: 0, oneTimeOrCoverInr: num, category: 'credit' };
  }
  if (lower.includes('/ month') || lower.includes('/month') || lower.includes('per month')) {
    return { annualCashInr: num * 12, oneTimeOrCoverInr: 0, category: 'annual-cash' };
  }
  if (lower.includes('hospital') || lower.includes('insurance') || lower.includes('cover')) {
    return { annualCashInr: 0, oneTimeOrCoverInr: num, category: 'cover-or-grant' };
  }
  if (lower.includes('/ year') || lower.includes('/year') || lower.includes('per year')) {
    return { annualCashInr: num, oneTimeOrCoverInr: 0, category: 'annual-cash' };
  }
  if (lower.includes('subsidy') || lower.includes('grant') || lower.includes('assistance') || lower.includes('toolkit')) {
    return { annualCashInr: 0, oneTimeOrCoverInr: num, category: 'cover-or-grant' };
  }
  return { annualCashInr: num, oneTimeOrCoverInr: 0, category: 'annual-cash' };
}

export function estimateAnnualBenefits(
  records: CivicRecord[],
  profile: BenefitEstimatorProfile
): BenefitEstimateResult {
  const personaMatches = matchRecordsForPersona(records, profile.persona, profile.stateCode).filter(
    (rec) => rec.kind === 'central-scheme' || rec.kind === 'state-scheme'
  );

  // Add senior universal health / pension when ageGroup === 'senior'
  const extraSeniorIds = new Set<string>();
  if (profile.ageGroup === 'senior') {
    for (const rec of records) {
      if (
        (rec.id === 'ayushman-pmjay' || rec.sector === 'Social Security') &&
        (profile.stateCode === 'ALL' || rec.jurisdiction === 'Central' || rec.jurisdiction === profile.stateCode)
      ) {
        extraSeniorIds.add(rec.id);
      }
    }
  }

  const combinedMap = new Map<string, CivicRecord>();
  for (const r of personaMatches) combinedMap.set(r.id, r);
  for (const id of extraSeniorIds) {
    const found = records.find((r) => r.id === id);
    if (found) combinedMap.set(found.id, found);
  }

  const combined = Array.from(combinedMap.values()).filter((rec) => {
    if (profile.incomeTier === 'above-10l') {
      const hay = `${rec.summary} ${rec.eligibilitySummary.join(' ')}`.toLowerCase();
      if (hay.includes('below poverty') || hay.includes('bpl') || hay.includes('ews') || hay.includes('income ceiling')) {
        return false;
      }
    }
    if (profile.ageGroup !== 'youth' && rec.id === 'nsp-scholarships') {
      return false;
    }
    return true;
  });

  const breakdown: BenefitBreakdownItem[] = combined
    .map((rec) => {
      const parsed = extractRupeeValue(rec.benefitOrMandate);
      return {
        id: rec.id,
        title: rec.title,
        jurisdiction: rec.jurisdiction,
        benefitOrMandate: rec.benefitOrMandate,
        annualCashInr: parsed.annualCashInr,
        oneTimeOrCoverInr: parsed.oneTimeOrCoverInr,
        category: parsed.category,
      };
    })
    .filter((b) => b.annualCashInr > 0 || b.oneTimeOrCoverInr > 0);

  const annualCashTotalInr = breakdown.reduce((sum, item) => sum + item.annualCashInr, 0);
  const oneTimeGrantOrCoverTotalInr = breakdown
    .filter((b) => b.category !== 'credit')
    .reduce((sum, item) => sum + item.oneTimeOrCoverInr, 0);

  const speechSummary = `Based on your profile, ${combined.length} government schemes match. Estimated direct annual benefit is ₹${annualCashTotalInr.toLocaleString('en-IN')} per year, plus ₹${oneTimeGrantOrCoverTotalInr.toLocaleString('en-IN')} in grants and health protection.`;

  return {
    matchedCount: combined.length,
    annualCashTotalInr,
    oneTimeGrantOrCoverTotalInr,
    breakdown,
    speechSummary,
  };
}

export type ComplianceCadence = 'monthly' | 'annual' | 'registration';

export interface ComplianceScheduleEntry {
  record: CivicRecord;
  cadence: ComplianceCadence;
  cadenceLabel: string;
}

export function getComplianceSchedule(records: CivicRecord[]): {
  entries: ComplianceScheduleEntry[];
  counts: { all: number; monthly: number; annual: number; registration: number };
} {
  const relevant = records.filter(
    (r) => r.kind === 'compliance' || r.sector === 'Taxation & Legal'
  );

  const entries: ComplianceScheduleEntry[] = relevant.map((record) => {
    const text = `${record.deadlineOrCadence} ${record.summary}`.toLowerCase();
    let cadence: ComplianceCadence = 'registration';
    let cadenceLabel = 'Registration / Policy';
    if (text.includes('month') || text.includes('11th') || text.includes('15th') || text.includes('20th')) {
      cadence = 'monthly';
      cadenceLabel = 'Monthly Filing';
    } else if (text.includes('annual') || text.includes('july') || text.includes('may') || text.includes('year')) {
      cadence = 'annual';
      cadenceLabel = 'Annual Deadline';
    }
    return { record, cadence, cadenceLabel };
  });

  return {
    entries,
    counts: {
      all: entries.length,
      monthly: entries.filter((e) => e.cadence === 'monthly').length,
      annual: entries.filter((e) => e.cadence === 'annual').length,
      registration: entries.filter((e) => e.cadence === 'registration').length,
    },
  };
}

export interface StateComparisonSummary {
  stateA: StateInfo;
  stateB: StateInfo;
  centralCount: number;
  stateARecords: CivicRecord[];
  stateBRecords: CivicRecord[];
  sharedFocusSectors: SectorCategory[];
}

export function buildStateComparisonSummary(
  records: CivicRecord[],
  stateA: StateInfo,
  stateB: StateInfo
): StateComparisonSummary {
  const centralCount = records.filter((r) => r.jurisdiction === 'Central').length;
  const stateARecords = records.filter((r) => r.jurisdiction === stateA.code);
  const stateBRecords = records.filter((r) => r.jurisdiction === stateB.code);
  const focusSetB = new Set(stateB.focusSectors);
  const sharedFocusSectors = stateA.focusSectors.filter((s) => focusSetB.has(s));

  return {
    stateA,
    stateB,
    centralCount,
    stateARecords,
    stateBRecords,
    sharedFocusSectors,
  };
}


