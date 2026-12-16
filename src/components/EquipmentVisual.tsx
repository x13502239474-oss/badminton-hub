import React from 'react';
import type { EquipmentItem } from '../types/domain';

export const EquipmentVisual: React.FC<{
  item: EquipmentItem;
  size?: 'sm' | 'lg';
}> = ({ item, size = 'sm' }) => {
  const { primary, secondary, accent } = item.visualPalette;
  const hCls = size === 'lg' ? 'h-56 sm:h-64' : 'h-36';

  return (
    <div
      className={`relative w-full ${hCls} overflow-hidden rounded-xl flex items-center justify-center`}
      style={{
        background: `linear-gradient(135deg, ${primary} 0%, ${secondary} 100%)`,
      }}
    >
      {/* Subtle geometric sports grid */}
      <div className="absolute inset-0 opacity-15 court-grid-bg" />

      {/* Brand Watermark */}
      <span className="absolute left-3 top-2.5 text-[10px] font-black tracking-widest uppercase text-white/80">
        {item.brand}
      </span>
      <span className="absolute right-3 top-2.5 rounded bg-black/25 px-1.5 py-0.5 text-[10px] font-semibold text-white/90 tabular-nums">
        {item.releaseYear}
      </span>

      {/* Category-specific Vector Hardware Silhouette */}
      {item.category === 'racket' && (
        <svg viewBox="0 0 220 120" className="w-44 h-24 drop-shadow-md">
          {/* Isometric Head Frame */}
          <ellipse
            cx="64"
            cy="60"
            rx="46"
            ry="34"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5"
          />
          <ellipse
            cx="64"
            cy="60"
            rx="43"
            ry="31"
            fill="none"
            stroke={accent}
            strokeWidth="1.6"
            strokeDasharray="10 6"
          />
          {/* String Bed Grid */}
          {[-24, -12, 0, 12, 24].map((dx) => (
            <line
              key={`v-${dx}`}
              x1={64 + dx}
              y1="30"
              x2={64 + dx}
              y2="90"
              stroke="#FFFFFF"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
          ))}
          {[-18, -6, 6, 18].map((dy) => (
            <line
              key={`h-${dy}`}
              x1="22"
              y1={60 + dy}
              x2="106"
              y2={60 + dy}
              stroke="#FFFFFF"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
          ))}
          {/* T-Joint & Shaft */}
          <line x1="110" y1="60" x2="164" y2="60" stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
          <line x1="114" y1="60" x2="150" y2="60" stroke={accent} strokeWidth="2" />
          {/* Cone & Grip */}
          <polygon points="164,57 174,54 174,66 164,63" fill={accent} />
          <rect x="174" y="53" width="38" height="14" rx="4" fill="#0B1736" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1.5" />
        </svg>
      )}

      {item.category === 'shoes' && (
        <svg viewBox="0 0 200 110" className="w-40 h-24 drop-shadow-md">
          <path
            d="M28 72 L46 38 L78 46 L112 34 L158 58 C172 64 176 74 166 80 L28 80 C22 80 22 76 28 72 Z"
            fill="#FFFFFF"
            fillOpacity="0.95"
          />
          <path d="M26 78 L168 78 L166 85 L28 85 Z" fill={accent} />
          <path d="M58 54 L118 48 L138 64" fill="none" stroke={primary} strokeWidth="4" strokeLinecap="round" />
          <circle cx="52" cy="68" r="5" fill={secondary} />
        </svg>
      )}

      {item.category === 'shuttlecock' && (
        <svg viewBox="0 0 160 110" className="w-32 h-24 drop-shadow-md">
          <path d="M50 22 L80 68 L110 22" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M64 18 L80 66 L96 18" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="80" y1="16" x2="80" y2="66" stroke={accent} strokeWidth="2.5" />
          <line x1="58" y1="44" x2="102" y2="44" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="2.2" />
          <line x1="66" y1="56" x2="94" y2="56" stroke={accent} strokeWidth="2.2" />
          <path d="M68 68 H92 V76 C92 84 86 90 80 90 C74 90 68 84 68 76 Z" fill="#FFFFFF" />
          <line x1="68" y1="71" x2="92" y2="71" stroke="#FF6B2C" strokeWidth="3" />
        </svg>
      )}

      {item.category === 'accessories' && (
        <svg viewBox="0 0 180 110" className="w-36 h-24 drop-shadow-md">
          <rect x="44" y="22" width="92" height="66" rx="14" fill="#FFFFFF" fillOpacity="0.14" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="90" cy="55" r="22" fill="none" stroke={accent} strokeWidth="3.5" strokeDasharray="8 4" />
          <circle cx="90" cy="55" r="11" fill="#FFFFFF" fillOpacity="0.9" />
        </svg>
      )}

      {/* Bottom Model Tag */}
      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-white/90">
        <span className="font-bold truncate">{item.model}</span>
        {item.racketFilters && (
          <span className="shrink-0 ml-2 rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold">
            {item.racketFilters.weightClass} · {item.racketFilters.shaftFlex}
          </span>
        )}
      </div>
    </div>
  );
};
