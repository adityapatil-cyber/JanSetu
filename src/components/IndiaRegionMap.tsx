import React from 'react';
import { RegionName } from '../types/jansetu';

interface IndiaRegionMapProps {
  activeRegion: 'All' | RegionName;
  onSelectRegion: (region: 'All' | RegionName) => void;
  onQuickSelectState?: (code: string) => void;
}

interface ZoneShape {
  region: RegionName;
  label: string;
  hindi: string;
  sublabel: string;
  path: string;
  cx: number;
  cy: number;
}

const INDIA_ZONES: ZoneShape[] = [
  {
    region: 'North',
    label: 'North India',
    hindi: 'उत्तर भारत',
    sublabel: 'PB, HR, HP, RJ, UP, UK',
    path: 'M 140 58 L 218 52 L 265 112 L 245 178 L 168 186 L 104 162 L 96 112 Z',
    cx: 184,
    cy: 112,
  },
  {
    region: 'West',
    label: 'West India',
    hindi: 'पश्चिम भारत',
    sublabel: 'GJ, MH, GA',
    path: 'M 64 168 L 166 184 L 182 268 L 128 312 L 90 250 L 58 206 Z',
    cx: 122,
    cy: 232,
  },
  {
    region: 'Central',
    label: 'Central India',
    hindi: 'मध्य भारत',
    sublabel: 'MP, CT',
    path: 'M 166 184 L 246 178 L 262 246 L 214 274 L 180 264 Z',
    cx: 214,
    cy: 222,
  },
  {
    region: 'East',
    label: 'East India',
    hindi: 'पूर्व भारत',
    sublabel: 'BR, JH, WB, OD',
    path: 'M 246 178 L 320 176 L 330 242 L 274 282 L 254 246 Z',
    cx: 290,
    cy: 222,
  },
  {
    region: 'North-East',
    label: 'North-East',
    hindi: 'पूर्वोत्तर भारत',
    sublabel: 'AS, AR, MN, ML, MZ, NL, SK, TR',
    path: 'M 326 128 L 418 112 L 434 176 L 386 206 L 334 184 Z',
    cx: 382,
    cy: 158,
  },
  {
    region: 'South',
    label: 'South India',
    hindi: 'दक्षिण भारत',
    sublabel: 'AP, KA, KL, TN, TG',
    path: 'M 128 312 L 184 268 L 264 280 L 234 374 L 178 430 L 146 392 Z',
    cx: 192,
    cy: 342,
  },
];

const UT_HOTSPOTS: { code: string; label: string; x: number; y: number; labelOffsetY?: number }[] = [
  { code: 'JK', label: 'J&K', x: 152, y: 36 },
  { code: 'LA', label: 'Ladakh', x: 206, y: 36 },
  { code: 'DL', label: 'Delhi', x: 184, y: 150, labelOffsetY: 14 },
  { code: 'CH', label: 'Chandigarh', x: 146, y: 84 },
  { code: 'DN', label: 'DNH & DD', x: 94, y: 266 },
  { code: 'PY', label: 'Puducherry', x: 224, y: 392 },
  { code: 'LD', label: 'Lakshadweep', x: 102, y: 404 },
  { code: 'AN', label: 'Andaman & Nicobar', x: 386, y: 384 },
];

export const IndiaRegionMap: React.FC<IndiaRegionMapProps> = ({
  activeRegion,
  onSelectRegion,
  onQuickSelectState,
}) => {
  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 460 460"
        className="w-full max-w-[380px] h-auto select-none"
        role="img"
        aria-label="Interactive regional map of India covering all 28 states and 8 union territories"
      >
        <rect x="0" y="0" width="460" height="460" rx="16" fill="#F7F5F0" />

        {/* Subtle cartographic grid lines */}
        <line x1="0" y1="150" x2="460" y2="150" stroke="#E7E2D8" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="0" y1="300" x2="460" y2="300" stroke="#E7E2D8" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="200" y1="0" x2="200" y2="460" stroke="#E7E2D8" strokeWidth="1" strokeDasharray="4 4" />

        {/* 6 Mainland Geographic Zones */}
        {INDIA_ZONES.map((zone) => {
          const isActive = activeRegion === zone.region;
          return (
            <g
              key={zone.region}
              onClick={() => onSelectRegion(isActive ? 'All' : zone.region)}
              className="cursor-pointer group"
            >
              <path
                d={zone.path}
                fill={isActive ? '#C2410C' : '#FFFFFF'}
                stroke={isActive ? '#0B192C' : '#94A3B8'}
                strokeWidth={isActive ? 2.2 : 1.5}
                className="transition-colors duration-150 hover:fill-[#FFF7ED]"
              />
              <text
                x={zone.cx}
                y={zone.cy - 4}
                textAnchor="middle"
                className="text-[11px] font-bold pointer-events-none"
                fill={isActive ? '#FFFFFF' : '#0B192C'}
              >
                {zone.label}
              </text>
              <text
                x={zone.cx}
                y={zone.cy + 11}
                textAnchor="middle"
                className="text-[9px] font-medium pointer-events-none"
                fill={isActive ? '#FFEDD5' : '#475569'}
              >
                {zone.hindi}
              </text>
            </g>
          );
        })}

        {/* Union Territories Interactive Nodes */}
        {UT_HOTSPOTS.map((ut) => {
          const isUtActive = activeRegion === 'Union Territory';
          return (
            <g
              key={ut.code}
              onClick={() => {
                if (onQuickSelectState) {
                  onQuickSelectState(ut.code);
                } else {
                  onSelectRegion(isUtActive ? 'All' : 'Union Territory');
                }
              }}
              className="cursor-pointer"
            >
              <circle
                cx={ut.x}
                cy={ut.y}
                r={isUtActive ? 7 : 5.5}
                fill={isUtActive ? '#0F766E' : '#0B192C'}
                stroke="#FFFFFF"
                strokeWidth="1.8"
              />
              <text
                x={ut.x}
                y={ut.y + (ut.labelOffsetY ?? -10)}
                textAnchor="middle"
                className="text-[9px] font-bold pointer-events-none"
                fill="#0B192C"
              >
                {ut.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-600">
        <button
          type="button"
          onClick={() =>
            onSelectRegion(activeRegion === 'Union Territory' ? 'All' : 'Union Territory')
          }
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
            activeRegion === 'Union Territory'
              ? 'border-[#0F766E] bg-[#0F766E] text-white'
              : 'border-stone-300 bg-white text-[#0B192C] hover:bg-stone-50'
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-current" />
          <span>8 Union Territories</span>
        </button>
        {activeRegion !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectRegion('All')}
            className="text-xs font-semibold text-[#C2410C] hover:underline cursor-pointer"
          >
            Reset Zone ({activeRegion})
          </button>
        )}
      </div>
    </div>
  );
};
