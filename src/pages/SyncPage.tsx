import React, { useEffect, useState } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';
import { UILabels } from '../data/i18n';
import { ALL_RECORDS } from '../data/records';
import { PortalSourceStatus, SectorCategory } from '../types/jansetu';
import {
  computeKindBreakdown,
  computeSectorDistribution,
} from '../utils/schemeLogic';
import {
  CoverageDonutChart,
  PortalLatencyChart,
  SectorBarChart,
} from '../components/Charts';

interface SyncPageProps {
  labels: UILabels;
  onExploreSector: (sector: SectorCategory) => void;
}

export const SyncPage: React.FC<SyncPageProps> = ({ labels, onExploreSector }) => {
  const [portals, setPortals] = useState<PortalSourceStatus[]>([]);
  const [lastRun, setLastRun] = useState<string>('');
  const [nextRun, setNextRun] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [syncing, setSyncing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const sectorData = computeSectorDistribution(ALL_RECORDS);
  const kindData = computeKindBreakdown(ALL_RECORDS);

  const loadStatus = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/sync/status');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load portal sync status');
      setPortals(data.portals || []);
      setLastRun(data.lastFullRun || '');
      setNextRun(data.nextScheduledRun || '');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch sync status');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  const handleRunLiveSync = async () => {
    setSyncing(true);
    setError(null);
    try {
      const res = await fetch('/api/sync/check', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Sync check failed');
      setPortals(data.portals || []);
      setLastRun(data.lastFullRun || '');
      setNextRun(data.nextScheduledRun || '');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to complete live sync');
    } finally {
      setSyncing(false);
    }
  };

  const reachableCount = portals.filter((p) => p.status === 'reachable').length;

  return (
    <div className="mx-auto max-w-[1320px] px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-[#0B192C]">
            {labels.syncTitle}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">{labels.syncSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleRunLiveSync}
          disabled={syncing}
          className="inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#9A3412] disabled:opacity-60 cursor-pointer"
        >
          <RefreshCw className={`h-4 w-4 ${syncing ? 'animate-spin' : ''}`} />
          <span>{syncing ? 'Checking Official Portals...' : labels.syncRunBtn}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
          {error}
        </div>
      )}

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Reachable Official Portals</div>
          <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0F766E]">
            {reachableCount} / {portals.length || 12}
          </div>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Last Live Verification</div>
          <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#0B192C]">
            {lastRun ? new Date(lastRun).toLocaleString('en-IN') : '—'}
          </div>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Next Scheduled Sync</div>
          <div className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#0B192C]">
            {nextRun ? new Date(nextRun).toLocaleTimeString('en-IN') : '15-min interval'}
          </div>
        </div>
      </div>

      {/* National Coverage Analytics (Moved from Home for Clean Separation) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-stone-200 bg-white p-6">
          <div className="mb-5">
            <h2 className="font-display text-xl font-bold text-[#0B192C]">
              {labels.chartSectorTitle}
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Click any sector bar to inspect verified schemes and compliances in the Directory.
            </p>
          </div>
          <SectorBarChart data={sectorData} onSelectSector={onExploreSector} />
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-stone-200 bg-white p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B192C]">
              {labels.chartSplitTitle}
            </h2>
            <p className="mt-0.5 text-xs text-slate-600 mb-6">
              Balanced coverage across Union Ministries, State/UT departments, and statutory filings.
            </p>
            <CoverageDonutChart data={kindData} totalCount={ALL_RECORDS.length} />
          </div>
        </div>
      </section>

      {/* Latency Chart */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-[#0B192C] mb-4">
          Portal Response Latency & Health Check
        </h2>
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-5 rounded bg-stone-100" />
            ))}
          </div>
        ) : (
          <PortalLatencyChart portals={portals} />
        )}
      </section>

      {/* Portal Registry Table */}
      <section className="rounded-2xl border border-stone-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-stone-200 bg-[#F7F5F0] text-[#0B192C]">
              <tr>
                <th className="px-4 py-3 font-bold">Official Portal</th>
                <th className="px-4 py-3 font-bold">Scope</th>
                <th className="px-4 py-3 font-bold">Category</th>
                <th className="px-4 py-3 font-bold">Health</th>
                <th className="px-4 py-3 font-bold text-right">HTTP</th>
                <th className="px-4 py-3 font-bold text-right">Latency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {portals.map((p) => (
                <tr key={p.id} className="hover:bg-[#F7F5F0]/60">
                  <td className="px-4 py-3 font-semibold text-[#0B192C]">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#C2410C] hover:underline"
                    >
                      <span>{p.name}</span>
                      <ExternalLink className="h-3 w-3 text-slate-400" />
                    </a>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{p.scope}</td>
                  <td className="px-4 py-3 text-slate-600">{p.category}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`font-semibold ${
                        p.status === 'reachable'
                          ? 'text-[#0F766E]'
                          : p.status === 'degraded'
                          ? 'text-[#C2410C]'
                          : 'text-slate-500'
                      }`}
                    >
                      {p.status === 'reachable'
                        ? 'Reachable'
                        : p.status === 'degraded'
                        ? 'Rate-Limited / Slow'
                        : 'Pending'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-700">
                    {p.httpStatus ?? '—'}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-700">
                    {p.latencyMs ? `${p.latencyMs}ms` : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
