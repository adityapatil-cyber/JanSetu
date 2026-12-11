import React, { useState } from 'react';
import { CalendarClock, FileText, ShieldAlert } from 'lucide-react';
import { ALL_RECORDS } from '../data/records';
import { UILabels } from '../data/i18n';
import {
  ComplianceCadence,
  getComplianceSchedule,
} from '../utils/schemeLogic';
import { EDITORIAL_PHOTOS } from '../utils/sectorVisuals';
import { RecordCard } from '../components/RecordCard';
import { CivicRecord } from '../types/jansetu';

interface CompliancesPageProps {
  labels: UILabels;
  easyMode: boolean;
  bookmarks: string[];
  speakingId: string | null;
  onToggleBookmark: (id: string) => void;
  onSpeakRecord: (record: CivicRecord) => void;
  onOpenDetail: (id: string) => void;
}

const DUE_TIMELINE = [
  { day: '11th Monthly', task: 'GSTR-1 Outward Invoices', portal: 'gst.gov.in', cadence: 'monthly' as ComplianceCadence },
  { day: '15th Monthly', task: 'EPFO PF & ESIC ECR Challan', portal: 'epfindia.gov.in', cadence: 'monthly' as ComplianceCadence },
  { day: '20th Monthly', task: 'GSTR-3B Summary & Tax Payment', portal: 'gst.gov.in', cadence: 'monthly' as ComplianceCadence },
  { day: '31 May Yearly', task: 'FSSAI Annual Return (Form D-1)', portal: 'foscos.fssai.gov.in', cadence: 'annual' as ComplianceCadence },
  { day: '31 July Yearly', task: 'Income Tax Return (Non-Audit)', portal: 'incometax.gov.in', cadence: 'annual' as ComplianceCadence },
  { day: 'Lifetime', task: 'Udyam MSME & DPDP Consent Audit', portal: 'udyamregistration.gov.in', cadence: 'registration' as ComplianceCadence },
];

export const CompliancesPage: React.FC<CompliancesPageProps> = ({
  labels,
  easyMode,
  bookmarks,
  speakingId,
  onToggleBookmark,
  onSpeakRecord,
  onOpenDetail,
}) => {
  const [cadenceFilter, setCadenceFilter] = useState<'all' | ComplianceCadence>('all');
  const [bannerError, setBannerError] = useState(false);

  const schedule = getComplianceSchedule(ALL_RECORDS);
  const visibleEntries =
    cadenceFilter === 'all'
      ? schedule.entries
      : schedule.entries.filter((entry) => entry.cadence === cadenceFilter);

  return (
    <div className="mx-auto max-w-[1320px] px-6 py-8 space-y-8">
      {/* Documentary Editorial Banner */}
      <section className="rounded-2xl border border-stone-200 bg-white overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C2410C]">
              <ShieldAlert className="h-4 w-4" />
              <span>Statutory Filings, Tax & Business Rules · कर और वैधानिक नियम</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C] leading-tight">
              GST, Income Tax, Udyam & Statutory Compliances
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
              Track official Indian filing deadlines, penalty-avoidance rules, EPFO/ESIC thresholds, FSSAI licensing, and digital governance requirements directly from .gov.in portals.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-700 font-medium">
              <span className="font-mono tabular-nums font-bold text-[#0B192C]">
                {schedule.counts.all} Official Compliance & Legal Guides
              </span>
              <span aria-hidden="true">·</span>
              <span>{schedule.counts.monthly} Monthly Filings</span>
              <span aria-hidden="true">·</span>
              <span>{schedule.counts.annual} Annual Deadlines</span>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] bg-[#0B192C]">
            {!bannerError ? (
              <img
                src={EDITORIAL_PHOTOS.complianceShopkeeper.src}
                alt={EDITORIAL_PHOTOS.complianceShopkeeper.alt}
                referrerPolicy="no-referrer"
                onError={() => setBannerError(true)}
                className="h-full w-full object-cover lg:absolute lg:inset-0"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center p-6 text-white font-display text-lg">
                Indian MSME & Tax Compliance Desk
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/75 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 text-xs font-medium text-amber-100">
              Shopkeepers, MSMEs & taxpayers verifying GST and Udyam records directly on official portals
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Filing Deadline Calendar Strip */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <CalendarClock className="h-5 w-5 text-[#C2410C]" />
            <div>
              <h2 className="font-display text-xl font-bold text-[#0B192C]">
                Statutory Filing Deadline Calendar
              </h2>
              <p className="text-xs text-slate-600">
                Filter the compliance directory below by filing cadence to prioritize upcoming due dates.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F7F5F0] p-1">
            {(
              [
                { id: 'all', label: `All (${schedule.counts.all})` },
                { id: 'monthly', label: `Monthly (${schedule.counts.monthly})` },
                { id: 'annual', label: `Annual (${schedule.counts.annual})` },
                { id: 'registration', label: `Registration & Law (${schedule.counts.registration})` },
              ] as { id: 'all' | ComplianceCadence; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCadenceFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  cadenceFilter === tab.id
                    ? 'bg-white text-[#0B192C] font-bold shadow-xs'
                    : 'text-slate-600 hover:text-[#0B192C]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {DUE_TIMELINE.map((slot) => {
            const activeMatch = cadenceFilter === 'all' || cadenceFilter === slot.cadence;
            return (
              <button
                key={slot.task}
                type="button"
                onClick={() => setCadenceFilter(slot.cadence)}
                className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                  activeMatch
                    ? 'border-stone-200 bg-[#F7F5F0]/70 hover:border-[#C2410C]'
                    : 'border-stone-100 bg-white opacity-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-[#C2410C]">{slot.day}</span>
                  <span className="font-mono text-[11px] text-slate-500">{slot.portal}</span>
                </div>
                <div className="mt-1 font-display text-sm font-bold text-[#0B192C]">
                  {slot.task}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filtered Compliance & Legal Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B192C]">
            <FileText className="h-4 w-4 text-[#0F766E]" />
            Showing {visibleEntries.length} verified compliance & statutory guide(s)
          </span>
          {cadenceFilter !== 'all' && (
            <button
              type="button"
              onClick={() => setCadenceFilter('all')}
              className="font-semibold text-[#C2410C] hover:underline cursor-pointer"
            >
              Show All Compliances
            </button>
          )}
        </div>

        <div
          className={`grid gap-6 ${
            easyMode ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleEntries.map(({ record }) => (
            <RecordCard
              key={record.id}
              record={record}
              isBookmarked={bookmarks.includes(record.id)}
              isSpeaking={speakingId === record.id}
              easyMode={easyMode}
              onToggleBookmark={onToggleBookmark}
              onSpeak={onSpeakRecord}
              onOpenDetail={onOpenDetail}
              labels={labels}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
