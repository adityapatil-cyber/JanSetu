import React from 'react';
import {
  KindBreakdownItem,
  RegionCoverageItem,
  SectorDistributionItem,
} from '../utils/schemeLogic';
import { PortalSourceStatus, RegionName, SectorCategory } from '../types/jansetu';

interface SectorBarChartProps {
  data: SectorDistributionItem[];
  onSelectSector?: (sector: SectorCategory) => void;
}

export const SectorBarChart: React.FC<SectorBarChartProps> = ({ data, onSelectSector }) => {
  const maxVal = Math.max(...data.map((d) => d.count), 1);

  return (
    <div className="space-y-3" role="img" aria-label="Sectoral scheme and compliance distribution chart">
      {data.map((item) => {
        const centralPct = Math.round((item.centralCount / maxVal) * 100);
        const statePct = Math.round((item.stateCount / maxVal) * 100);

        return (
          <button
            key={item.sector}
            type="button"
            onClick={() => onSelectSector?.(item.sector)}
            className="w-full text-left group cursor-pointer rounded-lg p-1.5 -mx-1.5 hover:bg-[#F7F5F0] transition-colors"
          >
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-[#0B192C] group-hover:text-[#C2410C] transition-colors">
                {item.sector}
              </span>
              <span className="font-mono tabular-nums text-slate-600">
                {item.centralCount} Central · {item.stateCount} State ({item.count})
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-stone-100 overflow-hidden flex">
              {item.centralCount > 0 && (
                <div
                  style={{ width: `${centralPct}%` }}
                  className="h-full bg-[#C2410C] transition-all duration-300"
                />
              )}
              {item.stateCount > 0 && (
                <div
                  style={{ width: `${statePct}%` }}
                  className="h-full bg-[#0F766E] transition-all duration-300"
                />
              )}
            </div>
          </button>
        );
      })}
      <div className="flex items-center gap-5 pt-2 text-xs text-slate-600 border-t border-stone-200">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#C2410C]" /> Central & Statutory
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#0F766E]" /> State & UT Programs
        </span>
      </div>
    </div>
  );
};

interface CoverageDonutChartProps {
  data: KindBreakdownItem[];
  totalCount: number;
}

const SLICE_PALETTE = ['#0B192C', '#0F766E', '#C2410C', '#D97706'];

export const CoverageDonutChart: React.FC<CoverageDonutChartProps> = ({ data, totalCount }) => {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  let offsetAccumulator = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative h-40 w-40 shrink-0">
        <svg viewBox="0 0 150 150" className="h-full w-full -rotate-90" aria-label="Coverage breakdown chart">
          <circle
            cx="75"
            cy="75"
            r={radius}
            fill="none"
            stroke="#EFECE4"
            strokeWidth="16"
          />
          {data.map((slice, idx) => {
            const color = SLICE_PALETTE[idx % SLICE_PALETTE.length];
            const dashLength = (slice.count / Math.max(totalCount, 1)) * circumference;
            const dashOffset = -offsetAccumulator;
            offsetAccumulator += dashLength;
            return (
              <circle
                key={slice.kind}
                cx="75"
                cy="75"
                r={radius}
                fill="none"
                stroke={color}
                strokeWidth="16"
                strokeDasharray={`${dashLength} ${circumference}`}
                strokeDashoffset={dashOffset}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-mono text-2xl font-bold tabular-nums text-[#0B192C]">
            {totalCount}
          </span>
          <span className="text-[11px] font-medium text-slate-500">Total Records</span>
        </div>
      </div>

      <div className="flex-1 w-full space-y-2.5">
        {data.map((item, idx) => {
          const color = SLICE_PALETTE[idx % SLICE_PALETTE.length];
          return (
            <div
              key={item.kind}
              className="flex items-center justify-between text-xs border-b border-stone-200 pb-2 last:border-b-0 last:pb-0"
            >
              <span className="flex items-center gap-2 font-medium text-slate-800">
                <span className="h-2.5 w-2.5 rounded-sm shrink-0" style={{ backgroundColor: color }} />
                {item.label}
              </span>
              <span className="font-mono tabular-nums text-[#0B192C] font-semibold">
                {item.count} <span className="text-slate-500 font-normal">({item.percent}%)</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface RegionalStatesChartProps {
  data: RegionCoverageItem[];
  activeRegion: 'All' | RegionName;
  onSelectRegion: (region: 'All' | RegionName) => void;
}

export const RegionalStatesChart: React.FC<RegionalStatesChartProps> = ({
  data,
  activeRegion,
  onSelectRegion,
}) => {
  const maxStates = Math.max(...data.map((d) => d.statesCount), 1);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
      {data.map((item) => {
        const isActive = activeRegion === item.region;
        const heightPct = Math.max(24, Math.round((item.statesCount / maxStates) * 100));

        return (
          <button
            key={item.region}
            type="button"
            onClick={() => onSelectRegion(isActive ? 'All' : item.region)}
            className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-colors cursor-pointer ${
              isActive
                ? 'border-[#C2410C] bg-[#FFF7ED]'
                : 'border-stone-200 bg-white hover:border-stone-300'
            }`}
          >
            <div className="flex items-end h-16 mb-2">
              <div
                style={{ height: `${heightPct}%` }}
                className={`w-full rounded-md transition-colors ${
                  isActive ? 'bg-[#C2410C]' : 'bg-[#0B192C]/20'
                }`}
              />
            </div>
            <div>
              <div className="text-xs font-semibold text-[#0B192C] leading-snug">{item.region}</div>
              <div className="text-[11px] font-mono tabular-nums text-slate-600 mt-0.5">
                {item.statesCount} {item.statesCount === 1 ? 'Area' : 'States/UT'}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};

interface PortalLatencyChartProps {
  portals: PortalSourceStatus[];
}

export const PortalLatencyChart: React.FC<PortalLatencyChartProps> = ({ portals }) => {
  const maxMs = Math.max(...portals.map((p) => p.latencyMs ?? 400), 500);

  return (
    <div className="space-y-3">
      {portals.map((portal) => {
        const latency = portal.latencyMs ?? 0;
        const barPct = latency > 0 ? Math.max(8, Math.min(100, Math.round((latency / maxMs) * 100))) : 12;
        const barColor =
          portal.status === 'reachable'
            ? 'bg-[#0F766E]'
            : portal.status === 'degraded'
            ? 'bg-[#D97706]'
            : 'bg-stone-300';

        return (
          <div key={portal.id} className="grid grid-cols-12 items-center gap-3 text-xs">
            <div className="col-span-5 sm:col-span-4 truncate font-medium text-[#0B192C]">
              {portal.name}
            </div>
            <div className="col-span-5 sm:col-span-6 h-2 rounded-full bg-stone-100 overflow-hidden">
              <div style={{ width: `${barPct}%` }} className={`h-full rounded-full ${barColor}`} />
            </div>
            <div className="col-span-2 text-right font-mono tabular-nums text-slate-600">
              {latency > 0 ? `${latency}ms` : '—'}
            </div>
          </div>
        );
      })}
    </div>
  );
};

interface DocumentUnlockBarChartProps {
  docCounts: { id: string; label: string; hindiLabel: string; count: number; owned: boolean }[];
  totalRecords: number;
}

export const DocumentUnlockBarChart: React.FC<DocumentUnlockBarChartProps> = ({
  docCounts,
  totalRecords,
}) => {
  const maxDoc = Math.max(...docCounts.map((d) => d.count), totalRecords, 1);

  return (
    <div className="space-y-3" role="img" aria-label="Document eligibility unlock chart">
      {docCounts.map((doc) => {
        const pct = Math.max(6, Math.round((doc.count / maxDoc) * 100));
        return (
          <div key={doc.id} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#0B192C]">
                {doc.label}{' '}
                <span className="font-normal text-slate-500">({doc.hindiLabel})</span>
              </span>
              <span
                className={`font-mono tabular-nums font-semibold ${
                  doc.owned ? 'text-[#0F766E]' : 'text-slate-500'
                }`}
              >
                {doc.count} schemes {doc.owned ? '· Ready' : ''}
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-stone-100 overflow-hidden">
              <div
                style={{ width: `${pct}%` }}
                className={`h-full rounded-full transition-all duration-300 ${
                  doc.owned ? 'bg-[#0F766E]' : 'bg-stone-300'
                }`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
