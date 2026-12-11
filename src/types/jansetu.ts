export type LanguageCode = 'en' | 'hi' | 'mr' | 'bn' | 'ta' | 'te';

export type PageRoute =
  | 'overview'
  | 'finder'
  | 'directory'
  | 'compliances'
  | 'states'
  | 'bookmarks'
  | 'sync'
  | 'advisor'
  | 'detail';

export type RecordKind = 'central-scheme' | 'state-scheme' | 'policy' | 'compliance';

export type SectorCategory =
  | 'Agriculture'
  | 'Healthcare'
  | 'Education'
  | 'MSME & Business'
  | 'Housing & Urban'
  | 'Social Security'
  | 'Taxation & Legal'
  | 'Women & Child';

export type RegionName =
  | 'North'
  | 'West'
  | 'South'
  | 'East'
  | 'Central'
  | 'North-East'
  | 'Union Territory';

export interface StateInfo {
  code: string;
  name: string;
  region: RegionName;
  capital: string;
  officialPortal: string;
  nodalDepartment: string;
  helpline: string;
  focusSectors: SectorCategory[];
}

export interface EligibilityCriterion {
  id: string;
  question: string;
  options: { label: string; value: string; qualifies: boolean; note?: string }[];
}

export interface ActionStep {
  id: string;
  title: string;
  detail: string;
  documentRequired?: string;
}

export interface CivicRecord {
  id: string;
  title: string;
  hindiTitle?: string;
  kind: RecordKind;
  sector: SectorCategory;
  jurisdiction: 'Central' | string; // 'Central' or State code e.g. 'MH'
  ministry: string;
  summary: string;
  benefitOrMandate: string;
  deadlineOrCadence: string;
  officialPortalName: string;
  officialUrl: string;
  lastVerified: string;
  beneficiaryGroups: string[];
  eligibilitySummary: string[];
  eligibilityQuiz: EligibilityCriterion[];
  actionSteps: ActionStep[];
  requiredDocuments: string[];
}

export interface PortalSourceStatus {
  id: string;
  name: string;
  url: string;
  scope: 'Central' | 'State';
  category: string;
  status: 'reachable' | 'degraded' | 'unreachable' | 'pending';
  httpStatus?: number;
  latencyMs?: number;
  lastChecked: string;
  recordCount: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: { title: string; url: string }[];
  fallbackRecords?: {
    id: string;
    title: string;
    hindiTitle?: string;
    benefitOrMandate: string;
    summary: string;
    eligibilitySummary: string[];
    requiredDocuments: string[];
    officialPortalName: string;
    officialUrl: string;
  }[];
  timestamp: string;
  isError?: boolean;
}
