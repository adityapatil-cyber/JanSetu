import { CENTRAL_RECORDS } from './centralRecords';
import { STATE_RECORDS } from './stateRecords';
import { CivicRecord, PortalSourceStatus } from '../types/jansetu';

export const ALL_RECORDS: CivicRecord[] = [...CENTRAL_RECORDS, ...STATE_RECORDS];

export const OFFICIAL_PORTAL_CATALOG: Omit<PortalSourceStatus, 'status' | 'lastChecked'>[] = [
  { id: 'india-gov', name: 'National Portal of India', url: 'https://www.india.gov.in', scope: 'Central', category: 'Unified Citizen Gateway', recordCount: 16 },
  { id: 'myscheme', name: 'myScheme Official Portal', url: 'https://www.myscheme.gov.in', scope: 'Central', category: 'Central & State Schemes', recordCount: 14 },
  { id: 'pmkisan', name: 'PM-KISAN Portal', url: 'https://pmkisan.gov.in', scope: 'Central', category: 'Agriculture DBT', recordCount: 1 },
  { id: 'nha-pmjay', name: 'Ayushman Bharat NHA Beneficiary', url: 'https://beneficiary.nha.gov.in', scope: 'Central', category: 'Healthcare', recordCount: 1 },
  { id: 'pmsuryaghar', name: 'PM Surya Ghar Rooftop Solar', url: 'https://pmsuryaghar.gov.in', scope: 'Central', category: 'Clean Energy & Housing', recordCount: 1 },
  { id: 'gst-portal', name: 'Goods & Services Tax Portal', url: 'https://www.gst.gov.in', scope: 'Central', category: 'Taxation Compliance', recordCount: 1 },
  { id: 'incometax', name: 'Income Tax e-Filing Portal', url: 'https://www.incometax.gov.in', scope: 'Central', category: 'Direct Tax Compliance', recordCount: 1 },
  { id: 'udyam', name: 'Udyam MSME Registration', url: 'https://udyamregistration.gov.in', scope: 'Central', category: 'MSME Compliance', recordCount: 1 },
  { id: 'mahadbt', name: 'Maharashtra MahaDBT', url: 'https://mahadbt.maharashtra.gov.in', scope: 'State', category: 'Maharashtra Scholarships', recordCount: 3 },
  { id: 'sevasindhu', name: 'Karnataka Seva Sindhu', url: 'https://sevasindhu.karnataka.gov.in', scope: 'State', category: 'Karnataka Services', recordCount: 1 },
  { id: 'saral-hr', name: 'Haryana Antyodaya SARAL', url: 'https://saralharyana.gov.in', scope: 'State', category: 'Haryana Citizen Services', recordCount: 1 },
  { id: 'wb-gov', name: 'West Bengal Government Portal', url: 'https://wb.gov.in', scope: 'State', category: 'West Bengal Welfare', recordCount: 1 },
];
